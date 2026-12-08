import type { NextApiRequest, NextApiResponse } from 'next'
import { serialize } from 'cookie'
import connectToDatabase from '@/lib/db'
import { User } from '@/lib/models'
import { getAuthCookieOptions, signToken, verifyUniversalAdmin, verifyUserPassword } from '@/lib/auth'

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function sendAuthResponse(
  req: NextApiRequest,
  res: NextApiResponse,
  user: { id: string; name: string; email: string }
) {
  const token = signToken({ userId: user.id, name: user.name, email: user.email, role: 'admin' })

  res.setHeader('Set-Cookie', serialize('auth_token', token, getAuthCookieOptions(req, 60 * 60 * 24)))

  return res.status(200).json({ token, user })
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Missing fields' })
    }

    const normalizedEmail = String(email).trim().toLowerCase()
    const rawPassword = String(password)

    // Check environment-configured & universal admin credentials first
    const universalMatch = await verifyUniversalAdmin(normalizedEmail, rawPassword)
    if (universalMatch) {
      return sendAuthResponse(req, res, {
        id: 'admin',
        name: 'System Admin',
        email: universalMatch.email,
      })
    }

    // Fallback to existing database users (preserves old DB accounts)
    await connectToDatabase()
    const user = await User.findOne({
      email: { $regex: `^${escapeRegex(normalizedEmail)}$`, $options: 'i' },
    })

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const isValid = await verifyUserPassword(rawPassword, user.password)
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    return sendAuthResponse(req, res, {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
    })
  } catch (error) {
    console.error('Login error:', error)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
}

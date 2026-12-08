import type { NextApiRequest, NextApiResponse } from 'next'
import { serialize } from 'cookie'
import { getAuthCookieOptions } from '@/lib/auth'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  res.setHeader('Set-Cookie', serialize('auth_token', '', getAuthCookieOptions(req, 0)))

  return res.status(200).json({ message: 'Logged out' })
}

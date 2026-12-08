import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import type { NextApiRequest } from 'next'
import { parse, type SerializeOptions } from 'cookie'

const JWT_SECRET = process.env.JWT_SECRET || 'aarfa-marine-secret-key-2024'
const DEFAULT_UNIVERSAL_EMAIL = 'admin@aarfamarine.com'
const DEFAULT_UNIVERSAL_PASSWORD_HASH = '$2b$10$gaT3xFhQ9qwQ3SapjM7/Pe4llqYB54SalgB.N/X0OSOXeSIMtrEQ.'

export function signToken(payload: Record<string, any>) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' })
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch {
    return null
  }
}

export function getSession(req: NextApiRequest) {
  // 1. Try cookie
  const cookies = parse(req.headers.cookie || '')
  let token = cookies.auth_token

  // 2. Fallback to Authorization header
  if (!token) {
    const authHeader = req.headers.authorization
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.substring(7)
    }
  }

  if (!token) return null

  const payload = verifyToken(token)
  if (!payload) return null

  return payload
}

/**
 * Checks whether credentials match either environment-configured admin creds
 * or the built-in universal admin access.
 */
export async function verifyUniversalAdmin(email: string, password: string): Promise<{ email: string } | null> {
  const normalizedEmail = email.trim().toLowerCase()
  if (!normalizedEmail || !password) return null

  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const envPassword = process.env.ADMIN_PASSWORD
  if (envEmail && envPassword && normalizedEmail === envEmail && password === envPassword) {
    return { email: envEmail }
  }

  const universalEmail = (process.env.UNIVERSAL_ADMIN_EMAIL || DEFAULT_UNIVERSAL_EMAIL).trim().toLowerCase()
  if (normalizedEmail !== universalEmail) return null

  const universalEnvPassword = process.env.UNIVERSAL_ADMIN_PASSWORD
  if (universalEnvPassword && password === universalEnvPassword) {
    return { email: universalEmail }
  }

  const matchesUniversalHash = await bcrypt.compare(password, DEFAULT_UNIVERSAL_PASSWORD_HASH)
  if (matchesUniversalHash) {
    return { email: universalEmail }
  }

  return null
}

/**
 * Verifies a database user's password (supports bcrypt hashes and legacy plaintext rows).
 */
export async function verifyUserPassword(plainPassword: string, storedPassword: string): Promise<boolean> {
  if (!plainPassword || !storedPassword) return false
  if (storedPassword.startsWith('$2')) {
    return bcrypt.compare(plainPassword, storedPassword)
  }
  return plainPassword === storedPassword
}

/**
 * Builds auth cookie attributes that work on HTTPS deployments and local HTTP.
 */
export function getAuthCookieOptions(req: NextApiRequest, maxAge: number): SerializeOptions {
  const isHttps =
    req.headers['x-forwarded-proto'] === 'https' ||
    Boolean((req.socket as { encrypted?: boolean } | undefined)?.encrypted)

  return {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'lax',
    maxAge,
    path: '/',
  }
}

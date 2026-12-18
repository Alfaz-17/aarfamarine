
import type { NextApiRequest, NextApiResponse } from 'next'
import connectToDatabase from '@/lib/db'
import { Inquiry } from '@/lib/models'
import { getSession } from '@/lib/auth'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    await connectToDatabase()

    if (req.method === 'POST') {
      const body = req.body || {}
      const name = String(body.name || body.company || body.contactPersonOrCompany || '').trim()
      const company = String(body.company || name || '').trim()
      const rawContact = String(body.contact || '').trim()
      const looksLikeEmail = rawContact.includes('@')

      const email = String(body.email || (looksLikeEmail ? rawContact : '')).trim()
      const phone = String(body.phone || (!looksLikeEmail ? rawContact : '')).trim()
      const itemName = String(body.itemName || body.serviceName || body.productTitle || '').trim()
      const quantity = Math.max(1, Number(body.quantity) || 1)
      const source = String(body.source || 'Website').trim()
      const rawMessage = String(body.message || '').trim()
      const message =
        rawMessage ||
        (itemName ? `Quote inquiry for ${quantity}x ${itemName}` : `Quick quote inquiry (Qty: ${quantity})`)

      if (!name || (!email && !phone)) {
        return res.status(400).json({ error: 'Company / Person name and email or contact number are required' })
      }

      const newInquiry = new Inquiry({
        name,
        email: email || undefined,
        phone: phone || undefined,
        company: company || undefined,
        itemName: itemName || undefined,
        quantity,
        message,
        source,
      })

      await newInquiry.save()
      return res.status(201).json(newInquiry)
    }

    if (req.method === 'GET') {
      // Basic auth check for admin panel
      const session = await getSession(req)
      if (!session) {
        return res.status(401).json({ error: 'Unauthorized' })
      }

      const inquiries = await Inquiry.find({}).sort({ createdAt: -1 })
      return res.status(200).json(inquiries)
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('Inquiries API error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

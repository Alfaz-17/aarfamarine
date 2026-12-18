import type { NextApiRequest, NextApiResponse } from 'next'
import mongoose from 'mongoose'
import connectToDatabase from '@/lib/db'
import { Order } from '@/lib/models'
import { getSession } from '@/lib/auth'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectToDatabase()

  if (req.method === 'GET') {
    try {
      const session = await getSession(req)
      if (!session) return res.status(401).json({ error: 'Unauthorized' })

      const { status } = req.query
      const filter: any = {}
      if (status) filter.status = status
      const orders = await Order.find(filter).sort({ createdAt: -1 }).lean()
      return res.status(200).json(orders)
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch orders' })
    }
  }

  if (req.method === 'POST') {
    try {
      const body = req.body || {}
      const rawName = String(body.customerName || body.company || body.contactPersonOrCompany || '').trim()
      const rawCompany = String(body.company || rawName || '').trim()
      const rawContact = String(body.contact || '').trim()
      const looksLikeEmail = rawContact.includes('@')

      const customerEmail = String(body.customerEmail || (looksLikeEmail ? rawContact : '')).trim()
      const customerPhone = String(body.customerPhone || (!looksLikeEmail ? rawContact : '')).trim()

      const rawItems = Array.isArray(body.items) ? body.items : []
      const fallbackItemTitle = String(body.productTitle || body.itemName || '').trim()
      const fallbackQty = Math.max(1, Number(body.quantity) || 1)
      const fallbackProductId = body.productId ? String(body.productId).trim() : ''

      const items =
        rawItems.length > 0
          ? rawItems.map((item: any) => ({
              product: item?.product && mongoose.Types.ObjectId.isValid(String(item.product)) ? String(item.product) : undefined,
              productTitle: String(item?.productTitle || fallbackItemTitle || 'Marine Equipment Inquiry').trim(),
              quantity: Math.max(1, Number(item?.quantity) || 1),
            }))
          : fallbackItemTitle
            ? [
                {
                  product: mongoose.Types.ObjectId.isValid(fallbackProductId) ? fallbackProductId : undefined,
                  productTitle: fallbackItemTitle,
                  quantity: fallbackQty,
                },
              ]
            : []

      if (!rawName || (!customerEmail && !customerPhone) || items.length === 0) {
        return res.status(400).json({
          error: 'Company / Person name, email or contact number, quantity, and product name are required.',
        })
      }

      const order = await Order.create({
        customerName: rawName,
        company: rawCompany,
        customerEmail: customerEmail || undefined,
        customerPhone: customerPhone || undefined,
        items,
        notes: typeof body.notes === 'string' && body.notes.trim() ? body.notes.trim() : undefined,
      })
      return res.status(201).json(order)
    } catch (error) {
      return res.status(500).json({ error: 'Failed to create order' })
    }
  }

  return res.status(405).json({ error: 'Method not allowed' })
}

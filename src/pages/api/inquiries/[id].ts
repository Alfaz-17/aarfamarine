import type { NextApiRequest, NextApiResponse } from 'next'
import mongoose from 'mongoose'
import connectToDatabase from '@/lib/db'
import { Inquiry } from '@/lib/models'
import { getSession } from '@/lib/auth'

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  try {
    await connectToDatabase()

    const session = await getSession(req)
    if (!session) {
      res.status(401).json({ error: 'Unauthorized' })
      return
    }

    const { id } = req.query
    if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ error: 'Invalid inquiry id' })
      return
    }

    if (req.method === 'GET') {
      const inquiry = await Inquiry.findById(id).lean()
      if (!inquiry) {
        res.status(404).json({ error: 'Inquiry not found' })
        return
      }
      res.status(200).json(inquiry)
      return
    }

    if (req.method === 'DELETE') {
      const deleted = await Inquiry.findByIdAndDelete(id)
      if (!deleted) {
        res.status(404).json({ error: 'Inquiry not found' })
        return
      }
      res.status(200).json({ message: 'Inquiry deleted' })
      return
    }

    res.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('Inquiry detail API error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

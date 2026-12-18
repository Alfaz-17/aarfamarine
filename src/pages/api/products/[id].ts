import type { NextApiRequest, NextApiResponse } from 'next'
import mongoose from 'mongoose'
import connectToDatabase from '@/lib/db'
import { Product } from '@/lib/models'
import { getSession } from '@/lib/auth'
import { pingIndexNow } from '@/lib/indexnow'
import { SITE_CONFIG, toSlug } from '@/lib/site-config'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectToDatabase()
  const { id } = req.query
  if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid product id' })
  }

  if (req.method === 'GET') {
    try {
      const product = await Product.findById(id)
        .populate('category', 'name')
        .populate('brand', 'name image')
        .lean()
      if (!product) return res.status(404).json({ error: 'Product not found' })
      return res.status(200).json(product)
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch product' })
    }
  }

  if (req.method === 'PUT') {
    try {
      const session = await getSession(req)
      if (!session) return res.status(401).json({ error: 'Unauthorized' })

      const payload = { ...req.body }
      if (typeof payload.slug === 'string' && payload.slug.trim()) {
        const baseSlug = toSlug(payload.slug)
        if (baseSlug) {
          let candidate = baseSlug
          let counter = 2
          while (await Product.exists({ slug: candidate, _id: { $ne: id } })) {
            candidate = `${baseSlug}-${counter}`
            counter += 1
          }
          payload.slug = candidate
        }
      }
      if (typeof payload.seoTitle === 'string' && payload.seoTitle.trim()) {
        payload.seoTitle = payload.seoTitle.trim().slice(0, 60)
        payload.metaTitle = payload.seoTitle
      } else if (typeof payload.metaTitle === 'string' && payload.metaTitle.trim()) {
        payload.metaTitle = payload.metaTitle.trim().slice(0, 60)
        payload.seoTitle = payload.metaTitle
      }
      if (typeof payload.metaDescription === 'string' && payload.metaDescription.trim()) {
        payload.metaDescription = payload.metaDescription.trim().slice(0, 155)
      }
      if (typeof payload.longDescription === 'string' && payload.longDescription.trim()) {
        payload.description = payload.longDescription.trim()
      } else if (typeof payload.description === 'string' && payload.description.trim()) {
        payload.longDescription = payload.description.trim()
      }
      if (typeof payload.canonicalSlug === 'string' && payload.canonicalSlug.trim()) {
        payload.canonicalSlug = toSlug(payload.canonicalSlug)
      }

      const product = await Product.findByIdAndUpdate(id, payload, { new: true })
      if (!product) return res.status(404).json({ error: 'Product not found' })
      if (process.env.NODE_ENV === 'production' && product.slug) {
        const productUrl = `${SITE_CONFIG.siteUrl}/products/${product.slug}`
        pingIndexNow([productUrl]).catch(() => {})
      }
      return res.status(200).json(product)
    } catch (error) {
      return res.status(500).json({ error: 'Failed to update product' })
    }
  }

  if (req.method === 'DELETE') {
    try {
      const session = await getSession(req)
      if (!session) return res.status(401).json({ error: 'Unauthorized' })

      const product = await Product.findByIdAndDelete(id)
      if (!product) return res.status(404).json({ error: 'Product not found' })
      return res.status(200).json({ message: 'Product deleted' })
    } catch (error) {
      return res.status(500).json({ error: 'Failed to delete product' })
    }
  }

  return res.status(405).json({ error: 'Method not allowed' })
}

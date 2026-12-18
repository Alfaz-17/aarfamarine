import type { NextApiRequest, NextApiResponse } from 'next'
import connectToDatabase from '@/lib/db'
import { Product } from '@/lib/models'
import { getSession } from '@/lib/auth'
import { pingIndexNow } from '@/lib/indexnow'
import { SITE_CONFIG, toSlug } from '@/lib/site-config'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectToDatabase()

  if (req.method === 'GET') {
    try {
      // CDN caching: cache for 5 minutes, serve stale for up to 30 mins while revalidating
      // This prevents repeated DB hits from the same CDN node for product listings
      res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=1800')
      
      const { category, featured, search, limit } = req.query
      const filter: any = {}
      if (category) filter.category = category
      if (featured === 'true') filter.featured = true
      if (search) {
        // Find matching categories first so searching by category name returns products
        const { Category } = await import('@/lib/models')
        const matchingCategories = await Category.find({
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { mainCategory: { $regex: search, $options: 'i' } }
          ]
        }).select('_id')
        const catIds = matchingCategories.map((c: any) => c._id)

        filter.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { brandName: { $regex: search, $options: 'i' } },
          { sku: { $regex: search, $options: 'i' } },
          { keywords: { $regex: search, $options: 'i' } },
        ]
        
        if (catIds.length > 0) {
          filter.$or.push({ category: { $in: catIds } })
        }
      }
      const products = await Product.find(filter)
        .populate('category', 'name')
        .populate('brand', 'name image')
        .sort({ createdAt: -1 })
        .limit(limit ? parseInt(limit as string) : 100)
        .lean()
      return res.status(200).json(products)
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch products' })
    }
  }

  if (req.method === 'POST') {
    try {
      const session = await getSession(req)
      if (!session) return res.status(401).json({ error: 'Unauthorized' })

      const payload = { ...req.body }
      const baseSlug = toSlug(payload.slug || payload.title || '')
      if (baseSlug) {
        let candidate = baseSlug
        let counter = 2
        while (await Product.exists({ slug: candidate })) {
          candidate = `${baseSlug}-${counter}`
          counter += 1
        }
        payload.slug = candidate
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

      const product = await Product.create(payload)
      if (process.env.NODE_ENV === 'production' && product.slug) {
        const productUrl = `${SITE_CONFIG.siteUrl}/products/${product.slug}`
        pingIndexNow([productUrl, `${SITE_CONFIG.siteUrl}/sitemap.xml`]).catch(() => {})
      }
      return res.status(201).json(product)
    } catch (error) {
      return res.status(500).json({ error: 'Failed to create product' })
    }
  }

  return res.status(405).json({ error: 'Method not allowed' })
}

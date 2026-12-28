import { GetServerSideProps } from 'next'
import connectToDatabase from '@/lib/db'
import { Product, Category, Brand, Service } from '@/lib/models'
import { BLOG_POSTS } from '@/data/blog-posts'
import { PARTS_PAGES } from '@/data/parts-pages'
import { CATEGORY_SEO_CONTENT } from '@/data/category-seo-content'
import { MAIN_CATEGORY_SLUGS, SITE_CONFIG, toSlug } from '@/lib/site-config'

const EXTERNAL_DATA_URL = SITE_CONFIG.siteUrl

function escapeXml(value: string) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function formatLastMod(dateValue: any): string | null {
  if (!dateValue) return null
  const d = new Date(dateValue)
  return Number.isNaN(d.getTime()) ? null : d.toISOString().split('T')[0]
}

function urlNode(loc: string, changefreq: string, priority: string, lastmod?: string | null) {
  return `<url>
    <loc>${escapeXml(loc)}</loc>${lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : ''}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
}

function generateSiteMap(products: any[], categories: any[], brands: any[], services: any[]) {
  const staticUrls = [
    { path: '', changefreq: 'weekly', priority: '1.0' },
    { path: '/products', changefreq: 'daily', priority: '1.0' },
    { path: '/brands', changefreq: 'weekly', priority: '1.0' },
    { path: '/services', changefreq: 'monthly', priority: '1.0' },
    { path: '/blog', changefreq: 'weekly', priority: '1.0' },
    { path: '/about', changefreq: 'monthly', priority: '1.0' },
    { path: '/contact', changefreq: 'monthly', priority: '1.0' },
    { path: '/projects', changefreq: 'monthly', priority: '1.0' },
    { path: '/gallery', changefreq: 'monthly', priority: '1.0' },
    { path: '/new-arrivals', changefreq: 'daily', priority: '1.0' },
    { path: '/marine-electronics-kandla', changefreq: 'monthly', priority: '1.0' },
    { path: '/marine-navcom-supplier-sikka', changefreq: 'monthly', priority: '1.0' },
    { path: '/marine-electronics-hazira', changefreq: 'monthly', priority: '1.0' },
    { path: '/marine-navigation-equipment-supplier', changefreq: 'weekly', priority: '1.0' },
    { path: '/parts', changefreq: 'weekly', priority: '1.0' },
  ]

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticUrls.map((u) => urlNode(`${EXTERNAL_DATA_URL}${u.path}`, u.changefreq, u.priority)).join('\n  ')}
  ${MAIN_CATEGORY_SLUGS.map((slug) => urlNode(`${EXTERNAL_DATA_URL}/products/${slug}`, 'weekly', '1.0')).join('\n  ')}
  ${(() => {
    const seen = new Set<string>()
    const nodes: string[] = []
    for (const c of categories) {
      const mainSlug = toSlug(c.mainCategory || 'navigation')
      const subSlug = c.slug || toSlug(c.name)
      const path = `/products/${mainSlug}/${subSlug}`
      if (!seen.has(path)) {
        seen.add(path)
        nodes.push(urlNode(`${EXTERNAL_DATA_URL}${path}`, 'weekly', '1.0', formatLastMod(c.updatedAt)))
      }
    }
    for (const entry of CATEGORY_SEO_CONTENT) {
      const path = `/products/${entry.mainSlug}/${entry.subSlug}`
      if (!seen.has(path)) {
        seen.add(path)
        nodes.push(urlNode(`${EXTERNAL_DATA_URL}${path}`, 'weekly', '1.0'))
      }
    }
    return nodes.join('\n  ')
  })()}
  ${brands
    .map((b) => urlNode(`${EXTERNAL_DATA_URL}/brands/${toSlug(b.name)}`, 'weekly', '1.0', formatLastMod(b.updatedAt)))
    .join('\n  ')}
  ${services
    .map((s) => urlNode(`${EXTERNAL_DATA_URL}/services/${toSlug(s.name)}`, 'monthly', '1.0', formatLastMod(s.updatedAt)))
    .join('\n  ')}
  ${BLOG_POSTS.map((post) => urlNode(`${EXTERNAL_DATA_URL}/blog/${post.slug}`, 'monthly', '1.0', post.updatedAt)).join('\n  ')}
  ${PARTS_PAGES.map((part) => urlNode(`${EXTERNAL_DATA_URL}/parts/${part.slug}`, 'weekly', '1.0')).join('\n  ')}
  ${products
    .filter((p) => Boolean(p.slug) && (!p.canonicalSlug || p.canonicalSlug === p.slug))
    .map(({ slug, updatedAt }) =>
      urlNode(`${EXTERNAL_DATA_URL}/products/${encodeURI(toSlug(slug) || slug)}`, 'weekly', '1.0', formatLastMod(updatedAt))
    )
    .join('\n  ')}
</urlset>`
}

export default function SiteMap() {
  // Handled by getServerSideProps
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    await connectToDatabase()

    const [products, categories, brands, services] = await Promise.all([
      Product.find({}, '_id slug canonicalSlug updatedAt').lean(),
      Category.find({}, '_id name slug mainCategory updatedAt').lean(),
      Brand.find({}, '_id name updatedAt').lean(),
      Service.find({}, '_id name updatedAt').lean(),
    ])

    const sitemap = generateSiteMap(products, categories, brands, services)

    res.setHeader('Content-Type', 'text/xml')
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=3600')
    res.write(sitemap)
    res.end()

    return { props: {} }
  } catch (err) {
    console.error(err)
    res.statusCode = 500
    res.end()
    return { props: {} }
  }
}

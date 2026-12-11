import { GetServerSideProps } from 'next'
import connectToDatabase from '@/lib/db'
import { Product, Category, Brand, Service } from '@/lib/models'
import { BLOG_POSTS } from '@/data/blog-posts'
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

function generateSiteMap(
  products: any[],
  categories: any[],
  brands: any[],
  services: any[]
) {
  const staticUrls = [
    { path: '', changefreq: 'weekly', priority: '1.0' },
    { path: '/products', changefreq: 'daily', priority: '0.9' },
    { path: '/brands', changefreq: 'weekly', priority: '0.85' },
    { path: '/services', changefreq: 'monthly', priority: '0.85' },
    { path: '/blog', changefreq: 'weekly', priority: '0.85' },
    { path: '/about', changefreq: 'monthly', priority: '0.75' },
    { path: '/contact', changefreq: 'monthly', priority: '0.75' },
    { path: '/projects', changefreq: 'monthly', priority: '0.75' },
    { path: '/gallery', changefreq: 'monthly', priority: '0.7' },
    { path: '/new-arrivals', changefreq: 'daily', priority: '0.8' },
  ]

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticUrls
    .map(
      (u) => `<url>
    <loc>${EXTERNAL_DATA_URL}${u.path}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n  ')}
  ${MAIN_CATEGORY_SLUGS.map(
    (slug) => `<url>
    <loc>${EXTERNAL_DATA_URL}/products/${slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`
  ).join('\n  ')}
  ${categories
    .map((c) => {
      const mainSlug = toSlug(c.mainCategory || 'navigation')
      const subSlug = c.slug || toSlug(c.name)
      return `<url>
    <loc>${EXTERNAL_DATA_URL}/products/${escapeXml(mainSlug)}/${escapeXml(subSlug)}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`
    })
    .join('\n  ')}
  ${brands
    .map((b) => `<url>
    <loc>${EXTERNAL_DATA_URL}/brands/${escapeXml(toSlug(b.name))}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.82</priority>
  </url>`)
    .join('\n  ')}
  ${services
    .map((s) => `<url>
    <loc>${EXTERNAL_DATA_URL}/services/${escapeXml(toSlug(s.name))}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`)
    .join('\n  ')}
  ${BLOG_POSTS.map(
    (post) => `<url>
    <loc>${EXTERNAL_DATA_URL}/blog/${escapeXml(post.slug)}</loc>
    <lastmod>${post.updatedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
  ).join('\n  ')}
  ${products
    .map(({ _id, slug }) => {
      const urlIdentifier = slug || _id
      return `<url>
    <loc>${EXTERNAL_DATA_URL}/products/${escapeXml(String(urlIdentifier))}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`
    })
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
      Product.find({}, '_id slug').lean(),
      Category.find({}, '_id name slug mainCategory').lean(),
      Brand.find({}, '_id name').lean(),
      Service.find({}, '_id name').lean(),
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

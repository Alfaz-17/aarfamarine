import { GetServerSideProps } from 'next'
import connectToDatabase from '@/lib/db'
import { Product } from '@/lib/models'
import { buildProductSeoMeta, inferProductBrand } from '@/lib/catalog-seo'
import { toSlug } from '@/lib/site-config'

const EXTERNAL_DATA_URL = 'https://aarfamarine.com'

function escapeXml(unsafe: string) {
  if (!unsafe) return ''
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function generateImageSiteMap(products: any[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
     ${products
       .filter((product) => Boolean(product.slug) && (!product.canonicalSlug || product.canonicalSlug === product.slug))
       .map((product) => {
         const urlIdentifier = encodeURI(toSlug(product.slug) || product.slug)
         const rawImages = [product.image, ...(product.images || [])]
           .filter(Boolean)
           .filter((val, idx, arr) => arr.indexOf(val) === idx)

         if (rawImages.length === 0) return ''

         const { h1 } = buildProductSeoMeta(product)
         const cleanTitle = escapeXml(h1)
         const brandName = inferProductBrand(product)
         const cleanBrand = escapeXml(brandName)
         const cleanCaption = escapeXml(`Used and reconditioned ${h1} supplied by Aarfa Marine, Bhavnagar (Alang Shipyard)`)

         const imageXmlEntries = rawImages
           .map((img: string) => {
             const loc = img.startsWith('http') ? img : `${EXTERNAL_DATA_URL}${img}`
             return `
            <image:image>
                <image:loc>${escapeXml(loc)}</image:loc>
                <image:title>${cleanTitle}${cleanBrand ? ` by ${cleanBrand}` : ''} | Aarfa Marine</image:title>
                <image:caption>${cleanCaption}</image:caption>
                <image:geo_location>Alang, Bhavnagar, Gujarat, India</image:geo_location>
            </image:image>`
           })
           .join('')

         return `
       <url>
           <loc>${EXTERNAL_DATA_URL}/products/${urlIdentifier}</loc>${imageXmlEntries}
       </url>
     `
       })
       .join('')}
   </urlset>
 `
}

export default function ImageSiteMap() {
  // getServerSideProps handles rendering the XML response
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    await connectToDatabase()
    
    // Fetch products with images, slug, canonicalSlug, title, brand, and category
    const products = await Product.find({}, '_id slug canonicalSlug image images title brand brandName category')
      .populate('brand', 'name')
      .populate('category', 'name')
      .lean()

    const sitemap = generateImageSiteMap(products)

    res.setHeader('Content-Type', 'text/xml')
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=3600') // Cache at CDN for 24h
    res.write(sitemap)
    res.end()

    return {
      props: {},
    }
  } catch (err) {
    console.error(err)
    res.statusCode = 500
    res.end()
    return { props: {} }
  }
}

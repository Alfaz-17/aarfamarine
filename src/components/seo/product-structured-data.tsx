import React from 'react'
import { SITE_CONFIG, toSlug } from '@/lib/site-config'
import {
  buildProductDescription,
  buildProductSeoMeta,
  extractModelCode,
  getSingularCategoryLabel,
  inferProductBrand,
} from '@/lib/catalog-seo'
import { getProductSEOOverride } from '@/data/product-seo-overrides'
import { BreadcrumbStructuredData } from './structured-data'

export function ProductStructuredData({ product }: { product: any }) {
  if (!product) return null

  const baseUrl = SITE_CONFIG.siteUrl
  const rawCanonical = String(product.canonicalSlug || product.slug || product._id).trim()
  const canonicalId = /^[0-9a-fA-F]{24}$/.test(rawCanonical)
    ? rawCanonical
    : encodeURI(toSlug(rawCanonical) || rawCanonical)
  const productUrl = `${baseUrl}/products/${canonicalId}`
  const mainImage = product.image || (product.images && product.images[0]) || '/images/marine-bridge.jpg'
  const mainImageUrl = mainImage.startsWith('http') ? mainImage : `${baseUrl}${mainImage}`

  const allImages = [
    mainImageUrl,
    ...(product.images || []).map((img: string) => (img.startsWith('http') ? img : `${baseUrl}${img}`)),
  ].filter((v, i, a) => a.indexOf(v) === i)

  const override = getProductSEOOverride(product)
  const { seoDesc, h1 } = buildProductSeoMeta(product, override)
  const brandName = inferProductBrand(product)
  const categoryName = getSingularCategoryLabel(product.category?.name || '')
  const modelCode = extractModelCode(product)
  const cleanDescription = override?.introParagraphs?.[0] || buildProductDescription(product) || seoDesc
  const mainCatSlug = toSlug(product.category?.mainCategory || 'navigation')
  const subCatSlug = product.category?.slug || toSlug(product.category?.name || categoryName)

  const rawCondition = String(product.condition || '').toLowerCase()
  const itemConditionUrl =
    rawCondition.includes('refurb') || rawCondition.includes('recondition')
      ? 'https://schema.org/RefurbishedCondition'
      : 'https://schema.org/UsedCondition'

  const productSchema: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: h1,
    image: allImages,
    description: cleanDescription,
    category: categoryName,
    itemCondition: itemConditionUrl,
  }

  // Only emit Offer when a real positive price exists in the database
  if (typeof product.price === 'number' && product.price > 0) {
    productSchema.offers = {
      '@type': 'Offer',
      url: productUrl,
      price: String(product.price),
      priceCurrency: product.priceCurrency || 'USD',
      availability:
        product.availability === 'out-of-stock'
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
      itemCondition: itemConditionUrl,
      seller: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        url: baseUrl,
      },
    }
  }

  if (brandName) {
    productSchema.brand = {
      '@type': 'Brand',
      name: brandName,
    }
  }

  if (product.sku || modelCode) {
    productSchema.sku = product.sku || modelCode
  }
  if (product.model || product.sku || modelCode) {
    productSchema.mpn = product.model || product.sku || modelCode
  }

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    {
      name: product.category?.mainCategory || 'Navigation',
      url: `/products/${mainCatSlug}`,
    },
  ]

  if (product.category?.name) {
    breadcrumbItems.push({
      name: product.category.name,
      url: `/products/${mainCatSlug}/${subCatSlug}`,
    })
  }

  breadcrumbItems.push({
    name: h1,
    url: `/products/${canonicalId}`,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <BreadcrumbStructuredData items={breadcrumbItems} />
    </>
  )
}

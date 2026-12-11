import React from 'react'
import { SITE_CONFIG, toSlug } from '@/lib/site-config'

export function GlobalStructuredData() {
  const logoUrl = `${SITE_CONFIG.siteUrl}${SITE_CONFIG.logoPath}`

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    logo: logoUrl,
    foundingDate: SITE_CONFIG.foundingYear,
    founder: {
      '@type': 'Person',
      name: SITE_CONFIG.founder,
      jobTitle: 'Managing Director & Marine Electronics Engineer',
    },
    description:
      'Trader, distributor, and service provider of used and reconditioned marine navigation, communication, and automation equipment sourced from Alang Shipyard, Bhavnagar, India.',
    sameAs: [SITE_CONFIG.socialLinks.linkedin, SITE_CONFIG.socialLinks.ebay],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.primaryPhoneRaw,
        email: SITE_CONFIG.primaryEmail,
        contactType: 'sales',
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
  }

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Store'],
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    image: logoUrl,
    telephone: SITE_CONFIG.primaryPhoneRaw,
    email: SITE_CONFIG.primaryEmail,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.address.geo.latitude,
      longitude: SITE_CONFIG.address.geo.longitude,
    },
    paymentAccepted: ['Cash', 'Bank Transfer', 'Wire Transfer'],
    currenciesAccepted: 'USD, INR, EUR',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.siteUrl}/products?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}

export function BreadcrumbStructuredData({
  items,
}: {
  items: Array<{ name: string; url: string }>
}) {
  if (!items || items.length === 0) return null

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.siteUrl}${item.url}`,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function FAQStructuredData({
  faqs,
}: {
  faqs: Array<{ question: string; answer: string }>
}) {
  if (!faqs || faqs.length === 0) return null

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function ArticleStructuredData({
  title,
  description,
  slug,
  image,
  publishedAt,
  updatedAt,
  authorName,
}: {
  title: string
  description: string
  slug: string
  image: string
  publishedAt: string
  updatedAt?: string
  authorName: string
}) {
  const imageUrl = image.startsWith('http') ? image : `${SITE_CONFIG.siteUrl}${image}`
  const articleUrl = `${SITE_CONFIG.siteUrl}/blog/${slug}`

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: [imageUrl],
    datePublished: publishedAt,
    dateModified: updatedAt || publishedAt,
    mainEntityOfPage: articleUrl,
    author: {
      '@type': 'Person',
      name: authorName,
      jobTitle: 'Marine Electronics Engineer',
      worksFor: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
      },
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.logoPath}`,
      },
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function ProductStructuredData({ product }: { product: any }) {
  if (!product) return null

  const baseUrl = SITE_CONFIG.siteUrl
  const productUrl = `${baseUrl}/products/${product.slug || product._id}`
  const mainImage = product.image || (product.images && product.images[0]) || '/images/marine-bridge.jpg'
  const mainImageUrl = mainImage.startsWith('http') ? mainImage : `${baseUrl}${mainImage}`

  const allImages = [
    mainImageUrl,
    ...(product.images || []).map((img: string) => (img.startsWith('http') ? img : `${baseUrl}${img}`)),
  ].filter((v, i, a) => a.indexOf(v) === i)

  const brandName = product.brand?.name || product.brandName || 'Marine Equipment'
  const categoryName = product.category?.name || product.categoryName || 'Marine Spare Parts'
  const mainCatSlug = toSlug(product.category?.mainCategory || 'navigation')
  const subCatSlug = product.category?.slug || toSlug(categoryName)

  const offer: Record<string, any> = {
    '@type': 'Offer',
    url: productUrl,
    availability:
      product.availability === 'out-of-stock'
        ? 'https://schema.org/OutOfStock'
        : 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/RefurbishedCondition',
    seller: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: baseUrl,
    },
  }

  // Only include price when a genuine price exists (never output fake 0)
  if (typeof product.price === 'number' && product.price > 0) {
    offer.price = String(product.price)
    offer.priceCurrency = 'USD'
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    image: allImages,
    description:
      product.metaDescription ||
      product.description ||
      `Tested used and reconditioned ${product.title} marine spare part sourced from Alang Shipyard, Bhavnagar, Gujarat, India.`,
    sku: product.sku || product._id?.toString(),
    mpn: product.model || product.sku || product._id?.toString(),
    brand: {
      '@type': 'Brand',
      name: brandName,
    },
    category: categoryName,
    itemCondition: 'https://schema.org/RefurbishedCondition',
    offers: offer,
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
    name: product.title,
    url: `/products/${product.slug || product._id}`,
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

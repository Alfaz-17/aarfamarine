import React from 'react'

interface ProductSchemaProps {
  product: any
}

export function ProductSchema({ product }: ProductSchemaProps) {
  if (!product) return null

  const price = typeof product.price === 'number' && product.price > 0 ? product.price : undefined
  const productSlug = encodeURI(product.slug || product._id)
  const itemCondition = 'https://schema.org/UsedCondition'

  const validUntil = new Date()
  validUntil.setFullYear(validUntil.getFullYear() + 1)

  const schema: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "image": product.image ? [product.image] : [],
    "description": product.description || `High-quality reconditioned ${product.title} sourced from Alang Shipyard.`,
    "sku": product.sku || productSlug,
    "brand": {
      "@type": "Brand",
      "name": product.brand?.name || product.brandName || product.brand || "Marine Spare Parts"
    },
    "category": product.category?.name || "Marine Equipment",
    "itemCondition": itemCondition,
    "mainEntity": {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": `Where is this ${product.title} sourced from?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `This item is sourced directly from the Alang shipbreaking yard. It has been thoroughly inspected and reconditioned by our marine engineers.`
          }
        },
        {
          "@type": "Question",
          "name": "Do you ship internationally?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, Aarfa Marine provides global export and shipping for all our marine electronics and automation equipment."
          }
        }
      ]
    }
  }

  if (price !== undefined) {
    schema.offers = {
      "@type": "Offer",
      "url": `https://aarfamarine.com/products/${productSlug}`,
      "priceCurrency": "USD",
      "price": String(price),
      "priceValidUntil": validUntil.toISOString().split('T')[0],
      "itemCondition": itemCondition,
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Aarfa Marine"
      }
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

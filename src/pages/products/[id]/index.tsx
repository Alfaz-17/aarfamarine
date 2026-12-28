import React from 'react'
import { GetStaticProps, GetStaticPaths } from 'next'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import ProductDetailView from '@/components/products/product-detail-view'
import CategoryCatalogView from '@/components/products/category-catalog-view'
import connectToDatabase from '@/lib/db'
import { Product, Category, Brand, Service } from '@/lib/models'
import { buildMainCategoryCopy, inferProductBrand } from '@/lib/catalog-seo'
import { CATEGORY_SEO_CONTENT } from '@/data/category-seo-content'
import {
  isMainCategorySlug,
  MAIN_CATEGORY_MAP,
  MAIN_CATEGORY_SLUGS,
  toSlug,
  type MainCategorySlug,
} from '@/lib/site-config'

interface DynamicProductOrCategoryProps {
  mode: 'product' | 'mainCategory'
  product?: any
  relatedProducts?: any[]
  matchedBrandSlug?: string | null
  matchedServiceSlug?: string | null
  mainSlug?: MainCategorySlug
  products?: any[]
  subCategories?: any[]
  brands?: any[]
}

const DynamicProductOrCategoryPage: NextPageWithLayout<DynamicProductOrCategoryProps> = (props) => {
  if (props.mode === 'mainCategory' && props.mainSlug) {
    const meta = MAIN_CATEGORY_MAP[props.mainSlug]
    const copy = buildMainCategoryCopy(props.mainSlug)

    return (
      <CategoryCatalogView
        seoTitle={copy.title}
        seoDescription={copy.metaDescription}
        canonicalUrl={`/products/${props.mainSlug}`}
        heroTitle={`Marine ${meta.name}`}
        heroSubtitle={meta.description}
        heroImage={meta.image}
        h1={copy.h1}
        introParagraphs={copy.introParagraphs}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: meta.name, url: `/products/${props.mainSlug}` },
        ]}
        products={props.products || []}
        subCategories={props.subCategories || []}
        activeMainSlug={props.mainSlug}
        brands={props.brands || []}
        faqs={copy.faqs}
      />
    )
  }

  return (
    <ProductDetailView
      product={props.product}
      relatedProducts={props.relatedProducts || []}
      matchedBrandSlug={props.matchedBrandSlug || null}
      matchedServiceSlug={props.matchedServiceSlug || null}
    />
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    await connectToDatabase()
    const products = await Product.find({ slug: { $exists: true, $ne: '' } }).select('slug').lean()
    const categoryPaths = MAIN_CATEGORY_SLUGS.map((slug) => ({ params: { id: slug } }))
    const productPaths = products
      .map((p: any) => toSlug(p.slug || ''))
      .filter(Boolean)
      .map((slug: string) => ({ params: { id: slug } }))
    return {
      paths: [...categoryPaths, ...productPaths],
      fallback: 'blocking',
    }
  } catch {
    return {
      paths: MAIN_CATEGORY_SLUGS.map((slug) => ({ params: { id: slug } })),
      fallback: 'blocking',
    }
  }
}

export const getStaticProps: GetStaticProps = async (context) => {
  try {
    await connectToDatabase()
    const { id } = context.params as { id: string }
    let rawId = id
    try {
      rawId = decodeURIComponent(id)
    } catch {
      rawId = id
    }
    const lowerId = rawId.toLowerCase()

    // 1. Check if this path is a clean main category URL (/products/navigation, etc.)
    if (isMainCategorySlug(lowerId)) {
      if (rawId !== lowerId) {
        return {
          redirect: {
            destination: `/products/${lowerId}`,
            statusCode: 301,
          },
        }
      }
      const mainCategoryName = MAIN_CATEGORY_MAP[lowerId].name
      const [subCategories, allBrands] = await Promise.all([
        Category.find({ mainCategory: mainCategoryName }).sort({ name: 1 }).lean(),
        Brand.find({}).select('name _id').sort({ name: 1 }).lean(),
      ])

      const catIds = subCategories.map((c: any) => c._id)
      const products = await Product.find({ category: { $in: catIds } })
        .select('title slug description image category brand brandName availability featured _id createdAt')
        .populate('category', 'name slug mainCategory')
        .populate('brand', 'name')
        .sort({ createdAt: -1 })
        .lean()

      const mergedSubCategories: any[] = JSON.parse(JSON.stringify(subCategories))
      const seenSubSlugs = new Set(
        mergedSubCategories.map((c: any) => (c.slug || toSlug(c.name)).toLowerCase())
      )
      for (const entry of CATEGORY_SEO_CONTENT) {
        if (entry.mainSlug === lowerId && !seenSubSlugs.has(entry.subSlug)) {
          seenSubSlugs.add(entry.subSlug)
          mergedSubCategories.push({
            _id: `seo-${entry.mainSlug}-${entry.subSlug}`,
            name: entry.displayName,
            slug: entry.subSlug,
            mainCategory: mainCategoryName,
          })
        }
      }

      return {
        props: {
          mode: 'mainCategory',
          mainSlug: lowerId,
          products: JSON.parse(JSON.stringify(products)),
          subCategories: mergedSubCategories,
          brands: JSON.parse(JSON.stringify(allBrands)),
        },
        revalidate: 86400,
      }
    }

    // 2. Redirect ObjectId URLs permanently (301) to their canonical slug URL
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(rawId)
    if (isObjectId) {
      const byId = await Product.findById(rawId).select('slug canonicalSlug').lean()
      if (!byId) {
        return { notFound: true }
      }
      const targetSlug = toSlug(byId.canonicalSlug || byId.slug || '')
      if (targetSlug) {
        return {
          redirect: {
            destination: `/products/${targetSlug}`,
            statusCode: 301,
          },
        }
      }
    }

    // 3. Resolve product by canonical lowercase slug; 301-redirect uppercase or encoded variants
    const normalizedSlug = toSlug(rawId)
    const product = isObjectId
      ? await Product.findById(rawId).populate('category brand').lean()
      : await Product.findOne({ slug: rawId }).populate('category brand').lean()

    if (!product && normalizedSlug) {
      const normalizedTarget = await Product.findOne({ slug: normalizedSlug }).select('slug').lean()
      if (normalizedTarget?.slug) {
        return {
          redirect: {
            destination: `/products/${toSlug(normalizedTarget.slug) || normalizedTarget.slug}`,
            statusCode: 301,
          },
        }
      }
    }

    if (!product) {
      return { notFound: true }
    }

    if (!isObjectId && product.slug) {
      const canonicalSlug = toSlug(product.slug) || product.slug
      if (rawId !== canonicalSlug) {
        return {
          redirect: {
            destination: `/products/${canonicalSlug}`,
            statusCode: 301,
          },
        }
      }
    }

    const inferredBrand = inferProductBrand(product)
    const [allBrands, allServices] = await Promise.all([
      Brand.find({}).select('name').lean(),
      Service.find({}).select('name').lean(),
    ])

    const normalizedInferred = toSlug(inferredBrand)
    const directBrandId = product.brand?._id ? String(product.brand._id) : null
    const BRAND_ALIAS_GROUPS: string[][] = [
      ['consilium', 'consillium'],
      ['tokyo-keiki', 'tokimec'],
      ['raytheon-anschutz', 'anschutz', 'raytheon'],
      ['sailor', 'sailor-cobham', 'cobham', 'saillor'],
      ['japan-marina', 'jmc'],
      ['c-plath', 'cassens-plath'],
      ['simrad', 'robertson'],
    ]
    const matchedBrand =
      (directBrandId ? allBrands.find((b: any) => String(b._id) === directBrandId) : null) ||
      allBrands.find((b: any) => {
        const bSlug = toSlug(b.name)
        if (!normalizedInferred || !bSlug) return false
        if (bSlug === normalizedInferred) return true
        return BRAND_ALIAS_GROUPS.some(
          (group) => group.includes(bSlug) && group.includes(normalizedInferred)
        )
      })
    const matchedBrandSlug = matchedBrand ? toSlug(matchedBrand.name) : null

    // Prioritize same-category products first (with images first), then compatible same-brand spare parts, then brand/catalog fallback
    const MAX_RELATED = 4
    const relatedProducts: any[] = []
    const seenIds = new Set<string>([String(product._id)])
    const pushUnique = (docs: any[]): void => {
      for (const doc of docs) {
        const docId = String(doc._id)
        if (!seenIds.has(docId) && relatedProducts.length < MAX_RELATED) {
          seenIds.add(docId)
          relatedProducts.push(doc)
        }
      }
    }

    const baseCanonicalFilter: any = {
      $or: [{ canonicalSlug: { $exists: false } }, { canonicalSlug: null }, { canonicalSlug: '' }],
    }
    const relatedSelect = 'title slug canonicalSlug description image category brand brandName availability _id'

    // 1. Same category products (prefer listings that already have photos)
    if (product.category) {
      const sameCatWithImg = await Product.find({
        category: product.category._id,
        _id: { $nin: Array.from(seenIds) },
        image: { $exists: true, $ne: '' },
        $and: [baseCanonicalFilter],
      })
        .select(relatedSelect)
        .populate('category', 'name slug mainCategory')
        .populate('brand', 'name')
        .sort({ featured: -1, createdAt: -1 })
        .limit(MAX_RELATED)
        .lean()
      pushUnique(sameCatWithImg)

      if (relatedProducts.length < MAX_RELATED) {
        const sameCatAny = await Product.find({
          category: product.category._id,
          _id: { $nin: Array.from(seenIds) },
          $and: [baseCanonicalFilter],
        })
          .select(relatedSelect)
          .populate('category', 'name slug mainCategory')
          .populate('brand', 'name')
          .sort({ featured: -1, createdAt: -1 })
          .limit(MAX_RELATED - relatedProducts.length)
          .lean()
        pushUnique(sameCatAny)
      }
    }

    // 2. Compatible same-brand spare parts (if fewer than 4 same-category items)
    const partRegex = 'sensor|antenna|printer|junction box|cable|power supply|transducer|atu'
    if (relatedProducts.length < MAX_RELATED && inferredBrand) {
      const escapedBrand = inferredBrand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const brandParts = await Product.find({
        _id: { $nin: Array.from(seenIds) },
        $and: [
          baseCanonicalFilter,
          {
            $or: [
              ...(matchedBrand ? [{ brand: matchedBrand._id }] : []),
              { brandName: { $regex: escapedBrand, $options: 'i' } },
              { title: { $regex: escapedBrand, $options: 'i' } },
            ],
          },
          { title: { $regex: partRegex, $options: 'i' } },
        ],
      })
        .select(relatedSelect)
        .populate('category', 'name slug mainCategory')
        .populate('brand', 'name')
        .limit(MAX_RELATED - relatedProducts.length)
        .lean()
      pushUnique(brandParts)
    }

    const catTokens = toSlug(product.category?.name || '').split('-').filter((t) => t.length >= 3)
    const matchedService = allServices.find((s: any) => {
      const sSlug = toSlug(s.name)
      return (
        sSlug === toSlug(product.category?.name || '') ||
        catTokens.some((token) => sSlug.includes(token)) ||
        (sSlug === 'radar' && catTokens.includes('radar')) ||
        (sSlug === 'ecdis' && catTokens.includes('ecdis'))
      )
    })
    const matchedServiceSlug = matchedService ? toSlug(matchedService.name) : null

    // 3. Same-brand or catalog fallback
    if (relatedProducts.length < MAX_RELATED) {
      const fallbackFilter: any = {
        _id: { $nin: Array.from(seenIds) },
        $and: [baseCanonicalFilter],
      }
      if (inferredBrand) {
        const escapedBrand = inferredBrand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        fallbackFilter.$or = [
          ...(matchedBrand ? [{ brand: matchedBrand._id }] : []),
          { brandName: { $regex: escapedBrand, $options: 'i' } },
          { title: { $regex: escapedBrand, $options: 'i' } },
        ]
      }
      const extras = await Product.find(fallbackFilter)
        .select(relatedSelect)
        .populate('category', 'name slug mainCategory')
        .populate('brand', 'name')
        .limit(MAX_RELATED - relatedProducts.length)
        .lean()
      pushUnique(extras)
    }

    return {
      props: {
        mode: 'product',
        product: JSON.parse(JSON.stringify(product)),
        relatedProducts: JSON.parse(JSON.stringify(relatedProducts)),
        matchedBrandSlug,
        matchedServiceSlug,
      },
      revalidate: 86400,
    }
  } catch (error) {
    console.error('Error in getStaticProps for /products/[id]:', error)
    return { notFound: true }
  }
}

DynamicProductOrCategoryPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default DynamicProductOrCategoryPage

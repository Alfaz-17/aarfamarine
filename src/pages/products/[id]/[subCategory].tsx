import React from 'react'
import { GetStaticProps, GetStaticPaths } from 'next'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import CategoryCatalogView from '@/components/products/category-catalog-view'
import connectToDatabase from '@/lib/db'
import { Brand, Category, Product } from '@/lib/models'
import { buildSubCategoryCopy } from '@/lib/catalog-seo'
import {
  CATEGORY_HOW_TO_ORDER_TEXT,
  CATEGORY_SEO_CONTENT,
  CATEGORY_WHY_BUY_TEXT,
  getCategorySeoEntry,
} from '@/data/category-seo-content'
import { isMainCategorySlug, MAIN_CATEGORY_MAP, toSlug } from '@/lib/site-config'

interface SubCategoryPageProps {
  category: any
  mainSlug: string
  mainName: string
  products: any[]
  siblingCategories: any[]
  brands: any[]
}

const SubCategoryPage: NextPageWithLayout<SubCategoryPageProps> = ({
  category,
  mainSlug,
  mainName,
  products,
  siblingCategories,
  brands,
}) => {
  const subSlug = category.slug || toSlug(category.name)
  const seoEntry = getCategorySeoEntry(mainSlug, subSlug)
  const copy = buildSubCategoryCopy(category)
  const heroImage = MAIN_CATEGORY_MAP[mainSlug as keyof typeof MAIN_CATEGORY_MAP]?.image || '/images/marine-radio.jpg'

  return (
    <CategoryCatalogView
      seoTitle={seoEntry ? seoEntry.title : copy.title}
      seoDescription={seoEntry ? seoEntry.metaDescription : copy.metaDescription}
      seoKeywords={seoEntry?.keywords}
      canonicalUrl={`/products/${mainSlug}/${subSlug}`}
      heroTitle={seoEntry ? seoEntry.displayName : category.name}
      heroSubtitle={
        seoEntry
          ? seoEntry.metaDescription
          : `Tested used & reconditioned ${category.name} equipment and OEM spares from Alang Shipyard.`
      }
      heroImage={heroImage}
      h1={seoEntry ? seoEntry.h1 : copy.h1}
      introParagraphs={
        seoEntry
          ? [seoEntry.body, CATEGORY_WHY_BUY_TEXT, CATEGORY_HOW_TO_ORDER_TEXT]
          : copy.introParagraphs
      }
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Products', url: '/products' },
        { name: mainName, url: `/products/${mainSlug}` },
        { name: seoEntry ? seoEntry.displayName : category.name, url: `/products/${mainSlug}/${subSlug}` },
      ]}
      products={products}
      subCategories={siblingCategories}
      activeMainSlug={mainSlug}
      brands={brands}
      faqs={seoEntry ? [seoEntry.faq, ...copy.faqs] : copy.faqs}
      relatedLinks={seoEntry?.relatedLinks}
      productLinks={seoEntry?.productLinks}
    />
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const staticSeoPaths: Array<{ params: { id: string; subCategory: string } }> = CATEGORY_SEO_CONTENT.map((entry) => ({
    params: { id: entry.mainSlug, subCategory: entry.subSlug },
  }))
  const seen = new Set(staticSeoPaths.map((p) => `${p.params.id}/${p.params.subCategory}`))

  try {
    await connectToDatabase()
    const categories = await Category.find({}).select('name slug mainCategory').lean()
    for (const cat of categories as any[]) {
      const mSlug = toSlug(cat.mainCategory || 'navigation')
      const sSlug = cat.slug || toSlug(cat.name)
      const key = `${mSlug}/${sSlug}`
      if (!seen.has(key)) {
        seen.add(key)
        staticSeoPaths.push({ params: { id: mSlug, subCategory: sSlug } })
      }
    }
  } catch {
    // Still statically build all 25 SEO category pages even if MongoDB is unreachable at build time
  }
  return { paths: staticSeoPaths, fallback: 'blocking' }
}

const SHARED_COMM_NAV_SLUGS = new Set(['antenna', 'atu', 'navtex', 'd-fax'])

export const getStaticProps: GetStaticProps = async (context) => {
  const { id, subCategory } = context.params as { id: string; subCategory: string }
  const mainSlug = id.toLowerCase()
  const subSlugLower = subCategory.toLowerCase()
  if (!isMainCategorySlug(mainSlug)) {
    return { notFound: true }
  }

  const mainName = MAIN_CATEGORY_MAP[mainSlug].name
  const seoEntry = getCategorySeoEntry(mainSlug, subSlugLower)

  try {
    await connectToDatabase()
    const allInMain = await Category.find({ mainCategory: mainName }).sort({ name: 1 }).lean()
    let matched: any = allInMain.find(
      (cat: any) => (cat.slug || toSlug(cat.name)).toLowerCase() === subSlugLower
    )

    // Reuse stock for shared Communication/Navigation categories (antenna, atu, navtex, d-fax) if stored under Navigation in DB
    if (!matched && mainSlug === 'communication' && SHARED_COMM_NAV_SLUGS.has(subSlugLower)) {
      const allCats = await Category.find({}).select('name slug mainCategory').lean()
      matched = allCats.find(
        (cat: any) => (cat.slug || toSlug(cat.name)).toLowerCase() === subSlugLower
      )
    }

    if (!matched && !seoEntry) {
      return { notFound: true }
    }

    const [products, brands] = await Promise.all([
      matched
        ? Product.find({ category: matched._id })
            .select('title slug canonicalSlug description image category brand brandName availability featured _id createdAt')
            .populate('category', 'name slug mainCategory')
            .populate('brand', 'name')
            .sort({ createdAt: -1 })
            .lean()
        : Promise.resolve([]),
      Brand.find({}).select('name _id').sort({ name: 1 }).lean(),
    ])

    const syntheticCategory = matched || {
      _id: `seo-${mainSlug}-${subSlugLower}`,
      name: seoEntry?.displayName || subCategory,
      slug: subSlugLower,
      mainCategory: mainName,
    }

    return {
      props: {
        category: JSON.parse(JSON.stringify(syntheticCategory)),
        mainSlug,
        mainName,
        products: JSON.parse(JSON.stringify(products)),
        siblingCategories: JSON.parse(JSON.stringify(allInMain)),
        brands: JSON.parse(JSON.stringify(brands)),
      },
      revalidate: 86400,
    }
  } catch (error) {
    console.error('Error in subcategory getStaticProps:', error)
    if (seoEntry) {
      return {
        props: {
          category: {
            _id: `seo-${mainSlug}-${subSlugLower}`,
            name: seoEntry.displayName,
            slug: subSlugLower,
            mainCategory: mainName,
          },
          mainSlug,
          mainName,
          products: [],
          siblingCategories: [],
          brands: [],
        },
        revalidate: 86400,
      }
    }
    return { notFound: true }
  }
}

SubCategoryPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default SubCategoryPage

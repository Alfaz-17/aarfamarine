import React from 'react'
import { GetStaticProps, GetStaticPaths } from 'next'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import CategoryCatalogView from '@/components/products/category-catalog-view'
import connectToDatabase from '@/lib/db'
import { Brand, Category, Product } from '@/lib/models'
import { buildSubCategoryCopy } from '@/lib/catalog-seo'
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
  const copy = buildSubCategoryCopy(category)
  const subSlug = category.slug || toSlug(category.name)
  const heroImage = MAIN_CATEGORY_MAP[mainSlug as keyof typeof MAIN_CATEGORY_MAP]?.image || '/images/marine-radio.jpg'

  return (
    <CategoryCatalogView
      seoTitle={copy.title}
      seoDescription={copy.metaDescription}
      canonicalUrl={`/products/${mainSlug}/${subSlug}`}
      heroTitle={category.name}
      heroSubtitle={`Tested used & reconditioned ${category.name} equipment and OEM spares from Alang Shipyard.`}
      heroImage={heroImage}
      h1={copy.h1}
      introParagraphs={copy.introParagraphs}
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Products', url: '/products' },
        { name: mainName, url: `/products/${mainSlug}` },
        { name: category.name, url: `/products/${mainSlug}/${subSlug}` },
      ]}
      products={products}
      subCategories={siblingCategories}
      activeMainSlug={mainSlug}
      brands={brands}
      faqs={copy.faqs}
    />
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    await connectToDatabase()
    const categories = await Category.find({}).select('name slug mainCategory').lean()
    const paths = categories.map((cat: any) => ({
      params: {
        id: toSlug(cat.mainCategory || 'navigation'),
        subCategory: cat.slug || toSlug(cat.name),
      },
    }))
    return { paths, fallback: 'blocking' }
  } catch {
    return { paths: [], fallback: 'blocking' }
  }
}

export const getStaticProps: GetStaticProps = async (context) => {
  try {
    await connectToDatabase()
    const { id, subCategory } = context.params as { id: string; subCategory: string }
    const mainSlug = id.toLowerCase()
    if (!isMainCategorySlug(mainSlug)) {
      return { notFound: true }
    }

    const mainName = MAIN_CATEGORY_MAP[mainSlug].name
    const allInMain = await Category.find({ mainCategory: mainName }).sort({ name: 1 }).lean()
    const matched = allInMain.find(
      (cat: any) => (cat.slug || toSlug(cat.name)).toLowerCase() === subCategory.toLowerCase()
    )

    if (!matched) {
      return { notFound: true }
    }

    const [products, brands] = await Promise.all([
      Product.find({ category: matched._id })
        .select('title slug description image category brand brandName availability featured _id createdAt')
        .populate('category', 'name slug mainCategory')
        .populate('brand', 'name')
        .sort({ createdAt: -1 })
        .lean(),
      Brand.find({}).select('name _id').sort({ name: 1 }).lean(),
    ])

    return {
      props: {
        category: JSON.parse(JSON.stringify(matched)),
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
    return { notFound: true }
  }
}

SubCategoryPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default SubCategoryPage

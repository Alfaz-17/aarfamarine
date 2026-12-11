import React from 'react'
import { GetStaticProps, GetStaticPaths } from 'next'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import ProductDetailView from '@/components/products/product-detail-view'
import CategoryCatalogView from '@/components/products/category-catalog-view'
import connectToDatabase from '@/lib/db'
import { Product, Category, Brand } from '@/lib/models'
import { buildMainCategoryCopy } from '@/lib/catalog-seo'
import {
  isMainCategorySlug,
  MAIN_CATEGORY_MAP,
  MAIN_CATEGORY_SLUGS,
  type MainCategorySlug,
} from '@/lib/site-config'

interface DynamicProductOrCategoryProps {
  mode: 'product' | 'mainCategory'
  product?: any
  relatedProducts?: any[]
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

  return <ProductDetailView product={props.product} relatedProducts={props.relatedProducts || []} />
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    await connectToDatabase()
    const products = await Product.find({}).select('_id slug').lean()
    const categoryPaths = MAIN_CATEGORY_SLUGS.map((slug) => ({ params: { id: slug } }))
    const productPaths = products.map((p: any) => ({
      params: { id: (p.slug || p._id.toString()) as string },
    }))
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
    const lowerId = id.toLowerCase()

    // 1. Check if this path is a clean main category URL (/products/navigation, etc.)
    if (isMainCategorySlug(lowerId)) {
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

      return {
        props: {
          mode: 'mainCategory',
          mainSlug: lowerId,
          products: JSON.parse(JSON.stringify(products)),
          subCategories: JSON.parse(JSON.stringify(subCategories)),
          brands: JSON.parse(JSON.stringify(allBrands)),
        },
        revalidate: 86400,
      }
    }

    // 2. Otherwise resolve individual product by ObjectId or slug
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(id)
    const product = isObjectId
      ? await Product.findById(id).populate('category brand').lean()
      : await Product.findOne({ slug: id }).populate('category brand').lean()

    if (!product) {
      return { notFound: true }
    }

    let relatedProducts: any[] = []
    if (product.category) {
      relatedProducts = await Product.find({
        category: product.category._id,
        _id: { $ne: product._id },
      })
        .populate('category', 'name slug mainCategory')
        .populate('brand', 'name')
        .limit(4)
        .lean()
    }

    return {
      props: {
        mode: 'product',
        product: JSON.parse(JSON.stringify(product)),
        relatedProducts: JSON.parse(JSON.stringify(relatedProducts)),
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

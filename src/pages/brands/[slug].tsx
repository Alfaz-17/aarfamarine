import React from 'react'
import { GetStaticProps, GetStaticPaths } from 'next'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import CategoryCatalogView from '@/components/products/category-catalog-view'
import connectToDatabase from '@/lib/db'
import { Brand, Product } from '@/lib/models'
import { buildBrandCopy } from '@/lib/catalog-seo'
import { toSlug } from '@/lib/site-config'

interface BrandDetailPageProps {
  brand: any
  products: any[]
  allBrands: any[]
}

const BrandDetailPage: NextPageWithLayout<BrandDetailPageProps> = ({ brand, products, allBrands }) => {
  const cleanName = brand.name.trim()
  const slug = toSlug(cleanName)
  const copy = buildBrandCopy(cleanName)
  const displayName =
    slug === 'tokyo-keiki'
      ? 'Tokyo Keiki / Tokimec'
      : slug === 'consillium'
        ? 'Consilium'
        : slug === 'saillor'
          ? 'Sailor'
          : slug === 'anchutz'
            ? 'Anschütz'
            : cleanName

  return (
    <CategoryCatalogView
      seoTitle={copy.title}
      seoDescription={copy.metaDescription}
      canonicalUrl={`/brands/${slug}`}
      heroTitle={`${displayName} Marine Equipment`}
      heroSubtitle={`Used & reconditioned ${displayName} marine navigation, communication, and automation spares from Alang Shipyard.`}
      heroImage="/images/marine-bridge.jpg"
      h1={copy.h1}
      introParagraphs={copy.introParagraphs}
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Brands', url: '/brands' },
        { name: displayName, url: `/brands/${slug}` },
      ]}
      products={products}
      brands={allBrands}
      faqs={copy.faqs}
    />
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    await connectToDatabase()
    const brands = await Brand.find({}).select('name').lean()
    const paths = brands.map((b: any) => ({
      params: { slug: toSlug(b.name) },
    }))
    return { paths, fallback: 'blocking' }
  } catch {
    return { paths: [], fallback: 'blocking' }
  }
}

export const getStaticProps: GetStaticProps = async (context) => {
  try {
    await connectToDatabase()
    const { slug } = context.params as { slug: string }
    const allBrands = await Brand.find({}).select('name image _id').sort({ name: 1 }).lean()
    const matchedBrand = allBrands.find((b: any) => toSlug(b.name) === slug.toLowerCase())

    if (!matchedBrand) {
      return { notFound: true }
    }

    const cleanName = matchedBrand.name.trim()
    const escapedName = cleanName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const asciiToken = cleanName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

    const isTokyoKeiki = toSlug(cleanName) === 'tokyo-keiki'
    const products = await Product.find({
      $or: [
        { brand: matchedBrand._id },
        { brandName: { $regex: escapedName, $options: 'i' } },
        { title: { $regex: escapedName, $options: 'i' } },
        ...(asciiToken !== escapedName ? [{ title: { $regex: asciiToken, $options: 'i' } }] : []),
        ...(isTokyoKeiki
          ? [
              { brandName: { $regex: 'tokimec', $options: 'i' } },
              { title: { $regex: 'tokimec|pr-3000', $options: 'i' } },
            ]
          : []),
      ],
    })
      .select('title slug description image category brand brandName availability featured _id createdAt')
      .populate('category', 'name slug mainCategory')
      .populate('brand', 'name')
      .sort({ createdAt: -1 })
      .lean()

    return {
      props: {
        brand: JSON.parse(JSON.stringify(matchedBrand)),
        products: JSON.parse(JSON.stringify(products)),
        allBrands: JSON.parse(JSON.stringify(allBrands)),
      },
      revalidate: 86400,
    }
  } catch (error) {
    console.error('Error in brand detail getStaticProps:', error)
    return { notFound: true }
  }
}

BrandDetailPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default BrandDetailPage

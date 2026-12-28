import React from 'react'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

import PageHero from '@/components/page-hero'
import ProductCard from '@/components/product-card'
import { SEO } from '@/components/seo/SEO'
import {
  BreadcrumbStructuredData,
  CollectionPageStructuredData,
  FAQStructuredData,
} from '@/components/seo/structured-data'
import type { FAQItem } from '@/lib/catalog-seo'
import { toSlug } from '@/lib/site-config'

interface CategoryCatalogViewProps {
  seoTitle: string
  seoDescription: string
  seoKeywords?: string[]
  canonicalUrl: string
  heroTitle: string
  heroSubtitle: string
  heroImage: string
  h1: string
  introParagraphs: string[]
  breadcrumbs: Array<{ name: string; url: string }>
  products: any[]
  subCategories?: any[]
  activeMainSlug?: string
  brands?: any[]
  faqs: FAQItem[]
  relatedLinks?: Array<{ label: string; href: string }>
  productLinks?: Array<{ label: string; href: string }>
}

export default function CategoryCatalogView({
  seoTitle,
  seoDescription,
  seoKeywords,
  canonicalUrl,
  heroTitle,
  heroSubtitle,
  heroImage,
  h1,
  introParagraphs,
  breadcrumbs,
  products,
  subCategories = [],
  activeMainSlug,
  brands = [],
  faqs,
  relatedLinks = [],
  productLinks = [],
}: CategoryCatalogViewProps) {
  return (
    <>
      <SEO title={seoTitle} description={seoDescription} keywords={seoKeywords} canonicalUrl={canonicalUrl} ogImage={heroImage} />
      <BreadcrumbStructuredData items={breadcrumbs} />
      <CollectionPageStructuredData
        name={h1}
        description={seoDescription}
        url={canonicalUrl}
        items={products
          .map((p) => {
            const slug = toSlug(p.canonicalSlug || p.slug || '')
            if (!slug) return null
            return { name: String(p.title || 'Marine Equipment'), url: `/products/${slug}` }
          })
          .filter((item): item is { name: string; url: string } => Boolean(item))}
      />
      <FAQStructuredData faqs={faqs} />

      <PageHero title={heroTitle} subtitle={heroSubtitle} image={heroImage} compact headingComponent="div" />

      <Box sx={{ py: { xs: 5, md: 8 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          {/* Breadcrumbs */}
          <Box sx={{ mb: 4, pb: 2.5, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Breadcrumbs aria-label="breadcrumb" sx={{ fontSize: '0.9rem', color: 'text.secondary' }}>
              {breadcrumbs.map((bc, idx) =>
                idx === breadcrumbs.length - 1 ? (
                  <Typography key={bc.url} sx={{ color: 'text.primary', fontWeight: 600 }}>
                    {bc.name}
                  </Typography>
                ) : (
                  <Link key={bc.url} href={bc.url} passHref>
                    <Box component="a" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                      {bc.name}
                    </Box>
                  </Link>
                )
              )}
            </Breadcrumbs>
          </Box>

          {/* SEO Heading & Intro Copy */}
          <Box sx={{ mb: 5, bgcolor: 'common.white', p: { xs: 3, md: 4 }, borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h1" sx={{ fontSize: { xs: '1.7rem', md: '2.25rem' }, fontWeight: 800, color: 'primary.main', mb: 2 }}>
              {h1}
            </Typography>
            {introParagraphs.map((para, i) => (
              <Typography key={i} sx={{ color: 'text.secondary', lineHeight: 1.8, mb: i < introParagraphs.length - 1 ? 2 : 0 }}>
                {para}
              </Typography>
            ))}

            {/* Subcategory Clean Links */}
            {subCategories.length > 0 && activeMainSlug && (
              <Box sx={{ mt: 3.5, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.2, color: 'text.secondary', mb: 1.5 }}>
                  Browse Subcategories
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {subCategories.map((sub) => (
                    <Link
                      key={sub._id}
                      href={`/products/${activeMainSlug}/${sub.slug || toSlug(sub.name)}`}
                      passHref
                    >
                      <Chip
                        component="a"
                        clickable
                        label={sub.name}
                        size="small"
                        variant="outlined"
                        sx={{ fontWeight: 600, '&:hover': { borderColor: 'primary.main', color: 'primary.main', bgcolor: '#1E5FA60F' } }}
                      />
                    </Link>
                  ))}
                </Box>
              </Box>
            )}
          </Box>

          {/* Product Count + Grid */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="h2" sx={{ fontSize: '1.35rem', fontWeight: 700, color: 'text.primary' }}>
              Available Equipment ({products.length})
            </Typography>
            <Link href="/contact" passHref>
              <Button component="a" variant="contained" size="small" sx={{ fontWeight: 700 }}>
                Can&apos;t Find Your Model? Request Sourcing
              </Button>
            </Link>
          </Box>

          {products.length > 0 ? (
            <Grid container spacing={{ xs: 1.5, sm: 2.5, md: 3 }}>
              {products.map((product) => (
                <Grid item xs={6} sm={6} md={4} lg={3} key={product._id}>
                  <ProductCard product={product} tone="light" />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box sx={{ py: 8, px: 3, textAlign: 'center', bgcolor: 'common.white', border: '1px dashed rgba(10,25,47,0.2)', borderRadius: 1.5 }}>
              <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 700, mb: 1 }}>
                Stock Updates Daily from Alang Shipyard
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 3, maxWidth: 620, mx: 'auto', lineHeight: 1.7 }}>
                If your required model is not listed online yet, send us the brand, part number, or nameplate photo — we source spares daily across Bhavnagar and Alang. Warranty: 3 months on used equipment and 6 months on new equipment.
              </Typography>
              <Link href="/contact" passHref>
                <Button component="a" variant="contained" sx={{ fontWeight: 700 }}>
                  Send Part Inquiry
                </Button>
              </Link>
            </Box>
          )}

          {/* Curated Related Categories, Guides & Key Products */}
          {(relatedLinks.length > 0 || productLinks.length > 0) && (
            <Box sx={{ mt: 5, p: { xs: 2.5, md: 3.5 }, bgcolor: 'common.white', borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
              {relatedLinks.length > 0 && (
                <>
                  <Typography variant="h2" sx={{ fontSize: '1.15rem', fontWeight: 800, mb: 1.5, color: 'primary.main' }}>
                    Related Categories, Parts Hubs &amp; Guides
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: productLinks.length > 0 ? 2.5 : 0 }}>
                    {relatedLinks.map((lnk) => (
                      <Link key={lnk.href} href={lnk.href} passHref>
                        <Chip component="a" clickable label={lnk.label} size="small" color="primary" variant="outlined" sx={{ fontWeight: 600 }} />
                      </Link>
                    ))}
                  </Box>
                </>
              )}
              {productLinks.length > 0 && (
                <Box sx={{ pt: relatedLinks.length > 0 ? 2 : 0, borderTop: relatedLinks.length > 0 ? '1px solid' : 'none', borderColor: 'divider' }}>
                  <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'text.secondary', mb: 1 }}>
                    Featured Units in This Category
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    {productLinks.map((lnk) => (
                      <Link key={lnk.href} href={lnk.href} passHref>
                        <Box component="a" sx={{ color: 'primary.main', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                          {lnk.label} →
                        </Box>
                      </Link>
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          )}

          {/* Brand Directory Links */}
          {brands.length > 0 && (
            <Box sx={{ mt: 7, p: { xs: 3, md: 4 }, bgcolor: 'common.white', borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="h2" sx={{ fontSize: '1.25rem', fontWeight: 700, mb: 2, color: 'text.primary' }}>
                Marine Brands We Supply &amp; Service
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {brands.map((brand) => (
                  <Link key={brand._id} href={`/brands/${toSlug(brand.name)}`} passHref>
                    <Chip
                      component="a"
                      clickable
                      label={brand.name.trim()}
                      size="small"
                      sx={{ bgcolor: '#F8FAFC', border: '1px solid', borderColor: 'divider', fontWeight: 600 }}
                    />
                  </Link>
                ))}
              </Box>
            </Box>
          )}

          {/* Category FAQs + Related Guides */}
          <Box sx={{ mt: 7 }}>
            <Typography variant="h2" sx={{ fontSize: '1.4rem', fontWeight: 800, mb: 2.5, color: 'text.primary' }}>
              Frequently Asked Questions
            </Typography>
            {faqs.map((faq, idx) => (
              <Accordion key={idx} disableGutters elevation={0} sx={{ border: '1px solid', borderColor: 'divider', mb: 1.5, borderRadius: '6px !important', '&:before': { display: 'none' } }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: '0.98rem' }}>
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ pt: 0 }}>
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.93rem', lineHeight: 1.7 }}>
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}

            <Box sx={{ mt: 4, display: 'flex', gap: 2.5, flexWrap: 'wrap' }}>
              <Link href="/marine-navigation-equipment-supplier" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Marine Navigation Supplier in India →
                </Box>
              </Link>
              <Link href="/parts" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Marine Navigation &amp; Communication Parts →
                </Box>
              </Link>
              <Link href="/blog/used-navtex-receiver-comparison" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Used NAVTEX Comparison →
                </Box>
              </Link>
              <Link href="/blog/used-marine-navigation-equipment-checklist" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Used Navigation Buyer Checklist →
                </Box>
              </Link>
              <Link href="/blog/marine-navigation-supplier-indian-ports" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Indian Ports Supply Guide →
                </Box>
              </Link>
              <Link href="/blog/class-a-ais-guide" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Class A AIS Guide →
                </Box>
              </Link>
              <Link href="/blog/marine-magnetic-compass-guide" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Magnetic Compass Guide →
                </Box>
              </Link>
              <Link href="/blog/gps-vs-dgps" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  GPS vs DGPS Guide →
                </Box>
              </Link>
              <Link href="/blog/how-to-buy-used-marine-radar" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  How to Buy Used Marine Radar →
                </Box>
              </Link>
              <Link href="/services" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Installation &amp; Commissioning Services →
                </Box>
              </Link>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  )
}

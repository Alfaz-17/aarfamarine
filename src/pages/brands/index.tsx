import React from 'react'
import Link from 'next/link'
import { GetStaticProps } from 'next'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'

import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData } from '@/components/seo/structured-data'
import connectToDatabase from '@/lib/db'
import { Brand } from '@/lib/models'
import { toSlug } from '@/lib/site-config'

interface BrandsIndexProps {
  brands: any[]
}

const BrandsIndexPage: NextPageWithLayout<BrandsIndexProps> = ({ brands }) => {
  return (
    <>
      <SEO
        title="Marine Electronics Brands We Supply"
        description="Browse tested used and reconditioned marine equipment by brand: Furuno, JRC, Sailor, Raytheon Anschutz, Kongsberg, Sperry Marine, Koden, and more."
        canonicalUrl="/brands"
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Brands', url: '/brands' },
        ]}
      />

      <PageHero
        title="Marine Electronics Brands"
        subtitle="Genuine used and reconditioned OEM navigation, communication, and automation spares across 25+ global maritime manufacturers."
        image="/images/marine-bridge.jpg"
        compact
        headingComponent="div"
      />

      <Box sx={{ py: { xs: 6, md: 9 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 5, maxWidth: 820 }}>
            <Typography variant="h1" sx={{ fontSize: { xs: '1.75rem', md: '2.3rem' }, fontWeight: 800, color: 'primary.main', mb: 2 }}>
              Marine Navigation &amp; Automation OEM Brands
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              Aarfa Marine stocks tested spares and complete units sourced directly from Alang Shipyard across major bridge and engine-room manufacturers including Furuno, JRC, Sailor (Cobham), Raytheon Anschutz, Kongsberg, Sperry Marine, Koden, Tokyo Keiki, Simrad, Garmin, Samyung, and Consilium. Select a brand below to browse available inventory or request OEM part sourcing.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {brands.map((brand) => {
              const name = brand.name.trim()
              const slug = toSlug(name)
              return (
                <Grid item xs={6} sm={4} md={3} key={brand._id}>
                  <Link href={`/brands/${slug}`} passHref>
                    <Card
                      component="a"
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100%',
                        textDecoration: 'none',
                        border: '1px solid',
                        borderColor: 'divider',
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          borderColor: 'primary.main',
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 28px rgba(10,25,47,0.1)',
                        },
                      }}
                    >
                      <Box sx={{ height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2, bgcolor: 'common.white' }}>
                        {brand.image ? (
                          <img
                            src={brand.image}
                            alt={`${name} marine equipment supplier`}
                            loading="lazy"
                            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                          />
                        ) : (
                          <Typography sx={{ fontWeight: 800, color: 'primary.main' }}>{name}</Typography>
                        )}
                      </Box>
                      <CardContent sx={{ borderTop: '1px solid', borderColor: 'divider', textAlign: 'center', py: 2 }}>
                        <Typography component="h2" sx={{ fontWeight: 700, fontSize: '0.95rem', color: 'text.primary' }}>
                          {name}
                        </Typography>
                        <Typography sx={{ fontSize: '0.78rem', color: 'primary.light', fontWeight: 600, mt: 0.5 }}>
                          View Spares →
                        </Typography>
                      </CardContent>
                    </Card>
                  </Link>
                </Grid>
              )
            })}
          </Grid>

          <Box sx={{ mt: 6, p: { xs: 2.5, md: 3.5 }, bgcolor: 'common.white', borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h2" sx={{ fontSize: '1.2rem', fontWeight: 800, color: 'primary.main', mb: 1.5 }}>
              Explore Equipment Categories &amp; Spare Parts Hubs
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5 }}>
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
              <Link href="/products/navigation" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Navigation Equipment →
                </Box>
              </Link>
              <Link href="/products/communication" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Communication Equipment →
                </Box>
              </Link>
              <Link href="/products/automation" passHref>
                <Box component="a" sx={{ color: 'primary.main', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Automation Spares →
                </Box>
              </Link>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    await connectToDatabase()
    const brands = await Brand.find({}).select('name image _id').sort({ name: 1 }).lean()
    return {
      props: {
        brands: JSON.parse(JSON.stringify(brands)),
      },
      revalidate: 86400,
    }
  } catch {
    return {
      props: { brands: [] },
      revalidate: 86400,
    }
  }
}

BrandsIndexPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default BrandsIndexPage

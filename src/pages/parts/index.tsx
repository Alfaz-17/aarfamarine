import React from 'react'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Breadcrumbs from '@mui/material/Breadcrumbs'

import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData } from '@/components/seo/structured-data'
import { PARTS_PAGES } from '@/data/parts-pages'

const PartsIndexPage: NextPageWithLayout = () => {
  return (
    <>
      <SEO
        title="Marine Navigation & Communication Parts | Aarfa Marine"
        description="Browse 10 specialist marine navigation and communication spare parts hubs in India: radar, NAVTEX, AIS, GPS, ECDIS, gyro, VDR & GMDSS. 3-mo warranty."
        canonicalUrl="/parts"
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Marine Parts', url: '/parts' },
        ]}
      />

      <PageHero
        title="Marine Navigation & Communication Parts"
        subtitle="10 dedicated spare parts guides covering radar, NAVTEX, AIS, GPS/DGPS, ECDIS, gyro repeaters, VDR/S-VDR, compasses, echo sounders, and GMDSS communication."
        image="/images/marine-bridge.jpg"
        compact
      />

      <Box sx={{ py: { xs: 5, md: 8 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 4, pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Breadcrumbs aria-label="breadcrumb" sx={{ fontSize: '0.9rem', color: 'text.secondary' }}>
              <Link href="/" passHref>
                <Box component="a" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                  Home
                </Box>
              </Link>
              <Typography sx={{ color: 'text.primary', fontWeight: 600 }}>Marine Parts</Typography>
            </Breadcrumbs>
          </Box>

          <Box sx={{ mb: 4, p: { xs: 2.5, md: 3.5 }, bgcolor: 'common.white', borderRadius: 1.5, border: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
            <Box>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.25rem', md: '1.5rem' }, fontWeight: 800, color: 'primary.main', mb: 0.75 }}>
                Need a Marine Navigation Parts Supplier Across India?
              </Typography>
              <Typography sx={{ color: 'text.secondary', fontSize: '0.95rem', lineHeight: 1.65 }}>
                Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty. Pick a spare parts category below or open our main India supplier overview.
              </Typography>
            </Box>
            <Link href="/marine-navigation-equipment-supplier" passHref>
              <Button component="a" variant="contained" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                India Supplier Overview →
              </Button>
            </Link>
          </Box>

          <Grid container spacing={3}>
            {PARTS_PAGES.map((entry) => (
              <Grid item xs={12} sm={6} md={4} key={entry.slug}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'transform 0.2s, border-color 0.2s',
                    '&:hover': { transform: 'translateY(-3px)', borderColor: 'primary.main' },
                  }}
                >
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <Chip
                      label={entry.badge}
                      size="small"
                      color="primary"
                      variant="outlined"
                      sx={{ alignSelf: 'flex-start', fontWeight: 700, fontSize: '0.68rem', mb: 1.5 }}
                    />
                    <Typography variant="h6" component="h2" sx={{ fontWeight: 800, mb: 1, lineHeight: 1.35 }}>
                      <Link href={`/parts/${entry.slug}`} passHref>
                        <Box component="a" sx={{ color: 'text.primary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                          {entry.title}
                        </Box>
                      </Link>
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem', lineHeight: 1.65, mb: 2, flexGrow: 1 }}>
                      {entry.metaDescription}
                    </Typography>
                    <Link href={`/parts/${entry.slug}`} passHref>
                      <Button component="a" variant="text" sx={{ alignSelf: 'flex-start', fontWeight: 700, px: 0 }}>
                        Explore Spare Parts →
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  )
}

PartsIndexPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default PartsIndexPage

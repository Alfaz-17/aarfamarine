import React from 'react'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import { MainLayout } from '@/components/layout'
import { NextPageWithLayout } from '@/interfaces/layout'
import { SEO } from '@/components/seo/SEO'

const Custom404: NextPageWithLayout = () => {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The requested marine equipment or page could not be found. Browse our marine navigation, communication, and automation inventory."
        noindex
      />
      <Box sx={{ pt: { xs: 16, md: 20 }, pb: { xs: 10, md: 14 }, bgcolor: 'background.default', minHeight: '75vh' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.light', fontWeight: 800, letterSpacing: 2.5, display: 'block', mb: 2 }}
          >
            404 — Course Not Found
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', md: '3.2rem' }, fontWeight: 800, color: 'primary.main', mb: 2 }}>
            This Page Is Off the Chart
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', maxWidth: 560, mx: 'auto', mb: 5, lineHeight: 1.7 }}>
            The part or page you are looking for may have been moved or updated. Explore our active marine navigation, communication, and automation inventory below.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mb: 6 }}>
            <Link href="/products" passHref>
              <Button component="a" variant="contained" size="large" sx={{ px: 4, py: 1.5, fontWeight: 700 }}>
                Browse All Products
              </Button>
            </Link>
            <Link href="/contact" passHref>
              <Button component="a" variant="outlined" size="large" sx={{ px: 4, py: 1.5, fontWeight: 700 }}>
                Request a Spare Part
              </Button>
            </Link>
          </Box>

          <Grid container spacing={2} justifyContent="center">
            {[
              { label: 'Marine Navigation', href: '/products/navigation' },
              { label: 'Marine Communication', href: '/products/communication' },
              { label: 'Marine Automation', href: '/products/automation' },
              { label: 'Installation Services', href: '/services' },
              { label: 'Brands Directory', href: '/brands' },
              { label: 'Technical Blog', href: '/blog' },
            ].map((item) => (
              <Grid item xs={6} sm={4} key={item.href}>
                <Link href={item.href} passHref>
                  <Box
                    component="a"
                    sx={{
                      display: 'block',
                      p: 2,
                      bgcolor: 'common.white',
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 1,
                      textDecoration: 'none',
                      color: 'primary.main',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      '&:hover': { borderColor: 'primary.main', bgcolor: '#1E5FA60A' },
                    }}
                  >
                    {item.label}
                  </Box>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  )
}

Custom404.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default Custom404

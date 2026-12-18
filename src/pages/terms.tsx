import React from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData } from '@/components/seo/structured-data'
import { SITE_CONFIG } from '@/lib/site-config'

const TermsPage: NextPageWithLayout = () => {
  return (
    <>
      <SEO
        title="Terms of Service"
        description="Terms of Service for purchasing used and reconditioned marine equipment and service support from Aarfa Marine."
        canonicalUrl="/terms"
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Terms of Service', url: '/terms' },
        ]}
      />
      <PageHero
        title="Terms of Service"
        subtitle="Commercial supply, inspection, quotation, and dispatch terms for Aarfa Marine."
        image="/images/marine-bridge.jpg"
        compact
      />
      <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
        <Container maxWidth="md">
          <Box sx={{ bgcolor: 'common.white', p: { xs: 3, md: 5 }, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              Equipment Condition &amp; Inspection
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>
              {SITE_CONFIG.warrantyStatement}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              Quotations &amp; Availability
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>
              Stock availability of used and reconditioned marine electronics sourced from Alang shipyard is subject to prior sale. Quotations specify exact item scope, condition, pricing, and shipping terms.
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              Contact &amp; Support
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              Contact {SITE_CONFIG.primaryEmail} or {SITE_CONFIG.primaryPhone} for order inquiries and dispatch coordination.
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  )
}

TermsPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default TermsPage

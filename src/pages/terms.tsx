import React from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import { SITE_CONFIG } from '@/lib/site-config'

const TermsPage: NextPageWithLayout = () => {
  return (
    <>
      <SEO
        title="Terms of Service"
        description="Terms of Service for purchasing tested used and reconditioned marine equipment and commissioning services from Aarfa Marine."
        canonicalUrl="/terms"
      />
      <PageHero
        title="Terms of Service"
        subtitle="Commercial supply, testing, warranty, and dispatch terms for Aarfa Marine."
        image="/images/marine-bridge.jpg"
        compact
      />
      <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
        <Container maxWidth="md">
          <Box sx={{ bgcolor: 'common.white', p: { xs: 3, md: 5 }, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              Equipment Condition & Testing
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>
              {SITE_CONFIG.warrantyStatement} Specific warranty coverage, condition notes, and test videos or inspection reports are confirmed in writing on each proforma invoice.
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              Quotations & Availability
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>
              Stock availability of reconditioned marine electronics sourced from Alang Shipyard is subject to prior sale. Quotations specify part numbers, included accessories, Incoterms, and dispatch timelines.
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              Shipping & Support
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              In-stock items are typically dispatched within 24 hours via DHL, FedEx, or air freight to vessel agents worldwide. Contact {SITE_CONFIG.primaryEmail} or {SITE_CONFIG.primaryPhone} for order support.
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  )
}

TermsPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default TermsPage

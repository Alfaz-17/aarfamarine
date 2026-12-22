import React from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData } from '@/components/seo/structured-data'
import { SITE_CONFIG } from '@/lib/site-config'
import { openConsentPreferences } from '@/lib/consent'

const PrivacyPage: NextPageWithLayout = () => {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for Aarfa Marine regarding quote inquiries, vessel communications, and contact information."
        canonicalUrl="/privacy"
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Privacy Policy', url: '/privacy' },
        ]}
      />
      <PageHero
        title="Privacy Policy"
        subtitle="How Aarfa Marine handles customer inquiries, quotes, and business contact details."
        image="/images/marine-bridge.jpg"
        compact
      />
      <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
        <Container maxWidth="md">
          <Box sx={{ bgcolor: 'common.white', p: { xs: 3, md: 5 }, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              Information We Collect
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>
              When you submit a quotation request or contact form on {SITE_CONFIG.name}, we collect your name, email address, phone number, company or vessel name, and equipment requirements strictly to respond to your inquiry and arrange supply or technical support.
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              How We Use Your Details
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>
              We do not sell, rent, or trade client contact information to third parties. Information is used exclusively for quotation preparation, shipping documentation, technical coordination, and customer service.
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              Cookies &amp; Website Analytics
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.8 }}>
              With your permission, we use Google Analytics 4 and/or Google Tag Manager to understand aggregate traffic, page engagement, product views, and anonymized enquiry counts. We configure tracking not to transmit personal names, email addresses, phone numbers, or quotation message contents to analytics platforms.
            </Typography>
            <Button variant="outlined" size="small" onClick={openConsentPreferences} sx={{ mb: 3, fontWeight: 600 }}>
              Manage Cookie Preferences
            </Button>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              Contact Us
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              For privacy questions or to request deletion of inquiry records, email us at {SITE_CONFIG.primaryEmail} or call {SITE_CONFIG.primaryPhone}.
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  )
}

PrivacyPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default PrivacyPage

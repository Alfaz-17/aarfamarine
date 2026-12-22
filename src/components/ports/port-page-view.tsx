import React, { useState } from 'react'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Button from '@mui/material/Button'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'

import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/seo/structured-data'
import { InquiryModal } from '@/components/common/inquiry-modal'
import { SITE_CONFIG } from '@/lib/site-config'
import { trackContactClick, trackProductEnquiryClick } from '@/lib/analytics'

export interface PortFaqItem {
  question: string
  answer: string
}

export interface PortPageContent {
  slug: string
  portName: string
  regionLabel: string
  seoTitle: string
  seoDescription: string
  heroTitle: string
  heroSubtitle: string
  heroImage: string
  overviewHeading: string
  overviewParagraphs: string[]
  equipmentHeading: string
  equipmentItems: string[]
  coordinationHeading: string
  coordinationParagraphs: string[]
  inquiryChecklist: string[]
  faqs: PortFaqItem[]
  relatedLinks: Array<{ label: string; href: string }>
}

interface PortPageViewProps {
  content: PortPageContent
}

export const PortPageView: React.FC<PortPageViewProps> = ({ content }) => {
  const [modalOpen, setModalOpen] = useState(false)

  const handleQuoteClick = (): void => {
    trackProductEnquiryClick({
      location: `port_page_${content.slug}`,
      link_text: 'Request Quote / Engineer',
      product_name: `Marine Electronics Inquiry - ${content.portName}`,
      product_category: 'Port Support',
    })
    setModalOpen(true)
  }

  return (
    <>
      <SEO
        title={content.seoTitle}
        description={content.seoDescription}
        canonicalUrl={`/${content.slug}`}
        ogImage={content.heroImage}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: content.portName, url: `/${content.slug}` },
        ]}
      />
      <FAQStructuredData faqs={content.faqs} />

      <PageHero
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
        image={content.heroImage}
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
              <Link href="/services" passHref>
                <Box component="a" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                  Services
                </Box>
              </Link>
              <Typography sx={{ color: 'text.primary', fontWeight: 600 }}>{content.portName}</Typography>
            </Breadcrumbs>
          </Box>

          <Grid container spacing={5}>
            <Grid item xs={12} md={8}>
              <Box
                sx={{
                  bgcolor: 'common.white',
                  p: { xs: 3, md: 5 },
                  borderRadius: 1.5,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, color: 'primary.main', fontWeight: 700, fontSize: '0.85rem', mb: 1.5 }}>
                  <MapPin size={16} />
                  <Typography component="span" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
                    {content.regionLabel}
                  </Typography>
                </Box>

                <Typography variant="h2" sx={{ fontSize: { xs: '1.45rem', md: '1.85rem' }, fontWeight: 800, color: 'primary.main', mb: 2 }}>
                  {content.overviewHeading}
                </Typography>

                {content.overviewParagraphs.map((paragraph, idx) => (
                  <Typography key={idx} sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2.25 }}>
                    {paragraph}
                  </Typography>
                ))}

                <Typography variant="h2" sx={{ fontSize: { xs: '1.25rem', md: '1.45rem' }, fontWeight: 700, color: 'text.primary', mt: 4, mb: 2 }}>
                  {content.equipmentHeading}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, mb: 4 }}>
                  {content.equipmentItems.map((item, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                      <CheckCircle2 size={18} color="#1E5FA6" style={{ marginTop: 3, flexShrink: 0 }} />
                      <Typography sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{item}</Typography>
                    </Box>
                  ))}
                </Box>

                <Typography variant="h2" sx={{ fontSize: { xs: '1.25rem', md: '1.45rem' }, fontWeight: 700, color: 'text.primary', mb: 1.5 }}>
                  {content.coordinationHeading}
                </Typography>
                {content.coordinationParagraphs.map((paragraph, idx) => (
                  <Typography key={idx} sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2 }}>
                    {paragraph}
                  </Typography>
                ))}

                <Box sx={{ p: 2.5, bgcolor: '#F8FAFC', borderRadius: 1, border: '1px solid', borderColor: 'divider', my: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main', fontWeight: 700, mb: 1 }}>
                    <ShieldCheck size={18} />
                    <Typography sx={{ fontWeight: 700 }}>Condition &amp; Quotation Policy</Typography>
                  </Box>
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem', lineHeight: 1.7 }}>
                    {SITE_CONFIG.warrantyStatement}
                  </Typography>
                </Box>

                <Typography variant="h2" sx={{ fontSize: { xs: '1.25rem', md: '1.45rem' }, fontWeight: 700, color: 'text.primary', mb: 2 }}>
                  Frequently Asked Questions
                </Typography>
                {content.faqs.map((faq, idx) => (
                  <Accordion
                    key={idx}
                    disableGutters
                    elevation={0}
                    sx={{ border: '1px solid', borderColor: 'divider', mb: 1.5, '&:before': { display: 'none' } }}
                  >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography component="h3" sx={{ fontWeight: 700, fontSize: '0.96rem', color: 'text.primary' }}>
                        {faq.question}
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ pt: 0 }}>
                      <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{faq.answer}</Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ bgcolor: '#0A192F', color: 'common.white', p: 4, borderRadius: 1.5, mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, color: 'common.white' }}>
                  Send {content.portName} Inquiry
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.92rem', lineHeight: 1.7, mb: 2 }}>
                  Share these details so we can confirm availability, condition, and dispatch options faster:
                </Typography>
                <Box component="ul" sx={{ m: 0, mb: 3, pl: 2.5, color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem', '& li': { mb: 0.75 } }}>
                  {content.inquiryChecklist.map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </Box>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={handleQuoteClick}
                  sx={{ fontWeight: 700, mb: 1.5 }}
                >
                  Request Price / Service
                </Button>
                <Button
                  component="a"
                  href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
                  data-analytics-tracked="true"
                  onClick={() =>
                    trackContactClick('phone', {
                      location: `port_page_${content.slug}`,
                      link_url: `tel:${SITE_CONFIG.primaryPhoneRaw}`,
                      link_text: SITE_CONFIG.primaryPhone,
                      product_name: `Port Inquiry - ${content.portName}`,
                    })
                  }
                  variant="outlined"
                  fullWidth
                  startIcon={<Phone size={16} />}
                  sx={{ color: 'common.white', borderColor: 'rgba(255,255,255,0.35)', fontWeight: 700, mb: 1.5 }}
                >
                  {SITE_CONFIG.primaryPhone}
                </Button>
                <Button
                  component="a"
                  href={`mailto:${SITE_CONFIG.primaryEmail}?subject=${encodeURIComponent(`Port Inquiry: ${content.portName}`)}`}
                  data-analytics-tracked="true"
                  onClick={() =>
                    trackContactClick('email', {
                      location: `port_page_${content.slug}`,
                      link_url: `mailto:${SITE_CONFIG.primaryEmail}`,
                      link_text: SITE_CONFIG.primaryEmail,
                      product_name: `Port Inquiry - ${content.portName}`,
                    })
                  }
                  variant="text"
                  fullWidth
                  startIcon={<Mail size={16} />}
                  sx={{ color: '#93C5FD', fontWeight: 700 }}
                >
                  {SITE_CONFIG.primaryEmail}
                </Button>
              </Box>

              <Box sx={{ bgcolor: 'common.white', p: 3, borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, color: 'text.primary' }}>
                  Related Pages
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                  {content.relatedLinks.map((link) => (
                    <Link key={link.href} href={link.href} passHref>
                      <Box
                        component="a"
                        sx={{
                          color: 'primary.main',
                          textDecoration: 'none',
                          fontWeight: 600,
                          fontSize: '0.92rem',
                          '&:hover': { textDecoration: 'underline' },
                        }}
                      >
                        {link.label} →
                      </Box>
                    </Link>
                  ))}
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <InquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        source={`Port Page - ${content.portName}`}
        itemName={`Marine Electronics Supply & Service (${content.portName})`}
        itemLabel="Port / Requirement (Auto-saved)"
        defaultMessage={`I need marine electronics pricing or service support for a vessel calling at ${content.portName}.`}
      />
    </>
  )
}

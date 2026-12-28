import React, { useState } from 'react'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'

import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/seo/structured-data'
import { InquiryModal } from '@/components/common/inquiry-modal'
import { SITE_CONFIG } from '@/lib/site-config'
import { PARTS_PAGES } from '@/data/parts-pages'
import { trackContactClick, trackProductEnquiryClick } from '@/lib/analytics'

const EQUIPMENT_GROUPS = [
  {
    label: 'NAVTEX receivers',
    desc: 'Complete units, displays and related parts.',
    href: '/products/navigation/navtex',
    guideLabel: 'NX-700 vs SNX-300 vs NCR-333',
    guideHref: '/blog/used-navtex-receiver-comparison',
  },
  {
    label: 'AIS',
    desc: 'Transponders, display units and junction boxes.',
    href: '/products/navigation/ais',
    guideLabel: 'Class A AIS buying guide',
    guideHref: '/blog/class-a-ais-guide',
  },
  {
    label: 'Radar',
    desc: 'Display units and spare parts.',
    href: '/products/navigation/marine-radar',
    guideLabel: 'How to buy used marine radar',
    guideHref: '/blog/how-to-buy-used-marine-radar',
  },
  {
    label: 'GPS and DGPS',
    desc: 'Receivers, displays and antennas.',
    href: '/products/navigation/gps',
    guideLabel: 'GPS vs DGPS guide',
    guideHref: '/blog/gps-vs-dgps',
  },
  {
    label: 'Compasses',
    desc: 'Magnetic, GPS and gyro compass equipment.',
    href: '/products/navigation/magnetic-compass',
    guideLabel: 'How to check a compass before buying',
    guideHref: '/blog/marine-magnetic-compass-guide',
  },
  {
    label: 'Gyro compasses',
    desc: 'Master units, repeaters and heading spares.',
    href: '/products/navigation/gyro-compass',
    guideLabel: 'Gyro compass troubleshooting steps',
    guideHref: '/blog/gyro-compass-troubleshooting',
  },
  {
    label: 'Echo sounders',
    desc: 'Display units and related parts.',
    href: '/products/navigation/echo-sounders',
    guideLabel: 'Navigation buyer checklist',
    guideHref: '/blog/used-marine-navigation-equipment-checklist',
  },
]

const BRAND_LINKS = [
  { name: 'Furuno', href: '/brands/furuno' },
  { name: 'JRC', href: '/brands/jrc' },
  { name: 'Samyung', href: '/brands/samyung' },
  { name: 'Koden', href: '/brands/koden' },
  { name: 'NSR', href: '/brands/nsr' },
  { name: 'Goldsea', href: '/brands/goldsea' },
]

const INDIAN_PORTS = [
  { name: 'Mundra' },
  { name: 'Kandla', href: '/marine-electronics-kandla' },
  { name: 'Sikka', href: '/marine-navcom-supplier-sikka' },
  { name: 'Hazira', href: '/marine-electronics-hazira' },
  { name: 'Mumbai' },
  { name: 'Nhava Sheva' },
  { name: 'Mormugao' },
  { name: 'New Mangalore' },
  { name: 'Kochi' },
  { name: 'Tuticorin' },
  { name: 'Chennai' },
  { name: 'Ennore' },
  { name: 'Visakhapatnam' },
  { name: 'Paradip' },
  { name: 'Haldia' },
]

const PILLAR_FAQS = [
  {
    question: 'Do you supply used marine navigation equipment?',
    answer:
      'Yes, ask us about used equipment. We will tell you its condition before you order. Used equipment carries a 3-month warranty, and new equipment carries a 6-month warranty.',
  },
  {
    question: 'Can you find a part for an older model?',
    answer:
      'Send us the model and part number. We will check whether it is available.',
  },
  {
    question: 'Which ports do you deliver to?',
    answer:
      'We serve all ports in India, including Mundra, Kandla, Sikka, Hazira, Mumbai, Nhava Sheva, Mormugao, New Mangalore, Kochi, Tuticorin, Chennai, Ennore, Visakhapatnam, Paradip, and Haldia.',
  },
  {
    question: 'What warranty do you offer on used and new equipment?',
    answer:
      'Aarfa Marine provides 3 months warranty on used equipment and 6 months warranty on new equipment. Specific condition notes and quotation terms are confirmed in writing before dispatch.',
  },
]

const MarineNavigationSupplierPage: NextPageWithLayout = () => {
  const [modalOpen, setModalOpen] = useState(false)

  const handleQuoteClick = (): void => {
    trackProductEnquiryClick({
      location: 'pillar_navigation_supplier',
      link_text: 'Request a Quote',
      product_name: 'Marine Navigation Equipment & Parts Supply',
      product_category: 'Navigation Pillar',
    })
    setModalOpen(true)
  }

  return (
    <>
      <SEO
        title="Marine Navigation Equipment Supplier India | Aarfa Marine"
        description="Aarfa Marine supplies marine navigation equipment and spare parts to vessels at Indian ports. Send your model or part number for a quote."
        canonicalUrl="/marine-navigation-equipment-supplier"
        ogImage="/images/marine-bridge.jpg"
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: 'Marine Navigation Equipment Supplier', url: '/marine-navigation-equipment-supplier' },
        ]}
      />
      <FAQStructuredData faqs={PILLAR_FAQS} />

      <PageHero
        title="Marine Navigation Equipment and Parts Supplier in India"
        subtitle="Your marine navigation supplier for all Indian ports. Send the maker, model, or part number with your port and arrival date."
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
              <Link href="/products" passHref>
                <Box component="a" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                  Products
                </Box>
              </Link>
              <Typography sx={{ color: 'text.primary', fontWeight: 600 }}>
                Marine Navigation Supplier India
              </Typography>
            </Breadcrumbs>
          </Box>

          <Grid container spacing={5}>
            <Grid item xs={12} md={8}>
              <Box sx={{ bgcolor: 'common.white', p: { xs: 3, md: 5 }, borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h2" sx={{ fontSize: { xs: '1.45rem', md: '1.9rem' }, fontWeight: 800, color: 'primary.main', mb: 2 }}>
                  Your marine navigation parts supplier for all Indian ports
                </Typography>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, mb: 4 }}>
                  Aarfa Marine is a marine navigation parts supplier serving all ports in India. We help ship owners, ship managers and marine service teams find used and reconditioned marine navigation parts in India and spare assemblies worldwide. Send us the maker, model or part number, and tell us your vessel&apos;s port and arrival date.
                </Typography>

                {/* Equipment Categories + Linked Cluster Guides */}
                <Typography variant="h2" sx={{ fontSize: { xs: '1.3rem', md: '1.55rem' }, fontWeight: 700, color: 'text.primary', mb: 2 }}>
                  Equipment and parts we handle
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  {EQUIPMENT_GROUPS.map((group) => (
                    <Grid item xs={12} sm={6} key={group.href}>
                      <Box
                        sx={{
                          p: 2,
                          height: '100%',
                          bgcolor: '#F8FAFC',
                          border: '1px solid',
                          borderColor: 'divider',
                          borderRadius: 1.5,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          gap: 1,
                        }}
                      >
                        <Box>
                          <Link href={group.href} passHref>
                            <Box
                              component="a"
                              sx={{
                                fontWeight: 800,
                                color: 'primary.main',
                                fontSize: '0.98rem',
                                textDecoration: 'none',
                                '&:hover': { textDecoration: 'underline' },
                              }}
                            >
                              {group.label} →
                            </Box>
                          </Link>
                          <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem', mt: 0.5, lineHeight: 1.55 }}>
                            {group.desc}
                          </Typography>
                        </Box>
                        <Link href={group.guideHref} passHref>
                          <Box
                            component="a"
                            sx={{
                              color: 'text.secondary',
                              fontSize: '0.78rem',
                              fontWeight: 600,
                              textDecoration: 'none',
                              '&:hover': { color: 'primary.main', textDecoration: 'underline' },
                            }}
                          >
                            Guide: {group.guideLabel}
                          </Box>
                        </Link>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2 }}>
                  Brands you may be looking for include{' '}
                  {BRAND_LINKS.map((brand, idx) => (
                    <React.Fragment key={brand.href}>
                      <Link href={brand.href} passHref>
                        <Box
                          component="a"
                          sx={{ color: 'primary.main', fontWeight: 700, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                        >
                          {brand.name}
                        </Box>
                      </Link>
                      {idx < BRAND_LINKS.length - 2 ? ', ' : idx === BRAND_LINKS.length - 2 ? ' and ' : '.'}
                    </React.Fragment>
                  ))}{' '}
                  Ask us about current availability.
                </Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                  <Link href="/products/navigation" passHref>
                    <Button component="a" variant="outlined" size="small" sx={{ fontWeight: 700 }}>
                      Browse All Navigation Equipment
                    </Button>
                  </Link>
                  <Link href="/products/navigation/satellite-compass" passHref>
                    <Button component="a" variant="outlined" size="small" sx={{ fontWeight: 600 }}>
                      Satellite Compasses
                    </Button>
                  </Link>
                  <Link href="/blog/marine-navigation-supplier-indian-ports" passHref>
                    <Button component="a" variant="text" size="small" sx={{ fontWeight: 700 }}>
                      Indian Ports Supply Guide →
                    </Button>
                  </Link>
                </Box>

                {/* 10 Specialist Marine Navigation Parts Pages */}
                <Box sx={{ p: 2.5, mb: 4, bgcolor: '#F8FAFC', borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="h2" sx={{ fontSize: '1.15rem', fontWeight: 800, color: 'primary.main', mb: 1.25 }}>
                    Specialist Marine Navigation &amp; Communication Parts Guides
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {PARTS_PAGES.map((part) => (
                      <Link key={part.slug} href={`/parts/${part.slug}`} passHref>
                        <Chip
                          component="a"
                          clickable
                          label={part.title}
                          size="small"
                          variant="outlined"
                          color="primary"
                          sx={{ fontWeight: 600 }}
                        />
                      </Link>
                    ))}
                  </Box>
                </Box>

                {/* Ports We Serve */}
                <Typography variant="h2" sx={{ fontSize: { xs: '1.3rem', md: '1.55rem' }, fontWeight: 700, color: 'text.primary', mb: 1.5 }}>
                  Ports we serve
                </Typography>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2 }}>
                  We serve all ports in India, including Mundra, Kandla, Sikka, Hazira, Mumbai, Nhava Sheva, Mormugao, New Mangalore, Kochi, Tuticorin, Chennai, Ennore, Visakhapatnam, Paradip and Haldia.
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                  {INDIAN_PORTS.map((port) =>
                    port.href ? (
                      <Link key={port.name} href={port.href} passHref>
                        <Chip
                          component="a"
                          clickable
                          icon={<MapPin size={13} />}
                          label={port.name}
                          size="small"
                          color="primary"
                          variant="outlined"
                          sx={{ fontWeight: 700 }}
                        />
                      </Link>
                    ) : (
                      <Chip key={port.name} label={port.name} size="small" sx={{ fontWeight: 600, bgcolor: '#F8FAFC' }} />
                    )
                  )}
                </Box>

                {/* How to Order */}
                <Typography variant="h2" sx={{ fontSize: { xs: '1.3rem', md: '1.55rem' }, fontWeight: 700, color: 'text.primary', mb: 1.5 }}>
                  How to order
                </Typography>
                <Box component="ol" sx={{ pl: 3, m: 0, mb: 4, color: 'text.secondary', '& li': { mb: 1, lineHeight: 1.75 } }}>
                  <li>Send the maker, model and part number. A photo of the nameplate helps.</li>
                  <li>Tell us the port and the date the vessel arrives.</li>
                  <li>We confirm availability, condition and price.</li>
                  <li>We agree delivery with you.</li>
                </Box>

                {/* Why Buyers Contact Aarfa Marine + Confirmed Warranty */}
                <Box sx={{ p: 3, bgcolor: '#F8FAFC', borderRadius: 1.5, border: '1px solid', borderColor: 'divider', mb: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main', fontWeight: 800, mb: 1.5 }}>
                    <ShieldCheck size={20} />
                    <Typography variant="h2" sx={{ fontSize: '1.2rem', fontWeight: 800, color: 'primary.main' }}>
                      Why buyers contact Aarfa Marine
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                    {[
                      `Operating from Bhavnagar, Gujarat (near Alang Shipbreaking Yard) since ${SITE_CONFIG.foundingYear}.`,
                      'Warranty: 3 months on used equipment and 6 months on new equipment.',
                      'Condition notes, available unit photos, and quotation terms are confirmed in writing before order confirmation.',
                      'Single-item spares as well as complete sets quoted for vessels calling at Indian ports and worldwide.',
                    ].map((point) => (
                      <Box key={point} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                        <CheckCircle2 size={17} color="#1E5FA6" style={{ marginTop: 3, flexShrink: 0 }} />
                        <Typography sx={{ color: 'text.secondary', fontSize: '0.94rem', lineHeight: 1.65 }}>{point}</Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>

                {/* Common Questions */}
                <Typography variant="h2" sx={{ fontSize: { xs: '1.3rem', md: '1.55rem' }, fontWeight: 700, color: 'text.primary', mb: 2 }}>
                  Common questions
                </Typography>
                {PILLAR_FAQS.map((faq, idx) => (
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

            {/* Sidebar Request a Quote Card */}
            <Grid item xs={12} md={4}>
              <Box sx={{ bgcolor: '#0A192F', color: 'common.white', p: 4, borderRadius: 1.5, position: { md: 'sticky' }, top: 120 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, color: 'common.white' }}>
                  Request a quote
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.92rem', lineHeight: 1.7, mb: 2.5 }}>
                  Send your requirement through our Contact page, or use the direct buttons below.
                </Typography>
                <Box sx={{ p: 2, mb: 3, bgcolor: 'rgba(255,255,255,0.06)', borderRadius: 1, border: '1px solid rgba(255,255,255,0.12)' }}>
                  <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: '#93C5FD', mb: 0.5 }}>
                    Warranty Terms
                  </Typography>
                  <Typography sx={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.88)', lineHeight: 1.55 }}>
                    3 months warranty on used equipment · 6 months warranty on new equipment.
                  </Typography>
                </Box>
                <Button variant="contained" fullWidth size="large" onClick={handleQuoteClick} sx={{ fontWeight: 700, mb: 1.5 }}>
                  Request a Quote
                </Button>
                <Link href="/contact" passHref>
                  <Button component="a" variant="outlined" fullWidth sx={{ color: 'common.white', borderColor: 'rgba(255,255,255,0.35)', fontWeight: 700, mb: 1.5 }}>
                    Open Contact Page
                  </Button>
                </Link>
                <Button
                  component="a"
                  href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
                  data-analytics-tracked="true"
                  onClick={() =>
                    trackContactClick('phone', {
                      location: 'pillar_navigation_supplier',
                      link_url: `tel:${SITE_CONFIG.primaryPhoneRaw}`,
                      link_text: SITE_CONFIG.primaryPhone,
                    })
                  }
                  variant="text"
                  fullWidth
                  startIcon={<Phone size={16} />}
                  sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 700, mb: 0.5 }}
                >
                  {SITE_CONFIG.primaryPhone} (Phone &amp; WhatsApp)
                </Button>
                <Button
                  component="a"
                  href={`mailto:${SITE_CONFIG.primaryEmail}`}
                  data-analytics-tracked="true"
                  onClick={() =>
                    trackContactClick('email', {
                      location: 'pillar_navigation_supplier',
                      link_url: `mailto:${SITE_CONFIG.primaryEmail}`,
                      link_text: SITE_CONFIG.primaryEmail,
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
            </Grid>
          </Grid>
        </Container>
      </Box>

      <InquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        source="Navigation Supplier Pillar Page"
        itemName="Marine Navigation Equipment & Parts"
        itemLabel="Requirement (Auto-saved)"
        defaultMessage="Please share availability, condition, warranty, and quotation for marine navigation equipment."
      />
    </>
  )
}

MarineNavigationSupplierPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default MarineNavigationSupplierPage

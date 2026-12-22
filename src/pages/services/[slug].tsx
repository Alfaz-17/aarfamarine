import React, { useState } from 'react'
import { GetStaticPaths, GetStaticProps } from 'next'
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
import { CheckCircle2, ShieldCheck } from 'lucide-react'

import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/seo/structured-data'
import { InquiryModal } from '@/components/common/inquiry-modal'
import connectToDatabase from '@/lib/db'
import { Service } from '@/lib/models'
import { getServiceSEOProfile } from '@/data/services-seo'
import { SITE_CONFIG, toSlug } from '@/lib/site-config'
import { trackContactClick, trackProductEnquiryClick } from '@/lib/analytics'

interface ServiceDetailProps {
  service: any
  otherServices: any[]
}

const ServiceDetailPage: NextPageWithLayout<ServiceDetailProps> = ({ service, otherServices }) => {
  const [modalOpen, setModalOpen] = useState(false)
  const cleanName = service.name.trim()
  const slug = toSlug(cleanName)
  const profile = getServiceSEOProfile(slug)

  return (
    <>
      <SEO
        title={`${cleanName} Installation, Testing & Commissioning`}
        description={`Professional on-board ${cleanName} installation, troubleshooting, calibration, and tested spares supply by Aarfa Marine engineers in Bhavnagar & Gujarat ports.`}
        canonicalUrl={`/services/${slug}`}
        ogImage={service.img || '/images/marine-radio.jpg'}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: `${cleanName} Service`, url: `/services/${slug}` },
        ]}
      />
      <FAQStructuredData faqs={profile.faqs} />

      <PageHero
        title={`${cleanName} Installation & Commissioning`}
        subtitle={service.dec}
        image={service.img || '/images/marine-radio.jpg'}
        compact
        headingComponent="div"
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
              <Typography sx={{ color: 'text.primary', fontWeight: 600 }}>{cleanName}</Typography>
            </Breadcrumbs>
          </Box>

          <Grid container spacing={5}>
            <Grid item xs={12} md={8}>
              <Box sx={{ bgcolor: 'common.white', p: { xs: 3, md: 5 }, borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h1" sx={{ fontSize: { xs: '1.7rem', md: '2.2rem' }, fontWeight: 800, color: 'primary.main', mb: 2 }}>
                  Marine {cleanName} Installation, Repair &amp; Spares Support
                </Typography>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 3 }}>
                  {service.dec} Operating from Bhavnagar beside Alang Shipbreaking Yard, Aarfa Marine engineers deliver rapid on-board diagnostics, tested replacement spares, and full commissioning for commercial vessels across Gujarat ports and remote technical support worldwide.
                </Typography>

                <Typography variant="h2" sx={{ fontSize: '1.3rem', fontWeight: 700, mb: 2 }}>
                  Scope of Engineering Work
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 4 }}>
                  {profile.scope.map((item, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                      <CheckCircle2 size={18} color="#1E5FA6" style={{ marginTop: 3, flexShrink: 0 }} />
                      <Typography sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{item}</Typography>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ p: 2.5, bgcolor: '#F8FAFC', borderRadius: 1, border: '1px solid', borderColor: 'divider', mb: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main', fontWeight: 700, mb: 0.75 }}>
                    <ShieldCheck size={18} />
                    <Typography sx={{ fontWeight: 700 }}>Compliance &amp; Testing Standard</Typography>
                  </Box>
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem' }}>{profile.compliance}</Typography>
                </Box>

                <Typography variant="h2" sx={{ fontSize: '1.3rem', fontWeight: 700, mb: 2 }}>
                  Service FAQs
                </Typography>
                {profile.faqs.map((faq, idx) => (
                  <Accordion key={idx} disableGutters elevation={0} sx={{ border: '1px solid', borderColor: 'divider', mb: 1.5, '&:before': { display: 'none' } }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography component="h3" sx={{ fontWeight: 700, fontSize: '0.96rem' }}>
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
                  Book {cleanName} Engineer
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.92rem', lineHeight: 1.7, mb: 3 }}>
                  Need urgent attendance at Alang, Bhavnagar, Pipavav, Hazira, Kandla, Mundra, or Mumbai? Send vessel ETA and fault details.
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={() => {
                    trackProductEnquiryClick({
                      location: 'service_detail_cta',
                      link_text: 'Request Engineer Dispatch',
                      product_name: `${cleanName} Installation & Commissioning`,
                      product_category: 'Marine Services',
                    })
                    setModalOpen(true)
                  }}
                  sx={{ fontWeight: 700, mb: 1.5 }}
                >
                  Request Engineer Dispatch
                </Button>
                <Button
                  component="a"
                  href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
                  data-analytics-tracked="true"
                  onClick={() =>
                    trackContactClick('phone', {
                      location: 'service_detail_cta',
                      link_url: `tel:${SITE_CONFIG.primaryPhoneRaw}`,
                      link_text: `Call ${SITE_CONFIG.primaryPhone}`,
                      product_name: `${cleanName} Installation & Commissioning`,
                      product_category: 'Marine Services',
                    })
                  }
                  variant="outlined"
                  fullWidth
                  sx={{ color: 'common.white', borderColor: 'rgba(255,255,255,0.3)', fontWeight: 700 }}
                >
                  Call {SITE_CONFIG.primaryPhone}
                </Button>
              </Box>

              {otherServices.length > 0 && (
                <Box sx={{ bgcolor: 'common.white', p: 3, borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Other Marine Services
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {otherServices.map((s) => (
                      <Link key={s._id} href={`/services/${toSlug(s.name)}`} passHref>
                        <Box component="a" sx={{ color: 'text.secondary', textDecoration: 'none', fontSize: '0.92rem', py: 0.5, '&:hover': { color: 'primary.main' } }}>
                          {s.name.trim()} Installation &amp; Repair →
                        </Box>
                      </Link>
                    ))}
                  </Box>
                </Box>
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>

      <InquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        source={`Service Page: ${cleanName}`}
        itemName={`${cleanName} Installation & Commissioning`}
        itemLabel="Service Name (Auto-saved)"
        title={`Book ${cleanName} Service`}
        defaultMessage={`I need installation/service support for ${cleanName}.`}
      />
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    await connectToDatabase()
    const services = await Service.find({}).select('name').lean()
    return {
      paths: services.map((s: any) => ({ params: { slug: toSlug(s.name) } })),
      fallback: 'blocking',
    }
  } catch {
    return { paths: [], fallback: 'blocking' }
  }
}

export const getStaticProps: GetStaticProps = async (context) => {
  try {
    await connectToDatabase()
    const { slug } = context.params as { slug: string }
    const allServices = await Service.find({}).lean()
    const matched = allServices.find((s: any) => toSlug(s.name) === slug.toLowerCase())

    if (!matched) return { notFound: true }

    const otherServices = allServices.filter((s: any) => s._id.toString() !== matched._id.toString()).slice(0, 8)
    return {
      props: {
        service: JSON.parse(JSON.stringify(matched)),
        otherServices: JSON.parse(JSON.stringify(otherServices)),
      },
      revalidate: 86400,
    }
  } catch {
    return { notFound: true }
  }
}

ServiceDetailPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default ServiceDetailPage

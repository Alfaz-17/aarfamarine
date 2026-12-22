import React, { useState } from 'react'
import { GetStaticProps } from 'next'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Button from '@mui/material/Button'
import dynamic from 'next/dynamic'

import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData } from '@/components/seo/structured-data'
import { CtaBand, KeyFacts, CustomerReviews } from '@/components/home'
import { InquiryModal } from '@/components/common/inquiry-modal'
import connectToDatabase from '@/lib/db'
import { Service } from '@/lib/models'
import { toSlug } from '@/lib/site-config'
import { trackProductEnquiryClick } from '@/lib/analytics'

const PageHero = dynamic(() => import('@/components/page-hero'))

interface ServicesProps {
  services: any[]
}

const ServicesIndexPage: NextPageWithLayout<ServicesProps> = ({ services }) => {
  const [selectedServiceName, setSelectedServiceName] = useState('')
  const [inquiryMessage, setInquiryMessage] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleServiceQuote = (e: React.MouseEvent, serviceName: string) => {
    e.preventDefault()
    e.stopPropagation()
    const fullName = `${serviceName} Installation & Service`
    trackProductEnquiryClick({
      location: 'services_list_card',
      link_text: 'Book Engineer',
      product_name: fullName,
      product_category: 'Marine Services',
    })
    setSelectedServiceName(fullName)
    setInquiryMessage(`I am inquiring about ${serviceName} installation and commissioning service.`)
    setIsModalOpen(true)
  }

  return (
    <>
      <SEO
        title="Marine Electronics Installation & Commissioning Services"
        description="On-board marine radar installation, ECDIS commissioning, gyro compass calibration, AIS, VDR, and automation repair by Aarfa Marine engineers in Bhavnagar & worldwide."
        canonicalUrl="/services"
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
        ]}
      />

      <PageHero
        title="Marine Installation & Commissioning Services"
        subtitle="Supply, on-board installation, troubleshooting, and testing of maritime navigation and communication systems."
        image="/images/marine-radio.jpg"
        headingComponent="div"
      />

      {/* Dynamic Services Grid */}
      <Box sx={{ py: { xs: 8, md: 11 }, backgroundColor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '1.9rem', md: '2.75rem' },
                fontWeight: 800,
                color: 'text.primary',
                position: 'relative',
                display: 'inline-block',
              }}
            >
              Comprehensive Service{' '}
              <Box component="span" sx={{ position: 'relative', display: 'inline-block', pb: { xs: 2, md: 3 } }}>
                Coverage
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: '0px',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(-2deg)',
                    '& img': { width: { xs: 80, md: 120 }, opacity: 0.9 },
                    zIndex: -1,
                  }}
                >
                  <img src="/images/headline-curve.svg" alt="Headline curve" />
                </Box>
              </Box>
            </Typography>
            <Typography sx={{ color: 'text.secondary', maxWidth: 700, mx: 'auto', mt: 1.5 }}>
              Select any marine system below to view scope of work, SOLAS compliance checks, or request an engineer dispatch.
            </Typography>
          </Box>

          <Grid container spacing={{ xs: 2, sm: 4 }}>
            {services && services.length > 0 ? (
              services.map((service, index) => {
                const serviceSlug = toSlug(service.name)
                return (
                  <Grid item xs={6} sm={6} md={4} key={service._id || index}>
                    <Link href={`/services/${serviceSlug}`} passHref>
                      <Card
                        component="a"
                        sx={{
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          textDecoration: 'none',
                          boxShadow: '0 8px 20px rgba(10,25,47,0.07)',
                          transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                          border: '1px solid',
                          borderColor: 'divider',
                          overflow: 'hidden',
                          '&:hover': {
                            transform: 'translateY(-6px)',
                            bgcolor: 'primary.main',
                            borderColor: 'primary.main',
                            boxShadow: '0 20px 40px rgba(10,25,47,0.2)',
                            '& .service-img': { transform: 'scale(1.08)' },
                            '& .service-title': { color: 'common.white' },
                            '& .service-desc': { color: 'rgba(255,255,255,0.8)' },
                            '& .service-cta': { color: '#93C5FD' },
                          },
                        }}
                      >
                        <Box sx={{ overflow: 'hidden', height: { xs: 120, sm: 200 } }}>
                          <CardMedia
                            className="service-img"
                            component="img"
                            sx={{
                              height: '100%',
                              transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                            }}
                            image={service.img || '/images/marine-radio.jpg'}
                            alt={`${service.name.trim()} Installation and Repair Service`}
                          />
                        </Box>
                        <CardContent sx={{ flexGrow: 1, p: { xs: 1.5, sm: 3 }, display: 'flex', flexDirection: 'column' }}>
                          <Typography
                            className="service-title"
                            variant="h5"
                            component="h2"
                            sx={{ fontWeight: 700, mb: 1, color: 'text.primary', fontSize: { xs: '1.05rem', sm: '1.35rem' }, transition: 'color 0.3s ease' }}
                          >
                            {service.name.trim()} Installation &amp; Service
                          </Typography>
                          <Typography
                            className="service-desc"
                            sx={{ color: 'text.secondary', fontSize: { xs: '0.78rem', sm: '0.92rem' }, lineHeight: 1.6, flexGrow: 1, mb: 2, transition: 'color 0.3s ease' }}
                          >
                            {service.dec}
                          </Typography>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                            <Typography className="service-cta" sx={{ fontWeight: 700, fontSize: '0.85rem', color: 'primary.main' }}>
                              Service Scope →
                            </Typography>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={(e) => handleServiceQuote(e, service.name.trim())}
                              sx={{ fontSize: '0.72rem', fontWeight: 700, bgcolor: 'common.white' }}
                            >
                              Book Engineer
                            </Button>
                          </Box>
                        </CardContent>
                      </Card>
                    </Link>
                  </Grid>
                )
              })
            ) : (
              <Box sx={{ width: '100%', textAlign: 'center', py: 8 }}>
                <Typography variant="h6" sx={{ color: 'text.secondary' }}>
                  No services available in the database.
                </Typography>
              </Box>
            )}
          </Grid>
        </Container>
      </Box>

      <InquiryModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        source="Services Page"
        itemName={selectedServiceName || 'Marine Electronics Service'}
        itemLabel="Service Name (Auto-saved)"
        defaultMessage={inquiryMessage}
      />

      <KeyFacts />
      <CustomerReviews />
      <CtaBand tone="dark" />
    </>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    await connectToDatabase()
    const services = await Service.find({}).lean()
    return {
      props: {
        services: JSON.parse(JSON.stringify(services)),
      },
      revalidate: 86400,
    }
  } catch (error) {
    console.error('Error fetching services:', error)
    return {
      props: { services: [] },
      revalidate: 86400,
    }
  }
}

ServicesIndexPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default ServicesIndexPage

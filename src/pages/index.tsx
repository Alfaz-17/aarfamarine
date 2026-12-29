import React from 'react'
import dynamic from 'next/dynamic'
import { GetStaticProps } from 'next'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import connectToDatabase from '@/lib/db'
import { Product } from '@/lib/models'
import { client } from '@/lib/sanity'

import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/seo/structured-data'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { SITE_CONFIG } from '@/lib/site-config'

const DynamicHomeHero = dynamic(() => import('@/components/home/hero'))
const DynamicMainCategories = dynamic(() => import('@/components/home/main-categories'))
const DynamicStatsBand = dynamic(() => import('../components/home/stats'))
const DynamicBrandsSection = dynamic(() => import('../components/home/brands-section'))
const DynamicFeaturedProducts = dynamic(() => import('../components/home/featured-products'))
const DynamicWhatWeDo = dynamic(() => import('../components/home/what-we-do'))
const DynamicCustomerReviews = dynamic(() => import('../components/home/customer-reviews'))
const DynamicCtaBand = dynamic(() => import('../components/home/cta-band'))

const HOME_FAQS = [
  {
    question: 'Where does Aarfa Marine source its used and reconditioned marine electronics?',
    answer:
      'Aarfa Marine is based in Bhavnagar, Gujarat, India and sources used and reconditioned marine navigation, communication, and automation equipment from the nearby Alang shipyard.',
  },
  {
    question: 'How can I check condition and testing details before ordering?',
    answer:
      'Request a quote with the model or part number you need. Our team in Bhavnagar confirms physical condition, available photos, inspection details, and warranty or return terms in writing on your quotation.',
  },
  {
    question: 'Which types of marine navigation and automation equipment do you supply?',
    answer:
      'We supply marine radars, ECDIS, gyro compasses, satellite compasses, GPS navigators, AIS transponders, autopilots, VDR/SVDR, echo sounders, speed logs, GMDSS communication units, and engine-room automation spares.',
  },
  {
    question: 'Which marine electronics brands are available in your catalog?',
    answer:
      'Our catalog covers brands including Furuno, JRC, Sailor, Raytheon Anschutz, Kongsberg, Sperry Marine, Koden, Tokyo Keiki, Simrad, Garmin, Samyung, and Kelvin Hughes.',
  },
]

interface HomeProps {
  featuredProducts: any[]
  brands: any[]
  homePageData: any
}

const Home: NextPageWithLayout<HomeProps> = ({ featuredProducts, brands, homePageData }) => {
  return (
    <>
      <SEO
        title="Used Marine Navigation Equipment Supplier"
        description="Used and reconditioned radar, GPS, AIS, gyro and automation spares from Bhavnagar near Alang, India. Send your model number for a quote."
        canonicalUrl="/"
      />
      <BreadcrumbStructuredData items={[{ name: 'Home', url: '/' }]} />
      <FAQStructuredData faqs={HOME_FAQS} />
      <DynamicHomeHero data={homePageData} />
      <DynamicMainCategories />
      <DynamicWhatWeDo data={homePageData} />
      <DynamicFeaturedProducts products={featuredProducts} />
      <DynamicStatsBand data={homePageData} />
      <DynamicBrandsSection brands={brands} />
      <DynamicCustomerReviews />

      {/* Alang Sourcing, Testing Guarantee & AEO Buyer FAQ */}
      <Box component="section" sx={{ py: { xs: 6, md: 9 }, bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Grid container spacing={5} alignItems="flex-start">
            <Grid item xs={12} md={5}>
              <Typography variant="caption" sx={{ color: 'primary.light', fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', display: 'block', mb: 1.5 }}>
                Alang Shipyard Sourcing &amp; Quality Assurance
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.2rem' }, fontWeight: 800, color: 'primary.main', mb: 2 }}>
                Used &amp; Reconditioned Marine Electronics from Alang
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 2 }}>
                Aarfa Marine supplies used and reconditioned marine electronics from Bhavnagar, Gujarat, near the Alang shipbreaking yard. Ship owners, ship managers and service teams can ask us for radar, ECDIS, gyro compass, GPS, AIS, VDR and automation spares, alongside installation and after-sales service. {SITE_CONFIG.warrantyStatement}
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 3 }}>
                <Link href="/products/navigation" passHref>
                  <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Navigation Equipment →
                  </Box>
                </Link>
                <Link href="/blog" passHref>
                  <Box component="a" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Read Technical Guides →
                  </Box>
                </Link>
              </Box>
            </Grid>
            <Grid item xs={12} md={7}>
              <Typography variant="h3" sx={{ fontSize: '1.35rem', fontWeight: 700, color: 'text.primary', mb: 2.5 }}>
                Frequently Asked Questions
              </Typography>
              {HOME_FAQS.map((faq, idx) => (
                <Accordion key={idx} disableGutters elevation={0} sx={{ border: '1px solid', borderColor: 'divider', mb: 1.5, borderRadius: '6px !important', '&:before': { display: 'none' } }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography component="h4" sx={{ fontWeight: 700, fontSize: '0.98rem', color: 'text.primary' }}>
                      {faq.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem', lineHeight: 1.7 }}>
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Box>

      <DynamicCtaBand />
    </>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    await connectToDatabase()
    
    const [products, brands, homePageData] = await Promise.all([
      Product.find({ featured: true }).populate('category').limit(10).lean(),
      import('@/lib/models').then(m => m.Brand.find({}).lean()),
      client.fetch(`*[_type == "homePage" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0]`).catch(() => null)
    ])
    
    // Properly serialize Mongoose documents for Next.js props
    const serializedProducts = JSON.parse(JSON.stringify(products))
    const serializedBrands = JSON.parse(JSON.stringify(brands))

    return {
      props: {
        featuredProducts: serializedProducts,
        brands: serializedBrands,
        homePageData: homePageData || null,
      },
      revalidate: 86400, // ISR: revalidate every 24 hours — homepage content changes infrequently
    }
  } catch (error) {
    console.error("Error fetching homepage data:", error)
    return {
      props: {
        featuredProducts: [],
        brands: [],
        homePageData: null,
      },
      revalidate: 86400,
    }
  }
}

Home.getLayout = (page) => <MainLayout>{page}</MainLayout>

export default Home

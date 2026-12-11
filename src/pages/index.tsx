import React from 'react'
import dynamic from 'next/dynamic'
import { GetStaticProps } from 'next'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import connectToDatabase from '@/lib/db'
import { Product } from '@/lib/models'
import { client } from '@/lib/sanity'

import { SEO } from '@/components/seo/SEO'
import { FAQStructuredData } from '@/components/seo/structured-data'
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
      'Aarfa Marine sources used and reconditioned navigation, communication, and automation equipment directly from vessels at the Alang Shipbreaking Yard in Bhavnagar, Gujarat, India, allowing ship owners to obtain genuine OEM spares at competitive pricing.',
  },
  {
    question: 'Are reconditioned marine radars, ECDIS, and gyro compasses tested before dispatch?',
    answer:
      'Yes. Every unit is inspected and bench-tested by our marine electronics engineers in Bhavnagar before packing. Test photos or power-up verification videos can be shared prior to dispatch, and equipment is covered by a functional startup and testing warranty.',
  },
  {
    question: 'How fast can you ship marine spare parts worldwide?',
    answer:
      'In-stock marine spares are typically packed and dispatched within 24 hours via DHL, FedEx, or air cargo to ship owners, ship managers, and port agents worldwide.',
  },
  {
    question: 'Which marine navigation and automation brands do you supply?',
    answer:
      'We supply tested spares and complete units across 25+ marine brands including Furuno, JRC, Sailor (Cobham), Raytheon Anschutz, Kongsberg, Sperry Marine, Koden, Tokyo Keiki, Simrad, Garmin, Samyung, and Kelvin Hughes.',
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
        title="Marine Navigation Equipment Supplier"
        description="Used and reconditioned marine radar, ECDIS, GPS, AIS and automation spares from Alang. Tested, worldwide delivery. Request a quote."
        canonicalUrl="/"
      />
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
                Tested Marine Electronics Ready for Global Dispatch
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 2 }}>
                {SITE_CONFIG.warrantyStatement} Whether you are replacing a legacy Furuno or JRC marine radar magnetron, sourcing a Raytheon Anschutz gyro compass repeater, or commissioning an ECDIS or GMDSS console, our Bhavnagar technical workshop verifies hardware integrity before shipping.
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

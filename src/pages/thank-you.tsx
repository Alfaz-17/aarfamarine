import React from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { CheckCircle2, MessageCircle, Phone, ArrowLeft } from 'lucide-react'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData } from '@/components/seo/structured-data'
import { SITE_CONFIG } from '@/lib/site-config'
import { trackContactClick } from '@/lib/analytics'

const ThankYouPage: NextPageWithLayout = () => {
  const router = useRouter()
  const item = typeof router.query.item === 'string' ? router.query.item : ''
  const qty = typeof router.query.qty === 'string' ? router.query.qty : ''

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    item
      ? `Hello Aarfa Marine, I just submitted a quote inquiry for ${qty ? `${qty}x ` : ''}${item}.`
      : 'Hello Aarfa Marine, I just submitted a quote inquiry on your website.'
  )}`

  return (
    <>
      <SEO
        title="Quote Request Received"
        description="Thank you for contacting Aarfa Marine. Our Bhavnagar sales engineers will reply with stock availability, photos, and shipping details."
        noindex
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Thank You', url: '/thank-you' },
        ]}
      />

      <Box sx={{ pt: { xs: 15, md: 18 }, pb: { xs: 10, md: 14 }, bgcolor: 'background.default', minHeight: '72vh' }}>
        <Container maxWidth="sm">
          <Box
            sx={{
              bgcolor: 'common.white',
              p: { xs: 3.5, sm: 5 },
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider',
              textAlign: 'center',
              boxShadow: '0 14px 40px rgba(10, 25, 47, 0.08)',
            }}
          >
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                bgcolor: '#ECFDF5',
                color: '#059669',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 2.5,
              }}
            >
              <CheckCircle2 size={34} />
            </Box>

            <Typography variant="h1" sx={{ fontSize: { xs: '1.75rem', md: '2.1rem' }, fontWeight: 800, color: 'primary.main', mb: 1.5 }}>
              Quote Request Received
            </Typography>

            <Typography sx={{ color: 'text.secondary', fontSize: '1rem', lineHeight: 1.75, mb: 3 }}>
              {item ? (
                <>
                  Thank you. Your inquiry for{' '}
                  <strong>
                    {qty ? `${qty}x ` : ''}
                    {item}
                  </strong>{' '}
                  has been saved for our Bhavnagar sales desk.
                </>
              ) : (
                'Thank you. Your marine equipment quote request has been saved for our Bhavnagar sales desk.'
              )}
            </Typography>

            <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem', mb: 4 }}>
              We will respond with unit condition details, shelf &amp; nameplate photos, and dispatch options to your port or vessel agent. For urgent sailing schedules, message us directly on WhatsApp.
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, justifyContent: 'center', mb: 3 }}>
              <Button
                component="a"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-tracked="true"
                onClick={() =>
                  trackContactClick('whatsapp', {
                    location: 'thank_you_page',
                    link_url: whatsappUrl,
                    link_text: 'Follow Up on WhatsApp',
                    product_name: item || undefined,
                  })
                }
                variant="contained"
                size="large"
                startIcon={<MessageCircle size={18} />}
                sx={{ bgcolor: '#16A34A', '&:hover': { bgcolor: '#15803D' }, fontWeight: 700 }}
              >
                Follow Up on WhatsApp
              </Button>
              <Button
                component="a"
                href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
                data-analytics-tracked="true"
                onClick={() =>
                  trackContactClick('phone', {
                    location: 'thank_you_page',
                    link_url: `tel:${SITE_CONFIG.primaryPhoneRaw}`,
                    link_text: SITE_CONFIG.primaryPhone,
                    product_name: item || undefined,
                  })
                }
                variant="outlined"
                size="large"
                startIcon={<Phone size={16} />}
                sx={{ fontWeight: 700 }}
              >
                {SITE_CONFIG.primaryPhone}
              </Button>
            </Box>

            <Link href="/products" passHref>
              <Button component="a" startIcon={<ArrowLeft size={16} />} sx={{ fontWeight: 600 }}>
                Continue Browsing Inventory
              </Button>
            </Link>
          </Box>
        </Container>
      </Box>
    </>
  )
}

ThankYouPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default ThankYouPage

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import Email from '@mui/icons-material/Email'
import Phone from '@mui/icons-material/Phone'
import LocationOn from '@mui/icons-material/LocationOn'
import Person from '@mui/icons-material/Person'
import dynamic from 'next/dynamic'
import { GetStaticProps } from 'next'

import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData } from '@/components/seo/structured-data'
import { client } from '@/lib/sanity'
import { SITE_CONFIG } from '@/lib/site-config'
import {
  trackContactClick,
  trackEvent,
  trackFormStart,
  trackFormSubmitAttempt,
  trackLeadGenerated,
} from '@/lib/analytics'

const PageHero = dynamic(() => import('@/components/page-hero'))

interface ContactProps {
  settings: any
}

const Contact: NextPageWithLayout<ContactProps> = ({ settings }) => {
  const router = useRouter()
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    port: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const formContext = {
    form_id: 'contact_page_form',
    form_source: 'contact_page',
    lead_type: 'general_contact' as const,
  }

  useEffect(() => {
    trackEvent('contact_page_view', { location: 'contact_page' }, { onceKey: 'contact_page_view:/contact' })
  }, [])

  useEffect(() => {
    if (router.isReady && router.query.message) {
      setFormState((prev) => ({ ...prev, message: router.query.message as string }))
    }
  }, [router.isReady, router.query.message])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setSubmitStatus({ type: 'error', text: 'Please fill in your name, email address, and message.' })
      return
    }

    setSubmitting(true)
    setSubmitStatus(null)
    trackFormSubmitAttempt(formContext)

    try {
      const fullMessage = formState.port.trim()
        ? `${formState.message.trim()}\n\nDelivery Port / Vessel IMO: ${formState.port.trim()}`
        : formState.message.trim()

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          phone: formState.phone.trim(),
          company: formState.company.trim(),
          message: fullMessage,
          source: 'Contact Page',
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit inquiry')
      }

      const submissionId = String(data?._id || `contact_page_form:${Date.now()}`)
      trackLeadGenerated(submissionId, formContext)
      setSubmitStatus({
        type: 'success',
        text: 'Thank you! Your inquiry has been received. Our marine sales team will reply shortly.',
      })
      setFormState({ name: '', company: '', email: '', phone: '', port: '', message: '' })
    } catch (err: any) {
      setSubmitStatus({
        type: 'error',
        text: err.message || 'Unable to submit inquiry right now. Please contact us via WhatsApp or email.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const headOfficeAddress = settings?.headOfficeAddress || SITE_CONFIG.address.multiline
  const primaryEmail = settings?.email1 || SITE_CONFIG.primaryEmail
  const primaryPhone = SITE_CONFIG.primaryPhone

  return (
    <>
      <SEO
        title="Contact Aarfa Marine | Request a Marine Equipment Quote"
        description="Send the brand, model, quantity and delivery port. WhatsApp or call +91 9081811248, or email sales@aarfamarine.com."
        canonicalUrl="/contact"
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Contact Us', url: '/contact' },
        ]}
      />

      <PageHero
        title="Contact Aarfa Marine"
        subtitle="Send your requirement by WhatsApp, phone, or email. Include the brand, model, quantity, and delivery port."
        image="/images/why-choose-us.jpg"
      />

      <Box sx={{ py: { xs: 8, md: 12 }, backgroundColor: 'background.default', color: 'text.primary' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 5, md: 8 }}>
            {/* Contact Info */}
            <Grid item xs={12} md={5}>
              <Typography variant="caption" sx={{ color: 'primary.light', fontWeight: 800, letterSpacing: 1.4, textTransform: 'uppercase', mb: 2, display: 'block' }}>
                Get In Touch
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.5rem' }, mb: 4, color: 'text.primary' }}>
                We are ready to assist your fleet.
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 6, fontSize: '1.05rem', lineHeight: 1.7 }}>
                Whether you need a tested spare part dispatched to your next port of call or on-board bridge commissioning support, our Bhavnagar engineering team is available 24/7.
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <Box sx={{ display: 'flex', gap: 3 }}>
                  <Box sx={{ bgcolor: '#1E5FA61A', p: 2, borderRadius: 1, display: 'flex', alignSelf: 'flex-start' }}>
                    <LocationOn sx={{ color: 'primary.light' }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ mb: 0.5, color: 'text.primary' }}>Head Office</Typography>
                    <Typography sx={{ color: 'text.secondary', whiteSpace: 'pre-line' }}>{headOfficeAddress}</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 3 }}>
                  <Box sx={{ bgcolor: '#1E5FA61A', p: 2, borderRadius: 1, display: 'flex', alignSelf: 'flex-start' }}>
                    <Email sx={{ color: 'primary.light' }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ mb: 0.5, color: 'text.primary' }}>Email Us</Typography>
                    <Typography component="a" href={`mailto:${primaryEmail}`} data-analytics-tracked="true" onClick={() => trackContactClick('email', { location: 'contact_page', link_url: `mailto:${primaryEmail}`, link_text: primaryEmail })} sx={{ display: 'block', color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                      {primaryEmail}
                    </Typography>
                    {SITE_CONFIG.secondaryEmails.map((em) => (
                      <Typography key={em} component="a" href={`mailto:${em}`} data-analytics-tracked="true" onClick={() => trackContactClick('email', { location: 'contact_page_secondary', link_url: `mailto:${em}`, link_text: em })} sx={{ display: 'block', color: 'text.secondary', fontSize: '0.9rem', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                        {em}
                      </Typography>
                    ))}
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 3 }}>
                  <Box sx={{ bgcolor: '#1E5FA61A', p: 2, borderRadius: 1, display: 'flex', alignSelf: 'flex-start' }}>
                    <Phone sx={{ color: 'primary.light' }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ mb: 0.5, color: 'text.primary' }}>Call Us 24/7</Typography>
                    <Typography component="a" href={`tel:${SITE_CONFIG.primaryPhoneRaw}`} data-analytics-tracked="true" onClick={() => trackContactClick('phone', { location: 'contact_page', link_url: `tel:${SITE_CONFIG.primaryPhoneRaw}`, link_text: primaryPhone })} sx={{ display: 'block', color: 'text.secondary', textDecoration: 'none', fontWeight: 600, '&:hover': { color: 'primary.main' } }}>
                      {primaryPhone} (Main Sales &amp; WhatsApp)
                    </Typography>
                    {SITE_CONFIG.secondaryPhones.map((ph) => (
                      <Typography key={ph} component="a" href={`tel:${ph.replace(/\s+/g, '')}`} data-analytics-tracked="true" onClick={() => trackContactClick('phone', { location: 'contact_page_secondary', link_url: `tel:${ph.replace(/\s+/g, '')}`, link_text: ph })} sx={{ display: 'block', color: 'text.secondary', fontSize: '0.9rem', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                        {ph}
                      </Typography>
                    ))}
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 3 }}>
                  <Box sx={{ bgcolor: '#1E5FA61A', p: 2, borderRadius: 1, display: 'flex', alignSelf: 'flex-start' }}>
                    <Person sx={{ color: 'primary.light' }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ mb: 0.5, color: 'text.primary' }}>Founder &amp; Managing Director</Typography>
                    <Typography sx={{ color: 'text.secondary', fontWeight: 600 }}>{SITE_CONFIG.founder}</Typography>
                    <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>Marine Electronics Engineer</Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* Contact Form */}
            <Grid item xs={12} md={7}>
              <Box
                component="form"
                onSubmit={handleSubmit}
                onFocus={() => trackFormStart(formContext)}
                sx={{
                  bgcolor: 'common.white',
                  border: '1px solid rgba(10,25,47,0.1)',
                  boxShadow: '0 16px 40px rgba(10,25,47,0.08)',
                  p: { xs: 3, sm: 4, md: 6 },
                  borderRadius: 1,
                }}
              >
                <Typography variant="h4" sx={{ mb: 4, color: 'text.primary' }}>
                  Send an Inquiry
                </Typography>

                {submitStatus && (
                  <Alert severity={submitStatus.type} sx={{ mb: 3 }}>
                    {submitStatus.text}
                  </Alert>
                )}

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      required
                      name="name"
                      type="text"
                      autoComplete="name"
                      label="Your Name"
                      value={formState.name}
                      onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { color: 'text.primary', '& fieldset': { borderColor: 'divider' }, '&:hover fieldset': { borderColor: 'primary.light' } } }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      name="company"
                      type="text"
                      autoComplete="organization"
                      label="Company / Vessel Name"
                      value={formState.company}
                      onChange={(e) => setFormState((prev) => ({ ...prev, company: e.target.value }))}
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { color: 'text.primary', '& fieldset': { borderColor: 'divider' }, '&:hover fieldset': { borderColor: 'primary.light' } } }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      required
                      name="email"
                      type="email"
                      autoComplete="email"
                      label="Email Address"
                      value={formState.email}
                      onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { color: 'text.primary', '& fieldset': { borderColor: 'divider' }, '&:hover fieldset': { borderColor: 'primary.light' } } }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      label="Phone / WhatsApp"
                      value={formState.phone}
                      onChange={(e) => setFormState((prev) => ({ ...prev, phone: e.target.value }))}
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { color: 'text.primary', '& fieldset': { borderColor: 'divider' }, '&:hover fieldset': { borderColor: 'primary.light' } } }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Next Port of Call / Vessel IMO (Optional)"
                      value={formState.port}
                      onChange={(e) => setFormState((prev) => ({ ...prev, port: e.target.value }))}
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { color: 'text.primary', '& fieldset': { borderColor: 'divider' }, '&:hover fieldset': { borderColor: 'primary.light' } } }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      required
                      label="Part Number, Model, or Required Spares"
                      multiline
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { color: 'text.primary', '& fieldset': { borderColor: 'divider' }, '&:hover fieldset': { borderColor: 'primary.light' } } }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      disabled={submitting}
                      variant="contained"
                      size="large"
                      fullWidth
                      sx={{
                        py: 2,
                        fontWeight: 700,
                        bgcolor: 'primary.main',
                        borderRadius: 1,
                        '&:hover': { bgcolor: 'primary.light' },
                      }}
                    >
                      {submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  )
}

Contact.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export const getStaticProps: GetStaticProps = async () => {
  try {
    const settings = await client.fetch(`*[_type == "siteSettings" && !(_id in path("drafts.**"))][0]`)
    return {
      props: {
        settings: settings || null,
      },
      revalidate: 86400,
    }
  } catch (error) {
    return {
      props: {
        settings: null,
      },
      revalidate: 86400,
    }
  }
}

export default Contact

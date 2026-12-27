import React, { useState } from 'react'
import { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { CheckCircle2, Mail, Phone, ShieldCheck } from 'lucide-react'

import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/seo/structured-data'
import { InquiryModal } from '@/components/common/inquiry-modal'
import { PARTS_PAGES, getPartsPageBySlug, type PartsPageEntry } from '@/data/parts-pages'
import { SITE_CONFIG } from '@/lib/site-config'
import { trackContactClick, trackProductEnquiryClick } from '@/lib/analytics'

interface PartsDetailPageProps {
  entry: PartsPageEntry
  siblingLinks: Array<{ slug: string; title: string }>
}

const PartsDetailPage: NextPageWithLayout<PartsDetailPageProps> = ({ entry, siblingLinks }) => {
  const [modalOpen, setModalOpen] = useState(false)

  const handleQuoteClick = (): void => {
    trackProductEnquiryClick({
      location: `parts_page_${entry.slug}`,
      link_text: 'Request Parts Quote',
      product_name: entry.title,
      product_category: entry.badge,
    })
    setModalOpen(true)
  }

  return (
    <>
      <SEO
        title={entry.seoTitle}
        description={entry.metaDescription}
        canonicalUrl={`/parts/${entry.slug}`}
        ogImage={entry.heroImage}
        keywords={[entry.primaryKeyword, 'marine navigation parts', 'marine navigation parts supplier', ...entry.brandsMentioned]}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Marine Parts', url: '/parts' },
          { name: entry.title, url: `/parts/${entry.slug}` },
        ]}
      />
      <FAQStructuredData faqs={entry.faqs} />

      <PageHero
        title={entry.title}
        subtitle={entry.metaDescription}
        image={entry.heroImage}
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
              <Link href="/parts" passHref>
                <Box component="a" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                  Marine Parts
                </Box>
              </Link>
              <Typography sx={{ color: 'text.primary', fontWeight: 600 }}>{entry.title}</Typography>
            </Breadcrumbs>
          </Box>

          <Grid container spacing={5}>
            <Grid item xs={12} md={8}>
              <Box sx={{ bgcolor: 'common.white', p: { xs: 3, md: 5 }, borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
                <Chip label={entry.badge} size="small" color="primary" sx={{ fontWeight: 700, mb: 2 }} />
                {entry.introParagraphs.map((paragraph, idx) => (
                  <Typography key={idx} sx={{ color: 'text.secondary', lineHeight: 1.85, mb: 2.25 }}>
                    {paragraph}
                  </Typography>
                ))}

                <Typography variant="h2" sx={{ fontSize: { xs: '1.25rem', md: '1.5rem' }, fontWeight: 800, color: 'primary.main', mt: 3, mb: 2 }}>
                  {entry.table.heading}
                </Typography>
                <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', mb: 4 }}>
                  <Table size="small">
                    <TableHead sx={{ bgcolor: 'grey.100' }}>
                      <TableRow>
                        {entry.table.headers.map((header) => (
                          <TableCell key={header} sx={{ fontWeight: 700 }}>
                            {header}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {entry.table.rows.map((row, rIdx) => (
                        <TableRow key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <TableCell key={cIdx} sx={{ fontWeight: cIdx === 0 ? 600 : 400, lineHeight: 1.55 }}>
                              {cell}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Typography variant="h2" sx={{ fontSize: { xs: '1.2rem', md: '1.4rem' }, fontWeight: 700, color: 'text.primary', mb: 1.5 }}>
                  {entry.checklistHeading}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, mb: 4 }}>
                  {entry.checklist.map((item) => (
                    <Box key={item} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                      <CheckCircle2 size={17} color="#1E5FA6" style={{ marginTop: 3, flexShrink: 0 }} />
                      <Typography sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{item}</Typography>
                    </Box>
                  ))}
                </Box>

                {/* Bidirectional Internal Links to Categories, Brands, Products, Guides & Pillar */}
                <Box sx={{ p: 3, bgcolor: '#F8FAFC', borderRadius: 1.5, border: '1px solid', borderColor: 'divider', mb: 4 }}>
                  <Typography variant="h2" sx={{ fontSize: '1.1rem', fontWeight: 800, color: 'primary.main', mb: 1.5 }}>
                    Matching Categories, Brands &amp; Guides
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    {entry.categoryLinks.map((lnk) => (
                      <Link key={lnk.href} href={lnk.href} passHref>
                        <Chip component="a" clickable label={lnk.label} size="small" color="primary" sx={{ fontWeight: 600 }} />
                      </Link>
                    ))}
                    {entry.brandLinks.map((lnk) => (
                      <Link key={lnk.href} href={lnk.href} passHref>
                        <Chip component="a" clickable label={lnk.label} size="small" variant="outlined" color="primary" sx={{ fontWeight: 600 }} />
                      </Link>
                    ))}
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {entry.guideLinks.map((lnk) => (
                      <Link key={lnk.href} href={lnk.href} passHref>
                        <Button component="a" size="small" variant="outlined" sx={{ fontWeight: 600 }}>
                          {lnk.label}
                        </Button>
                      </Link>
                    ))}
                    <Link href="/marine-navigation-equipment-supplier" passHref>
                      <Button component="a" size="small" variant="outlined" sx={{ fontWeight: 700 }}>
                        Navigation Parts Supplier India →
                      </Button>
                    </Link>
                  </Box>
                  {entry.productLinks && entry.productLinks.length > 0 && (
                    <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                      <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'text.secondary', mb: 1 }}>
                        Popular Units in This Category
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                        {entry.productLinks.map((lnk) => (
                          <Link key={lnk.href} href={lnk.href} passHref>
                            <Box component="a" sx={{ color: 'primary.main', fontWeight: 600, fontSize: '0.88rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                              {lnk.label} →
                            </Box>
                          </Link>
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>

                <Box sx={{ p: 2.5, bgcolor: '#F8FAFC', borderRadius: 1, border: '1px solid', borderColor: 'divider', mb: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main', fontWeight: 700, mb: 0.75 }}>
                    <ShieldCheck size={18} />
                    <Typography sx={{ fontWeight: 700 }}>Warranty &amp; Sourcing Terms</Typography>
                  </Box>
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem', lineHeight: 1.65 }}>
                    {SITE_CONFIG.warrantyStatement}
                  </Typography>
                </Box>

                <Typography variant="h2" sx={{ fontSize: { xs: '1.25rem', md: '1.45rem' }, fontWeight: 700, color: 'text.primary', mb: 2 }}>
                  Frequently Asked Questions
                </Typography>
                {entry.faqs.map((faq, idx) => (
                  <Accordion key={idx} disableGutters elevation={0} sx={{ border: '1px solid', borderColor: 'divider', mb: 1.5, '&:before': { display: 'none' } }}>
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
                  Request Parts Quote
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.92rem', lineHeight: 1.7, mb: 2.5 }}>
                  Send brand, model, part number, quantity, and delivery port. Used equipment: 3-month warranty · New equipment: 6-month warranty.
                </Typography>
                <Button variant="contained" fullWidth size="large" onClick={handleQuoteClick} sx={{ fontWeight: 700, mb: 1.5 }}>
                  Request a Quote
                </Button>
                <Button
                  component="a"
                  href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
                  data-analytics-tracked="true"
                  onClick={() =>
                    trackContactClick('phone', {
                      location: `parts_page_${entry.slug}`,
                      link_url: `tel:${SITE_CONFIG.primaryPhoneRaw}`,
                      link_text: SITE_CONFIG.primaryPhone,
                      product_name: entry.title,
                    })
                  }
                  variant="outlined"
                  fullWidth
                  startIcon={<Phone size={16} />}
                  sx={{ color: 'common.white', borderColor: 'rgba(255,255,255,0.35)', fontWeight: 700, mb: 1 }}
                >
                  {SITE_CONFIG.primaryPhone}
                </Button>
                <Button
                  component="a"
                  href={`mailto:${SITE_CONFIG.primaryEmail}`}
                  data-analytics-tracked="true"
                  onClick={() =>
                    trackContactClick('email', {
                      location: `parts_page_${entry.slug}`,
                      link_url: `mailto:${SITE_CONFIG.primaryEmail}`,
                      link_text: SITE_CONFIG.primaryEmail,
                      product_name: entry.title,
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
                  More Marine Parts Pages
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                  {siblingLinks.map((sib) => (
                    <Link key={sib.slug} href={`/parts/${sib.slug}`} passHref>
                      <Box component="a" sx={{ color: 'primary.main', textDecoration: 'none', fontWeight: 600, fontSize: '0.88rem', '&:hover': { textDecoration: 'underline' } }}>
                        {sib.title} →
                      </Box>
                    </Link>
                  ))}
                  <Link href="/parts" passHref>
                    <Box component="a" sx={{ color: 'text.primary', textDecoration: 'none', fontWeight: 700, fontSize: '0.88rem', mt: 0.5, '&:hover': { textDecoration: 'underline' } }}>
                      View All 10 Parts Categories →
                    </Box>
                  </Link>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <InquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        source={`Parts Page - ${entry.title}`}
        itemName={entry.title}
        itemLabel="Parts Category (Auto-saved)"
        defaultMessage={`Please share stock, condition photos, and quotation for ${entry.title}.`}
      />
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: PARTS_PAGES.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps = async (context) => {
  const { slug } = context.params as { slug: string }
  const entry = getPartsPageBySlug(slug)
  if (!entry) return { notFound: true }
  const siblingLinks = PARTS_PAGES.filter((p) => p.slug !== slug).map((p) => ({
    slug: p.slug,
    title: p.title,
  }))
  return { props: { entry, siblingLinks } }
}

PartsDetailPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default PartsDetailPage

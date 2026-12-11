import React, { useState } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import { X as CloseIcon, ShieldCheck, CheckCircle2, Truck, Phone, Mail, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import Chip from '@mui/material/Chip'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

import PageHero from '@/components/page-hero'
import ProductCard from '@/components/product-card'
import { InquiryModal } from '@/components/common/inquiry-modal'
import { SEO } from '@/components/seo/SEO'
import { FAQStructuredData, ProductStructuredData } from '@/components/seo/structured-data'
import {
  buildProductDescription,
  buildProductFaqs,
  normalizeSpecifications,
} from '@/lib/catalog-seo'
import { SITE_CONFIG, toSlug } from '@/lib/site-config'
import { trackEvent } from '@/lib/analytics'

interface ProductDetailViewProps {
  product: any
  relatedProducts: any[]
}

export default function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
  const [inquiryMessage, setInquiryMessage] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)

  const allImages = [product.image, ...(product.images || [])].filter(
    (img, idx, arr) => Boolean(img) && arr.indexOf(img) === idx
  )
  const [selectedImage, setSelectedImage] = useState<string>(allImages[0] || '/images/marine-bridge.jpg')

  const brandName = product.brand?.name?.trim() || product.brandName?.trim() || ''
  const categoryName = product.category?.name?.trim() || ''
  const mainCatName = product.category?.mainCategory?.trim() || 'Navigation'
  const mainCatSlug = toSlug(mainCatName)
  const subCatSlug = product.category?.slug || toSlug(categoryName)

  const descriptionText = buildProductDescription(product)
  const customSpecRows = normalizeSpecifications(product.specifications)
  const faqs = buildProductFaqs(product)

  const availabilityLabel =
    product.availability === 'out-of-stock'
      ? 'Available on Sourcing Request'
      : product.availability === 'on-demand'
        ? 'On Demand (Fast Dispatch)'
        : 'In Stock — Ready to Ship'

  const coreSpecRows: Array<[string, string]> = [
    ...(brandName ? [['Brand / Manufacturer', brandName] as [string, string]] : []),
    ...(categoryName ? [['Category', `${mainCatName} — ${categoryName}`] as [string, string]] : []),
    ['Model / Reference', product.sku || product.title],
    ['Condition', 'Used / Reconditioned (Original OEM)'],
    ['Testing Status', 'Bench-Tested by Marine Engineers in Bhavnagar'],
    ['Warranty', 'Functional Testing & Startup Warranty Included'],
    ['Availability', availabilityLabel],
    ['Origin', 'Alang Shipyard, Bhavnagar, Gujarat, India'],
  ]

  const allSpecRows = [...coreSpecRows, ...customSpecRows]

  const handleRequestQuoteClick = () => {
    setInquiryMessage(
      `I would like to request a quote for: ${product.title}${brandName ? ` (${brandName})` : ''}. Please share availability, condition details, and shipping timeline.`
    )
    setIsModalOpen(true)
  }

  const seoTitle = product.metaTitle || `${product.title} – Used / Reconditioned`
  const seoDesc =
    product.metaDescription ||
    `Buy tested used and reconditioned ${product.title}${brandName ? ` by ${brandName}` : ''} from Aarfa Marine, Alang Shipyard. Bench-tested with worldwide dispatch. Request a quote.`

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Aarfa Marine, I need a quote for ${product.title}.`
  )}`

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDesc}
        canonicalUrl={`/products/${product.slug || product._id}`}
        ogImage={selectedImage || product.image}
        ogType="product"
        keywords={[
          product.title,
          brandName,
          categoryName,
          'used marine navigation equipment',
          'reconditioned marine electronics',
          'Alang ship spares',
        ].filter(Boolean)}
      />
      <ProductStructuredData product={product} />
      <FAQStructuredData faqs={faqs} />

      <PageHero title={product.title} image={selectedImage} compact />

      <Box sx={{ py: { xs: 5, md: 8 }, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          {/* Breadcrumbs and Back Navigation */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 2,
              mb: { xs: 4, md: 6 },
              pb: 3,
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Breadcrumbs aria-label="breadcrumb" sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>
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
              <Link href={`/products/${mainCatSlug}`} passHref>
                <Box component="a" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                  {mainCatName}
                </Box>
              </Link>
              {categoryName && (
                <Link href={`/products/${mainCatSlug}/${subCatSlug}`} passHref>
                  <Box component="a" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                    {categoryName}
                  </Box>
                </Link>
              )}
              <Typography sx={{ color: 'text.primary', fontWeight: 600 }}>{product.title}</Typography>
            </Breadcrumbs>

            <Link href={categoryName ? `/products/${mainCatSlug}/${subCatSlug}` : '/products'} passHref>
              <Button
                component="a"
                startIcon={<ChevronLeft size={20} />}
                variant="outlined"
                color="inherit"
                sx={{
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                  fontWeight: 600,
                  borderRadius: 50,
                  borderColor: 'divider',
                  color: 'text.secondary',
                  '&:hover': { bgcolor: 'grey.50', color: 'primary.main' },
                }}
              >
                {categoryName ? `Back to ${categoryName}` : 'Back to Products'}
              </Button>
            </Link>
          </Box>

          <Grid container spacing={{ xs: 4, md: 8 }}>
            {/* Left: Images */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  bgcolor: 'background.default',
                  borderRadius: 2,
                  p: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: { xs: 350, sm: 450, md: 520 },
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': { transform: 'scale(1.01)', borderColor: 'primary.main' },
                }}
                onClick={() => setLightboxImage(selectedImage)}
              >
                {product.featured && (
                  <Chip
                    label="Featured"
                    color="primary"
                    sx={{ position: 'absolute', top: 16, left: 16, fontWeight: 700, zIndex: 1 }}
                  />
                )}
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt={`${product.title}${brandName ? ` by ${brandName}` : ''} - Used & Reconditioned Marine Spare Part from Alang`}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', maxHeight: 500 }}
                  />
                ) : (
                  <Typography color="text.secondary">No Image Available</Typography>
                )}
              </Box>

              {allImages.length > 1 && (
                <Box
                  sx={{
                    display: 'flex',
                    gap: 2,
                    mt: 3,
                    pb: 1.5,
                    overflowX: 'auto',
                    WebkitOverflowScrolling: 'touch',
                    '&::-webkit-scrollbar': { height: 6 },
                    '&::-webkit-scrollbar-thumb': { backgroundColor: 'primary.light', borderRadius: 4 },
                    '&::-webkit-scrollbar-track': { backgroundColor: 'grey.100', borderRadius: 4 },
                  }}
                >
                  {allImages.map((img: string, idx: number) => (
                    <Box
                      key={idx}
                      sx={{
                        flexShrink: 0,
                        width: 100,
                        height: 100,
                        bgcolor: 'background.default',
                        borderRadius: 1,
                        p: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        border: '2px solid',
                        borderColor: selectedImage === img ? 'primary.main' : 'divider',
                        transition: 'all 0.2s',
                        '&:hover': { borderColor: 'primary.main', transform: 'translateY(-2px)' },
                      }}
                      onClick={() => setSelectedImage(img)}
                    >
                      <img
                        src={img}
                        alt={`${product.title} - View ${idx + 1}`}
                        loading="lazy"
                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                      />
                    </Box>
                  ))}
                </Box>
              )}
            </Grid>

            {/* Right: Details & CTAs */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', mb: 1.5 }}>
                {brandName && (
                  <Link href={`/brands/${toSlug(brandName)}`} passHref>
                    <Chip
                      component="a"
                      clickable
                      label={brandName}
                      size="small"
                      color="primary"
                      variant="outlined"
                      sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}
                    />
                  </Link>
                )}
                <Chip
                  label={availabilityLabel}
                  size="small"
                  sx={{
                    bgcolor: product.availability === 'out-of-stock' ? '#FEF3C7' : '#ECFDF5',
                    color: product.availability === 'out-of-stock' ? '#92400E' : '#065F46',
                    fontWeight: 700,
                  }}
                />
              </Box>

              <Typography variant="h1" sx={{ fontSize: { xs: '1.85rem', md: '2.4rem' }, fontWeight: 800, mb: 2.5, color: 'text.primary' }}>
                {product.title}
              </Typography>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: { xs: '1rem', md: '1.05rem' }, mb: 4 }}>
                {descriptionText}
              </Typography>

              {/* Warranty & Bench-Testing Assurance */}
              <Box
                sx={{
                  p: 2.5,
                  mb: 4,
                  borderRadius: 1.5,
                  bgcolor: '#F8FAFC',
                  border: '1px solid',
                  borderColor: 'divider',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.25,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, color: 'primary.main', fontWeight: 700 }}>
                  <ShieldCheck size={20} />
                  <Typography sx={{ fontWeight: 700, fontSize: '0.95rem' }}>
                    Tested Quality &amp; Warranty Assurance
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <CheckCircle2 size={16} color="#059669" style={{ marginTop: 3, flexShrink: 0 }} />
                  <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary' }}>
                    {SITE_CONFIG.warrantyStatement}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <Truck size={16} color="#1E5FA6" style={{ marginTop: 3, flexShrink: 0 }} />
                  <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary' }}>
                    24-hour dispatch from Bhavnagar (Alang) via DHL / FedEx / Air Freight to vessels and port agents worldwide.
                  </Typography>
                </Box>
              </Box>

              {/* Primary & Direct CTAs */}
              <Box sx={{ display: 'flex', gap: 1.5, mb: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                <Button
                  onClick={handleRequestQuoteClick}
                  variant="contained"
                  size="large"
                  sx={{ py: 1.5, px: 4, fontWeight: 700, flex: 1 }}
                >
                  Request Quote
                </Button>
                <Button
                  component="a"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'product_page', product: product.title })}
                  variant="contained"
                  size="large"
                  startIcon={<MessageCircle size={18} />}
                  sx={{
                    py: 1.5,
                    px: 3,
                    fontWeight: 700,
                    bgcolor: '#16A34A',
                    '&:hover': { bgcolor: '#15803D' },
                  }}
                >
                  WhatsApp Sales
                </Button>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', color: 'text.secondary', fontSize: '0.88rem' }}>
                <Box
                  component="a"
                  href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
                  onClick={() => trackEvent('phone_click', { location: 'product_page', product: product.title })}
                  sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                >
                  <Phone size={15} /> {SITE_CONFIG.primaryPhone}
                </Box>
                <Box
                  component="a"
                  href={`mailto:${SITE_CONFIG.primaryEmail}?subject=${encodeURIComponent(`Quote Request: ${product.title}`)}`}
                  onClick={() => trackEvent('email_click', { location: 'product_page', product: product.title })}
                  sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                >
                  <Mail size={15} /> {SITE_CONFIG.primaryEmail}
                </Box>
              </Box>
            </Grid>
          </Grid>

          {/* Technical Specifications Table */}
          <Box sx={{ mt: 7 }}>
            <Typography variant="h2" sx={{ fontSize: '1.5rem', fontWeight: 800, mb: 3, color: 'text.primary' }}>
              Technical Specifications &amp; Supply Details
            </Typography>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'grey.200' }}>
              <Table>
                <TableBody>
                  {allSpecRows.map(([key, value]) => (
                    <TableRow key={key}>
                      <TableCell component="th" scope="row" sx={{ fontWeight: 600, width: { xs: '42%', md: '32%' }, bgcolor: 'grey.50' }}>
                        {key}
                      </TableCell>
                      <TableCell>{value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Compatibility & Buyer FAQ */}
          <Box sx={{ mt: 7 }}>
            <Typography variant="h2" sx={{ fontSize: '1.5rem', fontWeight: 800, mb: 3, color: 'text.primary' }}>
              Compatibility &amp; Buying FAQs
            </Typography>
            {faqs.map((faq, idx) => (
              <Accordion key={idx} disableGutters elevation={0} sx={{ border: '1px solid', borderColor: 'divider', mb: 1.5, borderRadius: '6px !important', '&:before': { display: 'none' } }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: '0.98rem' }}>
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ pt: 0 }}>
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.93rem', lineHeight: 1.7 }}>
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>

          {/* Related Products Section */}
          {relatedProducts && relatedProducts.length > 0 && (
            <Box sx={{ mt: 9, pt: 6, borderTop: '1px solid', borderColor: 'divider' }}>
              <Typography variant="h2" sx={{ fontSize: '1.6rem', fontWeight: 800, mb: 4, color: 'primary.main' }}>
                Related Marine Equipment
              </Typography>
              <Grid container spacing={3}>
                {relatedProducts.map((relProduct) => (
                  <Grid item xs={12} sm={6} md={3} key={relProduct._id}>
                    <ProductCard product={relProduct} tone="light" />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Container>
      </Box>

      <InquiryModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        source={`Product Page: ${product.title}`}
        title={`Request Quote — ${product.title}`}
        subtitle="Include your vessel IMO number, delivery port, or part code for faster confirmation."
        defaultMessage={inquiryMessage}
      />

      {/* Image Lightbox */}
      <Dialog
        open={!!lightboxImage}
        onClose={() => setLightboxImage(null)}
        maxWidth="xl"
        fullWidth
        PaperProps={{
          sx: { bgcolor: 'transparent', boxShadow: 'none', m: 0, p: 0, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' },
        }}
      >
        <IconButton
          onClick={() => setLightboxImage(null)}
          sx={{
            position: 'fixed',
            top: { xs: 16, md: 32 },
            right: { xs: 16, md: 32 },
            color: 'white',
            bgcolor: 'rgba(0,0,0,0.7)',
            border: '2px solid rgba(255,255,255,0.3)',
            width: 56,
            height: 56,
            zIndex: 9999,
            transition: 'all 0.2s',
            '&:hover': { bgcolor: 'primary.main', borderColor: 'white', transform: 'scale(1.1)' },
          }}
          aria-label="Close"
        >
          <CloseIcon size={32} />
        </IconButton>
        {lightboxImage && (
          <img
            src={lightboxImage}
            alt={`${product.title} - High Resolution View`}
            style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain' }}
          />
        )}
      </Dialog>
    </>
  )
}

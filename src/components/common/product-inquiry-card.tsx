import React, { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Chip from '@mui/material/Chip'
import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import { Building2, Mail, Phone, Send, ShoppingBag, FileText, Minus, Plus, MessageCircle } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { trackEvent } from '@/lib/analytics'

export interface ProductInquiryCardProps {
  productId: string
  productTitle: string
  brandName?: string
  availabilityLabel?: string
  variant?: 'card' | 'modal'
  defaultNotes?: string
  onSuccess?: () => void
}

type InquiryIntent = 'quote' | 'order'

export const ProductInquiryCard: React.FC<ProductInquiryCardProps> = ({
  productId,
  productTitle,
  brandName,
  availabilityLabel,
  variant = 'card',
  defaultNotes = '',
  onSuccess,
}) => {
  const [intent, setIntent] = useState<InquiryIntent>('quote')
  const [formData, setFormData] = useState({
    customerName: '',
    company: '',
    customerEmail: '',
    customerPhone: '',
    quantity: 1,
    notes: defaultNotes,
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const updateQuantity = (delta: number) => {
    setFormData((prev) => ({
      ...prev,
      quantity: Math.max(1, prev.quantity + delta),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    const customerName = formData.customerName.trim()
    const company = formData.company.trim()
    const customerEmail = formData.customerEmail.trim()
    const customerPhone = formData.customerPhone.trim()
    const cleanNotes = formData.notes.trim()

    if (!customerName || !company || !customerEmail || !customerPhone) {
      setError('Please complete your name, company/vessel name, email address, and contact number.')
      return
    }

    setLoading(true)
    const intentLabel = intent === 'order' ? 'Product Order Request' : 'Product Quote Inquiry'
    const formattedNotes = cleanNotes
      ? `[${intentLabel}] ${cleanNotes}`
      : `[${intentLabel}] Requested availability, condition details, and dispatch timeline.`

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          company,
          customerEmail,
          customerPhone,
          items: [
            {
              product: productId,
              productTitle,
              quantity: formData.quantity,
            },
          ],
          notes: formattedNotes,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit product inquiry')
      }

      trackEvent('quote_request_submit', {
        product: productTitle,
        intent,
        company,
      })

      setSuccess(true)
      setFormData({
        customerName: '',
        company: '',
        customerEmail: '',
        customerPhone: '',
        quantity: 1,
        notes: '',
      })

      if (onSuccess) {
        setTimeout(() => onSuccess(), 1800)
      }
    } catch (err: any) {
      setError(err?.message || 'Unable to submit inquiry right now. Please try WhatsApp or email.')
    } finally {
      setLoading(false)
    }
  }

  const isModal = variant === 'modal'
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Aarfa Marine, I would like a ${intent === 'order' ? 'purchase order quote' : 'quotation'} for ${formData.quantity}x ${productTitle}.`
  )}`

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderRadius: isModal ? 0 : 2,
        border: isModal ? 'none' : '1px solid',
        borderColor: 'divider',
        boxShadow: isModal ? 'none' : '0 12px 36px rgba(10, 25, 47, 0.08)',
        overflow: 'hidden',
      }}
    >
      {/* Card Header */}
      <Box
        sx={{
          px: { xs: 2.5, sm: 3.5 },
          py: 2.5,
          bgcolor: '#0A192F',
          color: 'common.white',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 1 }}>
          <Typography
            variant="overline"
            sx={{ color: 'rgba(255,255,255,0.75)', letterSpacing: 1.5, fontWeight: 700, fontSize: '0.7rem' }}
          >
            Direct Product Inquiry &amp; Order Card
          </Typography>
          {availabilityLabel && (
            <Chip
              label={availabilityLabel}
              size="small"
              sx={{
                height: 22,
                fontSize: '0.72rem',
                fontWeight: 700,
                bgcolor: 'rgba(255,255,255,0.14)',
                color: 'common.white',
              }}
            />
          )}
        </Box>
        <Typography variant="h4" sx={{ fontSize: { xs: '1.15rem', sm: '1.3rem' }, fontWeight: 800, color: 'common.white', mb: 0.5 }}>
          {productTitle}
        </Typography>
        <Typography sx={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.76)' }}>
          {brandName ? `${brandName} • ` : ''}Submit your company, email, and contact number for unit pricing, inspection photos, and port dispatch.
        </Typography>
      </Box>

      {/* Card Body */}
      <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        {/* Intent Switcher */}
        <Box sx={{ display: 'flex', gap: 1.25, mb: 2.5, flexWrap: 'wrap' }}>
          <Button
            type="button"
            size="small"
            variant={intent === 'quote' ? 'contained' : 'outlined'}
            startIcon={<FileText size={15} />}
            onClick={() => setIntent('quote')}
            sx={{ fontWeight: 700, textTransform: 'none', borderRadius: 1.5 }}
          >
            Request Quote / Inquiry
          </Button>
          <Button
            type="button"
            size="small"
            variant={intent === 'order' ? 'contained' : 'outlined'}
            startIcon={<ShoppingBag size={15} />}
            onClick={() => setIntent('order')}
            sx={{ fontWeight: 700, textTransform: 'none', borderRadius: 1.5 }}
          >
            Place Order Inquiry
          </Button>
        </Box>

        {success && (
          <Alert severity="success" sx={{ mb: 2.5 }}>
            Your {intent === 'order' ? 'order request' : 'product inquiry'} for <strong>{productTitle}</strong> has been received. Our Bhavnagar sales team will reach out via email or phone shortly.
          </Alert>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2.5 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="Contact Name"
                name="customerName"
                value={formData.customerName}
                onChange={handleFieldChange}
                required
                placeholder="Your full name"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="Company / Vessel Name"
                name="company"
                value={formData.company}
                onChange={handleFieldChange}
                required
                placeholder="Company or vessel name"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="Email Address"
                name="customerEmail"
                type="email"
                value={formData.customerEmail}
                onChange={handleFieldChange}
                required
                placeholder="purchasing@company.com"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="Contact Phone / WhatsApp"
                name="customerPhone"
                type="tel"
                value={formData.customerPhone}
                onChange={handleFieldChange}
                required
                placeholder="+91 or international number"
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 1,
                  px: 1.25,
                  py: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: 40,
                }}
              >
                <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: 'text.secondary' }}>
                  Qty
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <IconButton
                    size="small"
                    aria-label="Decrease quantity"
                    onClick={() => updateQuantity(-1)}
                    disabled={formData.quantity <= 1}
                  >
                    <Minus size={14} />
                  </IconButton>
                  <Typography sx={{ fontWeight: 700, minWidth: 22, textAlign: 'center', fontSize: '0.9rem' }}>
                    {formData.quantity}
                  </Typography>
                  <IconButton
                    size="small"
                    aria-label="Increase quantity"
                    onClick={() => updateQuantity(1)}
                  >
                    <Plus size={14} />
                  </IconButton>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth
                size="small"
                label="Delivery Port, Vessel IMO, or Spare Notes"
                name="notes"
                value={formData.notes}
                onChange={handleFieldChange}
                placeholder="Destination port, IMO number, or required accessories (optional)"
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Send size={17} />}
                sx={{ py: 1.35, fontWeight: 700 }}
              >
                {loading
                  ? 'Submitting...'
                  : intent === 'order'
                    ? 'Submit Product Order Request'
                    : 'Send Product Quote Inquiry'}
              </Button>
            </Grid>
          </Grid>
        </form>

        <Divider sx={{ my: 2.5 }} />

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'text.secondary' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Building2 size={15} />
            <span>{SITE_CONFIG.address.city}, {SITE_CONFIG.address.region}</span>
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <Box
              component="a"
              href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
              onClick={() => trackEvent('phone_click', { location: 'product_inquiry_card', product: productTitle })}
              sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: 'primary.main', fontWeight: 600, textDecoration: 'none' }}
            >
              <Phone size={14} />
              <span>{SITE_CONFIG.primaryPhone}</span>
            </Box>
            <Box
              component="a"
              href={`mailto:${SITE_CONFIG.primaryEmail}`}
              onClick={() => trackEvent('email_click', { location: 'product_inquiry_card', product: productTitle })}
              sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: 'primary.main', fontWeight: 600, textDecoration: 'none' }}
            >
              <Mail size={14} />
              <span>{SITE_CONFIG.primaryEmail}</span>
            </Box>
            <Box
              component="a"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'product_inquiry_card', product: productTitle })}
              sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: '#15803D', fontWeight: 700, textDecoration: 'none' }}
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

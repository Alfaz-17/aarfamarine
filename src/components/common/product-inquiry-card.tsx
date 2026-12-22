import React, { useState } from 'react'
import { useRouter } from 'next/router'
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
import { Building2, Mail, Phone, Send, Minus, Plus } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import {
  trackContactClick,
  trackFormStart,
  trackFormSubmitAttempt,
  trackLeadGenerated,
} from '@/lib/analytics'

export interface ProductInquiryCardProps {
  productId: string
  productTitle: string
  productModel?: string
  productCategory?: string
  brandName?: string
  availabilityLabel?: string
  variant?: 'card' | 'modal'
  defaultNotes?: string
  onSuccess?: () => void
}

export const ProductInquiryCard: React.FC<ProductInquiryCardProps> = ({
  productId,
  productTitle,
  productModel,
  productCategory,
  brandName,
  availabilityLabel,
  variant = 'card',
  defaultNotes = '',
  onSuccess,
}) => {
  const router = useRouter()
  const [contactPersonOrCompany, setContactPersonOrCompany] = useState('')
  const [contact, setContact] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const updateQuantity = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta))
  }

  const formContext = {
    form_id: variant === 'modal' ? 'product_inquiry_modal' : 'product_inquiry_card',
    form_source: variant === 'modal' ? 'product_modal' : 'product_page_card',
    lead_type: 'product_quote' as const,
    product_name: productTitle,
    product_model: productModel,
    product_category: productCategory,
    manufacturer: brandName,
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    setError('')
    setSuccess(false)

    const cleanName = contactPersonOrCompany.trim()
    const cleanContact = contact.trim()
    const cleanQty = Math.max(1, Number(quantity) || 1)

    if (!cleanName || !cleanContact) {
      setError('Please enter Company / Person Name and Email / Contact Number.')
      return
    }

    const isEmail = cleanContact.includes('@')
    setLoading(true)
    trackFormSubmitAttempt({ ...formContext, quantity: cleanQty })

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: cleanName,
          company: cleanName,
          contact: cleanContact,
          customerEmail: isEmail ? cleanContact : undefined,
          customerPhone: !isEmail ? cleanContact : undefined,
          items: [
            {
              product: productId || undefined,
              productTitle,
              quantity: cleanQty,
            },
          ],
          notes: defaultNotes.trim() || undefined,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit quote request')
      }

      const submissionId = String(data?._id || `${formContext.form_id}:${productId || productTitle}:${Date.now()}`)
      trackLeadGenerated(submissionId, { ...formContext, quantity: cleanQty })

      setSuccess(true)
      setContactPersonOrCompany('')
      setContact('')
      setQuantity(1)

      if (onSuccess) {
        onSuccess()
      }
      router.push(`/thank-you?item=${encodeURIComponent(productTitle)}&qty=${cleanQty}`)
    } catch (err: any) {
      setError(err?.message || 'Unable to submit request right now. Please try phone or email.')
    } finally {
      setLoading(false)
    }
  }

  const isModal = variant === 'modal'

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
          py: 2.25,
          bgcolor: '#0A192F',
          color: 'common.white',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 0.75 }}>
          <Typography
            variant="overline"
            sx={{ color: 'rgba(255,255,255,0.75)', letterSpacing: 1.5, fontWeight: 700, fontSize: '0.7rem' }}
          >
            Quick Request Quote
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
        <Typography variant="h4" sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' }, fontWeight: 800, color: 'common.white', mb: 0.25 }}>
          {productTitle}
        </Typography>
        <Typography sx={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.76)' }}>
          {brandName ? `${brandName} • ` : ''}Fill 3 quick fields below — product name is saved automatically.
        </Typography>
      </Box>

      {/* Card Body */}
      <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        {success && (
          <Alert severity="success" sx={{ mb: 2.5 }}>
            Quote request for <strong>{productTitle}</strong> sent! Our sales team will reply shortly.
          </Alert>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2.5 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit} onFocus={() => trackFormStart(formContext)}>
          <Grid container spacing={2}>
            {/* Auto-saved 4th field */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                size="small"
                label="Product Name (Auto-saved)"
                value={productTitle}
                InputProps={{ readOnly: true }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'rgba(10, 25, 47, 0.04)',
                    fontWeight: 600,
                  },
                }}
              />
            </Grid>

            {/* Field 1: Company / Person Name */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                size="small"
                label="Company Name / Person Name"
                name="name"
                type="text"
                autoComplete="name"
                value={contactPersonOrCompany}
                onChange={(e) => setContactPersonOrCompany(e.target.value)}
                required
                placeholder="Your name or company / vessel name"
              />
            </Grid>

            {/* Field 2: Email / Contact */}
            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth
                size="small"
                label="Email / Contact Number"
                name="email"
                type="text"
                autoComplete="email"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
                placeholder="Email address or WhatsApp / phone"
              />
            </Grid>

            {/* Field 3: Qty */}
            <Grid item xs={12} sm={4}>
              <Box
                sx={{
                  border: '1px solid',
                  borderColor: 'rgba(0, 0, 0, 0.23)',
                  borderRadius: 1,
                  px: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: 40,
                }}
              >
                <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: 'text.secondary', mr: 0.5 }}>
                  Qty
                </Typography>
                <IconButton
                  size="small"
                  aria-label="Decrease quantity"
                  onClick={() => updateQuantity(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus size={14} />
                </IconButton>
                <Box
                  component="input"
                  type="number"
                  min={1}
                  aria-label="Quantity"
                  value={quantity}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setQuantity(Math.max(1, parseInt(e.target.value || '1', 10) || 1))
                  }
                  sx={{
                    width: 42,
                    border: 'none',
                    outline: 'none',
                    textAlign: 'center',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    bgcolor: 'transparent',
                    '&::-webkit-inner-spin-button, &::-webkit-outer-spin-button': {
                      WebkitAppearance: 'none',
                      margin: 0,
                    },
                  }}
                />
                <IconButton
                  size="small"
                  aria-label="Increase quantity"
                  onClick={() => updateQuantity(1)}
                >
                  <Plus size={14} />
                </IconButton>
              </Box>
            </Grid>

            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Send size={17} />}
                sx={{ py: 1.3, fontWeight: 700 }}
              >
                {loading ? 'Sending...' : 'Request Quote'}
              </Button>
            </Grid>
          </Grid>
        </form>

        <Divider sx={{ my: 2.25 }} />

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'text.secondary' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Building2 size={15} />
            <span>{SITE_CONFIG.address.city}, {SITE_CONFIG.address.region}</span>
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <Box
              component="a"
              href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
              data-analytics-tracked="true"
              onClick={() =>
                trackContactClick('phone', {
                  location: 'product_inquiry_card',
                  link_url: `tel:${SITE_CONFIG.primaryPhoneRaw}`,
                  link_text: SITE_CONFIG.primaryPhone,
                  product_name: productTitle,
                  product_model: productModel,
                  product_category: productCategory,
                  manufacturer: brandName,
                })
              }
              sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: 'primary.main', fontWeight: 600, textDecoration: 'none' }}
            >
              <Phone size={14} />
              <span>{SITE_CONFIG.primaryPhone}</span>
            </Box>
            <Box
              component="a"
              href={`mailto:${SITE_CONFIG.primaryEmail}`}
              data-analytics-tracked="true"
              onClick={() =>
                trackContactClick('email', {
                  location: 'product_inquiry_card',
                  link_url: `mailto:${SITE_CONFIG.primaryEmail}`,
                  link_text: SITE_CONFIG.primaryEmail,
                  product_name: productTitle,
                  product_model: productModel,
                  product_category: productCategory,
                  manufacturer: brandName,
                })
              }
              sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: 'primary.main', fontWeight: 600, textDecoration: 'none' }}
            >
              <Mail size={14} />
              <span>{SITE_CONFIG.primaryEmail}</span>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

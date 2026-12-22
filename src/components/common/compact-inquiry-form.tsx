import React, { useState, FC } from 'react'
import { useRouter } from 'next/router'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import { Minus, Plus, Send } from 'lucide-react'
import {
  trackFormStart,
  trackFormSubmitAttempt,
  trackLeadGenerated,
} from '@/lib/analytics'

interface CompactInquiryFormProps {
  source: string
  itemName?: string
  itemLabel?: string
  defaultMessage?: string
  title?: string
  subtitle?: string
  isModal?: boolean
  onSuccess?: () => void
}

export const CompactInquiryForm: FC<CompactInquiryFormProps> = ({
  source,
  itemName,
  itemLabel = 'Product / Service Name (Auto-saved)',
  defaultMessage = '',
  title = 'Request Quote',
  subtitle = 'Fill 3 quick fields — product or service name is saved automatically.',
  isModal = false,
  onSuccess,
}) => {
  const router = useRouter()
  const [contactPersonOrCompany, setContactPersonOrCompany] = useState('')
  const [contact, setContact] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const resolvedItemName = (itemName || source || 'Marine Equipment / Service Inquiry').trim()
  const formContext = {
    form_id: isModal ? 'service_inquiry_modal' : 'compact_inquiry_form',
    form_source: source,
    lead_type: 'service_inquiry' as const,
    product_name: resolvedItemName,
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
      const autoMessage = defaultMessage
        ? `${defaultMessage} (Qty: ${cleanQty})`
        : `Quote request for ${cleanQty}x ${resolvedItemName}`

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          company: cleanName,
          contact: cleanContact,
          email: isEmail ? cleanContact : undefined,
          phone: !isEmail ? cleanContact : undefined,
          itemName: resolvedItemName,
          quantity: cleanQty,
          message: autoMessage,
          source,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send inquiry')
      }

      const submissionId = String(data?._id || `${formContext.form_id}:${resolvedItemName}:${Date.now()}`)
      trackLeadGenerated(submissionId, { ...formContext, quantity: cleanQty })
      setSuccess(true)
      setContactPersonOrCompany('')
      setContact('')
      setQuantity(1)
      if (onSuccess) {
        onSuccess()
      }
      router.push(`/thank-you?item=${encodeURIComponent(resolvedItemName)}&qty=${cleanQty}`)
    } catch (err: any) {
      setError(err?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        p: isModal ? { xs: 3, sm: 4 } : 4,
        borderRadius: isModal ? 0 : 2,
        boxShadow: isModal ? 'none' : '0 10px 40px rgba(10,25,47,0.06)',
        border: isModal ? 'none' : '1px solid',
        borderColor: 'divider',
      }}
    >
      <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main', mb: 0.75 }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
        {subtitle}
      </Typography>

      {success && (
        <Alert severity="success" sx={{ mb: 2.5 }}>
          Quote request for <strong>{resolvedItemName}</strong> sent successfully!
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2.5 }}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit} onFocus={() => trackFormStart(formContext)}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              label={itemLabel}
              value={resolvedItemName}
              InputProps={{ readOnly: true }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'rgba(10, 25, 47, 0.04)',
                  fontWeight: 600,
                },
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Company Name / Person Name"
              name="name"
              type="text"
              autoComplete="name"
              value={contactPersonOrCompany}
              onChange={(e) => setContactPersonOrCompany(e.target.value)}
              required
              placeholder="Your name or company / vessel name"
              variant="outlined"
              size="small"
            />
          </Grid>

          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              label="Email / Contact Number"
              name="email"
              type="text"
              autoComplete="email"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
              placeholder="Email or WhatsApp / phone"
              variant="outlined"
              size="small"
            />
          </Grid>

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
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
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
                onClick={() => setQuantity((q) => q + 1)}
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
              disabled={loading}
              startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Send size={17} />}
              sx={{
                py: 1.25,
                bgcolor: 'primary.main',
                color: 'common.white',
                fontWeight: 700,
                '&:hover': { bgcolor: 'primary.dark' },
              }}
            >
              {loading ? 'Sending...' : 'Request Quote'}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  )
}

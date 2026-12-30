import React, { FC, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Alert from '@mui/material/Alert'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'
import { CheckCircle2, Send, X } from 'lucide-react'
import {
  isExcludedRoute,
  trackFormStart,
  trackFormSubmitAttempt,
  trackLeadGenerated,
} from '@/lib/analytics'

export type ContactTriggerMethod = 'whatsapp' | 'phone' | 'email'

export interface OpenWelcomePopupOptions {
  method?: ContactTriggerMethod
  reason?: ReasonOption
  productName?: string
  source?: string
}

export const OPEN_WELCOME_POPUP_EVENT = 'aarfa:open-welcome-popup'

export function openWelcomeInquiryPopup(options: OpenWelcomePopupOptions = {}): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent<OpenWelcomePopupOptions>(OPEN_WELCOME_POPUP_EVENT, { detail: options }))
}

const METHOD_META: Record<ContactTriggerMethod, { label: string; headline: string; subtext: string }> = {
  whatsapp: {
    label: 'WhatsApp',
    headline: 'Need Urgent Parts? Quote Within 24 Hours',
    subtext: 'Fill the form below (no redirect needed). Backed by 35+ supplier partnerships, our team will contact you via WhatsApp with your quote within 24 hours.',
  },
  phone: {
    label: 'Call',
    headline: 'Need Urgent Parts? Quote Within 24 Hours',
    subtext: 'Leave your details below for a callback. With 35+ supplier partnerships, our sales desk will quote your part within 24 hours.',
  },
  email: {
    label: 'Email',
    headline: 'Need Urgent Parts? Quote Within 24 Hours',
    subtext: 'Fill the form below (no mail app needed). With 35+ supplier partnerships, we will email your quote within 24 hours.',
  },
}

const STORAGE_KEY = 'aarfa_welcome_popup_state'
const SESSION_SHOWN_KEY = 'aarfa_welcome_popup_shown'
const SESSION_PAGES_KEY = 'aarfa_visited_pages'
const SESSION_LAST_PRODUCT_KEY = 'aarfa_last_product'

const DISMISS_SUPPRESS_MS = 7 * 24 * 60 * 60 * 1000 // 7 days
const SUBMIT_SUPPRESS_MS = 90 * 24 * 60 * 60 * 1000 // 90 days
const SINGLE_PAGE_DELAY_MS = 25000
const MULTI_PAGE_DELAY_MS = 10000
const MIN_SCROLL_RATIO = 0.35

const EXCLUDED_PREFIXES = ['/admin', '/studio', '/contact', '/thank-you', '/privacy', '/terms', '/404', '/_error']
const CATEGORY_SLUGS = new Set(['navigation', 'communication', 'automation'])

const REASONS = [
  'Urgent Parts',
  'Product Availability',
  'Quotation',
  'Technical Support',
  'Catalogue',
] as const

type ReasonOption = (typeof REASONS)[number]

interface StoredPopupState {
  status: 'dismissed' | 'submitted'
  timestamp: number
}

function isExcludedPath(pathname: string): boolean {
  const clean = String(pathname || '/').split('?')[0].split('#')[0].toLowerCase()
  return EXCLUDED_PREFIXES.some((prefix) => clean === prefix || clean.startsWith(`${prefix}/`))
}

function isSuppressed(): boolean {
  if (typeof window === 'undefined') return true
  try {
    if (window.sessionStorage.getItem(SESSION_SHOWN_KEY) === '1') return true
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return false
    const parsed = JSON.parse(raw) as StoredPopupState
    if (!parsed || typeof parsed.timestamp !== 'number') return false
    const ttl = parsed.status === 'submitted' ? SUBMIT_SUPPRESS_MS : DISMISS_SUPPRESS_MS
    return Date.now() - parsed.timestamp < ttl
  } catch {
    return false
  }
}

function savePopupState(status: 'dismissed' | 'submitted'): void {
  if (typeof window === 'undefined') return
  try {
    const payload: StoredPopupState = { status, timestamp: Date.now() }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    window.sessionStorage.setItem(SESSION_SHOWN_KEY, '1')
  } catch {
    // Ignore storage errors (private browsing)
  }
}

function recordVisitedPage(cleanPath: string): number {
  if (typeof window === 'undefined') return 0
  try {
    const raw = window.sessionStorage.getItem(SESSION_PAGES_KEY)
    const existing: string[] = raw ? (JSON.parse(raw) as string[]) : []
    const next = existing.includes(cleanPath) ? existing : [...existing, cleanPath]
    window.sessionStorage.setItem(SESSION_PAGES_KEY, JSON.stringify(next.slice(-20)))
    return next.length
  } catch {
    return 1
  }
}

interface StoredProductContext {
  name: string
  url: string
}

function humanizeSlug(slug: string): string {
  try {
    return decodeURIComponent(slug)
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\b[a-z]/g, (ch) => ch.toUpperCase())
      .slice(0, 120)
  } catch {
    return slug.replace(/[-_]+/g, ' ').trim().slice(0, 120)
  }
}

function isSafePrefillText(text: string): boolean {
  const clean = text.trim()
  if (!clean || clean.length < 2) return false
  if (clean.includes('@') || /\+?\d[\d\s().-]{7,}\d/.test(clean)) return false
  return true
}

function readLastProductContext(): StoredProductContext | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.sessionStorage.getItem(SESSION_LAST_PRODUCT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredProductContext
    if (!parsed || !parsed.name) return null
    return { name: String(parsed.name).slice(0, 120), url: String(parsed.url || '') }
  } catch {
    return null
  }
}

function saveLastProductContext(name: string, url: string): void {
  if (typeof window === 'undefined' || !isSafePrefillText(name)) return
  try {
    const payload: StoredProductContext = { name: name.trim().slice(0, 120), url }
    window.sessionStorage.setItem(SESSION_LAST_PRODUCT_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage errors
  }
}

function detectCurrentProductName(pathname: string, asPathWithQuery?: string): StoredProductContext | null {
  if (typeof document === 'undefined' || typeof window === 'undefined') return null
  const parts = pathname.split('/').filter(Boolean)

  // 1. Direct product page (/products/[slug]) — skip 24-char ObjectIds unless H1 exists
  if (parts.length === 2 && parts[0] === 'products' && !CATEGORY_SLUGS.has(parts[1].toLowerCase())) {
    const h1 = document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim() || ''
    const titleFallback = (document.title || '').replace(/\s*\|\s*Aarfa Marine.*$/i, '').trim()
    const slugSegment = parts[1]
    const slugFallback = /^[0-9a-fA-F]{24}$/.test(slugSegment) ? '' : humanizeSlug(slugSegment)
    const name = (h1 || titleFallback || slugFallback).slice(0, 120)
    if (isSafePrefillText(name)) {
      return { name, url: `${window.location.origin}${pathname}` }
    }
  }

  // 2. Search or query parameter entry (?product=, ?item=, ?search=, ?q=)
  if (asPathWithQuery && asPathWithQuery.includes('?')) {
    try {
      const qs = new URLSearchParams(asPathWithQuery.split('?')[1].split('#')[0])
      const paramValue = (qs.get('product') || qs.get('item') || qs.get('search') || qs.get('q') || '').trim()
      if (isSafePrefillText(paramValue)) {
        return { name: paramValue.slice(0, 120), url: `${window.location.origin}${pathname}` }
      }
    } catch {
      // Ignore malformed query string
    }
  }

  return null
}

function isAnotherDialogOpen(): boolean {
  if (typeof document === 'undefined') return false
  return Boolean(document.querySelector('.MuiDialog-root'))
}

export const WelcomePopup: FC = () => {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState<ReasonOption>('Urgent Parts')
  const [triggerMethod, setTriggerMethod] = useState<ContactTriggerMethod | null>(null)
  const [openedManually, setOpenedManually] = useState(false)
  const [contactName, setContactName] = useState('')
  const [contactInfo, setContactInfo] = useState('')
  const [productName, setProductName] = useState('')
  const [sourceProductUrl, setSourceProductUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  // Allow any WhatsApp, Call, or Email button to open this exact popup instead of redirecting
  useEffect(() => {
    const handleOpenEvent = (event: Event): void => {
      const custom = event as CustomEvent<OpenWelcomePopupOptions>
      const detail = custom.detail || {}
      const asPath = router.asPath || '/'
      const cleanPath = asPath.split('?')[0].split('#')[0]

      setSubmitted(false)
      setError('')
      setOpenedManually(true)
      setTriggerMethod(detail.method || null)
      if (detail.reason && REASONS.includes(detail.reason)) {
        setReason(detail.reason)
      } else if (detail.method) {
        setReason('Quotation')
      }

      const detected = detail.productName
        ? { name: detail.productName.slice(0, 120), url: typeof window !== 'undefined' ? window.location.href : '' }
        : detectCurrentProductName(cleanPath, asPath) || readLastProductContext()
      if (detected) {
        setProductName(detected.name)
        setSourceProductUrl(detected.url)
      }

      setOpen(true)
    }

    const handleContactLinkClick = (event: MouseEvent): void => {
      if (typeof window === 'undefined' || isExcludedRoute(window.location.pathname)) return
      const target = event.target as HTMLElement | null
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor || anchor.getAttribute('data-direct-contact') === 'true') return

      const rawHref = (anchor.getAttribute('href') || '').trim()
      const lowerHref = rawHref.toLowerCase()
      let method: ContactTriggerMethod | null = null

      if (lowerHref.includes('wa.me/') || lowerHref.includes('api.whatsapp.com')) {
        method = 'whatsapp'
      } else if (lowerHref.startsWith('tel:')) {
        method = 'phone'
      } else if (lowerHref.startsWith('mailto:')) {
        method = 'email'
      }

      if (!method) return

      // Cancel direct redirect to WhatsApp / Phone / Email and open the inquiry popup instead.
      // Do not stopPropagation so GA4 click tracking listeners still fire normally.
      event.preventDefault()
      openWelcomeInquiryPopup({
        method,
        reason: 'Quotation',
        productName: anchor.getAttribute('data-product-name') || undefined,
      })
    }

    window.addEventListener(OPEN_WELCOME_POPUP_EVENT, handleOpenEvent)
    document.addEventListener('click', handleContactLinkClick, { capture: true })
    return () => {
      window.removeEventListener(OPEN_WELCOME_POPUP_EVENT, handleOpenEvent)
      document.removeEventListener('click', handleContactLinkClick, { capture: true })
    }
  }, [router.asPath])

  useEffect(() => {
    const asPath = router.asPath || '/'
    const cleanPath = asPath.split('?')[0].split('#')[0]

    // Always remember last viewed product / search query even on first page before popup triggers
    if (!isExcludedPath(cleanPath)) {
      const remember = (): void => {
        const currentCtx = detectCurrentProductName(cleanPath, asPath)
        if (currentCtx) {
          saveLastProductContext(currentCtx.name, currentCtx.url)
        }
      }
      // Run immediately (slug/query) and once more after hydration so <h1> is accurate
      remember()
      const rememberTimer = window.setTimeout(remember, 350)
      if (isSuppressed()) {
        return () => window.clearTimeout(rememberTimer)
      }

      const visitedCount = recordVisitedPage(cleanPath)
      let cancelled = false
      let opened = false
      let timerPassed = false
      let hasScrolledEnough = false
      let retryTimer: number | null = null

      const tryOpen = (): void => {
        if (cancelled || opened || isSuppressed()) return
        if (isAnotherDialogOpen()) {
          retryTimer = window.setTimeout(tryOpen, 4000)
          return
        }
        opened = true
        try {
          window.sessionStorage.setItem(SESSION_SHOWN_KEY, '1')
        } catch {
          // Ignore storage errors
        }
        const detected = detectCurrentProductName(cleanPath, asPath) || readLastProductContext()
        if (detected) {
          setProductName((prev) => prev || detected.name)
          setSourceProductUrl((prev) => prev || detected.url)
        }
        setOpen(true)
      }

      if (visitedCount >= 2) {
        const multiTimer = window.setTimeout(tryOpen, MULTI_PAGE_DELAY_MS)
        return () => {
          cancelled = true
          window.clearTimeout(rememberTimer)
          window.clearTimeout(multiTimer)
          if (retryTimer !== null) window.clearTimeout(retryTimer)
        }
      }

      const handleScroll = (): void => {
        const doc = document.documentElement
        const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight)
        if (window.scrollY / scrollable >= MIN_SCROLL_RATIO) {
          hasScrolledEnough = true
          if (timerPassed) tryOpen()
        }
      }

      const singleTimer = window.setTimeout(() => {
        timerPassed = true
        if (hasScrolledEnough) tryOpen()
      }, SINGLE_PAGE_DELAY_MS)

      window.addEventListener('scroll', handleScroll, { passive: true })
      return () => {
        cancelled = true
        window.clearTimeout(rememberTimer)
        window.clearTimeout(singleTimer)
        if (retryTimer !== null) window.clearTimeout(retryTimer)
        window.removeEventListener('scroll', handleScroll)
      }
    }
  }, [router.asPath])

  const handleClose = (): void => {
    setOpen(false)
    if (!submitted && !openedManually) {
      savePopupState('dismissed')
    }
    setOpenedManually(false)
    setTriggerMethod(null)
  }

  const activeMeta = triggerMethod ? METHOD_META[triggerMethod] : null
  const formSourceLabel = activeMeta
    ? `Welcome Popup (${activeMeta.label}) - ${reason}`
    : `Welcome Popup - ${reason}`

  const formContext = {
    form_id: 'welcome_popup_form',
    form_source: triggerMethod ? `welcome_popup_${triggerMethod}` : 'welcome_popup',
    lead_type: 'general_contact' as const,
    product_name: productName.trim() || reason,
  }

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    if (loading) return
    setError('')

    const cleanName = contactName.trim()
    const cleanContact = contactInfo.trim()
    const cleanProduct = productName.trim()

    if (!cleanName || !cleanContact) {
      setError('Please enter your Name / Company Name and Email or Phone Number.')
      return
    }

    const isEmail = cleanContact.includes('@')
    setLoading(true)
    trackFormSubmitAttempt({ ...formContext, quantity: 1 })

    try {
      const messageParts = [`Request Type: ${reason}`]
      if (cleanProduct) messageParts.push(`Product: ${cleanProduct}`)
      if (sourceProductUrl) messageParts.push(`Link: ${sourceProductUrl}`)
      messageParts.push('Submitted via Welcome Popup')

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          company: cleanName,
          contact: cleanContact,
          email: isEmail ? cleanContact : undefined,
          phone: !isEmail ? cleanContact : undefined,
          itemName: cleanProduct || reason,
          quantity: 1,
          message: messageParts.join(' | '),
          source: formSourceLabel,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit right now. Please try again.')
      }

      const submissionId = String(data?._id || `welcome_popup_form:${Date.now()}`)
      trackLeadGenerated(submissionId, { ...formContext, quantity: 1 })
      savePopupState('submitted')
      setSubmitted(true)
    } catch (err: any) {
      setError(err?.message || 'Unable to send your request right now.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      aria-labelledby="welcome-popup-title"
      BackdropProps={{ sx: { backgroundColor: 'rgba(10, 25, 47, 0.42)' } }}
      PaperProps={{
        sx: {
          borderRadius: 2.5,
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(10, 25, 47, 0.28)',
        },
      }}
    >
      {/* Top Navy Header */}
      <Box sx={{ bgcolor: '#0A192F', color: 'common.white', px: 3, pt: 2.75, pb: 2.25, position: 'relative' }}>
        <IconButton
          onClick={handleClose}
          aria-label="Close popup"
          size="small"
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            color: 'rgba(255,255,255,0.75)',
            '&:hover': { color: 'common.white', bgcolor: 'rgba(255,255,255,0.12)' },
          }}
        >
          <X size={18} />
        </IconButton>

        <Typography
          variant="overline"
          sx={{ color: '#93C5FD', fontWeight: 700, letterSpacing: 1.4, fontSize: '0.68rem', display: 'block', mb: 0.5 }}
        >
          Aarfa Marine · 35+ Supplier Partnerships
        </Typography>
        <Typography id="welcome-popup-title" variant="h6" sx={{ fontWeight: 800, color: 'common.white', lineHeight: 1.3, pr: 3 }}>
          {activeMeta ? activeMeta.headline : 'Need Urgent Parts? We Quote Within 24 Hours'}
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.82rem', mt: 0.5, lineHeight: 1.5 }}>
          {activeMeta
            ? activeMeta.subtext
            : 'Fill the form below — backed by 35+ supplier partnerships, we source and send your quote within 24 hours.'}
        </Typography>
      </Box>

      <DialogContent sx={{ p: 3 }}>
        {submitted ? (
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                bgcolor: '#ECFDF5',
                color: '#059669',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 1.5,
              }}
            >
              <CheckCircle2 size={28} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', mb: 0.75 }}>
              Request Received
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem', mb: 2.5, lineHeight: 1.6 }}>
              Thank you! Our team received your <strong>{reason}</strong> request and will send a quote within 24 hours.
            </Typography>
            <Button variant="contained" onClick={handleClose} fullWidth sx={{ fontWeight: 700 }}>
              Continue Browsing
            </Button>
          </Box>
        ) : (
          <form onSubmit={handleSubmit} onFocus={() => trackFormStart(formContext)}>
            {/* Reason Selector Chips */}
            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'text.secondary', mb: 1 }}>
                How can we help?
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                {REASONS.map((item) => {
                  const selected = reason === item
                  return (
                    <Chip
                      key={item}
                      label={item}
                      size="small"
                      clickable
                      onClick={() => setReason(item)}
                      color={selected ? 'primary' : 'default'}
                      variant={selected ? 'filled' : 'outlined'}
                      sx={{ fontWeight: 600, fontSize: '0.74rem' }}
                    />
                  )
                })}
              </Box>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2, fontSize: '0.8rem' }}>
                {error}
              </Alert>
            )}

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
              <TextField
                fullWidth
                required
                size="small"
                name="name"
                type="text"
                autoComplete="name"
                label="Name / Company Name"
                placeholder="Your name or company / vessel name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
              />

              <TextField
                fullWidth
                required
                size="small"
                name="email"
                type="text"
                autoComplete="email"
                label="Email / Phone Number"
                placeholder="Email address or WhatsApp / phone"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
              />

              <TextField
                fullWidth
                size="small"
                name="product"
                type="text"
                autoComplete="off"
                label="Part / Model Name (Optional)"
                placeholder="e.g. Furuno GP-90, JRC Radar, or part number"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <Send size={16} />}
                sx={{ fontWeight: 700, py: 1.2, mt: 0.5 }}
              >
                {loading ? 'Sending...' : 'Get Quote Within 24 Hours'}
              </Button>

              <Button
                type="button"
                variant="text"
                size="small"
                onClick={handleClose}
                sx={{ color: 'text.secondary', fontSize: '0.78rem', textTransform: 'none' }}
              >
                Maybe later
              </Button>
            </Box>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default WelcomePopup

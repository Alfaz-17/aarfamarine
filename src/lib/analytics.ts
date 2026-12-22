import { SITE_CONFIG } from './site-config'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: Array<Record<string, unknown>>
  }
}

export type AnalyticsEventName =
  | 'page_view'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'contact_page_view'
  | 'rfq_form_start'
  | 'rfq_form_submit'
  | 'generate_lead'
  | 'view_item'
  | 'product_enquiry_click'
  | 'datasheet_download'
  | 'catalogue_download'
  | 'ebay_click'
  | 'consent_update'

export type ContactMethod = 'whatsapp' | 'phone' | 'email'

export interface ProductTrackingContext {
  product_name?: string
  product_model?: string
  product_category?: string
  manufacturer?: string
}

export interface ContactClickOptions extends ProductTrackingContext {
  location: string
  link_url?: string
  link_text?: string
}

export interface FormTrackingContext extends ProductTrackingContext {
  form_id: string
  form_source: string
  lead_type?: 'product_quote' | 'service_inquiry' | 'general_contact'
  quantity?: number
}

const EXCLUDED_ROUTE_PREFIXES = ['/admin', '/studio', '/api']
const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/i
const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i
const EMAIL_VALUE_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
const PHONE_VALUE_PATTERN = /\+?\d[\d\s().-]{7,}\d/

const FORBIDDEN_PARAM_KEYS = new Set([
  'name',
  'full_name',
  'fullname',
  'customer_name',
  'customername',
  'person_name',
  'company',
  'company_name',
  'companyname',
  'email',
  'customer_email',
  'customeremail',
  'phone',
  'customer_phone',
  'customerphone',
  'telephone',
  'mobile',
  'whatsapp',
  'contact',
  'message',
  'notes',
  'address',
  'street',
  'imo',
  'vessel_imo',
  'port',
])

const recentEventTimestamps = new Map<string, number>()
const emittedOnceKeys = new Set<string>()
const DEFAULT_DEDUPE_MS = 1200

export function isValidGtmId(id?: string): boolean {
  return Boolean(id && GTM_ID_PATTERN.test(id.trim()))
}

export function isValidGaId(id?: string): boolean {
  return Boolean(id && GA_ID_PATTERN.test(id.trim()))
}

export function getAnalyticsMode(): 'gtm' | 'ga4' | 'none' {
  if (isValidGtmId(SITE_CONFIG.gtmContainerId)) return 'gtm'
  if (isValidGaId(SITE_CONFIG.gaMeasurementId)) return 'ga4'
  return 'none'
}

export function isAnalyticsEnabledForRuntime(): boolean {
  return process.env.NODE_ENV === 'production' || SITE_CONFIG.analyticsDebug
}

export function isExcludedRoute(pathname: string): boolean {
  const cleanPath = String(pathname || '/').split('?')[0].split('#')[0].toLowerCase()
  return EXCLUDED_ROUTE_PREFIXES.some((prefix) => cleanPath === prefix || cleanPath.startsWith(`${prefix}/`))
}

export function getCleanPageLocation(rawUrl?: string): string {
  if (typeof window === 'undefined' && !rawUrl) return ''
  const target = rawUrl || window.location.href
  try {
    const parsed = new URL(target, typeof window !== 'undefined' ? window.location.origin : SITE_CONFIG.siteUrl)
    return `${parsed.origin}${parsed.pathname}`
  } catch {
    return String(target).split('?')[0].split('#')[0]
  }
}

export function sanitizeLinkUrl(rawUrl?: string): string {
  const value = String(rawUrl || '').trim()
  if (!value) return ''
  const lower = value.toLowerCase()
  if (lower.startsWith('tel:')) return 'tel:redacted'
  if (lower.startsWith('mailto:')) return 'mailto:redacted'
  if (lower.includes('wa.me/') || lower.includes('api.whatsapp.com')) {
    return 'https://wa.me/'
  }
  try {
    const parsed = new URL(value, typeof window !== 'undefined' ? window.location.origin : SITE_CONFIG.siteUrl)
    return `${parsed.origin}${parsed.pathname}`
  } catch {
    return value.split('?')[0].split('#')[0].slice(0, 180)
  }
}

export function sanitizeAnalyticsParams(params: Record<string, unknown> = {}): Record<string, unknown> {
  const clean: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(params)) {
    const normalizedKey = key.trim().toLowerCase()
    if (!normalizedKey || FORBIDDEN_PARAM_KEYS.has(normalizedKey)) continue
    if (value === undefined || value === null || value === '') continue

    if (typeof value === 'boolean' || typeof value === 'number') {
      if (typeof value === 'number' && !Number.isFinite(value)) continue
      clean[key] = value
      continue
    }

    if (typeof value === 'string') {
      const trimmed = value.trim()
      if (!trimmed) continue
      if (normalizedKey === 'link_url') {
        clean[key] = sanitizeLinkUrl(trimmed)
        continue
      }
      if (normalizedKey === 'page_location') {
        clean[key] = getCleanPageLocation(trimmed)
        continue
      }
      if (EMAIL_VALUE_PATTERN.test(trimmed)) continue
      if (PHONE_VALUE_PATTERN.test(trimmed) && !normalizedKey.includes('model') && !normalizedKey.includes('name')) {
        continue
      }
      clean[key] = trimmed.slice(0, 200)
    }
  }
  return clean
}

function shouldSkipDuplicate(eventName: string, dedupeKey?: string, windowMs = DEFAULT_DEDUPE_MS): boolean {
  const key = dedupeKey || eventName
  const now = Date.now()
  const prev = recentEventTimestamps.get(key)
  if (typeof prev === 'number' && now - prev < windowMs) {
    return true
  }
  recentEventTimestamps.set(key, now)
  if (recentEventTimestamps.size > 200) {
    const cutoff = now - 30000
    recentEventTimestamps.forEach((ts, storedKey) => {
      if (ts < cutoff) recentEventTimestamps.delete(storedKey)
    })
  }
  return false
}

export function resetAnalyticsDedupeState(): void {
  recentEventTimestamps.clear()
  emittedOnceKeys.clear()
}

export function pushDataLayer(eventName: AnalyticsEventName, params: Record<string, unknown> = {}): boolean {
  if (typeof window === 'undefined') return false
  if (isExcludedRoute(window.location.pathname)) return false

  const baseParams: Record<string, unknown> = {
    page_location: getCleanPageLocation(),
    page_title: typeof document !== 'undefined' ? document.title : '',
    ...params,
  }
  const cleanParams = sanitizeAnalyticsParams(baseParams)

  if (!isAnalyticsEnabledForRuntime()) {
    return false
  }

  const mode = getAnalyticsMode()
  if (SITE_CONFIG.analyticsDebug) {
    console.info(`[analytics:${mode}]`, eventName, cleanParams)
  }

  window.dataLayer = window.dataLayer || []
  if (mode === 'gtm') {
    window.dataLayer.push({ event: eventName, ...cleanParams })
    return true
  }

  if (mode === 'ga4' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, cleanParams)
    return true
  }

  return false
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, unknown> = {},
  options?: { dedupeKey?: string; onceKey?: string; dedupeWindowMs?: number }
): boolean {
  if (typeof window === 'undefined') return false
  if (options?.onceKey) {
    if (emittedOnceKeys.has(options.onceKey)) return false
    emittedOnceKeys.add(options.onceKey)
  }
  const dedupeKey = options?.dedupeKey || `${eventName}:${window.location.pathname}:${String(params.location || params.link_url || params.form_id || '')}`
  if (!options?.onceKey && shouldSkipDuplicate(eventName, dedupeKey, options?.dedupeWindowMs)) {
    return false
  }
  return pushDataLayer(eventName, params)
}

export function trackPageView(urlPath: string, title?: string): boolean {
  if (typeof window === 'undefined') return false
  const cleanPath = String(urlPath || '/').split('?')[0].split('#')[0]
  if (isExcludedRoute(cleanPath)) return false

  const cleanLocation = `${window.location.origin}${cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`}`
  return trackEvent(
    'page_view',
    {
      page_path: cleanPath,
      page_location: cleanLocation,
      page_title: title || (typeof document !== 'undefined' ? document.title : ''),
    },
    { dedupeKey: `page_view:${cleanPath}`, dedupeWindowMs: 800 }
  )
}

export function trackContactClick(method: ContactMethod, options: ContactClickOptions): boolean {
  const eventMap: Record<ContactMethod, AnalyticsEventName> = {
    whatsapp: 'whatsapp_click',
    phone: 'phone_click',
    email: 'email_click',
  }
  return trackEvent(
    eventMap[method],
    {
      contact_method: method,
      location: options.location,
      link_url: options.link_url || `${method === 'whatsapp' ? 'https://wa.me/' : `${method}:redacted`}`,
      link_text: options.link_text || method,
      product_name: options.product_name,
      product_model: options.product_model,
      product_category: options.product_category,
      manufacturer: options.manufacturer,
    },
    { dedupeKey: `${eventMap[method]}:${options.location}:${options.product_name || ''}` }
  )
}

export function trackFormStart(context: FormTrackingContext): boolean {
  if (typeof window === 'undefined') return false
  return trackEvent(
    'rfq_form_start',
    {
      form_id: context.form_id,
      form_source: context.form_source,
      lead_type: context.lead_type,
      product_name: context.product_name,
      product_model: context.product_model,
      product_category: context.product_category,
      manufacturer: context.manufacturer,
    },
    { onceKey: `rfq_form_start:${window.location.pathname}:${context.form_id}` }
  )
}

export function trackFormSubmitAttempt(context: FormTrackingContext): boolean {
  return trackEvent(
    'rfq_form_submit',
    {
      form_id: context.form_id,
      form_source: context.form_source,
      lead_type: context.lead_type,
      quantity: context.quantity,
      product_name: context.product_name,
      product_model: context.product_model,
      product_category: context.product_category,
      manufacturer: context.manufacturer,
    },
    { dedupeKey: `rfq_form_submit:${context.form_id}:${context.product_name || ''}`, dedupeWindowMs: 2000 }
  )
}

export function trackLeadGenerated(submissionId: string, context: FormTrackingContext): boolean {
  return trackEvent(
    'generate_lead',
    {
      submission_id: submissionId,
      form_id: context.form_id,
      form_source: context.form_source,
      lead_type: context.lead_type || 'general_contact',
      quantity: context.quantity,
      product_name: context.product_name,
      product_model: context.product_model,
      product_category: context.product_category,
      manufacturer: context.manufacturer,
    },
    { onceKey: `generate_lead:${submissionId}` }
  )
}

export function trackProductView(product: ProductTrackingContext & { product_id?: string }): boolean {
  if (typeof window === 'undefined') return false
  const identity = product.product_id || product.product_name || window.location.pathname
  return trackEvent(
    'view_item',
    {
      product_name: product.product_name,
      product_model: product.product_model,
      product_category: product.product_category,
      manufacturer: product.manufacturer,
    },
    { onceKey: `view_item:${window.location.pathname}:${identity}` }
  )
}

export function trackProductEnquiryClick(options: ProductTrackingContext & { location: string; link_text?: string }): boolean {
  return trackEvent(
    'product_enquiry_click',
    {
      location: options.location,
      link_text: options.link_text || 'Request Quote',
      product_name: options.product_name,
      product_model: options.product_model,
      product_category: options.product_category,
      manufacturer: options.manufacturer,
    },
    { dedupeKey: `product_enquiry_click:${options.location}:${options.product_name || ''}` }
  )
}

export function classifyDownloadEvent(url: string, linkText = ''): 'datasheet_download' | 'catalogue_download' {
  const combined = `${url} ${linkText}`.toLowerCase()
  if (/catalog|catalogue|brochure|linecard|line-card/.test(combined)) {
    return 'catalogue_download'
  }
  return 'datasheet_download'
}

export function trackDownload(
  fileUrl: string,
  options?: ProductTrackingContext & { link_text?: string }
): boolean {
  const cleanUrl = sanitizeLinkUrl(fileUrl)
  const fileName = cleanUrl.split('/').pop() || 'document.pdf'
  const extMatch = fileName.match(/\.([a-z0-9]+)$/i)
  const fileType = extMatch ? extMatch[1].toLowerCase() : 'pdf'
  const eventName = classifyDownloadEvent(cleanUrl, options?.link_text)

  return trackEvent(
    eventName,
    {
      file_name: fileName,
      file_type: fileType,
      link_url: cleanUrl,
      link_text: options?.link_text || fileName,
      product_name: options?.product_name,
      product_model: options?.product_model,
      product_category: options?.product_category,
      manufacturer: options?.manufacturer,
    },
    { dedupeKey: `${eventName}:${fileName}`, dedupeWindowMs: 2000 }
  )
}

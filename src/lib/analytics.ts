declare global {
  interface Window {
    gtag?: (...args: any[]) => void
    dataLayer?: any[]
  }
}

export type ConversionEventName =
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'contact_form_submit'
  | 'quote_request_submit'
  | 'ebay_click'

/**
 * Sends a conversion event to Google Analytics 4 if configured.
 */
export function trackEvent(eventName: ConversionEventName, params: Record<string, any> = {}) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params)
  }
}

export type ConsentChoice = 'granted' | 'denied'

const CONSENT_STORAGE_KEY = 'aarfa_analytics_consent'

export function readStoredConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

export function saveAndApplyConsent(choice: ConsentChoice): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice)
  } catch {
    // Ignore storage errors (private browsing / blocked storage)
  }

  window.dataLayer = window.dataLayer || []
  const payload = {
    analytics_storage: choice,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  }

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', payload)
  } else {
    const queue = function (this: unknown): void {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments as unknown as Record<string, unknown>)
    }
    ;(queue as (...args: unknown[]) => void)('consent', 'update', payload)
  }
  window.dataLayer.push({ event: 'consent_update', analytics_storage: choice })
}

export function openConsentPreferences(): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('aarfa:open-consent'))
}

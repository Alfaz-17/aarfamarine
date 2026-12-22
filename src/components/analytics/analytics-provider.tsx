import React, { useEffect, useRef } from 'react'
import { useRouter } from 'next/router'
import {
  isExcludedRoute,
  trackContactClick,
  trackDownload,
  trackPageView,
} from '@/lib/analytics'

const DOWNLOAD_EXT_PATTERN = /\.(pdf|docx?|xlsx?|zip)(\?|#|$)/i

/**
 * Tracks Next.js Pages Router SPA page views, future PDF datasheet/catalogue downloads,
 * and acts as a non-duplicating safety net for any contact links without explicit handlers.
 */
export const AnalyticsProvider: React.FC = () => {
  const router = useRouter()
  const lastTrackedPathRef = useRef<string>('')

  // Initialize baseline path so the very first SSR load is not double-counted on route events
  useEffect(() => {
    const initialPath = (router.asPath || '/').split('?')[0].split('#')[0]
    lastTrackedPathRef.current = initialPath

    const handleRouteChangeComplete = (url: string): void => {
      const cleanPath = String(url || '/').split('?')[0].split('#')[0]
      if (isExcludedRoute(cleanPath) || cleanPath === lastTrackedPathRef.current) return
      lastTrackedPathRef.current = cleanPath
      // Allow <Head><title> update to settle before capturing document.title
      window.setTimeout(() => {
        trackPageView(cleanPath, document.title)
      }, 60)
    }

    router.events.on('routeChangeComplete', handleRouteChangeComplete)
    return () => {
      router.events.off('routeChangeComplete', handleRouteChangeComplete)
    }
  }, [router.asPath, router.events])

  // Global delegated listener for downloadable files & untagged contact links
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent): void => {
      if (typeof window === 'undefined' || isExcludedRoute(window.location.pathname)) return
      const target = event.target as HTMLElement | null
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor) return

      const rawHref = anchor.getAttribute('href') || ''
      const lowerHref = rawHref.trim().toLowerCase()
      const linkText = (anchor.textContent || anchor.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 80)
      const explicitTracked = anchor.getAttribute('data-analytics-tracked') === 'true'

      if (DOWNLOAD_EXT_PATTERN.test(rawHref)) {
        if (!explicitTracked) {
          trackDownload(rawHref, {
            link_text: linkText,
            product_name: anchor.getAttribute('data-product-name') || undefined,
            product_model: anchor.getAttribute('data-product-model') || undefined,
            product_category: anchor.getAttribute('data-product-category') || undefined,
            manufacturer: anchor.getAttribute('data-manufacturer') || undefined,
          })
        }
        return
      }

      if (explicitTracked) return

      if (lowerHref.includes('wa.me/') || lowerHref.includes('api.whatsapp.com')) {
        trackContactClick('whatsapp', { location: 'delegated_link', link_url: rawHref, link_text: linkText })
      } else if (lowerHref.startsWith('tel:')) {
        trackContactClick('phone', { location: 'delegated_link', link_url: rawHref, link_text: linkText })
      } else if (lowerHref.startsWith('mailto:')) {
        trackContactClick('email', { location: 'delegated_link', link_url: rawHref, link_text: linkText })
      }
    }

    document.addEventListener('click', handleDocumentClick, { capture: true })
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true })
    }
  }, [])

  return null
}

import React, { FC } from 'react'
import Head from 'next/head'
import Script from 'next/script'
import type { AppProps } from 'next/app'
import { useRouter } from 'next/router'
import CssBaseline from '@mui/material/CssBaseline'
import { EmotionCache } from '@emotion/cache'
import { CacheProvider } from '@emotion/react'
import { createEmotionCache } from '@/utils'
import { MUIProvider } from '@/providers'
import { AuthProvider } from '@/components/contexts/auth-context'
import 'slick-carousel/slick/slick.css'
import '@/styles/globals.css'
import '@/styles/react-slick.css'
import { SEO } from '@/components/seo/SEO'
import { GlobalStructuredData } from '@/components/seo/structured-data'
import { NextPageWithLayout } from '@/interfaces/layout'
import { TopProgressBar } from '@/components/common/top-progress-bar'
import { AnalyticsProvider } from '@/components/analytics/analytics-provider'
import { ConsentBanner } from '@/components/common/consent-banner'
import { SITE_CONFIG } from '@/lib/site-config'
import { getAnalyticsMode, isAnalyticsEnabledForRuntime, isExcludedRoute } from '@/lib/analytics'

// Client-side cache, shared for the whole session of the user in the browser.
const clientSideEmotionCache = createEmotionCache()

type AppPropsWithLayout = AppProps & {
  emotionCache: EmotionCache
  Component: NextPageWithLayout
}

const App: FC<AppPropsWithLayout> = (props: AppPropsWithLayout) => {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props
  const router = useRouter()
  const isErrorPage = router.pathname === '/404' || router.pathname === '/_error'
  const isPrivateRoute = isExcludedRoute(router.pathname)
  const analyticsMode = getAnalyticsMode()
  const shouldLoadAnalytics = !isPrivateRoute && isAnalyticsEnabledForRuntime() && analyticsMode !== 'none'

  // Use the layout defined at the page level, if available
  const getLayout = Component.getLayout || ((page) => page)

  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <link rel="icon" type="image/png" href="/aarfa-logo.png" />
      </Head>
      {shouldLoadAnalytics && (
        <>
          <Script id="analytics-consent-default" strategy="beforeInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
              var storedConsent = null;
              try { storedConsent = window.localStorage.getItem('aarfa_analytics_consent'); } catch (e) {}
              window.gtag('consent', 'default', {
                analytics_storage: storedConsent === 'granted' ? 'granted' : 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                wait_for_update: 500
              });
              window.gtag('js', new Date());
            `}
          </Script>
          {analyticsMode === 'gtm' ? (
            <Script id="google-tag-manager" strategy="afterInteractive">
              {`
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${SITE_CONFIG.gtmContainerId}');
              `}
            </Script>
          ) : (
            <>
              <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.gaMeasurementId}`}
                strategy="afterInteractive"
              />
              <Script id="google-analytics" strategy="afterInteractive">
                {`
                  window.dataLayer = window.dataLayer || [];
                  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
                  window.gtag('js', new Date());
                  window.gtag('config', '${SITE_CONFIG.gaMeasurementId}', {
                    anonymize_ip: true,
                    send_page_view: true
                  });
                `}
              </Script>
            </>
          )}
        </>
      )}
      <SEO noindex={isErrorPage} />
      <GlobalStructuredData />
      <MUIProvider>
        {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
        <CssBaseline />
        <TopProgressBar />
        {!isPrivateRoute && <AnalyticsProvider />}
        <AuthProvider>
          {getLayout(<Component {...pageProps} />)}
        </AuthProvider>
        {!isPrivateRoute && <ConsentBanner />}
      </MUIProvider>
    </CacheProvider>
  )
}

export default App

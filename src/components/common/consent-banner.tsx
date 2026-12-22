import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { isExcludedRoute } from '@/lib/analytics'
import { ConsentChoice, readStoredConsent, saveAndApplyConsent } from '@/lib/consent'
import { useRouter } from 'next/router'

export const ConsentBanner: React.FC = () => {
  const router = useRouter()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (isExcludedRoute(router.pathname)) {
      setVisible(false)
      return
    }
    const existing = readStoredConsent()
    if (existing) {
      saveAndApplyConsent(existing)
      setVisible(false)
    } else {
      setVisible(true)
    }

    const handleOpen = (): void => setVisible(true)
    window.addEventListener('aarfa:open-consent', handleOpen)
    return () => window.removeEventListener('aarfa:open-consent', handleOpen)
  }, [router.pathname])

  const handleChoice = (choice: ConsentChoice): void => {
    saveAndApplyConsent(choice)
    setVisible(false)
  }

  if (!visible || isExcludedRoute(router.pathname)) return null

  return (
    <Box
      role="dialog"
      aria-label="Cookie and analytics preferences"
      sx={{
        position: 'fixed',
        bottom: { xs: 16, sm: 20 },
        left: { xs: 16, sm: 20 },
        right: { xs: 84, sm: 'auto' },
        maxWidth: 420,
        zIndex: 9990,
        bgcolor: 'common.white',
        color: 'text.primary',
        p: 2.25,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 14px 40px rgba(10, 25, 47, 0.16)',
      }}
    >
      <Typography sx={{ fontWeight: 700, fontSize: '0.88rem', mb: 0.75, color: 'primary.main' }}>
        Privacy &amp; Analytics Preferences
      </Typography>
      <Typography sx={{ fontSize: '0.78rem', lineHeight: 1.55, color: 'text.secondary', mb: 1.75 }}>
        We use optional analytics cookies to understand website performance and product interest. No personal names, emails, or phone numbers are sent to analytics.{' '}
        <Link href="/privacy" passHref>
          <Box component="a" sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'underline' }}>
            Privacy Policy
          </Box>
        </Link>
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Button
          size="small"
          variant="contained"
          onClick={() => handleChoice('granted')}
          sx={{ fontWeight: 700, fontSize: '0.76rem', px: 2 }}
        >
          Accept Analytics
        </Button>
        <Button
          size="small"
          variant="outlined"
          color="inherit"
          onClick={() => handleChoice('denied')}
          sx={{ fontWeight: 600, fontSize: '0.76rem', px: 2, borderColor: 'divider' }}
        >
          Essential Only
        </Button>
      </Box>
    </Box>
  )
}

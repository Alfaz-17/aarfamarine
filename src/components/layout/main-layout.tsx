import React, { FC, ReactNode } from 'react'
import Box from '@mui/material/Box'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import WhatsAppButton from '@/components/common/whatsapp-button'
import WelcomePopup from '@/components/common/welcome-popup'

interface Props {
  children: ReactNode
}

const MainLayout: FC<Props> = ({ children }) => {
  return (
    <Box component="main">
      <Header />
      {children}
      <Footer />
      <WhatsAppButton />
      <WelcomePopup />
    </Box>
  )
}

export default MainLayout

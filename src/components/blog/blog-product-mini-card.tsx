import React, { useState } from 'react'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CameraAltOutlinedIcon from '@mui/icons-material/CameraAltOutlined'
import { inferProductBrand, toReadableTitle } from '@/lib/catalog-seo'
import { toSlug } from '@/lib/site-config'

export interface BlogMiniProduct {
  _id: string
  title: string
  slug?: string
  canonicalSlug?: string
  image?: string
  brand?: { name?: string } | null
  brandName?: string
  condition?: string
  category?: { name?: string; mainCategory?: string } | null
}

interface BlogProductMiniCardProps {
  product: BlogMiniProduct
}

export const BlogProductMiniCard: React.FC<BlogProductMiniCardProps> = ({ product }) => {
  const [imgFailed, setImgFailed] = useState(false)
  const targetSlug = toSlug(product.canonicalSlug || product.slug || '')
  if (!targetSlug) return null

  const displayTitle = toReadableTitle(product.title || 'Marine Equipment')
  const brandName = inferProductBrand(product)
  const conditionLabel = product.condition === 'reconditioned' ? 'Reconditioned' : 'Used'
  const imageUrl = !imgFailed && product.image ? product.image : ''

  return (
    <Link href={`/products/${encodeURI(targetSlug)}`} passHref>
      <Box
        component="a"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.75,
          p: 1.5,
          bgcolor: '#F8FAFC',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1.5,
          textDecoration: 'none',
          height: '100%',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
          '&:hover': {
            borderColor: 'primary.main',
            bgcolor: 'common.white',
            boxShadow: '0 8px 20px rgba(10, 25, 47, 0.08)',
            transform: 'translateY(-2px)',
          },
          '&:hover .mini-card-cta': {
            color: 'primary.dark',
          },
        }}
      >
        {/* Thumbnail */}
        <Box
          sx={{
            width: 76,
            height: 76,
            flexShrink: 0,
            borderRadius: 1,
            bgcolor: 'common.white',
            border: '1px solid',
            borderColor: 'grey.200',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            p: imageUrl ? 0.5 : 0,
          }}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${displayTitle} — ${conditionLabel} marine equipment`}
              loading="lazy"
              onError={() => setImgFailed(true)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          ) : (
            <CameraAltOutlinedIcon sx={{ fontSize: 26, color: 'text.disabled' }} />
          )}
        </Box>

        {/* Details */}
        <Box sx={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
            {brandName && (
              <Typography
                component="span"
                sx={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: 0.6,
                  color: 'primary.main',
                }}
              >
                {brandName}
              </Typography>
            )}
            <Chip
              label={conditionLabel}
              size="small"
              sx={{
                height: 18,
                fontSize: '0.64rem',
                fontWeight: 700,
                bgcolor: 'rgba(30, 95, 166, 0.08)',
                color: 'primary.dark',
              }}
            />
          </Box>
          <Typography
            component="h3"
            sx={{
              fontSize: '0.88rem',
              fontWeight: 700,
              color: 'text.primary',
              lineHeight: 1.35,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {displayTitle}
          </Typography>
          <Box
            className="mini-card-cta"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.4,
              color: 'primary.main',
              fontSize: '0.76rem',
              fontWeight: 700,
              mt: 0.25,
            }}
          >
            <span>View Details</span>
            <ArrowForwardIcon sx={{ fontSize: 13 }} />
          </Box>
        </Box>
      </Box>
    </Link>
  )
}

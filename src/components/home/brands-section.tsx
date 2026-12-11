import React, { FC } from 'react'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { toSlug } from '@/lib/site-config'

interface BrandsSectionProps {
  brands?: any[]
}

const STATIC_BRANDS = [
  'FURUNO',
  'JRC',
  'SAILOR',
  'Raytheon Anschütz',
  'Kongsberg',
  'SPERRY MARINE',
  'SIMRAD',
  'KODEN',
  'TOKYO KEIKI',
  'GARMIN',
  'SAMYUNG',
  'NSR',
  'KELVIN HUGHES',
]

const BrandsSection: FC<BrandsSectionProps> = ({ brands = [] }) => {
  const validImageBrands = (brands || []).filter((b) => b.image)
  const hasImages = validImageBrands.length > 0
  const brandDirectory =
    brands && brands.length > 0
      ? brands.map((b) => ({ name: b.name.trim(), slug: toSlug(b.name) }))
      : STATIC_BRANDS.map((name) => ({ name, slug: toSlug(name) }))

  return (
    <Box
      sx={{
        backgroundColor: 'common.white',
        py: { xs: 5, md: 7 },
        borderTop: '1px solid',
        borderBottom: '1px solid',
        borderColor: 'grey.200',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ textAlign: 'center', mb: 4, px: 2 }}>
        <Typography
          component="h2"
          variant="subtitle2"
          sx={{
            color: 'text.secondary',
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: 'uppercase',
            display: 'inline-block',
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -8,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 40,
              height: 2,
              bgcolor: 'primary.light',
            },
          }}
        >
          We Deal with All Marine Brands
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: { xs: 4, md: 8 },
          alignItems: 'center',
          animation: `scroll ${(hasImages ? validImageBrands.length : STATIC_BRANDS.length) * 4}s linear infinite`,
          width: 'max-content',
          '@keyframes scroll': {
            '0%': { transform: 'translateX(0)' },
            '100%': { transform: 'translateX(-50%)' },
          },
        }}
      >
        {hasImages ? (
          <>
            {validImageBrands.map((brand) => (
              <Link key={brand._id} href={`/brands/${toSlug(brand.name)}`} passHref>
                <Box
                  component="a"
                  aria-label={`${brand.name} marine equipment`}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: { xs: 110, sm: 130, md: 150 },
                    height: { xs: 44, sm: 52, md: 60 },
                    opacity: 0.7,
                    transition: 'opacity 0.3s',
                    '&:hover': { opacity: 1 },
                  }}
                >
                  <img
                    src={brand.image}
                    alt={`${brand.name.trim()} marine navigation and automation equipment`}
                    loading="lazy"
                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                  />
                </Box>
              </Link>
            ))}
            <Box aria-hidden="true" sx={{ display: 'flex', gap: { xs: 4, md: 8 }, alignItems: 'center' }}>
              {validImageBrands.map((brand) => (
                <Box
                  key={`${brand._id}-clone`}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: { xs: 110, sm: 130, md: 150 },
                    height: { xs: 44, sm: 52, md: 60 },
                    opacity: 0.7,
                  }}
                >
                  <img
                    src={brand.image}
                    alt=""
                    loading="lazy"
                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                  />
                </Box>
              ))}
            </Box>
          </>
        ) : (
          <>
            {STATIC_BRANDS.map((brand) => (
              <Link key={brand} href={`/brands/${toSlug(brand)}`} passHref>
                <Typography
                  component="a"
                  variant="button"
                  sx={{
                    fontSize: { xs: '12px', md: '14px' },
                    fontWeight: 700,
                    color: 'text.disabled',
                    letterSpacing: 2,
                    whiteSpace: 'nowrap',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {brand}
                </Typography>
              </Link>
            ))}
            <Box aria-hidden="true" sx={{ display: 'flex', gap: { xs: 4, md: 8 }, alignItems: 'center' }}>
              {STATIC_BRANDS.map((brand) => (
                <Typography
                  key={`${brand}-clone`}
                  variant="button"
                  sx={{
                    fontSize: { xs: '12px', md: '14px' },
                    fontWeight: 700,
                    color: 'text.disabled',
                    letterSpacing: 2,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {brand}
                </Typography>
              ))}
            </Box>
          </>
        )}
      </Box>

      {/* Crawlable plain-text brand links for search engines & buyers */}
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1 }}>
          {brandDirectory.map((b) => (
            <Link key={b.slug} href={`/brands/${b.slug}`} passHref>
              <Box
                component="a"
                sx={{
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 1,
                  border: '1px solid',
                  borderColor: 'grey.200',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'text.secondary',
                  textDecoration: 'none',
                  '&:hover': { borderColor: 'primary.main', color: 'primary.main', bgcolor: '#1E5FA60A' },
                }}
              >
                {b.name}
              </Box>
            </Link>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export default BrandsSection

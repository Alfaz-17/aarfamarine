/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  staticPageGenerationTimeout: 180,
  reactStrictMode: false,
  images: {
    domains: ['res.cloudinary.com', 'cdn.sanity.io'],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },
  async headers() {
    return [
      {
        // Static assets caching (fonts, images)
        source: '/(.*)\\.(jpg|jpeg|png|webp|avif|svg|ico|woff|woff2|ttf|otf)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Security headers for all routes
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.aarfamarine.com',
          },
        ],
        destination: 'https://aarfamarine.com/:path*',
        permanent: true,
      },
      {
        source: '/product/:id',
        destination: '/products/:id',
        permanent: true,
      },
      {
        source: '/products/jrc-nnn-31',
        destination: '/products/JRC-JLR-31-GPS-COMPASS-NNN-31-SENSOR-UNIT-USED',
        permanent: true,
      },
      {
        source: '/blog/used-vs-new-marine-radar',
        destination: '/blog/how-to-buy-used-marine-radar',
        permanent: true,
      },
    ];
  },
  poweredByHeader: false,
  compress: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  modularizeImports: {
    '@mui/icons-material': {
      transform: '@mui/icons-material/{{member}}',
    },
  },
  compiler: {
    styledComponents: true,
  },
}

module.exports = nextConfig

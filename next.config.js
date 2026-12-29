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
        // Security headers for all routes (+ block indexing on Vercel preview/staging deployments)
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          ...(process.env.VERCEL_ENV === 'preview'
            ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
            : []),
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
        statusCode: 301,
      },
      {
        source: '/product/:id',
        destination: '/products/:id',
        statusCode: 301,
      },
      {
        source: '/products/jrc-nnn-31',
        destination: '/products/jrc-jlr-31-gps-compass-nnn-31-sensor-unit-used',
        statusCode: 301,
      },
      {
        source: '/products/jrc-ncr-333-navtex-receiver-naw-333-antenna-full-set%20used',
        destination: '/products/jrc-ncr-333-navtex-receiver-naw-333-antenna-full-set-used',
        statusCode: 301,
      },
      {
        source: '/products/FURUNO-NX-700A-NX-700-NAVTEX-RECEIVER-USED-',
        destination: '/products/furuno-nx-700a-nx-700-navtex-receiver-used',
        statusCode: 301,
      },
      {
        source: '/products/nsr-nsi-1000-shipborne-ais-class-a-panel-',
        destination: '/products/nsr-nsi-1000-shipborne-ais-class-a-panel',
        statusCode: 301,
      },
      {
        source: '/blog/used-vs-new-marine-radar',
        destination: '/blog/how-to-buy-used-marine-radar',
        statusCode: 301,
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

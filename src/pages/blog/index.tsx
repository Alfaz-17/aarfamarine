import React from 'react'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'

import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData } from '@/components/seo/structured-data'
import { BLOG_POSTS } from '@/data/blog-posts'

const BlogIndexPage: NextPageWithLayout = () => {
  return (
    <>
      <SEO
        title="Maritime Electronics & Alang Spares Blog"
        description="Practical technical guides on used marine radar, ECDIS checks, gyro compass troubleshooting, IMO SOLAS carriage rules, and Alang ship spares."
        canonicalUrl="/blog"
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
        ]}
      />

      <PageHero
        title="Maritime Insights & Technical Guides"
        subtitle="Practical engineering guides on used marine radar, ECDIS, gyro compasses, automation spares, and Alang shipyard sourcing."
        image="/images/marine-bridge.jpg"
        headingComponent="div"
      />

      <Box sx={{ py: { xs: 7, md: 10 }, backgroundColor: 'background.default', minHeight: '60vh' }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 5 }}>
            <Typography variant="h1" sx={{ fontSize: { xs: '1.75rem', md: '2.25rem' }, fontWeight: 800, color: 'primary.main', mb: 1.5 }}>
              Marine Electronics Guides &amp; Technical Articles
            </Typography>
            <Typography sx={{ color: 'text.secondary', maxWidth: 760, lineHeight: 1.75 }}>
              Written by Aarfa Marine engineers in Bhavnagar, these guides help ship managers, superintendents, and marine electricians evaluate reconditioned navigation spares, avoid compatibility mistakes, and prepare fast port deliveries.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {BLOG_POSTS.map((post) => (
              <Grid item xs={12} sm={6} md={4} key={post.slug}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 22px 50px rgba(10,31,64,0.12)' },
                  }}
                >
                  <CardMedia
                    component="img"
                    image={post.image}
                    alt={`${post.title} — Aarfa Marine guide`}
                    loading="lazy"
                    sx={{
                      height: { xs: 190, md: 200 },
                      objectFit: 'cover',
                    }}
                  />
                  <CardContent sx={{ flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                      <Chip label={post.category} size="small" color="primary" variant="outlined" sx={{ fontWeight: 700, fontSize: '0.7rem' }} />
                      <Typography variant="caption" color="text.secondary">
                        {post.readingTime}
                      </Typography>
                    </Box>
                    <Typography component="h2" variant="h5" sx={{ mb: 1.5, lineHeight: 1.35, fontWeight: 700 }}>
                      <Link href={`/blog/${post.slug}`} passHref>
                        <Box component="a" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                          {post.title}
                        </Box>
                      </Link>
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 3, flexGrow: 1, fontSize: '0.92rem', lineHeight: 1.65 }}>
                      {post.excerpt}
                    </Typography>
                    <Link href={`/blog/${post.slug}`} passHref>
                      <Button component="a" variant="text" sx={{ alignSelf: 'flex-start', fontWeight: 700, px: 0 }}>
                        Read Full Guide →
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  )
}

BlogIndexPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default BlogIndexPage

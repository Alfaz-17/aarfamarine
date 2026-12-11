import React from 'react'
import { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { SEO } from '@/components/seo/SEO'
import {
  ArticleStructuredData,
  BreadcrumbStructuredData,
  FAQStructuredData,
} from '@/components/seo/structured-data'
import { BLOG_POSTS, getBlogPostBySlug, type BlogPost } from '@/data/blog-posts'

interface BlogDetailProps {
  post: BlogPost
}

const BlogDetailPage: NextPageWithLayout<BlogDetailProps> = ({ post }) => {
  return (
    <>
      <SEO
        title={post.title}
        description={post.metaDescription}
        canonicalUrl={`/blog/${post.slug}`}
        ogImage={post.image}
        ogType="article"
        keywords={[post.primaryKeyword, post.category, 'Aarfa Marine', 'Alang Shipyard']}
      />
      <ArticleStructuredData
        title={post.title}
        description={post.metaDescription}
        slug={post.slug}
        image={post.image}
        publishedAt={post.publishedAt}
        updatedAt={post.updatedAt}
        authorName={post.author}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
      />
      <FAQStructuredData faqs={post.faqs} />

      <PageHero title={post.title} subtitle={post.excerpt} image={post.image} compact />

      <Box sx={{ py: { xs: 5, md: 8 }, bgcolor: 'background.default' }}>
        <Container maxWidth="md">
          <Box sx={{ mb: 4, pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Breadcrumbs aria-label="breadcrumb" sx={{ fontSize: '0.9rem', color: 'text.secondary', mb: 2 }}>
              <Link href="/" passHref>
                <Box component="a" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                  Home
                </Box>
              </Link>
              <Link href="/blog" passHref>
                <Box component="a" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                  Blog
                </Box>
              </Link>
              <Typography sx={{ color: 'text.primary', fontWeight: 600 }}>{post.category}</Typography>
            </Breadcrumbs>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', color: 'text.secondary', fontSize: '0.88rem' }}>
              <Chip label={post.category} size="small" color="primary" />
              <Typography component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>
                By {post.author}
              </Typography>
              <Typography component="span">Published: {post.publishedAt}</Typography>
              <Typography component="span">Updated: {post.updatedAt}</Typography>
              <Typography component="span">{post.readingTime}</Typography>
            </Box>
          </Box>

          <Box component="article" sx={{ bgcolor: 'common.white', p: { xs: 3, md: 5 }, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h1" sx={{ fontSize: { xs: '1.7rem', md: '2.2rem' }, fontWeight: 800, color: 'primary.main', mb: 3 }}>
              {post.title}
            </Typography>

            {post.sections.map((section, idx) => (
              <Box key={idx} sx={{ mb: 5 }}>
                <Typography component="h2" sx={{ fontSize: { xs: '1.3rem', md: '1.55rem' }, fontWeight: 800, color: 'text.primary', mb: 1.5 }}>
                  {section.heading}
                </Typography>

                {/* Direct AEO Answer-First Summary */}
                <Typography
                  sx={{
                    p: 2,
                    mb: 2.5,
                    bgcolor: '#F8FAFC',
                    borderLeft: '4px solid #1E5FA6',
                    color: 'text.primary',
                    fontWeight: 500,
                    lineHeight: 1.75,
                  }}
                >
                  {section.answerLead}
                </Typography>

                {section.paragraphs.map((p, pIdx) => (
                  <Typography key={pIdx} sx={{ color: 'text.secondary', lineHeight: 1.85, mb: 2 }}>
                    {p}
                  </Typography>
                ))}

                {section.bullets && (
                  <Box component="ul" sx={{ pl: 3, mb: 2.5, color: 'text.secondary', '& li': { mb: 1, lineHeight: 1.75 } }}>
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </Box>
                )}

                {section.table && (
                  <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', my: 3 }}>
                    <Table size="small">
                      <TableHead sx={{ bgcolor: 'grey.100' }}>
                        <TableRow>
                          {section.table.headers.map((h) => (
                            <TableCell key={h} sx={{ fontWeight: 700 }}>
                              {h}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {section.table.rows.map((row, rIdx) => (
                          <TableRow key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <TableCell key={cIdx} sx={{ fontWeight: cIdx === 0 ? 600 : 400 }}>
                                {cell}
                              </TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </Box>
            ))}

            {/* FAQs */}
            {post.faqs.length > 0 && (
              <Box sx={{ mt: 5, pt: 4, borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography component="h2" sx={{ fontSize: '1.35rem', fontWeight: 800, mb: 2.5, color: 'text.primary' }}>
                  Frequently Asked Questions
                </Typography>
                {post.faqs.map((faq, idx) => (
                  <Accordion key={idx} disableGutters elevation={0} sx={{ border: '1px solid', borderColor: 'divider', mb: 1.5, '&:before': { display: 'none' } }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography component="h3" sx={{ fontWeight: 700, fontSize: '0.98rem' }}>
                        {faq.question}
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ pt: 0 }}>
                      <Typography sx={{ color: 'text.secondary', lineHeight: 1.75 }}>{faq.answer}</Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            )}

            {/* Internal Links + CTA */}
            <Box sx={{ mt: 5, pt: 4, borderTop: '1px solid', borderColor: 'divider' }}>
              <Typography component="h2" sx={{ fontSize: '1.15rem', fontWeight: 700, mb: 2 }}>
                Explore Matching Equipment &amp; Services
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 4 }}>
                {post.internalLinks.map((link) => (
                  <Link key={link.href} href={link.href} passHref>
                    <Chip component="a" clickable label={link.label} color="primary" variant="outlined" sx={{ fontWeight: 600 }} />
                  </Link>
                ))}
              </Box>

              <Box sx={{ p: 3, bgcolor: '#0A192F', color: 'common.white', borderRadius: 1.5, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'common.white' }}>
                    Need Tested Marine Spares Fast?
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>
                    Send your model number or vessel IMO to our Bhavnagar sales engineers.
                  </Typography>
                </Box>
                <Link href={`/contact?message=${encodeURIComponent(`Inquiry from guide: ${post.title}`)}`} passHref>
                  <Button component="a" variant="contained" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                    Request a Quote
                  </Button>
                </Link>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: BLOG_POSTS.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps = async (context) => {
  const { slug } = context.params as { slug: string }
  const post = getBlogPostBySlug(slug)
  if (!post) return { notFound: true }
  return { props: { post } }
}

BlogDetailPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default BlogDetailPage

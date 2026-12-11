import React from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Chip from '@mui/material/Chip'
import { CASE_STUDIES } from '@/data/services-seo'

interface CaseStudiesSectionProps {
  title?: string
  subtitle?: string
  bgcolor?: string
}

export function CaseStudiesSection({
  title = 'Vessel Refit & Spares Case Studies',
  subtitle = 'Field Engineering Track Record',
  bgcolor = 'common.white',
}: CaseStudiesSectionProps) {
  return (
    <Box sx={{ py: { xs: 7, md: 10 }, bgcolor, borderTop: '1px solid', borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 5 }}>
          <Typography
            variant="caption"
            sx={{ color: 'primary.light', fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', display: 'block', mb: 1 }}
          >
            {subtitle}
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.7rem', md: '2.25rem' }, fontWeight: 800, color: 'primary.main' }}>
            {title}
          </Typography>
        </Box>
        <Grid container spacing={3}>
          {CASE_STUDIES.map((cs) => (
            <Grid item xs={12} md={6} key={cs.id}>
              <Box sx={{ p: 3.5, height: '100%', borderRadius: 1.5, border: '1px solid', borderColor: 'divider', bgcolor: '#F8FAFC' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
                  <Chip label={cs.vesselType} size="small" color="primary" />
                  <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    {cs.timeline} · {cs.location}
                  </Typography>
                </Box>
                <Typography component="h3" sx={{ fontSize: '1.12rem', fontWeight: 800, mb: 1.5, color: 'text.primary' }}>
                  {cs.title}
                </Typography>
                <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', mb: 1 }}>
                  <strong>Problem:</strong> {cs.problem}
                </Typography>
                <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', mb: 1 }}>
                  <strong>Solution:</strong> {cs.solution}
                </Typography>
                <Typography sx={{ fontSize: '0.9rem', color: '#065F46', fontWeight: 600 }}>
                  <strong>Result:</strong> {cs.result}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}

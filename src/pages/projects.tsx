import React from 'react'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { ProjectsSection, BrandsSection, CtaBand } from '@/components/home'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData } from '@/components/seo/structured-data'
import { CaseStudiesSection } from '@/components/common/case-studies-section'

const Projects: NextPageWithLayout = () => {
  return (
    <>
      <SEO
        title="Marine Electronics Projects & Vessel Case Studies"
        description="View Aarfa Marine's bridge navigation refits, radar replacements, ECDIS installations, and gyro compass overhauls across 500+ vessels."
        canonicalUrl="/projects"
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Projects', url: '/projects' },
        ]}
      />

      <PageHero 
        title="Trusted Projects & Case Studies" 
        subtitle="Explore our recent work where we've supplied, installed, and commissioned navigation and automation systems for global fleets."
        image="/images/bridge-nav.jpg"
      />

      <ProjectsSection />

      <CaseStudiesSection bgcolor="background.default" />

      <CtaBand tone="dark" />

      <BrandsSection />
    </>
  )
}

Projects.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default Projects

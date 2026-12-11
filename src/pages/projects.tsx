import React from 'react'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import PageHero from '@/components/page-hero'
import { ProjectsSection, BrandsSection, CtaBand } from '@/components/home'
import { SEO } from '@/components/seo/SEO'
import { BreadcrumbStructuredData } from '@/components/seo/structured-data'

const Projects: NextPageWithLayout = () => {
  return (
    <>
      <SEO
        title="Marine Electronics Projects & Installations"
        description="View Aarfa Marine's bridge navigation installations, refits, and commissioning work across commercial vessels."
        canonicalUrl="/projects"
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Projects', url: '/projects' },
        ]}
      />

      <PageHero 
        title="Trusted Projects" 
        subtitle="Explore our recent work where we've supplied, installed, and commissioned navigation and automation systems for global fleets."
        image="/images/bridge-nav.jpg"
      />

      <ProjectsSection />

      <CtaBand tone="dark" />

      <BrandsSection />
    </>
  )
}

Projects.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default Projects

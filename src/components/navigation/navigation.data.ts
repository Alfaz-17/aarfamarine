import type { Navigation } from '@/interfaces/navigation'

export const navigations: Navigation[] = [
  {
    label: 'Home',
    path: '/',
  },
  {
    label: 'About Us',
    path: '/about',
    children: [
      { label: 'Who We Are', path: '/about#who-we-are' },
      { label: 'Our Story', path: '/about#our-story' },
      { label: 'The Team', path: '/about#the-team' },
    ]
  },
  {
    label: 'Products',
    path: '/products',
    children: [
      { label: 'Navigation', path: '/products/navigation' },
      { label: 'Automation', path: '/products/automation' },
      { label: 'Communication', path: '/products/communication' },
      { label: 'Brands Directory', path: '/brands' },
    ]
  },
  {
    label: 'Services',
    path: '/services',
  },
  {
    label: 'Blog',
    path: '/blog',
  },
  {
    label: 'Projects',
    path: '/projects',
  },
  {
    label: 'Gallery',
    path: '/gallery',
  },
  {
    label: 'Contact Us',
    path: '/contact',
  },
]

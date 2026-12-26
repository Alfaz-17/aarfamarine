export const SITE_CONFIG = {
  name: 'Aarfa Marine',
  legalName: 'Aarfa Marine',
  tagline: 'Marine Navigation, Communication & Automation Equipment Supplier',
  siteUrl: 'https://aarfamarine.com',
  logoPath: '/aarfa-logo.png',
  twitterHandle: '@aarfamarine',
  foundingYear: '2018',
  founder: 'Mr. Afjal Sarvaiya',
  primaryPhone: '+91 9081811248',
  primaryPhoneRaw: '+919081811248',
  whatsappNumber: '919081811248',
  secondaryPhones: ['+91 8160002323', '+91 8306161422'],
  primaryEmail: 'sales@aarfamarine.com',
  secondaryEmails: ['aarfamarine@gmail.com', 'info@aarfamarine.com'],
  address: {
    street: 'Navapara Prime, Shop No. 28, Haluria Chowk to Navapara Road',
    multiline: 'Navapara Prime, Shop No. 28\nHaluria Chowk to Navapara Road\nBhavnagar 364001, Gujarat, India',
    city: 'Bhavnagar',
    region: 'Gujarat',
    postalCode: '364001',
    country: 'IN',
    countryName: 'India',
    geo: {
      latitude: 21.7645,
      longitude: 72.1416,
    },
  },
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/aarfa-marine-25120b335/',
    ebay: 'https://www.ebay.com/usr/aarfa_marine',
    whatsapp: 'https://wa.me/919081811248',
  },
  warrantyStatement:
    'Warranty: 3 months on used equipment and 6 months on new equipment. Used and reconditioned marine equipment is sourced from Alang shipyard in Bhavnagar, Gujarat, with condition notes and inspection details confirmed in writing on each quotation.',
  gtmContainerId: (process.env.NEXT_PUBLIC_GTM_ID || '').trim(),
  gaMeasurementId: (process.env.NEXT_PUBLIC_GA_ID ?? 'G-C5GTC0V0S9').trim(),
  analyticsDebug: process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === 'true',
  indexNowKey: process.env.INDEXNOW_KEY || 'a8f4c2e91b7d40f3a6e59c82d14b7e30',
} as const

export const MAIN_CATEGORY_SLUGS = ['navigation', 'communication', 'automation'] as const
export type MainCategorySlug = (typeof MAIN_CATEGORY_SLUGS)[number]

export const MAIN_CATEGORY_MAP: Record<
  MainCategorySlug,
  { name: 'Navigation' | 'Communication' | 'Automation'; title: string; h1: string; description: string; image: string }
> = {
  navigation: {
    name: 'Navigation',
    title: 'Used & Reconditioned Marine Navigation Equipment Supplier',
    h1: 'Marine Navigation Equipment & Ship Bridge Spares',
    description:
      'Used and reconditioned marine radar, ECDIS, gyro compass, GPS, AIS, autopilot, and VDR systems sourced from Alang Shipyard and shipped worldwide.',
    image: '/images/categories/Navigation.jpg',
  },
  communication: {
    name: 'Communication',
    title: 'Marine Communication & GMDSS Equipment Supplier',
    h1: 'Marine Communication, GMDSS & Satellite Spares',
    description:
      'Tested reconditioned GMDSS radios, Inmarsat satellite terminals, VHF transceivers, antennas, and navigation spare parts for commercial ships worldwide.',
    image: '/images/categories/Communication.jpg',
  },
  automation: {
    name: 'Automation',
    title: 'Marine Automation & Engine Control Spares Supplier',
    h1: 'Marine Automation & Engine Room Control Systems',
    description:
      'Reconditioned engine alarm monitoring systems, fire alarms, oil mist detectors, tank gauging, temperature/pressure controllers, and boiler spares from Alang.',
    image: '/images/categories/Automation.png',
  },
}

/**
 * Converts a name (brand, category, service) into a clean, ASCII URL slug.
 */
export function toSlug(value: string): string {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function isMainCategorySlug(value: string): value is MainCategorySlug {
  return (MAIN_CATEGORY_SLUGS as readonly string[]).includes(value.toLowerCase())
}

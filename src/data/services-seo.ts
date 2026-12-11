import { SITE_CONFIG } from '@/lib/site-config'

export interface ServiceSEOProfile {
  scope: string[]
  compliance: string
  faqs: Array<{ question: string; answer: string }>
}

const DEFAULT_PROFILE: ServiceSEOProfile = {
  scope: [
    'On-board fault inspection and system diagnostics',
    'Replacement with compatible used or reconditioned OEM assemblies',
    'Power supply and bridge interface signal verification',
    'Operational handover and quotation-confirmed service terms',
  ],
  compliance:
    'Service scope, port attendance availability, and applicable terms are confirmed in writing on quotation.',
  faqs: [
    {
      question: 'How do I book installation or troubleshooting support?',
      answer: `Share your equipment model, vessel name, and current or next port via our Contact page, WhatsApp (${SITE_CONFIG.primaryPhone}), or ${SITE_CONFIG.primaryEmail} so our team can confirm attendance availability.`,
    },
    {
      question: 'Can you supply replacement spares alongside service support?',
      answer:
        'Yes. Aarfa Marine trades in used and reconditioned marine navigation, communication, and automation equipment sourced from Alang shipyard and supports installation and troubleshooting.',
    },
  ],
}

export const SERVICE_SEO_PROFILES: Record<string, ServiceSEOProfile> = {
  radar: {
    scope: [
      'Marine radar display, processor, keyboard, and topside unit diagnostics',
      'Replacement of matching radar assemblies sourced from Alang shipyard',
      'Heading, speed, and bridge peripheral interface checks',
      'Post-installation operational check with vessel crew',
    ],
    compliance:
      'Equipment compatibility, port attendance schedule, and service terms are confirmed in writing on quotation.',
    faqs: [
      {
        question: 'Which marine radar brands do you supply spares and service for?',
        answer:
          'We trade in used and reconditioned marine radar assemblies and parts across brands in our catalog including Furuno, JRC, Kelvin Hughes, Sperry Marine, and Tokyo Keiki.',
      },
      ...DEFAULT_PROFILE.faqs,
    ],
  },
  ecdis: {
    scope: [
      'ECDIS display, processor, and trackball hardware diagnostics',
      'Replacement with compatible marine monitor or processor hardware',
      'NMEA sensor interfacing checks for GPS, gyro compass, AIS, and speed log',
      'Operational verification with shipboard bridge officers',
    ],
    compliance:
      'Hardware compatibility and service terms are confirmed in writing on quotation.',
    faqs: [
      {
        question: 'Can I inquire about replacing only a faulty ECDIS monitor?',
        answer:
          'Yes. Share the exact model and serial number of your existing ECDIS monitor or processor when requesting a quote.',
      },
      ...DEFAULT_PROFILE.faqs,
    ],
  },
}

export function getServiceSEOProfile(slug: string): ServiceSEOProfile {
  return SERVICE_SEO_PROFILES[slug] || DEFAULT_PROFILE
}

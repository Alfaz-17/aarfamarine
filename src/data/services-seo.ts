export interface ServiceSEOProfile {
  scope: string[]
  compliance: string
  faqs: Array<{ question: string; answer: string }>
}

const DEFAULT_PROFILE: ServiceSEOProfile = {
  scope: [
    'On-board fault diagnostics and root-cause inspection',
    'Replacement with bench-tested OEM modules or assemblies',
    'Power supply, grounding, and NMEA 0183/2000 signal verification',
    'Operational sea-trial or dockside testing with crew handover',
  ],
  compliance:
    'Installation and testing procedures follow IMO SOLAS Chapter V guidelines and manufacturer calibration tolerances.',
  faqs: [
    {
      question: 'Which ports do Aarfa Marine service engineers attend?',
      answer:
        'Our Bhavnagar engineering team attends vessels across Gujarat and Indian ports (including Alang, Bhavnagar, Pipavav, Hazira, Kandla, Mundra, and Mumbai) and provides remote troubleshooting alongside tested spares worldwide.',
    },
    {
      question: 'Can you supply both the spare part and installation support?',
      answer:
        'Yes. We supply bench-tested bridge and automation spares alongside experienced marine electronics engineers.',
    },
  ],
}

export const SERVICE_SEO_PROFILES: Record<string, ServiceSEOProfile> = {
  radar: {
    scope: [
      'X-Band and S-Band scanner gearbox, rotary coupler, and magnetron replacement',
      'Display, keyboard, and processor board diagnostics',
      'Heading line alignment, range calibration, and ARPA/AIS target overlay setup',
      'Performance monitor verification for PSC and annual survey readiness',
    ],
    compliance: 'Tested in alignment with IMO MSC.192(79) radar performance and ARPA target tracking requirements.',
    faqs: [
      {
        question: 'Do you repair both X-Band and S-Band marine radars?',
        answer:
          'Yes. Our engineers service Furuno, JRC, Kelvin Hughes, Sperry Marine, and Tokyo Keiki X-Band and S-Band radar installations.',
      },
      ...DEFAULT_PROFILE.faqs,
    ],
  },
  ecdis: {
    scope: [
      'ECDIS processor, Hatteland monitor, and trackball panel replacement',
      'NMEA interfacing for GPS, Gyro, Speed Log, AIS, and Radar overlay',
      'Backup arrangement checks and alarm management testing',
      'Hardware readiness checks for IHO S-52 and ENC chart loading',
    ],
    compliance: 'Configured in alignment with SOLAS Chapter V ECDIS carriage and backup rules.',
    faqs: [
      {
        question: 'Can you swap an ECDIS unit without losing chart licenses?',
        answer:
          'In many cases we match the processor hardware or replace only the faulty power/display assembly so your vessel retains its existing ENC license setup.',
      },
      ...DEFAULT_PROFILE.faqs,
    ],
  },
}

export function getServiceSEOProfile(slug: string): ServiceSEOProfile {
  return SERVICE_SEO_PROFILES[slug] || DEFAULT_PROFILE
}

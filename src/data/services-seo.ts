export interface CaseStudy {
  id: string
  title: string
  vesselType: string
  location: string
  timeline: string
  problem: string
  solution: string
  result: string
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'bulk-carrier-radar-refit',
    title: 'X-Band Marine Radar Display & Magnetron Replacement on Bulk Carrier',
    vesselType: 'Panamax Bulk Carrier (42,000 DWT)',
    location: 'Kandla / Mundra Anchorage, Gujarat',
    timeline: '18 Hours Turnaround',
    problem:
      'Vessel arrived with a weak magnetron and faulty radar video processor PCB on a Furuno FAR-2117 system ahead of port state inspection.',
    solution:
      'Sourced a bench-tested matching Furuno processor unit and magnetron from our Bhavnagar stock, dispatched an engineer on board, tuned receiver sensitivity, and verified ARPA tracking.',
    result:
      'Radar restored to full compliance within 18 hours with zero voyage delay and 60% cost savings versus new OEM replacement.',
  },
  {
    id: 'tanker-ecdis-commissioning',
    title: 'Dual-Station ECDIS Display Replacement & Sensor Interfacing',
    vesselType: 'Product Tanker',
    location: 'Bhavnagar / Pipavav Port',
    timeline: '24 Hours Turnaround',
    problem:
      'Primary 24-inch marine ECDIS display suffered backlight inverter failure, leaving only the backup station operational.',
    solution:
      'Supplied a pre-tested Hatteland type-approved marine monitor from Alang stock, matched dimming/serial communication settings, and verified GPS, gyro, and AIS overlays.',
    result:
      'Full dual-ECDIS redundancy restored prior to departure while preserving existing vessel chart licenses.',
  },
  {
    id: 'container-gyro-repeater-overhaul',
    title: 'Gyro Compass Steering & Bearing Repeater Calibration',
    vesselType: 'Feeder Container Vessel',
    location: 'West Coast Port Support + Remote Dispatch',
    timeline: '24-Hour Air Dispatch',
    problem:
      'Bridge wing bearing repeater failed due to moisture ingress, creating heading discrepancy during pilotage.',
    solution:
      'Tested a matching Raytheon Anschutz bearing repeater with watertight housing in our workshop, shared live video proof, and dispatched via express courier to the ship agent.',
    result:
      'Plug-and-play installation by the chief electrician restored synchronized bridge-wing bearings before next port entry.',
  },
  {
    id: 'osv-engine-alarm-troubleshoot',
    title: 'Engine Room Alarm & Oil Mist Detector Module Replacement',
    vesselType: 'Offshore Supply Vessel',
    location: 'Export Dispatch to UAE Port Agent',
    timeline: '48 Hours Door-to-Agent',
    problem:
      'Discontinued engine alarm monitoring I/O module triggered repeated false channel faults with a 5-week OEM factory lead time.',
    solution:
      'Verified exact PCB hardware revision from nameplate photos, bench-tested a replacement module under 24VDC load, and shipped via DHL.',
    result:
      'Engine monitoring channel faults cleared on install, avoiding drydock or off-hire penalties.',
  },
]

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
    'All installation and testing procedures follow IMO SOLAS Chapter V guidelines and manufacturer calibration tolerances.',
  faqs: [
    {
      question: 'Which ports do Aarfa Marine service engineers attend?',
      answer:
        'Our Bhavnagar engineering team attends vessels across Gujarat and major Indian ports (Alang, Bhavnagar, Pipavav, Hazira, Kandla, Mundra, Mumbai) and provides remote troubleshooting plus tested spares worldwide.',
    },
    {
      question: 'Can you supply both the spare part and installation support?',
      answer:
        'Yes. We maintain ready stock of tested bridge and automation spares alongside experienced marine electronics engineers for complete turnkey repair.',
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
    compliance: 'Tested to IMO MSC.192(79) radar performance and ARPA target tracking requirements.',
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

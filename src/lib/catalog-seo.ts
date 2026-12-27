import { MAIN_CATEGORY_MAP, SITE_CONFIG, type MainCategorySlug } from '@/lib/site-config'

export interface FAQItem {
  question: string
  answer: string
}

const KNOWN_BRANDS: Array<{ name: string; aliases: string[] }> = [
  { name: 'Raytheon Anschütz', aliases: ['RAYTHEON ANSCHUTZ', 'RAYTHEON ANSCHÜTZ', 'ANSCHUTZ', 'ANSCHÜTZ', 'RAYTHEON'] },
  { name: 'Tokyo Keiki', aliases: ['TOKYO KEIKI'] },
  { name: 'Sperry Marine', aliases: ['SPERRY MARINE', 'SPERRY'] },
  { name: 'Kelvin Hughes', aliases: ['KELVIN HUGHES'] },
  { name: 'Sailor', aliases: ['SAILOR COBHAM', 'SAILOR', 'SAILLOR'] },
  { name: 'Furuno', aliases: ['FURUNO'] },
  { name: 'JRC', aliases: ['JRC'] },
  { name: 'Koden', aliases: ['KODEN'] },
  { name: 'Simrad', aliases: ['SIMRAD'] },
  { name: 'Robertson', aliases: ['ROBERTSON'] },
  { name: 'Yokogawa', aliases: ['YOKOGAWA'] },
  { name: 'Tokimec', aliases: ['TOKIMEC'] },
  { name: 'Kongsberg', aliases: ['KONGSBERG'] },
  { name: 'Samyung', aliases: ['SAMYUNG'] },
  { name: 'NSR', aliases: ['NSR'] },
  { name: 'Garmin', aliases: ['GARMIN'] },
  { name: 'Intellian', aliases: ['INTELLIAN'] },
  { name: 'McMurdo', aliases: ['MCMURDO'] },
  { name: 'Consilium', aliases: ['CONSILIUM', 'CONSILLIUM'] },
  { name: 'Danelec', aliases: ['DANELEC'] },
  { name: 'Transas', aliases: ['TRANSAS'] },
  { name: 'Jotron', aliases: ['JOTRON'] },
  { name: 'Entel', aliases: ['ENTEL'] },
  { name: 'Wärtsilä', aliases: ['WARTSILA', 'WÄRTSILÄ'] },
  { name: 'Marinelite', aliases: ['MARINELITE'] },
  { name: 'Young', aliases: ['R.M. YOUNG', 'RM YOUNG', 'YOUNG'] },
  { name: 'Saracom', aliases: ['SARACOM'] },
  { name: 'Skipper', aliases: ['SKIPPER'] },
  { name: 'Hatteland', aliases: ['HATTELAND'] },
  { name: 'Raymarine', aliases: ['RAYMARINE', 'RAY MARINE'] },
  { name: 'FTGMDC', aliases: ['FTGMDC'] },
  { name: 'Navitron', aliases: ['NAVITRON'] },
  { name: 'Netwave', aliases: ['NETWAVE'] },
  { name: 'AMI', aliases: ['AMI'] },
  { name: 'Headway', aliases: ['HEADWAY'] },
  { name: 'Samsung', aliases: ['SAMSUNG'] },
  { name: 'Ocean Voyager', aliases: ['OCEAN VOYAGER'] },
  { name: 'DEIF', aliases: ['DEIF'] },
  { name: 'Walker', aliases: ['WALKER'] },
  { name: 'Skanti', aliases: ['SKANTI'] },
  { name: 'OKI', aliases: ['OKI'] },
  { name: 'Cassens & Plath', aliases: ['CASSENS & PLATH', 'CASSENS PLATH'] },
  { name: 'Goldsea', aliases: ['GOLDSEA'] },
  { name: 'C-Plath', aliases: ['C-PLATH', 'C. PLATH'] },
  { name: 'ComNav', aliases: ['COMNAV'] },
  { name: 'MX Marine', aliases: ['MX MARINE'] },
  { name: 'Jung-A Marine', aliases: ['JUNG-A MARINE', 'JUNG-A'] },
  { name: 'Japan Marina', aliases: ['JAPAN MARINA', 'JMC'] },
  { name: 'Cobham', aliases: ['COBHAM'] },
]

const UPPERCASE_TOKENS = new Set([
  'JRC',
  'NSR',
  'GPS',
  'AIS',
  'ECDIS',
  'VDR',
  'SVDR',
  'SSAS',
  'GMDSS',
  'BNWAS',
  'NAVTEX',
  'ATU',
  'VHF',
  'UHF',
  'MF',
  'HF',
  'OMD',
  'AVR',
  'PPM',
  'SOG',
  'COG',
  'ROT',
  'LCD',
  'CRT',
  'TFT',
  'IMO',
  'SOLAS',
  'FTGMDC',
  'OEM',
  'AC',
  'DC',
  'II',
  'III',
  'IV',
  'AMI',
  'DEIF',
  'OKI',
  'MKD',
  'MK2',
  'MKII',
  'REV',
  'WSDI',
  'MID',
  'DGPS',
])

const SINGULAR_CATEGORY_LABELS: Record<string, string> = {
  'gyro compass': 'Gyro Compass',
  'marine ecdis': 'Marine ECDIS',
  autopilots: 'Marine Autopilot',
  'vdr svdr': 'VDR / SVDR',
  'satellite compass': 'Satellite Compass',
  'echo sounders': 'Echo Sounder',
  'doppler speedlog': 'Doppler Speed Log',
  gps: 'GPS Navigator',
  ais: 'AIS System',
  navtex: 'NAVTEX Receiver',
  printer: 'Marine Printer',
  'd fax': 'Weather Fax',
  antenna: 'Marine Antenna',
  anemometer: 'Marine Anemometer',
  'bearing repeater': 'Bearing Repeater',
  bnwas: 'BNWAS System',
  'magnetic compass': 'Magnetic Compass',
  atu: 'Antenna Tuning Unit',
  'marine radar': 'Marine Radar',
  'hatteland display': 'Marine Display',
  'control equipment': 'Marine Control Equipment',
}

const CATEGORY_CHECKLIST_NOTES: Record<string, { role: string; verifyPoints: string[]; blogHref: string; blogLabel: string }> = {
  'gyro compass': {
    role: 'Heading reference systems used to stabilize radar, ECDIS, AIS, and autopilot equipment on commercial vessels.',
    verifyPoints: [
      'Confirm whether you require the master compass, sensitive element / gyrosphere, control box, or repeater unit.',
      'Check heading signal format compatibility (stepper, synchro, or NMEA 0183) with your bridge peripherals.',
      'Confirm power input and mounting configuration with our team before ordering.',
    ],
    blogHref: '/blog/gyro-compass-troubleshooting',
    blogLabel: 'Gyro Compass Maintenance & Sourcing Guide',
  },
  'marine ecdis': {
    role: 'Electronic chart display and information hardware for commercial bridge navigation and route monitoring.',
    verifyPoints: [
      'Verify whether the quote covers the complete workstation, display monitor only, processor chassis, or trackball unit.',
      'Confirm serial interfacing (GPS, gyro compass, AIS, speed log) and existing bridge console cutout dimensions.',
      'Chart permits, type approvals, and vessel compliance requirements remain the vessel operator’s responsibility.',
    ],
    blogHref: '/blog/buying-used-ecdis-checklist',
    blogLabel: 'Buying Used ECDIS: Buyer Checklist',
  },
  'marine radar': {
    role: 'Bridge target detection and collision avoidance equipment across X-Band and S-Band commercial installations.',
    verifyPoints: [
      'Verify exact OEM series code, radar band (X-Band or S-Band), and whether you need a display, processor, keyboard, or scanner.',
      'Check heading, speed, and AIS interface board compatibility with your bridge navigation network.',
      'Request clear front, rear connector, and nameplate photographs on your formal quotation.',
    ],
    blogHref: '/blog/how-to-buy-used-marine-radar',
    blogLabel: 'How to Buy Used Marine Radar',
  },
  'vdr svdr': {
    role: 'Voyage Data Recorder and Simplified VDR hardware designed to capture bridge audio, radar, and sensor data.',
    verifyPoints: [
      'Specify whether you need the data acquisition unit (DCU), protective capsule (DRU), hard disk unit, PCB board, or power supply module.',
      'Confirm exact OEM part number and software/hardware series matching your vessel’s fitted VDR installation.',
      'All inspection notes and quotation terms are confirmed in writing prior to dispatch.',
    ],
    blogHref: '/blog/how-to-choose-used-s-vdr',
    blogLabel: 'How to Choose a Used VDR / S-VDR & Spares',
  },
  ais: {
    role: 'Automatic Identification System units and displays used to exchange vessel static, dynamic, and voyage data.',
    verifyPoints: [
      'Check whether the listing supplies a display/control unit only, transponder only, junction box, or a complete AIS set.',
      'Match exact model and connector pinout against your ship’s existing AIS installation before ordering.',
    ],
    blogHref: '/blog/class-a-ais-guide',
    blogLabel: 'Class A AIS Guide: Koden KAT-100 & NSR NSI-1000',
  },
  'magnetic compass': {
    role: 'Primary independent magnetic heading backup used on commercial vessels alongside gyro and satellite compasses.',
    verifyPoints: [
      'Confirm bowl condition (no large bubbles or leaks), dial clarity, and gimbal ring integrity from actual photos.',
      'Measure bowl diameter, flange pattern, and lighting voltage before ordering to ensure binnacle fit.',
      'Deviation adjustment after installation must be completed by a qualified compass adjuster under flag/class rules.',
    ],
    blogHref: '/blog/marine-magnetic-compass-guide',
    blogLabel: 'Marine Magnetic Compass: How to Choose & Check',
  },
  gps: {
    role: 'Commercial marine GPS and DGPS navigators, remote displays, and antennas providing position, COG, and SOG inputs.',
    verifyPoints: [
      'Confirm whether you need the full set with GPS antenna or the display / sensor unit only.',
      'For legacy GPS units (such as older Furuno GP-90 series), request firmware verification details on GPS week rollover if needed.',
    ],
    blogHref: '/blog/gps-vs-dgps',
    blogLabel: 'GPS vs DGPS: Marine Buying Guide',
  },
  navtex: {
    role: 'GMDSS NAVTEX receivers and active antennas receiving 518 kHz, 490 kHz, and 4209.5 kHz safety broadcasts.',
    verifyPoints: [
      'Confirm whether the unit supplied is the display/receiver unit only, complete with active antenna, or replacement thermal printer.',
      'Verify DC power input and printer/paper requirements with your ship’s radio/navigation officer prior to dispatch.',
    ],
    blogHref: '/blog/used-navtex-receiver-comparison',
    blogLabel: 'Used NAVTEX: Furuno NX-700 vs Samyung SNX-300 vs JRC NCR-333',
  },
  printer: {
    role: 'Thermal and dot-matrix bridge printers used with GMDSS NAVTEX and communication consoles.',
    verifyPoints: [
      'Confirm exact printer module part number and parent NAVTEX/GMDSS terminal model using a nameplate photo.',
    ],
    blogHref: '/blog/used-navtex-what-to-check',
    blogLabel: 'Used NAVTEX & Bridge Printer Buying Guide',
  },
  magnetron: {
    role: 'RF magnetron assemblies for marine X-Band and S-Band radar transceivers.',
    verifyPoints: [
      'Confirm exact radar model, band (X-Band or S-Band), and magnetron part code from the nameplate photo.',
      'Check mounting flange, connector orientation, and transceiver compatibility before ordering.',
    ],
    blogHref: '/blog/how-to-buy-used-marine-radar',
    blogLabel: 'How to Buy Used Marine Radar',
  },
  'bearing repeater': {
    role: 'Bridge-wing and steering repeaters connected to the ship’s master gyro compass.',
    verifyPoints: [
      'Confirm master gyro model and signal format (stepper, synchro, or NMEA 0183) before ordering.',
      'Share front bezel and rear nameplate photos to verify an exact match.',
    ],
    blogHref: '/blog/gyro-compass-troubleshooting',
    blogLabel: 'Gyro Compass & Repeater Troubleshooting Guide',
  },
  'satellite compass': {
    role: 'GNSS / GPS satellite compass systems supplying heading, position, SOG, COG, and motion data to bridge equipment.',
    verifyPoints: [
      'Confirm whether the listing supplies the sensor unit only, display only, or a complete set with cables.',
      'Check output interface compatibility with your fitted radar, ECDIS, AIS, and autopilot.',
    ],
    blogHref: '/blog/gps-vs-dgps',
    blogLabel: 'GPS vs DGPS & Satellite Compass Guide',
  },
  'hatteland display': {
    role: 'Marine bridge monitors and LCD panels commonly paired with ECDIS, radar, and integrated bridge consoles.',
    verifyPoints: [
      'Verify exact model code, screen size, video input connectors, and panel cutout dimensions.',
      'Confirm AC/DC power input rating before installation.',
    ],
    blogHref: '/blog/buying-used-ecdis-checklist',
    blogLabel: 'Buying Used ECDIS & Bridge Displays Checklist',
  },
  autopilot: {
    role: 'Shipboard autopilot control units and course computers interfacing with steering gear and heading sensors.',
    verifyPoints: [
      'Share your steering system and gyro/GPS compass details to confirm signal compatibility.',
      'Confirm whether you need the control head only, rudder feedback, or complete processor unit.',
    ],
    blogHref: '/blog/used-marine-navigation-equipment-checklist',
    blogLabel: 'Buying Used Marine Navigation Equipment Checklist',
  },
  'echo sounder': {
    role: 'Bridge echo sounders measuring under-keel water depth for safe navigation and port approaches.',
    verifyPoints: [
      'Confirm whether the transducer, matching box, or printer paper/module is included.',
      'Verify transducer frequency compatibility with your existing hull fitting before ordering.',
    ],
    blogHref: '/blog/imo-solas-navigation-requirements',
    blogLabel: 'IMO Navigation Equipment Overview',
  },
  speedlog: {
    role: 'Doppler speed logs supplying speed-through-water and/or speed-over-ground outputs to radar, ECDIS, and autopilot.',
    verifyPoints: [
      'Verify whether you need the bridge display, processor box, junction box, or transducer assembly.',
      'Check NMEA / pulse output format against your connected navigation equipment.',
    ],
    blogHref: '/blog/imo-solas-navigation-requirements',
    blogLabel: 'IMO Navigation Equipment Overview',
  },
  bnwas: {
    role: 'Bridge Navigational Watch Alarm System panels, motion sensors, and reset units.',
    verifyPoints: [
      'Confirm exact panel/module part number and required reset units or PIR motion sensors.',
      'Verify DC supply and alarm relay connections with your vessel electrical diagram.',
    ],
    blogHref: '/blog/imo-solas-navigation-requirements',
    blogLabel: 'IMO Navigation Equipment Overview',
  },
}

export function resolveCategoryChecklistNote(rawCategoryName: string): {
  role: string
  verifyPoints: string[]
  blogHref: string
  blogLabel: string
} | null {
  const norm = String(rawCategoryName || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
  if (!norm) return null
  if (CATEGORY_CHECKLIST_NOTES[norm]) return CATEGORY_CHECKLIST_NOTES[norm]
  if (norm.includes('navtex')) return CATEGORY_CHECKLIST_NOTES.navtex
  if (norm.includes('printer')) return CATEGORY_CHECKLIST_NOTES.printer
  if (norm.includes('magnetron')) return CATEGORY_CHECKLIST_NOTES.magnetron
  if (norm.includes('radar')) return CATEGORY_CHECKLIST_NOTES['marine radar']
  if (norm.includes('ecdis')) return CATEGORY_CHECKLIST_NOTES['marine ecdis']
  if (norm.includes('hatteland') || norm.includes('display')) return CATEGORY_CHECKLIST_NOTES['hatteland display']
  if (norm.includes('vdr') || norm.includes('svdr')) return CATEGORY_CHECKLIST_NOTES['vdr svdr']
  if (norm.includes('ais')) return CATEGORY_CHECKLIST_NOTES.ais
  if (norm.includes('magnetic')) return CATEGORY_CHECKLIST_NOTES['magnetic compass']
  if (norm.includes('satellite') || norm.includes('gps compass')) return CATEGORY_CHECKLIST_NOTES['satellite compass']
  if (norm.includes('bearing') || norm.includes('repeater')) return CATEGORY_CHECKLIST_NOTES['bearing repeater']
  if (norm.includes('gyro')) return CATEGORY_CHECKLIST_NOTES['gyro compass']
  if (norm.includes('gps') || norm.includes('dgps')) return CATEGORY_CHECKLIST_NOTES.gps
  if (norm.includes('autopilot')) return CATEGORY_CHECKLIST_NOTES.autopilot
  if (norm.includes('echo sounder') || norm.includes('echosounder')) return CATEGORY_CHECKLIST_NOTES['echo sounder']
  if (norm.includes('speedlog') || norm.includes('speed log')) return CATEGORY_CHECKLIST_NOTES.speedlog
  if (norm.includes('bnwas')) return CATEGORY_CHECKLIST_NOTES.bnwas
  return null
}

/**
 * Extracts key-value specification rows whether stored as an object or HTML table string.
 */
export function normalizeSpecifications(rawSpecs: any): Array<[string, string]> {
  if (!rawSpecs) return []

  if (typeof rawSpecs === 'object' && !Array.isArray(rawSpecs)) {
    return Object.entries(rawSpecs)
      .filter(([, val]) => val !== null && val !== undefined && String(val).trim() !== '')
      .map(([key, val]) => [key, String(val)])
  }

  if (typeof rawSpecs === 'string' && rawSpecs.trim()) {
    const rows: Array<[string, string]> = []
    const trMatches = rawSpecs.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || []
    for (const tr of trMatches) {
      const cells = tr.match(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi) || []
      if (cells.length >= 2) {
        const clean = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
        const k = clean(cells[0] || '')
        const v = clean(cells[1] || '')
        if (k && v) rows.push([k, v])
      }
    }
    return rows
  }

  return []
}

/**
 * Infers manufacturer brand from DB fields or explicitly named brand tokens inside the product title.
 */
export function inferProductBrand(product: any): string {
  const dbBrand = product?.brand?.name?.trim() || product?.brandName?.trim()
  if (dbBrand) {
    return formatBrandDisplay(dbBrand)
  }

  const upperTitle = String(product?.title || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()

  for (const entry of KNOWN_BRANDS) {
    for (const alias of entry.aliases) {
      const normalizedAlias = alias.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      const regex = new RegExp(`(^|[^A-Z0-9])${normalizedAlias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^A-Z0-9]|$)`, 'i')
      if (regex.test(upperTitle)) {
        return entry.name
      }
    }
  }

  return ''
}

function formatBrandDisplay(raw: string): string {
  const clean = raw.trim()
  if (!clean) return ''
  const upper = clean.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()
  const found = KNOWN_BRANDS.find(
    (b) =>
      b.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase() === upper ||
      b.aliases.includes(upper)
  )
  if (found) return found.name
  return toReadableTitle(clean)
}

/**
 * Extracts a genuine model or part code from sku, model, or product title without falling back to DB ObjectIds.
 */
export function extractModelCode(product: any): string {
  const explicit = String(product?.sku || product?.model || '').trim()
  if (explicit) return explicit

  const title = String(product?.title || '').trim()
  const matches = title.match(/\b[A-Z0-9]{1,8}(?:[-/.][A-Z0-9]{1,8})+\b|\b[A-Z]{1,5}\d{2,5}[A-Z]?\b|\b\d{3,5}\b/gi) || []
  return matches.join(' / ').slice(0, 60)
}

const TYPO_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\btunnimg\b/gi, 'Tuning'],
  [/\bsaillor\b/gi, 'Sailor'],
  [/\banchutz\b/gi, 'Anschütz'],
  [/\bconsillium\b/gi, 'Consilium'],
]

function fixCommonMarineTypos(text: string): string {
  let out = text
  for (const [pattern, replacement] of TYPO_REPLACEMENTS) {
    out = out.replace(pattern, replacement)
  }
  return out
}

const SUBCATEGORY_INTROS: Array<{ keys: string[]; intro: string }> = [
  { keys: ['marine radar', 'radar'], intro: 'Used marine radar displays, scanners and processors. Tell us which part you need and your radar model.' },
  { keys: ['marine ecdis', 'ecdis'], intro: 'Used ECDIS units and displays. Confirm model, software and chart requirements before ordering.' },
  { keys: ['gyro compass'], intro: 'Used gyro compass units and parts. Send the model and part number.' },
  { keys: ['satellite compass', 'gps compass'], intro: 'Used satellite compass sets and sensors. Each listing states what is included; confirm cables and accessories on quotation.' },
  { keys: ['gps', 'dgps'], intro: 'Used GPS and DGPS navigators, displays and antennas from Furuno, JRC, Koden and others.' },
  { keys: ['ais'], intro: 'Used AIS transponders, display units and junction boxes. Check whether you need a full set.' },
  { keys: ['autopilots', 'autopilot'], intro: 'Used autopilot units. Share your steering system details for compatibility.' },
  { keys: ['vdr svdr', 'vdr', 'svdr'], intro: 'Used VDR and S-VDR units and spares. Confirm approval needs with your surveyor.' },
  { keys: ['echo sounders', 'echo sounder'], intro: 'Used echo sounder units. Ask which transducer or printer parts are included.' },
  { keys: ['doppler speedlog', 'speed log', 'speed logs', 'speedlog'], intro: 'Used Doppler speed log units and spares.' },
  { keys: ['navtex'], intro: 'Used NAVTEX receivers, antennas and full sets.' },
  { keys: ['printer', 'printers'], intro: 'Marine printers for NAVTEX, radio and navigation systems. Send your equipment model.' },
  { keys: ['d fax', 'dfax', 'weather fax'], intro: 'Used weather fax units.' },
  { keys: ['atu', 'antenna tuning unit'], intro: 'Antenna tuning units for MF/HF radio. Send your radio model.' },
  { keys: ['antenna', 'antennas'], intro: 'Used marine antennas. Check the matching terminal or receiver.' },
  { keys: ['bearing repeater', 'bearing repeaters', 'gyro repeater'], intro: 'Used gyro repeaters. Send a nameplate photo to match the part number.' },
  { keys: ['magnetic compass'], intro: 'Used magnetic compasses. Ask for photos and dimensions.' },
  { keys: ['anemometer'], intro: 'Used wind sensors and displays.' },
  { keys: ['bnwas'], intro: 'Used bridge watch alarm units and parts.' },
  { keys: ['magnetron', 'magnetrons'], intro: 'Radar magnetrons. Send the radar model and magnetron type.' },
]

/**
 * Converts shouting ALL-CAPS product titles or descriptions into natural casing while preserving acronyms and model numbers.
 */
export function toReadableTitle(text: string): string {
  const trimmed = String(text || '').replace(/\s+/g, ' ').trim()
  if (!trimmed) return ''

  const letters = trimmed.replace(/[^a-zA-Z]/g, '')
  const isAllCaps = letters.length > 4 && letters === letters.toUpperCase()
  if (!isAllCaps) return fixCommonMarineTypos(trimmed)

  const words = trimmed.split(' ')
  return fixCommonMarineTypos(
    words
      .map((word, idx) => {
        const cleanToken = word.replace(/[^A-Za-z0-9-]/g, '')
        const nextToken = words[idx + 1] || ''
        if (UPPERCASE_TOKENS.has(cleanToken.toUpperCase())) return word.toUpperCase()
        if (/[0-9]/.test(cleanToken) && cleanToken.length <= 16) return word.toUpperCase()
        if (/^[A-Z]{2,5}$/i.test(cleanToken) && /^[0-9]/.test(nextToken)) return word.toUpperCase()
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      })
      .join(' ')
  )
}

/**
 * Strips raw Markdown tokens (#, **, bullets) and visible keyword-dump lines from CMS/DB text into clean plain paragraphs.
 */
export function cleanProductTextBlocks(raw: string): string[] {
  const normalized = String(raw || '').replace(/\r\n/g, '\n').trim()
  if (!normalized) return []

  const blocks = normalized
    .split(/\n{2,}/)
    .map((block) =>
      block
        .replace(/^#{1,6}\s+/gm, '')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/^\s*[-*]\s+/gm, '• ')
        .replace(/\b(meta\s+keywords?|seo\s+keywords?|target\s+keywords?)\s*:[\s\S]*$/gi, '')
        .replace(/\s+/g, ' ')
        .trim()
    )
    .filter((block) => {
      if (!block) return false
      if (/^(meta\s+keywords?|seo\s+keywords?|keywords?)\s*:/i.test(block)) return false
      const commaCount = (block.match(/,/g) || []).length
      if (commaCount >= 6 && block.split(/[.!?]/).length <= 2) return false
      return true
    })

  // Drop a redundant first heading line that simply repeats the product title
  if (blocks.length > 1 && blocks[0].length < 95 && /used\s*\/?\s*reconditioned|–\s*used$/i.test(blocks[0])) {
    blocks.shift()
  }

  return blocks.map((b) => {
    const fixed = fixCommonMarineTypos(b)
    const letters = fixed.replace(/[^a-zA-Z]/g, '')
    if (letters.length > 20 && letters === letters.toUpperCase()) {
      const lower = fixed.toLowerCase()
      return fixCommonMarineTypos(lower.charAt(0).toUpperCase() + lower.slice(1))
    }
    return fixed
  })
}

export function getSingularCategoryLabel(categoryName: string): string {
  const key = String(categoryName || '').trim().toLowerCase()
  if (!key) return 'Marine Equipment'
  return SINGULAR_CATEGORY_LABELS[key] || toReadableTitle(categoryName)
}

function fitWithinChars(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLen) return clean
  const sliced = clean.slice(0, maxLen - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  return `${(lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).trim()}.`
}

/**
 * Computes SEO title (max 60 chars), meta description (max 155 chars), and H1 using editable DB fields and factual fallbacks.
 */
export function buildProductSeoMeta(
  product: any,
  override?: { seoTitle?: string; metaDescription?: string; h1?: string } | null
): { seoTitle: string; seoDesc: string; h1: string } {
  const readableTitle = toReadableTitle(String(product?.title || 'Marine Equipment').replace(/\s+-\s+/g, ' '))
  const categoryName = product?.category?.name?.trim() || ''
  const singularCat = getSingularCategoryLabel(categoryName)
  const brandName = inferProductBrand(product)
  const modelCode = extractModelCode(product)

  const titleLower = readableTitle.toLowerCase()
  const catKeywords = singularCat
    .toLowerCase()
    .split(/[\s/]+/)
    .filter((w) => w.length >= 3 && w !== 'marine' && w !== 'system' && w !== 'equipment' && w !== 'unit')
  const hasCatKeyword = !categoryName || catKeywords.some((kw) => titleLower.includes(kw))

  const baseH1 = hasCatKeyword ? readableTitle : `${readableTitle} ${singularCat}`
  const defaultUsedH1 = /^used\b/i.test(baseH1) ? baseH1 : `Used ${baseH1}`
  const rawEditableH1 = String(product?.h1 || '').trim()
  const enrichedH1 = rawEditableH1
    ? rawEditableH1
    : override?.h1
      ? /^used\b/i.test(override.h1)
        ? override.h1
        : `Used ${override.h1}`
      : defaultUsedH1

  const editableTitle = String(product?.seoTitle || product?.metaTitle || '').trim()
  let seoTitle = ''
  if (editableTitle) {
    const suffix = ' | Aarfa Marine'
    const cleanedMeta = editableTitle.replace(/\s*\|\s*(Aarfa Marine|Used & Tested)\s*$/gi, '').trim()
    const formatted = cleanedMeta === cleanedMeta.toUpperCase() ? toReadableTitle(cleanedMeta) : cleanedMeta
    const withUsed = /\bused\b/i.test(formatted) ? formatted : `Used ${formatted}`
    if (`${withUsed}${suffix}`.length <= 60) {
      seoTitle = `${withUsed}${suffix}`
    } else if (`${formatted}${suffix}`.length <= 60) {
      seoTitle = `${formatted}${suffix}`
    } else {
      const maxLen = 60 - suffix.length - 1
      const truncated = withUsed.slice(0, maxLen)
      const sp = truncated.lastIndexOf(' ')
      seoTitle = `${(sp > 14 ? truncated.slice(0, sp) : truncated).trim()}${suffix}`
    }
  } else if (override?.seoTitle) {
    seoTitle = override.seoTitle.slice(0, 60)
  } else {
    const suffix = ' | Aarfa Marine'
    const patternTitle =
      brandName && modelCode
        ? `Used ${brandName} ${modelCode} ${singularCat}`
        : enrichedH1
    if (`${patternTitle}${suffix}`.length <= 60) {
      seoTitle = `${patternTitle}${suffix}`
    } else if (`${enrichedH1}${suffix}`.length <= 60) {
      seoTitle = `${enrichedH1}${suffix}`
    } else if (`Used ${readableTitle}${suffix}`.length <= 60) {
      seoTitle = /^used\b/i.test(readableTitle) ? `${readableTitle}${suffix}` : `Used ${readableTitle}${suffix}`
    } else {
      const maxLen = 60 - suffix.length
      const truncated = enrichedH1.slice(0, maxLen)
      const sp = truncated.lastIndexOf(' ')
      seoTitle = `${(sp > 14 ? truncated.slice(0, sp) : truncated).trim()}${suffix}`
    }
  }

  let seoDesc = String(product?.metaDescription || override?.metaDescription || '').trim()
  if (seoDesc) {
    const cleanedMeta = cleanProductTextBlocks(seoDesc)[0] || seoDesc
    seoDesc = fitWithinChars(cleanedMeta, 155)
  } else {
    const condLabel = product?.condition === 'reconditioned' ? 'reconditioned' : 'used'
    const includedShort = String(product?.includedItems || 'unit as pictured').split('(')[0].trim()
    const modelLabel = modelCode ? `${brandName ? `${brandName} ` : ''}${modelCode}` : readableTitle
    const candidate = `${modelLabel} in ${condLabel} condition (${includedShort}), worldwide supply from Alang. Request a quote.`
    seoDesc = fitWithinChars(candidate, 155)
  }

  return { seoTitle, seoDesc, h1: enrichedH1 }
}

/**
 * Builds factual description text for a product without inventing specs or claims.
 */
export function buildProductDescription(product: any): string {
  const raw = product?.longDescription || product?.description || ''
  const cleanedBlocks = cleanProductTextBlocks(raw)
  const joinedClean = cleanedBlocks.join(' ').trim()
  if (joinedClean.length >= 80) return joinedClean

  const title = toReadableTitle(product?.title || 'Marine Equipment')
  const brand = inferProductBrand(product)
  const category = getSingularCategoryLabel(product?.category?.name || '')
  const mainCat = product?.category?.mainCategory?.trim() || 'Navigation'
  const catProfile = resolveCategoryChecklistNote(product?.category?.name || '')

  const brandClause = brand && !title.toLowerCase().includes(brand.toLowerCase()) ? ` by ${brand}` : ''
  const roleSentence = catProfile?.role || `Designed for commercial shipboard ${mainCat.toLowerCase()} installations and marine maintenance.`

  return (
    `The ${title}${brandClause} is available from Aarfa Marine in used / reconditioned condition within our ${category} inventory. ` +
    `${roleSentence} Sourced from Alang shipyard in Bhavnagar, Gujarat, India, with condition notes, photos, and shipping options confirmed directly on quotation.`
  )
}

export function buildProductOverviewContent(
  product: any,
  override?: { introParagraphs?: string[] } | null
): {
  introParagraphs: string[]
  verificationTitle: string
  verificationPoints: string[]
  guideLink: { label: string; href: string }
} {
  const mainCat = String(product?.category?.mainCategory || 'Navigation').trim().toLowerCase()
  const catProfile = resolveCategoryChecklistNote(product?.category?.name || '')

  let introParagraphs: string[] = []
  const editableLong = cleanProductTextBlocks(product?.longDescription || '')
  const editableShort = String(product?.shortDescription || '').trim()
  if (editableLong.length > 0 && editableLong.join(' ').length >= 80) {
    introParagraphs = editableLong.slice(0, 4)
  } else if (override?.introParagraphs && override.introParagraphs.length > 0) {
    introParagraphs = override.introParagraphs
  } else {
    const cleaned = cleanProductTextBlocks(product?.description || '')
    const totalLen = cleaned.join(' ').length
    if (totalLen >= 80) {
      introParagraphs = cleaned.slice(0, 4)
    } else if (editableShort) {
      introParagraphs = [editableShort, buildProductDescription(product)]
    } else {
      introParagraphs = [buildProductDescription(product)]
    }
  }

  const defaultGuide =
    mainCat === 'automation'
      ? { label: 'Marine Automation Spares Buyer Checklist', href: '/blog/marine-automation-spares-checklist' }
      : mainCat === 'communication'
        ? { label: 'Sailor TT-3027 vs TT-3027D vs TT-3027LT Guide', href: '/blog/sailor-tt-3027-vs-tt-3027d-vs-tt-3027lt' }
        : { label: 'Buying Used Marine Navigation Equipment: What to Check', href: '/blog/used-marine-navigation-equipment-checklist' }

  const verificationPoints = catProfile?.verifyPoints || [
    `Confirm the exact model code, part number, and voltage rating shown on your ship's existing ${getSingularCategoryLabel(product?.category?.name || '')} installation.`,
    'Request current shelf photographs, connector views, and unit condition notes via our Product Inquiry Card before confirming your order.',
    'Confirm delivery port, vessel IMO number (if delivering to vessel/agent), and quotation warranty terms prior to dispatch.',
  ]

  return {
    introParagraphs,
    verificationTitle: `Ordering & Compatibility Checks for ${getSingularCategoryLabel(product?.category?.name || '')}`,
    verificationPoints,
    guideLink: catProfile
      ? { label: catProfile.blogLabel, href: catProfile.blogHref }
      : defaultGuide,
  }
}

/**
 * Resolves factual included-items wording without inventing accessories.
 */
export function getIncludedItemsSummary(product: any): string {
  const explicit = String(product?.includedItems || '').trim()
  if (explicit) return explicit

  const lowerTitle = String(product?.title || '').toLowerCase()
  if (lowerTitle.includes('display only') || lowerTitle.includes('display unit only')) {
    return 'Display unit only (transceiver, sensors, and antennas excluded unless quoted)'
  }
  if (lowerTitle.includes('full set') || lowerTitle.includes('complete set')) {
    return 'Full set as pictured (confirm cables and exact accessories on quotation)'
  }
  if (lowerTitle.includes('junction box')) {
    return 'Junction box unit (confirm mating connectors on quotation)'
  }
  if (lowerTitle.includes('printer')) {
    return 'Printer unit as pictured (confirm interface cables on quotation)'
  }
  if (lowerTitle.includes('antenna')) {
    return 'Antenna unit (coaxial cables excluded unless stated on quotation)'
  }
  return 'Unit as pictured (subject to compatibility and quotation confirmation)'
}

export function getNotIncludedSummary(product: any): string {
  const explicit = String(product?.notIncluded || '').trim()
  if (explicit) return explicit

  const included = getIncludedItemsSummary(product)
  const paren = included.match(/\(([^)]+)\)/)
  if (paren && /not included|excluded|depend|separately|confirm/i.test(paren[1])) {
    return paren[1].charAt(0).toUpperCase() + paren[1].slice(1)
  }
  const low = `${product?.title || ''} ${included}`.toLowerCase()
  if (low.includes('display only') || low.includes('display unit only')) {
    return 'Transceiver, external antennas, sensors, and cables excluded unless itemized on quotation.'
  }
  if (low.includes('antenna')) {
    return 'Transceiver unit, coaxial cable, and mounting bracket excluded unless stated on quotation.'
  }
  return 'External antennas, cables, sensors, and mounting accessories excluded unless itemized on your formal quotation.'
}

export function getConditionNote(product: any): string {
  const explicit = String(product?.conditionNote || '').trim()
  if (explicit) return explicit
  return SITE_CONFIG.warrantyStatement
}

export function getProductImageAlt(product: any, index: number, h1Text: string, brandName?: string): string {
  const custom = Array.isArray(product?.imageAltTexts) ? String(product.imageAltTexts[index] || '').trim() : ''
  if (custom) return custom
  return index === 0
    ? `${h1Text} marine spare unit`
    : `${h1Text}${brandName ? ` by ${brandName}` : ''} inspection photo ${index + 1}`
}

/**
 * Generates editable or fallback buyer FAQs (compatibility, included/excluded scope, worldwide shipping).
 */
export function buildProductFaqs(product: any): FAQItem[] {
  const editableFaqs = Array.isArray(product?.faq)
    ? product.faq.filter((f: any) => f && String(f.question || '').trim() && String(f.answer || '').trim())
    : []
  if (editableFaqs.length > 0) {
    return editableFaqs.map((f: any) => ({
      question: String(f.question).trim(),
      answer: String(f.answer).trim(),
    }))
  }

  const title = toReadableTitle(String(product?.title || 'this unit').replace(/\s+-\s+/g, ' '))
  const brand = inferProductBrand(product) || 'OEM'
  const category = getSingularCategoryLabel(product?.category?.name || 'marine equipment')
  const included = getIncludedItemsSummary(product)

  const faqs: FAQItem[] = [
    {
      question: `How can I confirm compatibility of this ${brand} ${title} (${category}) with my vessel?`,
      answer: `Compatibility depends on your existing onboard model, series, and cabling. Share a nameplate photo and model details of your fitted equipment when requesting a quote so we can confirm the match before dispatch.`,
    },
    {
      question: `What is included with this used ${title} listing?`,
      answer: `${included}. Exact configuration, condition notes, and inspection photos are confirmed in writing on your formal quotation prior to payment.`,
    },
    {
      question: `Do you ship the ${title} worldwide from Alang, India?`,
      answer: `Yes. Aarfa Marine supplies and exports marine navigation spares worldwide from Bhavnagar / Alang, Gujarat, India. Use the Product Inquiry Card, WhatsApp (${SITE_CONFIG.primaryPhone}), or ${SITE_CONFIG.primaryEmail} for freight and dispatch details.`,
    },
  ]

  if (/\bgp-?90\b/i.test(`${product?.slug || ''} ${product?.title || ''}`)) {
    faqs.push({
      question: 'Is the Furuno GP-90 affected by GPS week number rollover?',
      answer:
        'Furuno’s published GPS week number rollover notice identifies older GP-90 units as affected depending on installed software/firmware. Request a quote to verify unit nameplate and firmware details before dispatch.',
    })
  }

  return faqs
}

export function buildMainCategoryCopy(slug: MainCategorySlug): {
  title: string
  h1: string
  metaDescription: string
  introParagraphs: string[]
  faqs: FAQItem[]
} {
  if (slug === 'navigation') {
    return {
      title: 'Used Marine Navigation Equipment and Spares | Aarfa Marine',
      h1: 'Used Marine Navigation Equipment',
      metaDescription:
        'Browse used and reconditioned radar, ECDIS, gyro compass, GPS, AIS, autopilot, VDR, echo sounder and NAVTEX units. Request a quote.',
      introParagraphs: [
        'Browse used and reconditioned radar, ECDIS, gyro compass, GPS, AIS, autopilot, VDR, echo sounder and NAVTEX units. Brands include Furuno, JRC, Raytheon Anschütz, Sperry Marine, Tokyo Keiki, Koden and Samyung. Open an item to see its details, or send us the model you need.',
        'Aarfa Marine supplies marine navigation equipment from Bhavnagar, Gujarat, India, sourced from the nearby Alang shipbreaking yard. Request a quote for current availability, photos, condition notes, and dispatch details.',
      ],
      faqs: [
        {
          question: 'Which used marine navigation equipment categories do you supply?',
          answer:
            'We supply marine radar, ECDIS, gyro compasses, satellite compasses, GPS receivers, AIS units, autopilots, VDR/SVDR, echo sounders, doppler speed logs, NAVTEX, BNWAS, repeaters, and bridge spare parts.',
        },
        {
          question: 'Where is Aarfa Marine located?',
          answer:
            'Aarfa Marine is based in Bhavnagar, Gujarat, India, and sources used and reconditioned marine electronics from the nearby Alang shipyard.',
        },
        {
          question: 'Do you also provide installation and service support?',
          answer:
            'Yes. Alongside equipment supply, Aarfa Marine provides installation and service support—contact us with your port and vessel details to confirm attendance.',
        },
      ],
    }
  }

  if (slug === 'communication') {
    return {
      title: 'Used Marine Communication Equipment | Aarfa Marine',
      h1: 'Used Marine Communication Equipment',
      metaDescription:
        'Used radio and satellite communication equipment and spares from Aarfa Marine, Bhavnagar. Send the model number to check stock and compatibility.',
      introParagraphs: [
        'Used radio and satellite communication equipment and spares. Send the model number to check stock and compatibility.',
        'Sourced from the Alang shipyard near Bhavnagar, Gujarat, India. Every listing is quoted with physical condition notes, shelf photographs, and dispatch options to Indian and international ports.',
      ],
      faqs: [
        {
          question: 'How can I check availability of a specific marine communication spare part?',
          answer: `Send the OEM brand, model name, or part number through our Contact page, Request Quote form, or WhatsApp (${SITE_CONFIG.primaryPhone}).`,
        },
        {
          question: 'Where are your communication spares sourced from?',
          answer:
            'Our used and reconditioned equipment is sourced from Alang shipyard in Bhavnagar, Gujarat, India.',
        },
      ],
    }
  }

  return {
    title: 'Used Marine Automation Spares | Aarfa Marine',
    h1: 'Used Marine Automation Spares',
    metaDescription:
      'Used automation parts for ship control, monitoring and alarm systems from Alang, Bhavnagar. Send maker, model and part number to check stock.',
    introParagraphs: [
      'Used automation parts for ship control, monitoring and alarm systems. Send the maker, model and part number to check compatibility.',
      'Our automation inquiries cover engine alarm monitoring systems, marine fire alarm panels, oil mist detectors (OMD), 15 PPM bilge monitors, tank gauging systems, AVR and generator control modules, governor controls, boiler controllers, and pressure or temperature sensors.',
    ],
    faqs: [
      {
        question: 'What marine automation categories does Aarfa Marine stock?',
        answer:
          'Categories include engine alarm monitoring systems, fire alarm systems, oil mist detectors, 15 PPM monitors, tank gauging systems, AVR/generator controls, governor controls, boiler controls, and pressure/temperature sensors and controllers.',
      },
      {
        question: 'How do I confirm exact PCB or sensor compatibility before ordering?',
        answer:
          'Share a photo of the nameplate, part number, and terminal strip when requesting a quote so our team can confirm exact match availability.',
      },
    ],
  }
}

export function buildSubCategoryCopy(category: any): {
  title: string
  h1: string
  metaDescription: string
  introParagraphs: string[]
  faqs: FAQItem[]
} {
  const name = fixCommonMarineTypos(category?.name?.trim() || 'Marine Equipment')
  const mainCat = category?.mainCategory || 'Navigation'
  const normalizedName = name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  const matchedIntro = SUBCATEGORY_INTROS.find((entry) =>
    entry.keys.some((k) => normalizedName === k || normalizedName.includes(k))
  )?.intro

  const isNavtex = normalizedName === 'navtex'

  return {
    title: isNavtex
      ? 'Used NAVTEX Receivers: Furuno, JRC & Samyung | Aarfa Marine'
      : `Used ${name} – ${mainCat} | Aarfa Marine`,
    h1: isNavtex ? 'Used NAVTEX Receivers, Antennas & Printer Spares' : `Used & Reconditioned ${name}`,
    metaDescription: isNavtex
      ? 'Compare and buy used Furuno NX-700, JRC NCR-333 and Samyung SNX-300 NAVTEX receivers, antennas and thermal printers. Request a quote.'
      : matchedIntro
        ? fitWithinChars(`${matchedIntro} Sourced from Alang, Bhavnagar. Request a quote.`, 155)
        : `Used and reconditioned ${name} (${mainCat.toLowerCase()}) sourced from Alang shipyard by Aarfa Marine, Bhavnagar. Request a quote for stock and pricing.`,
    introParagraphs: isNavtex
      ? [
          'Browse used Furuno NX-700A, Samyung SNX-300, and JRC NCR-333 NAVTEX receivers, matched active antennas (NAW-333 and SAN-300), and thermal printer spares (UTP-58E-FU). Confirm whether you need a display-only unit, printer module, antenna, or complete kit before requesting a quote.',
          'All units are sourced from Alang Shipyard near Bhavnagar, Gujarat, India. Inspection details, actual unit photos, condition notes, and written quotation terms are confirmed prior to dispatch.',
        ]
      : matchedIntro
        ? [
            matchedIntro,
            `Aarfa Marine supplies used and reconditioned ${name.toLowerCase()} equipment from Bhavnagar, Gujarat, India, sourced from the nearby Alang shipbreaking yard. Condition notes, inspection photos, and dispatch timing are confirmed in writing on each quotation.`,
          ]
        : [
            `Aarfa Marine supplies used and reconditioned ${name} equipment and shipboard spares from Bhavnagar, Gujarat, India, sourced directly from the nearby Alang shipbreaking yard. Commercial vessels, workboats, offshore units, and repair workshops depend on ready stock when OEM lead times are too slow or older bridge models are discontinued.`,
            `Browse available ${name.toLowerCase()} units below to check model compatibility and included components. Because Alang inventory updates daily, exact condition notes, bench test observations, inspection photos, and worldwide freight options are confirmed in writing on every quotation.`,
          ],
    faqs: [
      {
        question: `How can I order used ${name} equipment from Aarfa Marine?`,
        answer: `Select a product below and submit the Product Inquiry & Order Card, or send your required model and port details to ${SITE_CONFIG.primaryEmail} or WhatsApp (${SITE_CONFIG.primaryPhone}).`,
      },
      {
        question: `What if the specific ${name} model I need is not listed online?`,
        answer: `Send us the brand, model number, or nameplate photo—we regularly source additional ${name.toLowerCase()} units from Alang shipyard.`,
      },
      {
        question: `What condition and warranty terms apply to ${name}?`,
        answer: SITE_CONFIG.warrantyStatement,
      },
    ],
  }
}

export function buildBrandCopy(brandName: string): {
  title: string
  h1: string
  metaDescription: string
  introParagraphs: string[]
  faqs: FAQItem[]
} {
  const cleanName = fixCommonMarineTypos(brandName.trim())
  const isTokyoKeiki = cleanName.toLowerCase() === 'tokyo keiki' || cleanName.toLowerCase() === 'tokimec'
  const displayName = isTokyoKeiki ? 'Tokyo Keiki / Tokimec' : cleanName

  return {
    title: `Used ${displayName} Marine Equipment | Aarfa Marine`,
    h1: `Used & Reconditioned ${displayName} Marine Equipment`,
    metaDescription: `Used and reconditioned ${displayName} marine navigation, communication, and automation spares at Aarfa Marine, Bhavnagar. Request a quote.`,
    introParagraphs: [
      `We supply used and reconditioned ${displayName} marine equipment from Bhavnagar, Gujarat, India, sourced from Alang shipyard for replacement and spare needs.${isTokyoKeiki ? ' (Tokimec navigation and steering systems operate under the Tokyo Keiki brand.)' : ''} Send the model or part number to check stock and compatibility.`,
      `Aarfa Marine is an independent supplier. Condition notes, available unit photographs, and quotation terms are confirmed in writing before dispatch.`,
    ],
    faqs: [
      {
        question: `Do you supply used ${displayName} marine spare parts?`,
        answer: `Yes. Aarfa Marine lists available used and reconditioned ${displayName} units sourced from Alang shipyard and also handles sourcing inquiries by model number.`,
      },
      {
        question: `How do I request a quote for a ${displayName} product?`,
        answer: `Open any product below and submit the Product Inquiry & Order Card, or message us via WhatsApp (${SITE_CONFIG.primaryPhone}) or ${SITE_CONFIG.primaryEmail}.`,
      },
    ],
  }
}

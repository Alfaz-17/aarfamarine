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
    blogHref: '/blog/how-to-check-used-ais-before-buying',
    blogLabel: 'How to Check a Used Class A AIS Before Buying',
  },
  gps: {
    role: 'Commercial marine GPS and DGPS navigators, remote displays, and antennas providing position, COG, and SOG inputs.',
    verifyPoints: [
      'Confirm whether you need the full set with GPS antenna or the display / sensor unit only.',
      'For legacy GPS units (such as older Furuno GP-90 series), request firmware verification details on GPS week rollover if needed.',
    ],
    blogHref: '/blog/gps-week-rollover-marine-gps-navigators',
    blogLabel: 'GPS Week Rollover & Used Marine GPS Guide',
  },
  navtex: {
    role: 'GMDSS NAVTEX receivers and active antennas receiving 518 kHz, 490 kHz, and 4209.5 kHz safety broadcasts.',
    verifyPoints: [
      'Confirm whether the unit supplied is the display/receiver unit only, complete with active antenna, or replacement thermal printer.',
      'Verify DC power input and printer/paper requirements with your ship’s radio/navigation officer prior to dispatch.',
    ],
    blogHref: '/blog/used-navtex-what-to-check',
    blogLabel: 'Used NAVTEX Receiver: What to Check Before Buying',
  },
  printer: {
    role: 'Thermal and dot-matrix bridge printers used with GMDSS NAVTEX and communication consoles.',
    verifyPoints: [
      'Confirm exact printer module part number and parent NAVTEX/GMDSS terminal model using a nameplate photo.',
    ],
    blogHref: '/blog/used-navtex-what-to-check',
    blogLabel: 'Used NAVTEX & Bridge Printer Buying Guide',
  },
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

/**
 * Converts shouting ALL-CAPS product titles or descriptions into natural casing while preserving acronyms and model numbers.
 */
export function toReadableTitle(text: string): string {
  const trimmed = String(text || '').replace(/\s+/g, ' ').trim()
  if (!trimmed) return ''

  const letters = trimmed.replace(/[^a-zA-Z]/g, '')
  const isAllCaps = letters.length > 4 && letters === letters.toUpperCase()
  if (!isAllCaps) return trimmed

  const words = trimmed.split(' ')
  return words
    .map((word, idx) => {
      const cleanToken = word.replace(/[^A-Za-z0-9-]/g, '')
      const nextToken = words[idx + 1] || ''
      if (UPPERCASE_TOKENS.has(cleanToken.toUpperCase())) return word.toUpperCase()
      if (/[0-9]/.test(cleanToken) && cleanToken.length <= 16) return word.toUpperCase()
      if (/^[A-Z]{2,5}$/i.test(cleanToken) && /^[0-9]/.test(nextToken)) return word.toUpperCase()
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })
    .join(' ')
}

/**
 * Strips raw Markdown tokens (#, **, bullets) from CMS/DB text into plain clean sentences or paragraphs.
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
        .replace(/\s+/g, ' ')
        .trim()
    )
    .filter(Boolean)

  // Drop a redundant first heading line that simply repeats the product title
  if (blocks.length > 1 && blocks[0].length < 95 && /used\s*\/?\s*reconditioned|–\s*used$/i.test(blocks[0])) {
    blocks.shift()
  }

  return blocks.map((b) => {
    const letters = b.replace(/[^a-zA-Z]/g, '')
    if (letters.length > 20 && letters === letters.toUpperCase()) {
      const lower = b.toLowerCase()
      return lower.charAt(0).toUpperCase() + lower.slice(1)
    }
    return b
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
 * Computes SEO title (<60 chars), meta description (<160 chars), and enriched H1 using verified product facts.
 */
export function buildProductSeoMeta(
  product: any,
  override?: { seoTitle?: string; metaDescription?: string; h1?: string } | null
): { seoTitle: string; seoDesc: string; h1: string } {
  const readableTitle = toReadableTitle(String(product?.title || 'Marine Equipment').replace(/\s+-\s+/g, ' '))
  const categoryName = product?.category?.name?.trim() || ''
  const singularCat = getSingularCategoryLabel(categoryName)
  const brandName = inferProductBrand(product)

  const titleLower = readableTitle.toLowerCase()
  const catKeywords = singularCat
    .toLowerCase()
    .split(/[\s/]+/)
    .filter((w) => w.length >= 3 && w !== 'marine' && w !== 'system' && w !== 'equipment' && w !== 'unit')
  const hasCatKeyword = !categoryName || catKeywords.some((kw) => titleLower.includes(kw))

  const baseH1 = hasCatKeyword ? readableTitle : `${readableTitle} ${singularCat}`
  const defaultUsedH1 = /^used\b/i.test(baseH1) ? baseH1 : `Used ${baseH1}`
  const enrichedH1 = override?.h1
    ? /^used\b/i.test(override.h1)
      ? override.h1
      : `Used ${override.h1}`
    : defaultUsedH1

  let seoTitle = override?.seoTitle || ''
  if (!seoTitle) {
    const suffix = ' | Aarfa Marine'
    if (product?.metaTitle) {
      const cleanedMeta = toReadableTitle(
        String(product.metaTitle)
          .replace(/\s*\|\s*(Aarfa Marine|Used & Tested)\s*$/gi, '')
          .trim()
      )
      const withUsed = /\bused\b/i.test(cleanedMeta) ? cleanedMeta : `Used ${cleanedMeta}`
      if (`${withUsed}${suffix}`.length <= 60) {
        seoTitle = `${withUsed}${suffix}`
      } else if (`${cleanedMeta}${suffix}`.length <= 60) {
        seoTitle = `${cleanedMeta}${suffix}`
      } else {
        const maxLen = 60 - suffix.length - 1
        const truncated = withUsed.slice(0, maxLen)
        const sp = truncated.lastIndexOf(' ')
        seoTitle = `${(sp > 18 ? truncated.slice(0, sp) : truncated).trim()}…${suffix}`
      }
    } else if (`${enrichedH1}${suffix}`.length <= 60) {
      seoTitle = `${enrichedH1}${suffix}`
    } else if (`Used ${readableTitle}${suffix}`.length <= 60) {
      seoTitle = /^used\b/i.test(readableTitle) ? `${readableTitle}${suffix}` : `Used ${readableTitle}${suffix}`
    } else if (`${readableTitle}${suffix}`.length <= 60) {
      seoTitle = `${readableTitle}${suffix}`
    } else {
      const maxLen = 60 - suffix.length - 1
      const truncated = enrichedH1.slice(0, maxLen)
      const sp = truncated.lastIndexOf(' ')
      seoTitle = `${(sp > 18 ? truncated.slice(0, sp) : truncated).trim()}…${suffix}`
    }
  }

  let seoDesc = override?.metaDescription || ''
  if (!seoDesc) {
    if (product?.metaDescription) {
      const cleanedMeta = cleanProductTextBlocks(String(product.metaDescription))[0] || ''
      seoDesc = fitWithinChars(cleanedMeta, 160)
    } else {
      const brandPhrase = brandName && !titleLower.includes(brandName.toLowerCase()) ? ` by ${brandName}` : ''
      const catPhrase = hasCatKeyword ? '' : ` ${singularCat.toLowerCase()}`
      const stockWord = product?.availability === 'out-of-stock' ? 'available on request' : 'in stock'
      const fullCandidate = `Used ${readableTitle}${catPhrase}${brandPhrase} ${stockWord} at Aarfa Marine, Bhavnagar (Alang shipyard). Request a quote for photos & shipping.`
      if (fullCandidate.length <= 160) {
        seoDesc = fullCandidate
      } else {
        const shortCandidate = `Used ${readableTitle}${catPhrase} at Aarfa Marine, Bhavnagar (Alang). Request a quote for availability, photos & dispatch.`
        seoDesc = fitWithinChars(shortCandidate, 160)
      }
    }
  } else {
    seoDesc = fitWithinChars(seoDesc, 160)
  }

  return { seoTitle, seoDesc, h1: enrichedH1 }
}

/**
 * Builds factual description text for a product without inventing specs or claims.
 */
export function buildProductDescription(product: any): string {
  const cleanedBlocks = cleanProductTextBlocks(product?.description || '')
  const joinedClean = cleanedBlocks.join(' ').trim()
  if (joinedClean.length >= 120) return joinedClean

  const title = toReadableTitle(product?.title || 'Marine Equipment')
  const brand = inferProductBrand(product)
  const category = getSingularCategoryLabel(product?.category?.name || '')
  const mainCat = product?.category?.mainCategory?.trim() || 'Navigation'
  const catProfile = CATEGORY_CHECKLIST_NOTES[String(product?.category?.name || '').trim().toLowerCase()]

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
  const categoryKey = String(product?.category?.name || '').trim().toLowerCase()
  const mainCat = String(product?.category?.mainCategory || 'Navigation').trim().toLowerCase()
  const catProfile = CATEGORY_CHECKLIST_NOTES[categoryKey]

  let introParagraphs: string[] = []
  if (override?.introParagraphs && override.introParagraphs.length > 0) {
    introParagraphs = override.introParagraphs
  } else {
    const cleaned = cleanProductTextBlocks(product?.description || '')
    const totalLen = cleaned.join(' ').length
    if (totalLen >= 80) {
      introParagraphs = cleaned.slice(0, 4)
    } else {
      introParagraphs = [buildProductDescription(product)]
    }
  }

  const defaultGuide =
    mainCat === 'automation'
      ? { label: 'Marine Automation Spares Buyer Checklist', href: '/blog/marine-automation-spares-checklist' }
      : { label: 'Alang Ship Breaking Reusable Marine Electronics Guide', href: '/blog/alang-reusable-marine-electronics' }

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

/**
 * Generates the 3 core buyer FAQs (compatibility, what is included, worldwide shipping).
 */
export function buildProductFaqs(product: any): FAQItem[] {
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
      title: 'Used Marine Navigation Equipment | Aarfa Marine',
      h1: 'Used Marine Navigation Equipment & Ship Bridge Spares',
      metaDescription:
        'Used and reconditioned marine navigation equipment from Alang shipyard: marine radar, ECDIS, GPS, gyro compass, AIS, autopilot, VDR. Request a quote.',
      introParagraphs: [
        'Aarfa Marine supplies used and reconditioned marine navigation equipment sourced from Alang shipyard in Bhavnagar, Gujarat, India. Ship owners, ship managers, and marine service teams contact us for bridge spares and replacement assemblies across brands including Furuno, JRC, Raytheon Anschutz, Sperry Marine, Tokyo Keiki, Simrad, Koden, and Kelvin Hughes.',
        'Browse our navigation subcategories below—covering marine radar, ECDIS, gyro compasses, satellite compasses, GPS navigators, AIS, autopilots, VDR and SVDR, echo sounders, speed logs, NAVTEX, BNWAS, magnetrons, and marine displays. Request a quote for stock availability, photos, and dispatch details.',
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
      title: 'Marine Communication & GMDSS Equipment | Aarfa Marine',
      h1: 'Marine Communication, GMDSS & Satellite Equipment',
      metaDescription:
        'Used and reconditioned marine communication equipment and navigation spare parts from Aarfa Marine, Bhavnagar. Request a quote for worldwide supply.',
      introParagraphs: [
        'Aarfa Marine supplies used and reconditioned marine communication equipment and navigation spare parts from Bhavnagar, Gujarat, India, sourced from Alang shipyard.',
        'Browse available communication equipment and spare assemblies below, or send your OEM part number or model details via our Request Quote form to check current stock availability.',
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
    title: 'Marine Automation Spares Supplier | Aarfa Marine',
    h1: 'Used Marine Automation & Engine Room Spares',
    metaDescription:
      'Used and reconditioned marine automation spares from Alang: engine alarm monitoring, fire alarms, OMD, tank gauging, controllers. Request a quote.',
    introParagraphs: [
      'Aarfa Marine supplies used and reconditioned marine automation equipment sourced from Alang shipyard in Bhavnagar, Gujarat, India. Engineering superintendents and marine technicians browse our catalog for engine room control modules, safety monitors, and automation spares.',
      'Categories include engine alarm monitoring systems, fire alarm systems, oil mist detectors (OMD), 15 PPM monitors, tank gauging systems, AVR and generator control modules, governor controls, boiler and burner controls, pressure and temperature controllers, flow switches, and switchgear.',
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
  const name = category?.name?.trim() || 'Marine Equipment'
  const mainCat = category?.mainCategory || 'Navigation'

  return {
    title: `Used ${name} – ${mainCat} | Aarfa Marine`,
    h1: `Used & Reconditioned ${name}`,
    metaDescription: `Used and reconditioned ${name} (${mainCat.toLowerCase()}) sourced from Alang shipyard by Aarfa Marine, Bhavnagar. Request a quote for stock and pricing.`,
    introParagraphs: [
      `Aarfa Marine supplies used and reconditioned ${name} equipment and spare parts from Bhavnagar, Gujarat, India, sourced directly from Alang shipyard. Browse listed ${name.toLowerCase()} models below or submit your part number if you need a specific unit.`,
      `Because stock from Alang updates regularly, pricing, physical condition, inspection details, and dispatch timelines are confirmed directly on your quotation.`,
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
  const cleanName = brandName.trim()
  const isTokyoKeiki = cleanName.toLowerCase() === 'tokyo keiki' || cleanName.toLowerCase() === 'tokimec'
  const displayName = isTokyoKeiki ? 'Tokyo Keiki / Tokimec' : cleanName

  return {
    title: `Used ${displayName} Marine Equipment | Aarfa Marine`,
    h1: `Used & Reconditioned ${displayName} Marine Equipment`,
    metaDescription: `Used and reconditioned ${displayName} marine navigation, communication, and automation spares at Aarfa Marine, Bhavnagar. Request a quote.`,
    introParagraphs: [
      `Aarfa Marine supplies used and reconditioned ${displayName} marine equipment from Bhavnagar, Gujarat, India, sourced from Alang shipyard. Browse listed ${displayName} models below for vessel repair, refit, and shipboard spare parts.${isTokyoKeiki ? ' (Tokimec navigation and steering units operate under the Tokyo Keiki brand.)' : ''}`,
      `Contact our sales team with your ${displayName} model name or OEM part number to confirm stock availability, unit photos, inspection details, and shipping terms.`,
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

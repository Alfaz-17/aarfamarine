import { MAIN_CATEGORY_MAP, SITE_CONFIG, toSlug, type MainCategorySlug } from '@/lib/site-config'

export interface FAQItem {
  question: string
  answer: string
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
 * Builds structured description text for a product when raw DB description is brief or missing.
 */
export function buildProductDescription(product: any): string {
  const raw = typeof product.description === 'string' ? product.description.trim() : ''
  if (raw.length >= 120) return raw

  const title = product.title?.trim() || 'Marine Equipment'
  const brand = product.brand?.name?.trim() || product.brandName?.trim() || 'OEM'
  const category = product.category?.name?.trim() || 'Marine Electronics'
  const mainCat = product.category?.mainCategory?.trim() || 'Navigation'

  const base =
    `${title} is a tested used and reconditioned ${category.toLowerCase()} unit (${brand} series) supplied by Aarfa Marine from Alang Shipyard, Bhavnagar, India. ` +
    `Designed for commercial ${mainCat.toLowerCase()} operations on merchant vessels, bulk carriers, tankers, and offshore support ships, each unit undergoes visual inspection and workshop bench testing prior to export.`

  return raw ? `${raw} ${base}` : base
}

/**
 * Generates product-level compatibility and buyer FAQs (used both in UI and FAQPage JSON-LD).
 */
export function buildProductFaqs(product: any): FAQItem[] {
  const title = product.title?.trim() || 'this unit'
  const brand = product.brand?.name?.trim() || product.brandName?.trim() || 'OEM'
  const category = product.category?.name?.trim() || 'marine equipment'

  return [
    {
      question: `Is the ${title} tested before shipping?`,
      answer: `Yes. Before packing, our marine electronics engineers in Bhavnagar inspect and bench-test the ${title} and can share power-up verification photos or test video upon request.`,
    },
    {
      question: `Is this ${brand} ${category} unit compatible with existing vessel systems?`,
      answer: `Compatibility depends on your vessel's software revision, transducer or interface voltage, and mounting configuration. Share your ship's existing model details or part number with our engineers for a quick compatibility check before ordering.`,
    },
    {
      question: `Do you provide a warranty on reconditioned ${title}?`,
      answer: SITE_CONFIG.warrantyStatement,
    },
    {
      question: `How fast can you ship ${title} to our vessel or port agent?`,
      answer: `In-stock items are dispatched within 24 hours via DHL, FedEx, or air cargo from Gujarat, India to port agents and vessel managers worldwide.`,
    },
  ]
}

export function buildMainCategoryCopy(slug: MainCategorySlug): {
  title: string
  h1: string
  metaDescription: string
  introParagraphs: string[]
  faqs: FAQItem[]
} {
  const meta = MAIN_CATEGORY_MAP[slug]

  if (slug === 'navigation') {
    return {
      title: meta.title,
      h1: meta.h1,
      metaDescription: meta.description,
      introParagraphs: [
        'Aarfa Marine supplies tested used and reconditioned marine navigation equipment sourced directly from the Alang Shipbreaking Yard in Bhavnagar, Gujarat, India. Ship owners, technical superintendents, and marine service companies rely on our inventory for urgent spares and legacy bridge replacements across Furuno, JRC, Raytheon Anschutz, Sperry Marine, Tokyo Keiki, Simrad, Koden, and Kelvin Hughes systems.',
        'Our navigation catalog covers X-Band and S-Band marine radars, magnetrons, ECDIS workstations, gyro compasses and bearing repeaters, GPS receivers, AIS transponders, autopilots, VDR and SVDR capsules, echo sounders, doppler speed logs, NAVTEX, BNWAS, and Hatteland marine displays. Every component is bench-tested by our engineers before dispatch so your vessel stays SOLAS-compliant without OEM lead times.',
      ],
      faqs: [
        {
          question: 'Which used marine navigation systems do you keep in stock?',
          answer:
            'We stock marine radars, ECDIS units, gyro compasses, GPS navigators, AIS transponders, autopilots, VDR/SVDR modules, echo sounders, speed logs, NAVTEX receivers, and bridge spare boards from leading OEMs.',
        },
        {
          question: 'Can you help source discontinued bridge spares from Alang?',
          answer:
            'Yes. Operating next to Alang Shipyard allows us to locate hard-to-find boards, display units, magnetrons, and sensors for older vessels where OEM production has stopped.',
        },
        {
          question: 'Do you also install and commission navigation equipment?',
          answer:
            'Yes. Our marine electronics engineers handle on-board installation, calibration, and troubleshooting across Indian ports and provide remote technical guidance worldwide.',
        },
      ],
    }
  }

  if (slug === 'communication') {
    return {
      title: meta.title,
      h1: meta.h1,
      metaDescription: meta.description,
      introParagraphs: [
        'Reliable bridge communication is mandatory for Sea Area A1 through A4 GMDSS compliance. Aarfa Marine supplies tested reconditioned marine communication equipment and navigation spare parts from Bhavnagar, serving commercial vessels, tugboats, offshore supply ships, and fishing fleets worldwide.',
        'Our inventory includes Sailor (Cobham), JRC, Furuno, Samyung, Entel, and Jotron communication hardware — covering MF/HF GMDSS consoles, Inmarsat-C and FleetBroadband satellite terminals, VHF DSC radios, antennas, ATUs, and emergency spare modules. All units undergo power-up and RF/interface checks prior to global courier dispatch.',
      ],
      faqs: [
        {
          question: 'Are your used GMDSS and Inmarsat units tested before sale?',
          answer:
            'Yes. Every GMDSS radio, satellite antenna, ATU, and VHF transceiver is checked in our Bhavnagar workshop for power stability, display clarity, and key interface functions prior to shipping.',
        },
        {
          question: 'How quickly can urgent communication spares reach a vessel?',
          answer:
            'Stocked items ship within 24 hours via international air courier (DHL/FedEx) to your ship agent or port office.',
        },
      ],
    }
  }

  return {
    title: meta.title,
    h1: meta.h1,
    metaDescription: meta.description,
    introParagraphs: [
      'Minimizing engine room downtime requires dependable automation and safety monitoring hardware. Aarfa Marine supplies tested used and reconditioned marine automation equipment sourced from vessels dismantled at Alang Shipyard, helping fleets replace faulty sensors, controllers, and alarm panels quickly and cost-effectively.',
      'Our automation inventory spans engine alarm monitoring systems, addressable fire alarm systems, oil mist detectors (OMD), 15 PPM bilge monitors, tank gauging systems, AVR and generator control modules, governor controls, boiler and burner controls, pressure/temperature controllers, flow switches, and MCB/ACB switchgear from Kongsberg, Consilium, Wartsila, and other trusted manufacturers.',
    ],
    faqs: [
      {
        question: 'What marine automation spares does Aarfa Marine supply?',
        answer:
          'We supply engine alarm monitoring modules, fire alarm panels and detectors, oil mist detectors, 15 PPM monitors, tank level gauging hardware, governor controls, and pressure or temperature transmitters.',
      },
      {
        question: 'How do I verify part number compatibility before ordering?',
        answer:
          'Send a photo of your existing module nameplate or part code via WhatsApp or our quote form, and our technicians will verify exact model and revision match before dispatch.',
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
    title: `Used & Reconditioned ${name} | Marine ${mainCat} Spares`,
    h1: `Used & Reconditioned ${name}`,
    metaDescription: `Buy tested used and reconditioned ${name} marine equipment and spare parts from Aarfa Marine, Alang Shipyard. Global dispatch available. Request a quote.`,
    introParagraphs: [
      `Aarfa Marine supplies tested used and reconditioned ${name} equipment and genuine OEM spare parts sourced from Alang Shipbreaking Yard in Bhavnagar, Gujarat, India. Whether your vessel requires a complete replacement unit or hard-to-find PCBs, displays, sensors, or power modules, our workshop keeps ready stock for urgent global dispatch.`,
      `Every ${name.toLowerCase()} unit is inspected and bench-tested by experienced marine electronics engineers prior to shipment and backed by a functional startup warranty. Request a quote with your vessel IMO, port of call, or OEM part number for fast pricing and availability.`,
    ],
    faqs: [
      {
        question: `Are your ${name} spares tested before shipping?`,
        answer: `Yes. Every reconditioned ${name.toLowerCase()} unit and spare module is inspected and tested in our Bhavnagar facility, with test verification media available on request.`,
      },
      {
        question: `Can you ship ${name} parts to international ports within 24–48 hours?`,
        answer: `In-stock ${name.toLowerCase()} items are packed and dispatched within 24 hours via DHL, FedEx, or air freight to ship agents worldwide.`,
      },
      {
        question: `Do you supply warranty and technical support for ${name}?`,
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
  return {
    title: `Used & Reconditioned ${cleanName} Marine Equipment Supplier`,
    h1: `Used & Reconditioned ${cleanName} Marine Electronics & Spares`,
    metaDescription: `Shop tested used and reconditioned ${cleanName} marine radar, navigation, communication, and automation spares from Aarfa Marine, Alang Shipyard.`,
    introParagraphs: [
      `Aarfa Marine is a specialized supplier of tested used and reconditioned ${cleanName} marine equipment sourced directly from ships at Alang Shipyard in Bhavnagar, India. Ship managers and marine engineers rely on us for genuine ${cleanName} bridge systems, complete assemblies, PCBs, displays, and discontinued spares.`,
      `Before leaving our Bhavnagar workshop, every ${cleanName} unit is cleaned, inspected, and bench-tested for operational reliability and backed by our functional testing warranty. Contact our sales team with your ${cleanName} model number or part code for immediate stock confirmation and worldwide shipping.`,
    ],
    faqs: [
      {
        question: `Do you stock genuine used ${cleanName} marine spare parts?`,
        answer: `Yes. We source original ${cleanName} equipment directly from commercial vessels at Alang Shipyard, providing an economical alternative when OEM lead times are long or models are discontinued.`,
      },
      {
        question: `How can I request a quote for a specific ${cleanName} model?`,
        answer: `Click any product below or send your ${cleanName} part number via our Contact page or WhatsApp (+91 9081811248) for rapid stock confirmation and proforma pricing.`,
      },
    ],
  }
}

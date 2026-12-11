import { MAIN_CATEGORY_MAP, SITE_CONFIG, type MainCategorySlug } from '@/lib/site-config'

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
 * Builds factual description text for a product without inventing specs or claims.
 */
export function buildProductDescription(product: any): string {
  const raw = typeof product.description === 'string' ? product.description.trim() : ''
  if (raw.length >= 120) return raw

  const title = product.title?.trim() || 'Marine Equipment'
  const brand = product.brand?.name?.trim() || product.brandName?.trim() || ''
  const category = product.category?.name?.trim() || 'marine equipment'
  const mainCat = product.category?.mainCategory?.trim() || 'Navigation'

  const brandClause = brand ? ` (${brand})` : ''
  const base =
    `${title}${brandClause} is available in used / reconditioned condition as ${category.toLowerCase()} for commercial vessel ${mainCat.toLowerCase()} operations. ` +
    `Supplied by Aarfa Marine from Bhavnagar, Gujarat, India (sourced from Alang shipyard). Request a quote to confirm full technical details, unit photos, inspection notes, and shipping options.`

  return raw ? `${raw} ${base}` : base
}

/**
 * Generates honest product-level compatibility and buyer FAQs without invented claims.
 */
export function buildProductFaqs(product: any): FAQItem[] {
  const title = product.title?.trim() || 'this unit'
  const brand = product.brand?.name?.trim() || product.brandName?.trim() || 'OEM'
  const category = product.category?.name?.trim() || 'marine equipment'

  return [
    {
      question: `What condition is the ${title} supplied in?`,
      answer: `The ${title} is supplied in used / reconditioned condition, sourced from Alang shipyard via Aarfa Marine in Bhavnagar, Gujarat, India.`,
    },
    {
      question: `How can I confirm compatibility of this ${brand} ${category} unit with my vessel?`,
      answer: `Share your existing model nameplate, part code, or system setup when you request a quote so our team can confirm compatibility before dispatch.`,
    },
    {
      question: `What testing details and warranty terms apply to ${title}?`,
      answer: `Inspection status, test photos or videos (when available), and applicable warranty or return terms are confirmed in writing on your quotation before payment.`,
    },
    {
      question: `How do I request a price quote and shipping timeline for ${title}?`,
      answer: `Use the Request Quote form, WhatsApp (+91 9081811248), or email sales@aarfamarine.com with your destination port or shipping address.`,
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
          answer:
            'Send the OEM brand, model name, or part number through our Contact page, Request Quote form, or WhatsApp (+91 9081811248).',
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
        answer: `Select a product below and click Request Quote, or send your required model and port details to sales@aarfamarine.com or WhatsApp (+91 9081811248).`,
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
  return {
    title: `Used ${cleanName} Marine Equipment | Aarfa Marine`,
    h1: `Used & Reconditioned ${cleanName} Marine Equipment`,
    metaDescription: `Used and reconditioned ${cleanName} marine navigation, communication, and automation spares at Aarfa Marine, Bhavnagar. Request a quote.`,
    introParagraphs: [
      `Aarfa Marine supplies used and reconditioned ${cleanName} marine equipment from Bhavnagar, Gujarat, India, sourced from Alang shipyard. Browse listed ${cleanName} models below for vessel repair, refit, and shipboard spare parts.`,
      `Contact our sales team with your ${cleanName} model name or OEM part number to confirm stock availability, unit photos, inspection details, and shipping terms.`,
    ],
    faqs: [
      {
        question: `Do you supply used ${cleanName} marine spare parts?`,
        answer: `Yes. Aarfa Marine lists available used and reconditioned ${cleanName} units sourced from Alang shipyard and also handles sourcing inquiries by model number.`,
      },
      {
        question: `How do I request a quote for a ${cleanName} product?`,
        answer: `Open any product below and click Request Quote, or message us via WhatsApp (+91 9081811248) or sales@aarfamarine.com.`,
      },
    ],
  }
}

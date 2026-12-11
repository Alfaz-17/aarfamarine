export interface BlogSection {
  id: string
  heading: string
  answerLead: string
  paragraphs: string[]
  bullets?: string[]
  table?: {
    headers: string[]
    rows: string[][]
  }
}

export interface BlogPost {
  slug: string
  title: string
  metaDescription: string
  primaryKeyword: string
  category: string
  image: string
  publishedAt: string
  updatedAt: string
  readingTime: string
  author: string
  authorRole: string
  excerpt: string
  sections: BlogSection[]
  faqs: Array<{ question: string; answer: string }>
  internalLinks: Array<{ label: string; href: string }>
  externalSources?: Array<{ label: string; url: string }>
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-buy-used-marine-radar',
    title: 'How to Buy Used Marine Radar',
    metaDescription:
      'Step-by-step guide on how to buy used marine radar: matching exact model and band, checking scope of supply, inspecting condition, and requesting a quote.',
    primaryKeyword: 'how to buy used marine radar',
    category: 'Radar & Navigation',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-11',
    readingTime: '7 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'A practical buyer guide for ship owners, superintendents, and marine technicians sourcing used marine radar displays, processors, scanners, and spares.',
    sections: [
      {
        id: 'what-to-check-first',
        heading: 'What should you check first when buying a used marine radar?',
        answerLead:
          'Confirm your vessel’s exact radar model number, radar band (X-Band or S-Band), and whether you need a complete system or only a specific sub-assembly such as the display monitor, processor unit, keyboard, scanner unit, or magnetron before requesting a quote.',
        paragraphs: [
          'Marine radar faults rarely require replacing the entire installation from mast scanner to bridge console. On most trading ships, a breakdown comes from a single component—such as the processor board, display backlight, control panel, power module, or topside RF transceiver.',
          'Before contacting a supplier, collect the nameplate photographs of your existing processor, monitor, and scanner gearbox. Sharing exact OEM model codes prevents mismatched orders between visually similar units from different production series.',
          'Because used and reconditioned marine navigation equipment comes from decommissioned commercial vessels, availability depends on physical stock. Sending clear model details early helps the supplier verify whether a matching unit or spare board is on the shelf.',
        ],
      },
      {
        id: 'sub-assemblies-vs-full-set',
        heading: 'Should you buy a single radar component or a complete used radar set?',
        answerLead:
          'Buy a matching single component when your existing mast cabling, scanner gearbox, and bridge console cutout are healthy, and consider a complete radar set only when multiple major assemblies have failed or no matching spare series exists.',
        paragraphs: [
          'Replacing only the damaged display unit, processor chassis, or keyboard keeps your vessel’s existing mast cable run intact. Pulling a new multi-core radar cable down the radar mast requires yard time, scaffolding, and weatherproof gland work.',
          'When ordering a component-only spare, always confirm what is included and what is excluded from the listing. Some listings cover the display or processor unit only, without the scanner, cable, or junction box.',
        ],
        table: {
          headers: ['Buying Option', 'What to Confirm Before Ordering', 'Best Fit Situation'],
          rows: [
            ['Display Unit Only', 'Exact model, screen size, video connector type, power input', 'Faded, cracked, or dead monitor with healthy processor'],
            ['Processor / Keyboard', 'Exact series code, compatible display and scanner models', 'Boot failure, video board fault, or keypad failure'],
            ['Scanner / RF Unit', 'Band (X-Band or S-Band), antenna length, transceiver rating', 'Gearbox, motor, rotary coupler, or RF failure'],
            ['Complete Radar Set', 'Full component list (display, processor, keyboard, scanner, cable)', 'Full bridge repair or spare backup installation'],
          ],
        },
      },
      {
        id: 'used-vs-new-radar',
        heading: 'When should you buy a used marine radar vs a new OEM radar?',
        answerLead:
          'Buy a used or reconditioned radar unit when you need an exact drop-in match for an older bridge system without re-cabling, and choose a new OEM radar during planned drydocks when upgrading an entire bridge or replacing damaged mast cabling and scanner gearboxes.',
        paragraphs: [
          'Marine electronics manufacturers update radar product lines regularly, leaving older commercial vessels with discontinued equipment still working on board. Finding a matching brand-new display or processor from an OEM distributor may not be possible once production ends.',
          'Sourcing used marine radar equipment recovered from vessels at Alang shipyard gives fleet technical teams access to original OEM hardware—across brands such as Furuno, JRC, Kelvin Hughes, Sperry Marine, and Tokyo Keiki—so existing installations can stay operational.',
          'On the other hand, if both your topside scanner assembly and below-deck console are worn out, or if your vessel owner plans a scheduled fleet-wide bridge modernization in drydock, buying new OEM hardware makes long-term sense. Do not buy used hardware simply for upfront savings if your existing mast cables or scanner housing are severely corroded.',
        ],
      },
      {
        id: 'questions-to-ask-supplier',
        heading: 'What questions should you ask a marine radar supplier before paying?',
        answerLead:
          'Ask for actual photos of the unit on the shelf, confirmation of every item included in the scope of supply, inspection or power-up details, applicable terms or warranty confirmed on the quotation, and shipping readiness to your destination port.',
        paragraphs: [
          'Reconditioned and used equipment varies from unit to unit. Never rely solely on a generic stock photograph or a model title without verifying what is physically in stock.',
          'Ask the supplier to confirm physical condition of connectors, housing, buttons, and display screen, and clarify whether interface cables or manuals are included. Check all inspection, testing, and warranty or return terms in writing on your formal quotation before arranging payment.',
        ],
        bullets: [
          'Request clear photos showing the front panel, rear connectors, and OEM nameplate label of the actual unit.',
          'Verify whether the quotation is for the complete set or a specific sub-assembly (for example, display only or processor only).',
          'Confirm power supply requirements and compatibility with your vessel’s existing scanner and heading/speed inputs.',
          'Ask for available inspection notes and written warranty or return terms on the quotation.',
          'Confirm packaging details and export readiness for your ship agent or destination port.',
        ],
      },
      {
        id: 'bridge-compatibility-checks',
        heading: 'How do you verify compatibility with your ship’s heading and AIS inputs?',
        answerLead:
          'Check which bridge peripherals feed your radar—such as the gyro compass or GPS satellite compass, AIS transponder, and speed log—and share those model details with the supplier before finalizing the order.',
        paragraphs: [
          'Modern and legacy commercial ship radars rely on external navigation sensors for north-up stabilization, speed through water or ground calculations, and AIS target overlays. Even when two radars share a similar model family, optional interface boards or serial ports can differ depending on the original shipboard configuration.',
          'For example, if your vessel feeds heading, SOG, and COG from a GPS satellite compass such as a JRC JLR-31 (NNN-31 sensor unit) or a dedicated gyro compass, verify that the replacement radar unit includes the required sensor input connections.',
          'If your shipboard technicians need assistance matching a radar unit or troubleshooting post-installation interfacing, ask whether technical or installation support is available for your port of call.',
        ],
      },
      {
        id: 'alang-sourcing-process',
        heading: 'How does sourcing used marine radar from Alang shipyard work?',
        answerLead:
          'Suppliers operating in Bhavnagar, Gujarat source original marine electronics directly from commercial ships dismantled at Alang shipyard, inspect the assemblies in their workshop, and quote stocked units to vessels and ship managers globally.',
        paragraphs: [
          'Alang is one of the largest sources of recovered shipboard navigation, communication, and automation equipment in the world. Because ocean-going vessels carry complete OEM navigation suites from Furuno, JRC, Sailor, Raytheon Anschutz, Sperry Marine, and Koden, suppliers in nearby Bhavnagar can match obscure legacy part numbers quickly.',
          'At Aarfa Marine in Bhavnagar, Gujarat, India, our team lists available used and reconditioned marine radar units, magnetrons, displays, and bridge spares online and handles custom model inquiries directly. When you send a model number or nameplate photo, we check physical stock, confirm condition and quotation terms, and coordinate dispatch to your port or agent.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I buy only a used radar display or processor instead of a complete system?',
        answer:
          'Yes. Many buyers source only a replacement display monitor, keyboard, processor unit, or magnetron to match an existing scanner and cabling already installed on their ship.',
      },
      {
        question: 'What details should I send when requesting a quote for a used marine radar?',
        answer:
          'Send the exact radar model number, part number or nameplate photo, the specific component you need, and your vessel or port destination.',
      },
      {
        question: 'Which marine radar brands does Aarfa Marine deal in?',
        answer:
          'Our catalog includes used and reconditioned marine radar equipment and spares from brands such as Furuno, JRC, Kelvin Hughes, Sperry Marine, and Tokyo Keiki, subject to current stock.',
      },
      {
        question: 'Are warranty and testing details provided before purchase?',
        answer:
          'Condition notes, available inspection photos or testing details, and any applicable warranty or return terms are confirmed in writing on your quotation before order confirmation.',
      },
      {
        question: 'Does Aarfa Marine also support radar installation?',
        answer:
          'Yes. Aarfa Marine supplies marine electronics and provides installation and service support—contact us with your port details to discuss attendance.',
      },
    ],
    internalLinks: [
      { label: 'Browse Marine Radar Inventory', href: '/products/navigation/marine-radar' },
      { label: 'Radar Magnetrons', href: '/products/navigation/magnetrons' },
      { label: 'Furuno Marine Equipment', href: '/brands/furuno' },
      { label: 'JRC Marine Equipment', href: '/brands/jrc' },
      { label: 'Radar Installation & Service', href: '/services/radar' },
    ],
    externalSources: [
      { label: 'IMO Safety of Navigation (SOLAS Chapter V)', url: 'https://www.imo.org/en/OurWork/Safety/Pages/Navigation.aspx' },
    ],
  },
  {
    slug: 'alang-reusable-marine-electronics',
    title: 'Alang Ship Breaking: What Marine Electronics Can Be Reused',
    metaDescription:
      'Alang ship breaking marine electronics guide: which bridge radars, ECDIS, gyro compasses, communication, and automation units can be reused.',
    primaryKeyword: 'Alang ship breaking marine electronics',
    category: 'Alang Sourcing',
    image: '/images/why-choose-us.jpg',
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-11',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Discover how bridge radars, ECDIS units, gyro compasses, GMDSS consoles, and engine automation modules recovered at Alang support ship repairs.',
    sections: [
      {
        id: 'what-can-be-reused',
        heading: 'What Alang ship breaking marine electronics can be reused?',
        answerLead:
          'Marine radars, ECDIS displays, gyro compasses, satellite compasses, GPS receivers, AIS transponders, VDR modules, communication radios, and engine room alarm panels recovered at Alang can be reused after physical inspection and verification.',
        paragraphs: [
          'Commercial ships arriving at Alang shipyard in Bhavnagar, Gujarat carry bridge navigation, communication, and engine automation hardware from major OEM manufacturers. Because OEMs discontinue older marine electronics series over time, sourcing matching used assemblies helps ships replace defective modules without full bridge retrofits.',
        ],
        bullets: [
          'Navigation Bridge: Marine Radar displays, processor units, magnetrons, ECDIS, GPS, AIS, Autopilot, Speed Log, Echo Sounder, and marine monitors.',
          'Heading & Safety: Gyro compass master units, satellite compasses, bearing repeaters, NAVTEX, BNWAS, and VDR/SVDR assemblies.',
          'Communication & Automation: Navigation spare parts, engine alarm monitoring modules, fire alarm panels, OMD, and controllers.',
        ],
      },
      {
        id: 'inspection-before-supply',
        heading: 'How should buyers verify condition before ordering Alang-sourced spares?',
        answerLead:
          'Always ask for clear photos of the unit nameplate, connectors, and housing, along with written confirmation of scope, inspection status, and terms on the quotation.',
        paragraphs: [
          'Requesting serial-numbered photos and confirming compatibility against your vessel’s existing model prevents mismatch errors before shipping.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are Alang ship breaking marine electronics original OEM hardware?',
        answer:
          'Yes. Equipment recovered from ocean-going vessels at Alang consists of original OEM marine hardware across brands such as Furuno, JRC, Sailor, Raytheon Anschutz, Kongsberg, and Sperry Marine.',
      },
      {
        question: 'How can I check whether a specific Alang spare part is in stock?',
        answer:
          'Send your required model or OEM part number through our Request Quote form or email sales@aarfamarine.com.',
      },
    ],
    internalLinks: [
      { label: 'Used Marine Navigation Equipment', href: '/products/navigation' },
      { label: 'Marine Automation Spares', href: '/products/automation' },
      { label: 'How to Buy Used Marine Radar', href: '/blog/how-to-buy-used-marine-radar' },
    ],
  },
  {
    slug: 'buying-used-ecdis-checklist',
    title: 'Buying Used ECDIS: What to Check',
    metaDescription:
      'Buyer checklist for used ECDIS units and marine monitors: exact model match, display health, NMEA sensor ports, and compatibility checks.',
    primaryKeyword: 'buying used ECDIS',
    category: 'ECDIS & Navigation',
    image: '/images/bridge-nav.jpg',
    publishedAt: '2026-11-16',
    updatedAt: '2026-12-11',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Key compatibility checks when sourcing a replacement used ECDIS console or marine monitor for commercial ships.',
    sections: [
      {
        id: 'ecdis-checklist',
        heading: 'What should you verify before buying a used ECDIS?',
        answerLead:
          'Verify exact OEM model and hardware revision, monitor or video output compatibility, required sensor input ports (GPS, Gyro, Speed Log, AIS, Radar), and ENC chart license handling before ordering.',
        paragraphs: [
          'Before ordering a replacement ECDIS workstation or marine monitor (such as Hatteland displays used with ECDIS consoles), confirm whether you need only the monitor, the trackball control panel, or the complete computer processor.',
        ],
        bullets: [
          'Exact Model & Part Number: Confirm processor, video card ports, and power input.',
          'Monitor Compatibility: Match screen size and panel model where replacing only the display.',
          'Sensor Interfacing: Verify serial/LAN connections for GPS, Gyro, Speed Log, and AIS.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I inquire about replacing just the ECDIS monitor?',
        answer:
          'Yes. Share your existing monitor or processor model details when requesting a quote so we can check matching stock.',
      },
    ],
    internalLinks: [
      { label: 'Marine ECDIS Inventory', href: '/products/navigation/marine-ecdis' },
      { label: 'Hatteland Marine Displays', href: '/products/navigation/hatteland-display' },
      { label: 'ECDIS Service Support', href: '/services/ecdis' },
    ],
    externalSources: [
      { label: 'International Hydrographic Organization (IHO)', url: 'https://iho.int/' },
    ],
  },
  {
    slug: 'furuno-vs-jrc-radar',
    title: 'Furuno vs JRC Radar: Key Differences',
    metaDescription:
      'Furuno vs JRC radar guide for fleet teams sourcing used marine radar components, displays, processors, and scanner spares.',
    primaryKeyword: 'Furuno vs JRC radar',
    category: 'Brand Comparison',
    image: '/images/marine-radio.jpg',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-11',
    readingTime: '4 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Practical considerations when sourcing replacement spares for Furuno and JRC marine radars on commercial ships.',
    sections: [
      {
        id: 'furuno-vs-jrc-table',
        heading: 'What should buyers know when sourcing Furuno vs JRC radar spares?',
        answerLead:
          'Both Furuno and JRC radars are widely installed on commercial vessels; match replacement displays, keyboards, processors, and RF components strictly to the vessel’s existing OEM series rather than mixing brands.',
        paragraphs: [
          'Always verify exact model and serial labels on your existing radar processor and scanner before ordering spares.',
        ],
      },
      {
        id: 'when-to-choose-either',
        heading: 'When should you stick with JRC vs choose Furuno?',
        answerLead:
          'Stick with JRC when maintaining an existing JRC scanner, mast cable, or console to preserve compatibility; choose Furuno when matching an existing Furuno bridge setup or equipping a compatible system.',
        paragraphs: [
          'Matching your vessel’s installed brand series keeps bridge cabling and mechanical mounting unchanged.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a Furuno radar display work with a JRC scanner?',
        answer:
          'No. Radar displays, processors, and scanners must match compatible OEM series.',
      },
    ],
    internalLinks: [
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
      { label: 'How to Buy Used Marine Radar', href: '/blog/how-to-buy-used-marine-radar' },
    ],
  },
  {
    slug: 'gyro-compass-troubleshooting',
    title: 'Gyro Compass Troubleshooting Basics',
    metaDescription:
      'Basic shipboard gyro compass troubleshooting checks: power supply, speed/latitude inputs, and isolating master unit vs repeater faults.',
    primaryKeyword: 'gyro compass troubleshooting',
    category: 'Navigation Troubleshooting',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-11',
    readingTime: '4 min read',
    author: 'Javed Deraiya',
    authorRole: 'Service Engineer Manager',
    excerpt:
      'Diagnostic basics for isolating master gyro compass faults versus bearing repeater and distribution issues on board.',
    sections: [
      {
        id: 'gyro-fault-checks',
        heading: 'How do you isolate common marine gyro compass faults?',
        answerLead:
          'Check main and backup DC power stability, verify speed and latitude correction inputs, and compare the master gyro readout against bridge-wing repeaters to separate master unit faults from single-repeater faults.',
        paragraphs: [
          'If only one steering or bearing repeater differs from the master gyro heading, the issue often lies in that repeater or its wiring rather than the master compass.',
        ],
        bullets: [
          'Compare Master vs Repeater headings before ordering parts.',
          'Verify power supply fuses and changeover switch connections.',
          'Confirm exact repeater signal format before sourcing a replacement.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I replace one faulty gyro repeater without changing the master compass?',
        answer:
          'Yes, provided the replacement repeater matches your master gyro model and signal format.',
      },
    ],
    internalLinks: [
      { label: 'Gyro Compass Inventory', href: '/products/navigation/gyro-compass' },
      { label: 'Bearing Repeaters', href: '/products/navigation/bearing-repeater' },
      { label: 'Raytheon Anschutz Spares', href: '/brands/raytheon-anschutz' },
    ],
  },
  {
    slug: 'marine-automation-spares-checklist',
    title: "Marine Automation Spares: A Buyer's Checklist",
    metaDescription:
      'Checklist before ordering used marine automation spares: OEM part code, PCB revision, supply voltage, and terminal photos.',
    primaryKeyword: 'marine automation spares',
    category: 'Engine Room Automation',
    image: '/images/categories/Automation.png',
    publishedAt: '2026-11-22',
    updatedAt: '2026-12-11',
    readingTime: '4 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Essential nameplate and PCB label checks before ordering engine room alarm, fire detection, or monitoring spares.',
    sections: [
      {
        id: 'automation-checklist',
        heading: 'What must you confirm before ordering marine automation spares?',
        answerLead:
          'Confirm the full OEM part number, PCB revision code, operating voltage, and sensor or I/O signal type using clear front and label photos before ordering.',
        paragraphs: [
          'Engine room modules often share identical external enclosures across different hardware revisions. Sending sharp photos of the PCB sticker and terminal layout helps verify an exact match.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I check stock for a specific automation PCB or sensor?',
        answer:
          'Send the OEM part number and nameplate photo via our Contact page or WhatsApp (+91 9081811248).',
      },
    ],
    internalLinks: [
      { label: 'Marine Automation Catalog', href: '/products/automation' },
      { label: 'Engine Alarm Monitoring', href: '/products/automation/engine-alarm-monitoring-system' },
      { label: 'Fire Alarm Systems', href: '/products/automation/fire-alarm-system' },
    ],
  },
  {
    slug: 'imo-solas-navigation-requirements',
    title: 'IMO Carriage Requirements: Navigation Equipment Overview',
    metaDescription:
      'Overview of IMO SOLAS Chapter V navigation equipment categories: Radar, ECDIS, Gyro Compass, AIS, VDR/SVDR, Speed Log, and BNWAS.',
    primaryKeyword: 'IMO carriage requirements for ships',
    category: 'SOLAS Compliance',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-11',
    readingTime: '4 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'High-level overview of core SOLAS Chapter V bridge navigation systems and matching spare categories.',
    sections: [
      {
        id: 'solas-chapter-v',
        heading: 'Which navigation systems fall under IMO SOLAS Chapter V carriage rules?',
        answerLead:
          'SOLAS Chapter V covers shipboard navigation equipment including magnetic and gyro compasses, GNSS/GPS receivers, AIS, marine radar, ECDIS, echo sounders, speed logs, VDR/SVDR, and BNWAS—with specific applicability depending on vessel size, type, and flag rules.',
        paragraphs: [
          'Consult your vessel’s Safety Equipment Certificate and flag/class society when verifying mandatory equipment requirements for a specific vessel.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where should I verify exact SOLAS carriage applicability for my vessel?',
        answer:
          'Always verify vessel-specific applicability with your flag administration, classification society, and Safety Equipment Certificate.',
      },
    ],
    internalLinks: [
      { label: 'Used Marine Navigation Equipment', href: '/products/navigation' },
      { label: 'VDR & SVDR Systems', href: '/products/navigation/vdr-svdr' },
      { label: 'BNWAS Equipment', href: '/products/navigation/bnwas' },
    ],
    externalSources: [
      { label: 'IMO Safety of Navigation (SOLAS Chapter V)', url: 'https://www.imo.org/en/OurWork/Safety/Pages/Navigation.aspx' },
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

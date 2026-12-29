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
  seoTitle?: string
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
      { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
    ],
    externalSources: [
      { label: 'IMO Safety of Navigation (SOLAS Chapter V)', url: 'https://www.imo.org/en/OurWork/Safety/Pages/Navigation.aspx' },
    ],
  },
  {
    slug: 'alang-reusable-marine-electronics',
    title: 'Alang Ship Breaking: What Marine Electronics Can Be Reused',
    seoTitle: 'Alang Reusable Marine Electronics Guide | Aarfa Marine',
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
    seoTitle: 'Furuno vs JRC Marine Radar Spares Guide | Aarfa Marine',
    metaDescription:
      'Compare Furuno (1623, 1935) and JRC (JMA-7122, JMA-9922) used marine radar spares: compatibility rules, matching parts & 3-month used warranty.',
    primaryKeyword: 'Furuno vs JRC radar',
    category: 'Brand Comparison',
    image: '/images/marine-radio.jpg',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-27',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Practical comparison for buyers sourcing used Furuno and JRC marine radar displays, processors, magnetrons, and scanner spares.',
    sections: [
      {
        id: 'furuno-vs-jrc-table',
        heading: 'What should buyers know when sourcing Furuno vs JRC radar spares?',
        answerLead:
          'Both Furuno and JRC radars are widely installed on commercial vessels; match replacement displays, keyboards, processors, and RF components strictly to your vessel’s existing OEM series and radar band (X-Band or S-Band) rather than mixing brands.',
        paragraphs: [
          'Always verify exact model and serial labels on your existing radar processor, monitor, and scanner gearbox before ordering spares. Keeping your installed brand preserves mast cabling, console cutouts, and heading/speed interfaces.',
          'Aarfa Marine provides 3 months warranty on used equipment and 6 months warranty on new equipment, with real unit photos and scope of supply confirmed in writing on each quotation.',
        ],
        table: {
          headers: ['Factor', 'Furuno Radar Spares', 'JRC Radar Spares'],
          rows: [
            ['Example Models Listed', 'Furuno 1623, Furuno 1935 (ask for current stock)', 'JRC JMA-7122, JRC JMA-9922 (ask for current stock)'],
            ['Cross-Brand Mixing', 'Do not pair with JRC displays or scanners', 'Do not pair with Furuno displays or scanners'],
            ['What to Verify First', 'Exact series code, X/S-band, sub-assembly needed', 'Exact series code, X/S-band, sub-assembly needed'],
            ['Warranty Terms', '3 months used / 6 months new', '3 months used / 6 months new'],
          ],
        },
      },
      {
        id: 'when-to-choose-either',
        heading: 'When should you stick with JRC vs choose Furuno?',
        answerLead:
          'Stick with JRC when maintaining an existing JRC scanner, mast cable, or console to preserve compatibility; choose Furuno when matching an existing Furuno bridge setup or equipping a compatible system.',
        paragraphs: [
          'Matching your vessel’s installed brand series keeps bridge cabling and mechanical mounting unchanged and avoids unnecessary yard time during port calls.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a Furuno radar display work with a JRC scanner?',
        answer:
          'No. Radar displays, processors, and scanners must match compatible OEM series.',
      },
      {
        question: 'What warranty applies to used Furuno and JRC radar spares?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
    internalLinks: [
      { label: 'Marine Radar Category', href: '/products/navigation/marine-radar' },
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
      { label: 'How to Buy Used Marine Radar', href: '/blog/how-to-buy-used-marine-radar' },
      { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
    ],
  },
  {
    slug: 'gyro-compass-troubleshooting',
    title: 'Gyro Compass Not Working? Basic Troubleshooting Steps',
    seoTitle: 'Gyro Compass Not Working? Basic Steps | Aarfa Marine',
    metaDescription:
      'Safe first checks for a gyro compass fault: check alarms, power supply, heading comparison, and repeaters—plus when to call a technician.',
    primaryKeyword: 'gyro compass troubleshooting',
    category: 'Navigation Troubleshooting',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-22',
    readingTime: '5 min read',
    author: 'Javed Deraiya',
    authorRole: 'Service Engineer Manager',
    excerpt:
      'Safe first checks when a gyro compass stops working, how to isolate master unit vs repeater faults, and what details to send a technician.',
    sections: [
      {
        id: 'safe-first-checks',
        heading: 'What should you check first when a gyro compass is not working?',
        answerLead:
          'A gyro compass fault affects navigation, so inform the officer in charge immediately and switch to your approved backup heading source before running any basic external checks.',
        paragraphs: [
          'Once navigation safety is covered, work through these safe first checks from the bridge before disconnecting cables or ordering replacement parts:',
          'Never open sealed gyro spheres or sensitive internal assemblies on board. If the fault does not clear with external checks, contact a qualified technician with the exact model number and alarm or error code.',
        ],
        bullets: [
          'Note any alarm message or error code shown on the control panel (take a clear photo if safe).',
          'Check the main and backup power supply and breakers as described in the vessel manual.',
          'Compare the displayed heading against another reliable heading reference (such as the magnetic compass).',
          'Check whether bridge-wing and steering repeaters match the master compass heading.',
          'Do not open sealed units; call a qualified technician with the model number, vessel port, and error code.',
        ],
      },
      {
        id: 'gyro-fault-checks',
        heading: 'How do you isolate master gyro compass faults from repeater faults?',
        answerLead:
          'Check main and backup power stability, verify speed and latitude correction inputs, and compare the master gyro readout against each repeater to separate a master unit fault from a single-repeater or wiring issue.',
        paragraphs: [
          'If only one steering or bearing repeater differs from the master gyro heading, the issue often lies in that repeater or its signal line rather than the master compass itself.',
        ],
        bullets: [
          'Compare Master vs Repeater headings before requesting spare parts.',
          'Verify power supply fuses and changeover switch connections as shown in your manual.',
          'Confirm the exact repeater signal format and nameplate details before sourcing a replacement.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I replace one faulty gyro repeater without changing the master compass?',
        answer:
          'Yes, provided the replacement repeater matches your master gyro model and signal format. Share a nameplate photo so compatibility can be checked before quoting.',
      },
      {
        question: 'What details should I send when requesting gyro compass support or spares?',
        answer:
          'Send the brand and exact model number, a photo of any alarm or error code, vessel name, port, arrival date, and whether the issue affects the master unit or a single repeater.',
      },
    ],
    internalLinks: [
      { label: 'Gyro Compass Inventory', href: '/products/navigation/gyro-compass' },
      { label: 'Bearing Repeaters', href: '/products/navigation/bearing-repeater' },
      { label: 'Raytheon Anschutz Spares', href: '/brands/raytheon-anschutz' },
      { label: 'Marine Electronics Services', href: '/services' },
      { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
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
    seoTitle: 'IMO SOLAS Navigation Requirements Guide | Aarfa Marine',
    metaDescription:
      'IMO SOLAS Chapter V navigation equipment guide: Radar, ECDIS, Gyro Compass, AIS, VDR/SVDR, Speed Log & BNWAS—plus matching spares.',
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
  {
    slug: 'how-to-choose-used-s-vdr',
    title: 'How to Choose a Used S-VDR or VDR & Spare Modules',
    seoTitle: 'How to Choose Used VDR / S-VDR Spares | Aarfa Marine',
    metaDescription:
      'Buyer guide on choosing a used VDR or S-VDR and spare parts: matching model series, verifying DCU, DRU capsule, hard disk and PCB compatibility.',
    primaryKeyword: 'how to choose a used S-VDR',
    category: 'VDR & Compliance',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Practical steps for ship managers and superintendents sourcing used VDR / S-VDR modules, discontinued Furuno VR-3000S spares, Danelec DM-100, and JRC JCY parts.',
    sections: [
      {
        id: 'match-vdr-modules',
        heading: 'How do you choose the right used VDR or S-VDR spare unit?',
        answerLead:
          'Match the exact OEM series (VDR vs S-VDR), identify the specific failed sub-assembly—data collection unit (DCU), protective capsule (DRU), hard disk, power module, or PCB—and verify part numbers with nameplate photos before ordering.',
        paragraphs: [
          'Because voyage data recorders combine bridge microphones, radar/ECDIS frame-grabber cards, serial interface boards, and fixed or float-free capsules, component compatibility depends on both the OEM family and hardware revision.',
          'For discontinued platforms such as the Furuno VR-3000S, vessel owners commonly source replacement hard disk drives, video interface PCBs, cooler fans, and control modules from recovered vessels rather than replacing the full VDR suite.',
        ],
        table: {
          headers: ['VDR Component', 'What to Confirm Before Ordering', 'Typical OEM Platforms'],
          rows: [
            ['Data Collection Unit (DCU)', 'Exact chassis code, firmware/hardware revision, input interface count', 'Furuno VR-3000S / VR-7000, JRC JCY-1850 / 1900'],
            ['Protective Capsule (DRU)', 'Fixed vs float-free model, beacon battery status note, cable interface', 'Danelec DM-100 / DM-200, Netwave NW-6000'],
            ['Video / Interface PCB & HDD', 'Board silkscreen part number, slot compatibility, connector type', 'Furuno VR-3000S, Consilium VDR F1 / F2, NSR NVR-9000'],
          ],
        },
      },
      {
        id: 'vdr-quotation-checks',
        heading: 'What should you confirm on your VDR quotation?',
        answerLead:
          'Confirm exactly which sub-assemblies are included, request front/rear and PCB label photographs, and verify applicable inspection and quotation terms in writing prior to dispatch.',
        paragraphs: [
          'Never assume a used VDR listing contains the capsule, remote alarm panel, and microphones unless each piece is itemized on your quotation. Annual performance tests (APT) and class certification remain the vessel operator’s responsibility.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I source individual Furuno VR-3000S spare modules instead of a whole system?',
        answer:
          'Yes, subject to current Alang stock. Share the PCB number, hard disk unit code, or module nameplate when requesting a quote.',
      },
      {
        question: 'Does a used VDR capsule include a fresh annual performance test (APT)?',
        answer:
          'Used and reconditioned hardware is supplied as equipment spares; annual performance tests and statutory surveys must be arranged on board through an approved VDR technician.',
      },
      {
        question: 'Which VDR and S-VDR brands are listed at Aarfa Marine?',
        answer:
          'Our Navigation catalog includes Furuno VR-3000S / VR-7000, JRC JCY-1850 / 1900, Danelec DM-100 / DM-200, Consilium F1 / F2, Netwave NW-6000, AMI X2, and NSR NVR-9000.',
      },
    ],
    internalLinks: [
      { label: 'All VDR & S-VDR Spares', href: '/products/navigation/vdr-svdr' },
      { label: 'Used Furuno VR-3000S S-VDR', href: '/products/furuno-vr3000s' },
      { label: 'Used Danelec DM-100 S-VDR', href: '/products/danelec-dm-100-vdr-svdr' },
      { label: 'Used JRC JCY-1850 VDR', href: '/products/jrc-jcy-1850' },
      { label: 'Used Netwave NW-6000 VDR', href: '/products/netwave-nw-6000-vdr-svdr' },
      { label: 'VDR Installation & Service', href: '/services/vdr' },
    ],
  },
  {
    slug: 'how-to-check-used-ais-before-buying',
    title: 'How to Check a Used Class A AIS Before Buying',
    metaDescription:
      'Checklist for buying a used Class A AIS: separating display-only (MKD) from transponder units, junction boxes, MMSI reprogramming, and GPS antennas.',
    primaryKeyword: 'how to test a used AIS before buying',
    category: 'AIS & Transponders',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'What technical superintendents and ship electricians should verify before ordering a used Class A AIS display unit, transponder, or junction box.',
    sections: [
      {
        id: 'display-vs-transponder',
        heading: 'Should you order a display unit (MKD) or a complete Class A AIS transponder?',
        answerLead:
          'Confirm whether your vessel needs only the minimum keyboard and display (MKD) control panel, the junction box, or a complete transponder set—many listings cover the display unit only.',
        paragraphs: [
          'Two-box Class A AIS systems separate the below-console RF transponder from the bridge display panel (for example, NSR NSI-1000 MKD or FTGMDC FT-8800 display control units). Single-chassis units such as the Koden KAT-100 combine the transponder and LCD screen while connecting via an external JB-16 junction box.',
          'Before ordering, verify your existing installation architecture and match cable plugs and NMEA / heading inputs.',
        ],
        table: {
          headers: ['AIS Configuration', 'Typical Scope of Supply', 'Example in Catalog'],
          rows: [
            ['Display / MKD Only', 'Display control panel only (transponder & VHF/GPS antennas excluded)', 'NSR NSI-1000 Display, FTGMDC FT-8800 Display'],
            ['Compact Transceiver', 'Integrated Class A AIS display + transceiver', 'Koden KAT-100 Class A AIS'],
            ['Full Set / Accessory', 'Transponder with matching junction box or standalone JB', 'McMurdo SmartFind M5, Koden JB-16 Junction Box'],
          ],
        },
      },
      {
        id: 'mmsi-inspection-checks',
        heading: 'What checks apply to power-up, MMSI reset, and antennas?',
        answerLead:
          'Verify display backlighting, keypad or touchscreen response, and written confirmation of included accessories on your quotation, and arrange MMSI/static data programming to match your ship’s particulars.',
        paragraphs: [
          'Used SOLAS AIS transponders previously fitted to another vessel retain prior MMSI and static ship fields unless cleared or reprogrammed per OEM procedure on board.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a used Class A AIS display unit work with a different brand transponder?',
        answer:
          'Usually no. MKD display panels use brand- and model-specific serial protocols and connectors, so match your fitted AIS model series.',
      },
      {
        question: 'Are VHF and GPS antennas included with used Class A AIS listings?',
        answer:
          'Antennas, pilot plugs, and cables are often excluded unless specifically listed. Check the Included items block on the product page and confirm on your formal quotation.',
      },
      {
        question: 'Do you also stock matching AIS junction boxes like the Koden JB-16?',
        answer:
          'Yes. Dedicated interface accessories such as the Koden JB-16 junction box for the KAT-100 Class A AIS can be quoted separately subject to stock.',
      },
    ],
    internalLinks: [
      { label: 'All Class A AIS Units', href: '/products/navigation/ais' },
      { label: 'Used Koden KAT-100 Class A AIS', href: '/products/used-koden-kat-100-class-a-ais-transceiver-display-unit' },
      { label: 'Used Koden JB-16 Junction Box', href: '/products/used-koden-jb-16-junction-box-kat-100-ais' },
      { label: 'Used NSR NSI-1000 AIS Display', href: '/products/nsr-nsi-1000-shipborne-ais-class-a-display' },
      { label: 'Used McMurdo SmartFind M5', href: '/products/mcmurdo-smartfind-m5-ais-class-a-type-z601-junction-box-used' },
      { label: 'AIS Service & Troubleshooting', href: '/services/ais' },
    ],
  },
  {
    slug: 'gps-week-rollover-marine-gps-navigators',
    title: 'GPS Week Rollover & Buying Used Marine GPS Navigators',
    seoTitle: 'GPS Week Rollover: Used Marine GPS Guide | Aarfa Marine',
    metaDescription:
      'What buyers should check regarding GPS week number rollover, firmware, and complete set vs display-only scope on Furuno GP-90, GP-150, GP-170 & JRC GPS.',
    primaryKeyword: 'GPS week rollover marine GPS',
    category: 'GPS Navigation',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'How to evaluate used Furuno GP-90, GP-150, GP-170, JRC JLR/NWZ, Koden KGP, and NSR NGR-3000 units for week rollover notices, antennas, and NMEA 0183 integration.',
    sections: [
      {
        id: 'what-is-gps-rollover',
        heading: 'Why does GPS week number rollover matter when buying used marine GPS?',
        answerLead:
          'Older marine GPS receivers store GPS week numbers in a 10-bit counter that resets every 1,024 weeks (~19.7 years), which can cause inaccurate date outputs on unpatched firmware even when lat/lon positioning still displays.',
        paragraphs: [
          'Furuno’s published GPS week number rollover documentation lists legacy models—including the GP-90—among receivers subject to rollover behaviour on affected firmware as of January 2022. Buyers considering older receivers for bridge or NMEA 0183 date/time outputs (such as feeding VDR or ECDIS clocks) should verify the specific unit’s firmware level first.',
          'For installations requiring current production generation spares, newer models such as Furuno GP-150 / GP-170, Samyung SPR-1400, Koden KGP-915, or NSR NGR-3000 remain widely sourced.',
        ],
      },
      {
        id: 'full-set-vs-display',
        heading: 'Should you buy a GPS complete set or display unit only?',
        answerLead:
          'Buy a display unit only when your vessel’s masthead GPS antenna and coax cable are already tested healthy, and choose a complete set with matched OEM antenna (e.g., GPA-019S or NGA-100) for retrofits or dual-failure repairs.',
        paragraphs: [
          'Sharing clear photos of your existing bridge display and antenna cable connector lets our Bhavnagar team match voltage supply (12/24 V DC) and NMEA output requirements accurately.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is every used Furuno GP-90 affected by GPS week rollover?',
        answer:
          'Rollover behaviour depends on the specific unit’s software/firmware revision as outlined in Furuno’s published service notice. Request nameplate/firmware verification on your formal quotation.',
      },
      {
        question: 'Can I buy a standalone replacement marine GPS antenna?',
        answer:
          'Yes. Models such as the Furuno GPA-019S DGPS antenna and NSR NGA-100 GPS antenna are supplied separately as well as in complete sets.',
      },
      {
        question: 'Do your GPS sets connect to radar, ECDIS, AIS, and autopilot?',
        answer:
          'Commercial marine GPS receivers output NMEA 0183 navigation sentences (position, COG, SOG) to compatible bridge equipment, subject to interface and baud-rate matching.',
      },
    ],
    internalLinks: [
      { label: 'All Marine GPS Units', href: '/products/navigation/gps' },
      { label: 'Used Furuno GP-90 Complete Set', href: '/products/used-furuno-gp-90-gps-navigator-complete-set' },
      { label: 'Used Furuno GP-150 Complete Set', href: '/products/used-furuno-gp-150-gps-navigator-complete-set' },
      { label: 'Used Furuno GP-170 Complete Set', href: '/products/used-furuno-gp-170-gps-navigator-complete-set' },
      { label: 'Used NSR NGR-3000 GPS Navigator', href: '/products/nsr-ngr-3000' },
      { label: 'GPS Installation & Service', href: '/services/gps' },
    ],
  },
  {
    slug: 'used-navtex-what-to-check',
    title: 'Used NAVTEX Receiver: What to Check Before Ordering',
    seoTitle: 'Used NAVTEX Pre-Order Checklist | Aarfa Marine',
    metaDescription:
      'Checklist for buying a used GMDSS NAVTEX receiver (Furuno NX-700A, JRC NCR-333, Samyung SNX-300): frequencies, active antenna, thermal printer & display.',
    primaryKeyword: 'used NAVTEX receiver',
    category: 'GMDSS & NAVTEX',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    readingTime: '4 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Key checks before ordering a used Furuno NX-700A/B, JRC NCR-333, Samyung SNX-300, or Cobham TT-6390A NAVTEX receiver, antenna, or thermal printer module.',
    sections: [
      {
        id: 'navtex-checklist',
        heading: 'What should you verify before buying a used GMDSS NAVTEX receiver?',
        answerLead:
          'Check dual-channel 518 kHz and 490 / 4209.5 kHz reception support, confirm whether an active antenna (such as NAW-333 or SAN-300) is included, and verify thermal printer operation if the unit prints safety messages on paper.',
        paragraphs: [
          'Modern paperless units like the JRC NCR-333 and Samyung SNX-300 rely on 5.7-inch or large LCD message displays and self-diagnosis, while models like the Furuno NX-700A integrate a built-in UTP-58E-FU thermal printer.',
          'When ordering replacement spares, check whether your vessel needs only the display chassis, only the external antenna, or a complete receiver-plus-antenna kit.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I replace only the thermal printer inside a Furuno NX-700A?',
        answer:
          'Yes. Aarfa Marine stocks replacement Furuno NX-700A thermal printer modules (UTP-58E-FU) subject to Alang stock availability and part verification.',
      },
      {
        question: 'Are JRC NAW-333 and Samyung SAN-300 NAVTEX antennas sold separately?',
        answer:
          'Yes. Both active NAVTEX antennas and display-only receiver units are available separately or as matched full sets.',
      },
      {
        question: 'Does a display-only NAVTEX listing include the coaxial antenna cable?',
        answer:
          'No unless explicitly itemized on your formal quotation. Share your existing cable and connector type when requesting a quote.',
      },
    ],
    internalLinks: [
      { label: 'All NAVTEX Receivers', href: '/products/navigation/navtex' },
      { label: 'Used Furuno NX-700 / NX-700A Receiver', href: '/products/furuno-nx-700a-nx-700-navtex-receiver-used' },
      { label: 'Used Furuno NX-700A Printer', href: '/products/furuno-nx-700a-thermal-printer-used' },
      { label: 'Used JRC NCR-333 Full Set', href: '/products/jrc-ncr-333-navtex-receiver-naw-333-antenna-full-set-used' },
      { label: 'Used Samyung SNX-300 Full Set', href: '/products/samyung-snx-300-navtex-receiver-san-300-antenna-full-set-used' },
      { label: 'NAVTEX Installation & Service', href: '/services/navtex' },
      { label: 'Furuno vs Samyung vs JRC NAVTEX', href: '/blog/used-navtex-receiver-comparison' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
    ],
  },
  {
    slug: 'used-navtex-receiver-comparison',
    title: 'Furuno NX-700 vs Samyung SNX-300 vs JRC NCR-333',
    seoTitle: 'Used NAVTEX: Furuno vs Samyung vs JRC | Aarfa Marine',
    metaDescription:
      'Compare Furuno NX-700, Samyung SNX-300 and JRC NCR-333 used NAVTEX receivers. Check the differences and ask Aarfa Marine for a quote.',
    primaryKeyword: 'Furuno NX-700 vs Samyung SNX-300 vs JRC NCR-333',
    category: 'GMDSS & NAVTEX',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    readingTime: '6 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Side-by-side comparison of three widely used GMDSS NAVTEX receivers—Furuno NX-700A, Samyung SNX-300, and JRC NCR-333—so buyers match the right receiver, antenna, and scope of supply.',
    sections: [
      {
        id: 'quick-answer',
        heading: 'Which used NAVTEX receiver should you choose: Furuno NX-700, Samyung SNX-300, or JRC NCR-333?',
        answerLead:
          'Choose the model that already matches your vessel’s mounted antenna, cable connectors, and bridge cutout. Furuno NX-700A is widely ordered when you want a built-in thermal printer, whereas JRC NCR-333 and Samyung SNX-300 are paperless LCD receivers commonly ordered as display-only spares or full kits with matched active antennas.',
        paragraphs: [
          'All three models are commercial shipboard NAVTEX receivers used to receive maritime safety broadcasts (commonly 518 kHz international and 490 / 4209.5 kHz local channels—always verify the exact band option against the maker’s manual and unit label for your vessel).',
          'Because used units arrive from decommissioned ships at Alang Shipyard near Bhavnagar, never assume two listings for the same series carry the same accessories or software version. Always compare the exact scope of supply—display unit only, printer module, active antenna, or full set—before approving a quotation.',
        ],
        table: {
          headers: ['Model', 'Message Output', 'Matched Antenna / Key Spare', 'What to Confirm Before Ordering'],
          rows: [
            [
              'Furuno NX-700A',
              'Built-in thermal printer (UTP-58E-FU) + display',
              'Dedicated Furuno NAVTEX antenna; thermal printer spare available separately',
              'Production year, printer roller/head condition, display vs full set, antenna cable',
            ],
            [
              'Samyung SNX-300',
              'Paperless LCD message display',
              'Samyung SAN-300 active NAVTEX antenna',
              'Whether listing is display-only or full set with SAN-300 antenna, mounting bracket, power lead',
            ],
            [
              'JRC NCR-333',
              'Paperless 5.7-inch LCD message display',
              'JRC NAW-333 active NAVTEX antenna',
              'Display-only vs full set with NAW-333 antenna, DC supply, coaxial cable condition',
            ],
          ],
        },
      },
      {
        id: 'printer-vs-paperless',
        heading: 'Paper printer vs paperless LCD NAVTEX: what matters for replacement orders?',
        answerLead:
          'A built-in thermal printer (such as the Furuno NX-700A) keeps paper copies of safety warnings directly on the bridge, while paperless LCD receivers (JRC NCR-333 and Samyung SNX-300) eliminate printer paper refills and mechanical roller wear.',
        paragraphs: [
          'When replacing a failed unit on a working ship, sticking with your existing brand and series usually avoids re-running antenna coaxial cable up the mast or modifying the console panel cutout.',
          'If your Furuno NX-700A still powers on and receives signals cleanly but stops feeding paper, ask for a replacement UTP-58E-FU thermal printer module rather than replacing the entire receiver.',
        ],
      },
      {
        id: 'antennas-and-cables',
        heading: 'Do display-only NAVTEX listings include the active antenna and cables?',
        answerLead:
          'No—display-only listings cover the receiver/display unit alone. Active antennas (such as JRC NAW-333 or Samyung SAN-300), coaxial cables, and mounting brackets are excluded unless itemized in writing on your quotation.',
        paragraphs: [
          'Check your existing masthead antenna before ordering a complete set. If the fitted antenna and coax cable are still serviceable, ordering the matching display unit only saves weight and freight time. Conversely, if water ingress damaged the mast antenna, order the matching active antenna or complete kit.',
        ],
        bullets: [
          'Send a clear photo of your existing NAVTEX front label, rear connectors, and antenna base.',
          'State the exact production year or revision if your vessel requires matching spare boards.',
          'Confirm DC input voltage and manual requirements against the manufacturer manual.',
          'Check condition notes, available bench/power-up photos, and quotation warranty/return terms before dispatch.',
        ],
      },
      {
        id: 'condition-and-quote',
        heading: 'How Aarfa Marine confirms condition and quotes used NAVTEX equipment',
        answerLead:
          'Aarfa Marine trades in used and reconditioned NAVTEX receivers, active antennas, and printer spares sourced from Alang Shipyard in Bhavnagar, Gujarat. Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty, with condition notes confirmed in writing on each quotation.',
        paragraphs: [
          'Because recovered marine stock turns over regularly, we do not publish unverified stock counts online. Send the model number, quantity, and delivery port (or ship agent address) so our Bhavnagar sales desk can verify what is currently on the shelf.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I swap a Furuno NX-700 antenna directly onto a JRC NCR-333 display?',
        answer:
          'Do not mix antennas across brands without verifying electrical and connector compatibility in the maker’s manuals. Match JRC NAW-333 with NCR-333 and Samyung SAN-300 with SNX-300.',
      },
      {
        question: 'What is the main difference between Furuno NX-700A, JRC NCR-333, and Samyung SNX-300?',
        answer:
          'The Furuno NX-700A uses a built-in thermal printer (UTP-58E-FU), whereas the JRC NCR-333 and Samyung SNX-300 are paperless LCD receivers commonly paired with NAW-333 and SAN-300 active antennas respectively.',
      },
      {
        question: 'Can I request real photos of the unit before ordering?',
        answer:
          'Yes. Request a quote with the model number and our Bhavnagar team will share current shelf photos, connector views, and written condition notes when available.',
      },
      {
        question: 'What details should I send to get a NAVTEX quote quickly?',
        answer:
          'Include the brand and model (Furuno NX-700A, Samyung SNX-300, or JRC NCR-333), whether you need a display only, printer module, antenna, or full set, quantity, and delivery port.',
      },
    ],
    internalLinks: [
      { label: 'Used Furuno NX-700 / NX-700A NAVTEX Receiver', href: '/products/furuno-nx-700a-nx-700-navtex-receiver-used' },
      { label: 'Used Furuno NX-700A Thermal Printer', href: '/products/furuno-nx-700a-thermal-printer-used' },
      { label: 'Used JRC NCR-333 NAVTEX Full Set', href: '/products/jrc-ncr-333-navtex-receiver-naw-333-antenna-full-set-used' },
      { label: 'Used Samyung SNX-300 NAVTEX Full Set', href: '/products/samyung-snx-300-navtex-receiver-san-300-antenna-full-set-used' },
      { label: 'All Used NAVTEX Receivers', href: '/products/navigation/navtex' },
      { label: 'Used NAVTEX Pre-Order Checklist', href: '/blog/used-navtex-what-to-check' },
      { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
    ],
    externalSources: [
      { label: 'IMO Safety of Navigation (SOLAS Chapter V)', url: 'https://www.imo.org/en/OurWork/Safety/Pages/Navigation.aspx' },
    ],
  },
  {
    slug: 'used-marine-navigation-equipment-checklist',
    title: 'Buying Used Marine Navigation Equipment: What to Check',
    seoTitle: 'Used Marine Navigation Buyer Checklist | Aarfa Marine',
    metaDescription:
      'Checklist for buying used marine navigation equipment: model match, nameplate photos, full set vs display only, testing notes and quote terms.',
    primaryKeyword: 'buying used marine navigation equipment',
    category: 'Buyer Guides',
    image: '/images/bridge-nav.jpg',
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    readingTime: '6 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'A practical pre-purchase checklist for ship owners, fleet superintendents, and repair firms buying used bridge electronics across radar, ECDIS, GPS, AIS, NAVTEX, and compasses.',
    sections: [
      {
        id: 'before-you-request-a-quote',
        heading: 'What should you check before buying used marine navigation equipment?',
        answerLead:
          'Verify the exact brand, model number, and revision on the nameplate; confirm whether you need a complete set or a single sub-assembly; check interface voltage and sensor inputs against the manual; and request real photos plus written condition and quotation terms before paying.',
        paragraphs: [
          'Used and reconditioned marine navigation equipment sourced from decommissioned vessels helps ship operators keep working bridge installations running when new OEM series are discontinued or lead times delay sailing.',
          'Most ordering errors happen not because the electronics are faulty, but because buyers skip small identification details—such as missing a suffix letter on a Furuno display model, assuming a display-only listing includes antennas, or overlooking a required junction box.',
        ],
        table: {
          headers: ['Check Step', 'What to Collect or Ask', 'Mistake It Prevents'],
          rows: [
            ['1. Nameplate & Part Code', 'Front panel + rear serial/model sticker photo', 'Mismatching series revisions or pinouts'],
            ['2. Scope of Supply', 'Confirm full set vs display/processor/antenna only', 'Missing cables, antennas, or junction boxes'],
            ['3. Power & Signals', 'Verify DC/AC supply and NMEA / heading / speed interfaces per manual', 'Incompatible bridge inputs on board'],
            ['4. Firmware / Approvals', 'Check GPS rollover notices, ECDIS chart permits, or class/flag requirements', 'Unexpected survey or date-output issues'],
            ['5. Condition & Terms', 'Written inspection notes, real unit photos, warranty/return policy on quote', 'Unclear expectations after dispatch'],
          ],
        },
      },
      {
        id: 'single-part-vs-complete',
        heading: 'When is a single spare unit better than a full navigation set?',
        answerLead:
          'Buy a matching single unit (display, keyboard, processor, transceiver, or printer) when your existing mast cabling and mounting hardware are healthy. Buy a complete set when multiple major assemblies have failed or you are installing a replacement system from scratch.',
        paragraphs: [
          'Checking whether the mast cable, antenna base, and power distribution already work narrows your order to the exact failed block—lowering both purchase cost and shipboard installation time.',
          'For example, NAVTEX buyers with healthy antennas often need only a display unit or thermal printer, and AIS buyers with working transponders frequently need only the bridge MKD display panel.',
        ],
      },
      {
        id: 'documentation-and-warranty',
        heading: 'How to verify condition, testing, and warranty claims honestly',
        answerLead:
          'Rely only on written confirmation stated on the formal quotation—not verbal assumptions or generic catalog copy. Confirm what inspection steps were performed and whether any warranty or return terms apply to that exact item.',
        paragraphs: [
          'At Aarfa Marine in Bhavnagar, Gujarat (beside Alang Shipbreaking Yard), used and reconditioned items are quoted with actual stock confirmation, available photographs, condition notes, and written warranty or return terms on each quotation. Statutory surveys, class approvals, compass adjustments, and VDR annual performance tests always remain the vessel operator’s responsibility.',
        ],
        bullets: [
          'Inspect connectors, LCD glass, keypad legends, and housing corrosion in actual photos.',
          'Verify compatibility against the manufacturer’s installation manual before dispatch.',
          'Share vessel name, delivery port, or local agent contact and ETA early when timing is tight.',
          'Ask for packaging and freight confirmation before releasing payment.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where does Aarfa Marine source its used navigation equipment?',
        answer:
          'Aarfa Marine is based in Bhavnagar, Gujarat, India and sources used and reconditioned marine navigation, communication, and automation equipment from the nearby Alang shipbreaking yard.',
      },
      {
        question: 'What information makes a quotation faster and more accurate?',
        answer:
          'Send the brand, exact model number, nameplate photo, required scope (full set or sub-assembly), quantity, and delivery port.',
      },
      {
        question: 'What warranty applies to used and new marine electronics?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty. Specific inspection details and condition notes are confirmed in writing on your quotation.',
      },
    ],
    internalLinks: [
      { label: 'Used Marine Navigation Equipment', href: '/products/navigation' },
      { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
      { label: 'Used Furuno GP-150 GPS Set', href: '/products/used-furuno-gp-150-gps-navigator-complete-set' },
      { label: 'Used Koden KAT-100 Class A AIS', href: '/products/used-koden-kat-100-class-a-ais-transceiver-display-unit' },
      { label: 'Used JRC NCR-333 NAVTEX Full Set', href: '/products/jrc-ncr-333-navtex-receiver-naw-333-antenna-full-set-used' },
      { label: 'Used NAVTEX Receiver Comparison', href: '/blog/used-navtex-receiver-comparison' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
    ],
  },
  {
    slug: 'marine-navigation-supplier-indian-ports',
    title: 'Marine Navigation Equipment Supplier for All Indian Ports',
    seoTitle: 'Marine Navigation Supplier India Ports | Aarfa Marine',
    metaDescription:
      'How Aarfa Marine supplies used marine navigation equipment from Bhavnagar and Alang to vessels calling at Kandla, Hazira and Indian ports.',
    primaryKeyword: 'marine navigation equipment supplier India',
    category: 'Port Supply & Services',
    image: '/images/why-choose-us.jpg',
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'How ship managers, agents, and marine repair firms order used bridge electronics and coordinate port dispatch from Bhavnagar / Alang to Gujarat and Indian ports.',
    sections: [
      {
        id: 'bhavnagar-alang-hub',
        heading: 'How does sourcing and dispatch across Indian ports work from Bhavnagar and Alang?',
        answerLead:
          'Aarfa Marine operates from Bhavnagar, Gujarat—directly beside Alang Shipbreaking Yard—handling used and reconditioned marine navigation, communication, and automation inquiries for vessels and marine contractors across Gujarat ports (including Alang, Bhavnagar, Pipavav, Kandla, Hazira, Sikka, and Mundra), Mumbai, and wider Indian and international destinations.',
        paragraphs: [
          'Operating close to Alang allows our team to inspect physical bridge equipment recovered from commercial ships—covering Furuno, JRC, Sailor, Raytheon Anschütz, Sperry Marine, Tokyo Keiki, Koden, Samyung, and other major brands—and respond quickly with unit availability and photos.',
          'Transit timing and engineer attendance depend on item size, whether the unit is ready on the shelf, courier or road transport schedules, local agent gate-pass formalities, and vessel berth or anchorage windows. We confirm realistic delivery options in writing on your quotation rather than promising fixed hours without checking.',
        ],
      },
      {
        id: 'gujarat-port-pages',
        heading: 'Dedicated Gujarat port supply information',
        answerLead:
          'Review our dedicated pages for Kandla and Hazira to see equipment categories commonly enquired at each port and what agent or berth details speed up dispatch.',
        paragraphs: [
          'For Kandla (Deendayal Port Authority) on the Gulf of Kutch, bulk carriers and tankers frequently have tight turnarounds, so sending the nameplate photo and ETA before arrival helps confirm matching stock early. For Hazira near Surat on the Gulf of Khambhat, share both vessel ETA and local ship agent contacts if coordinating on-board inspection or spares hand-over.',
        ],
        bullets: [
          'Gujarat ports regularly referenced in inquiries: Alang, Bhavnagar, Pipavav, Hazira, Kandla, Sikka, and Mundra.',
          'West-coast port coordination: Mumbai and other Indian ports arranged through courier, road freight, or ship agents.',
          'Worldwide export supply: international dispatch confirmed directly with destination port and incoterms on quotation.',
        ],
      },
      {
        id: 'what-to-send-port-inquiry',
        heading: 'What should ship agents and superintendents send for a port-call quote?',
        answerLead:
          'Send five details in one message: brand and exact model/part number, nameplate photo, quantity needed, delivery port (and agent contact if applicable), and expected arrival date (ETA).',
        paragraphs: [
          'If you also require on-board troubleshooting or commissioning—such as radar, ECDIS, AIS, autopilot, GPS, VDR, speed log, satellite compass, NAVTEX, BNWAS, or echo sounder support—include a short fault description and any alarm code so our team can confirm engineer availability.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which Indian ports does Aarfa Marine support?',
        answer:
          'From our Bhavnagar base near Alang Shipyard, we handle equipment inquiries and coordination for Alang, Bhavnagar, Pipavav, Hazira, Kandla, Sikka, Mundra, Mumbai, and other Indian ports via courier, road freight, or ship agents.',
      },
      {
        question: 'Do you guarantee fixed 24-hour delivery to every Indian port?',
        answer:
          'No fixed transit time is promised without checking stock readiness, shipment dimensions, transport availability, and port gate-pass procedures. Realistic lead times are confirmed on your written quotation.',
      },
      {
        question: 'Can I request equipment photos before the parcel is dispatched to my ship agent?',
        answer:
          'Yes. Ask for shelf, connector, and nameplate photographs when submitting your quotation request.',
      },
    ],
    internalLinks: [
      { label: 'Kandla Port Supply & Service', href: '/marine-electronics-kandla' },
      { label: 'Hazira Port Supply & Service', href: '/marine-electronics-hazira' },
      { label: 'Marine Electronics Services', href: '/services' },
      { label: 'Used Marine Navigation Equipment', href: '/products/navigation' },
      { label: 'Used Marine Navigation Buyer Checklist', href: '/blog/used-marine-navigation-equipment-checklist' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
    ],
  },
  {
    slug: 'class-a-ais-guide',
    title: 'Class A AIS Guide: Koden KAT-100 and NSR NSI-1000',
    seoTitle: 'Class A AIS Guide: KAT-100 & NSI-1000 | Aarfa Marine',
    metaDescription:
      'Compare Koden KAT-100 transceiver and NSR NSI-1000 display-only Class A AIS units. Check JB-16, antennas and MMSI steps before ordering.',
    primaryKeyword: 'Class A AIS Koden KAT-100 NSR NSI-1000',
    category: 'AIS & Transponders',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Practical buyer guide comparing two frequently requested used Class A AIS units: the integrated Koden KAT-100 transceiver and the NSR NSI-1000 display/MKD panel unit.',
    sections: [
      {
        id: 'kat100-vs-nsi1000',
        heading: 'What is the difference between Koden KAT-100 and NSR NSI-1000 Class A AIS listings?',
        answerLead:
          'The Koden KAT-100 is a compact single-chassis Class A AIS combining the transceiver and LCD display (often paired externally with a JB-16 junction box), while typical NSR NSI-1000 display listings cover only the separate MKD display/panel unit—not the transponder or antennas.',
        paragraphs: [
          'Understanding whether a ship carries an integrated AIS unit or a two-box transponder-plus-display installation prevents costly ordering mistakes. Confirm which box failed on board before placing an inquiry.',
          'Always verify electrical interfaces, connectors, and MMSI/static-data setup instructions against the manufacturer’s installation manual prior to commissioning.',
        ],
        table: {
          headers: ['Model', 'Architecture / Listing Scope', 'Matching Accessory / Note'],
          rows: [
            [
              'Koden KAT-100',
              'Compact Class A AIS transceiver with integrated LCD display',
              'Koden JB-16 junction box sold separately; confirm GPS/VHF antennas on quote',
            ],
            [
              'NSR NSI-1000 (Display / Panel)',
              'Separate colour touch-screen display / MKD panel only',
              'Transponder box, VHF/GPS antennas, and cables excluded unless quoted separately',
            ],
          ],
        },
      },
      {
        id: 'mmsi-and-antennas',
        heading: 'What should buyers check about JB-16 junction boxes, antennas, and MMSI data?',
        answerLead:
          'Verify whether your existing junction box, VHF antenna, GPS antenna, and pilot plug are serviceable; confirm what is included on the written quotation; and arrange MMSI/static vessel data updating on board per maker procedure.',
        paragraphs: [
          'Used Class A AIS transponders recovered from decommissioned ships carry previous vessel identity data until cleared or reprogrammed for your vessel by a qualified technician. Display-only panels communicate with the existing transponder and must match the installed model series.',
        ],
        bullets: [
          'Send a photo of the existing AIS unit nameplate and rear plug layout.',
          'Specify clearly if you need the KAT-100 unit, JB-16 junction box, or NSR NSI-1000 display panel.',
          'Confirm inspection details, condition notes, and written quotation terms before payment.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does the NSR NSI-1000 display listing include the AIS transponder?',
        answer:
          'No. Display/panel-only listings cover the MKD display unit only; the transponder, antennas, and accessories are excluded unless itemized on your quotation.',
      },
      {
        question: 'Is the Koden JB-16 junction box available separately for the KAT-100?',
        answer:
          'Yes, subject to current stock. Share a photo of your existing KAT-100 and junction box so compatibility can be checked before dispatch.',
      },
      {
        question: 'What is included with used Class A AIS orders from Aarfa Marine?',
        answer:
          'Scope varies by listing (display only, junction box, transceiver, or set). Exact included items, condition notes, and any warranty/return terms are confirmed in writing on your quotation.',
      },
    ],
    internalLinks: [
      { label: 'Used Koden KAT-100 Class A AIS', href: '/products/used-koden-kat-100-class-a-ais-transceiver-display-unit' },
      { label: 'Used Koden JB-16 Junction Box', href: '/products/used-koden-jb-16-junction-box-kat-100-ais' },
      { label: 'Used NSR NSI-1000 AIS Display Unit', href: '/products/nsr-nsi-1000-shipborne-ais-class-a-display' },
      { label: 'All Class A AIS Units', href: '/products/navigation/ais' },
      { label: 'How to Check a Used Class A AIS', href: '/blog/how-to-check-used-ais-before-buying' },
      { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
    ],
  },
  {
    slug: 'marine-magnetic-compass-guide',
    title: 'Marine Magnetic Compass: How to Choose and Check One',
    seoTitle: 'Marine Magnetic Compass Buying Guide | Aarfa Marine',
    metaDescription:
      'How to choose and check a used marine magnetic compass: bowl condition, card clarity, mounting fit, lighting and deviation adjustment.',
    primaryKeyword: 'marine magnetic compass guide',
    category: 'Compasses & Heading',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Practical checks for ship owners and buyers choosing a used marine magnetic compass: card visibility, fluid condition, binnacle/gimbal fit, illumination, and post-fit adjustment.',
    sections: [
      {
        id: 'what-to-check',
        heading: 'How do you check a used marine magnetic compass before ordering?',
        answerLead:
          'Request clear photos of the compass bowl, card dial, gimbal ring, and mounting flange; verify there are no large air bubbles, leaks, or dial discoloration; measure physical diameter and mounting dimensions against your binnacle; and confirm illumination voltage and flag/survey requirements.',
        paragraphs: [
          'A magnetic compass remains a core independent heading backup alongside the gyro compass and satellite compass. Even when sourcing a used unit as a replacement or spare, mechanical fit and optical clarity matter just as much as brand name.',
          'Always compare exact mounting dimensions and model codes with your vessel’s existing compass bowl or binnacle before confirming an order—visually similar bowls can use different gimbal pin spacing or reflector tube fittings.',
        ],
        table: {
          headers: ['Inspection Point', 'What to Look For in Photos / Measurements', 'Why It Matters'],
          rows: [
            ['Compass Fluid & Bowl', 'Clear liquid, intact seals, no large trapped air bubble or seepage', 'Bubbles and leaks degrade damping and card stability'],
            ['Dial Card & Lubber Line', 'Sharp degree markings, unfaded card, legible lubber line', 'Quick, accurate heading reading day and night'],
            ['Gimbals & Mounting', 'Undamaged gimbal rings, bowl diameter, flange bolt-hole pattern', 'Ensures drop-in fit with your existing binnacle/bracket'],
            ['Illumination', 'Confirm lamp/LED holder condition and voltage rating per manual', 'Night-watch readability on the bridge'],
          ],
        },
      },
      {
        id: 'adjustment-and-compliance',
        heading: 'Does a replacement magnetic compass need deviation adjustment after fitting?',
        answerLead:
          'Yes—after installing or replacing a vessel’s magnetic compass, have deviation checked and adjusted on board according to flag administration and classification rules by a qualified compass adjuster.',
        paragraphs: [
          'A used magnetic compass supplied from stock is not pre-adjusted for your vessel’s steel structure or nearby electrical equipment. Deviation cards and statutory compliance inspections must always be completed after installation on the ship.',
        ],
        bullets: [
          'Send a photo of the existing compass nameplate, bowl top view, and mounting measurements.',
          'Ask for condition notes, actual unit photographs, and written quotation terms before dispatch.',
          'Verify whether an azimuth circle, reflector tube, or spare lamp assembly is required separately.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What details should I send when asking for a used marine magnetic compass?',
        answer:
          'Send the brand or model if visible, clear bowl and mounting photos, bowl/flange diameter measurements, quantity, and delivery port.',
      },
      {
        question: 'Are binnacles, reflector tubes, and azimuth circles automatically included?',
        answer:
          'Do not assume accessories are included unless itemized on your formal quotation. Ask specifically for every part you need.',
      },
      {
        question: 'Do you ship magnetic compasses across India and worldwide?',
        answer:
          'Yes. Aarfa Marine dispatches marine navigation equipment from Bhavnagar / Alang, Gujarat, India. Packaging details, condition notes, and quotation terms are confirmed in writing before dispatch.',
      },
    ],
    internalLinks: [
      { label: 'All Used Magnetic Compasses', href: '/products/navigation/magnetic-compass' },
      { label: 'Used Bearing Repeaters', href: '/products/navigation/bearing-repeater' },
      { label: 'Used Gyro Compasses', href: '/products/navigation/gyro-compass' },
      { label: 'Gyro Compass Troubleshooting Steps', href: '/blog/gyro-compass-troubleshooting' },
      { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
    ],
    externalSources: [
      { label: 'IMO Safety of Navigation (SOLAS Chapter V)', url: 'https://www.imo.org/en/OurWork/Safety/Pages/Navigation.aspx' },
    ],
  },
  {
    slug: 'gps-vs-dgps',
    title: 'GPS vs DGPS in Marine Navigation: What Buyers Should Know',
    seoTitle: 'GPS vs DGPS: Marine Buying Guide | Aarfa Marine',
    metaDescription:
      'Understand GPS vs DGPS for ships: accuracy basics, differential beacon antennas, and how to match used Furuno, JRC and Koden units.',
    primaryKeyword: 'GPS vs DGPS marine navigation',
    category: 'GPS Navigation',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Clear guide comparing standard marine GPS and DGPS receivers, antennas, and what to confirm before ordering used Furuno, JRC, or Koden units.',
    sections: [
      {
        id: 'gps-vs-dgps-basics',
        heading: 'What is the difference between GPS and DGPS on a commercial vessel?',
        answerLead:
          'Standard marine GPS calculates position directly from satellite signals, while DGPS (Differential GPS) adds real-time correction signals from coastal reference beacons (when in range) to improve positional accuracy where supported by the receiver and antenna.',
        paragraphs: [
          'For buyers replacing a failed bridge unit, the practical rule is straightforward: match what your vessel already has fitted and what your radar, ECDIS, AIS, or autopilot expects over NMEA 0183.',
          'Check your existing nameplate and masthead antenna before ordering—some units operate as standard GPS receivers, while others pair with dedicated differential beacon antennas and couplers.',
        ],
        table: {
          headers: ['Feature', 'Marine GPS', 'Marine DGPS'],
          rows: [
            ['Signal Source', 'Satellite signals directly', 'Satellite signals + differential beacon corrections (where available)'],
            ['Antenna / Hardware', 'Standard GPS antenna (e.g., GPA-019S / NGA-100)', 'DGPS-capable receiver and compatible antenna/beacon setup per maker manual'],
            ['Bridge Interfaces', 'NMEA 0183 position, COG, SOG', 'NMEA 0183 position, COG, SOG (verify baud rate & output sentences)'],
            ['Catalog Examples', 'Furuno GP-90 / GP-150 / GP-170, Koden KGP-915', 'JRC JLR-7700 MKII DGPS (verify included units on quote)'],
          ],
        },
      },
      {
        id: 'matching-used-units',
        heading: 'What should you verify before ordering a used GPS or DGPS unit?',
        answerLead:
          'Confirm whether you need a complete set with antenna or display unit only, verify firmware/GPS week rollover notices for older models like the Furuno GP-90, and check exact warranty and condition notes on your written quotation.',
        paragraphs: [
          'Aarfa Marine provides 3 months warranty on used equipment and 6 months warranty on new equipment. Share the maker, model number, nameplate photo, and vessel port so our team can confirm stock and compatibility before dispatch.',
        ],
        bullets: [
          'Check whether existing mast cabling and GPS/DGPS antenna are serviceable.',
          'Verify DC supply rating and NMEA sentence outputs against the maker manual.',
          'Confirm display-only vs complete set scope in writing before paying.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a used Furuno GP-150 or GP-170 replace a standard GPS display?',
        answer:
          'Compatibility depends on your existing antenna, power supply, and connected bridge peripherals. Share your fitted model and nameplate photo so we can confirm before quoting.',
      },
      {
        question: 'What warranty applies to used and new GPS/DGPS equipment?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty, with condition notes confirmed in writing on each quotation.',
      },
      {
        question: 'Should I also check GPS week rollover on older receivers?',
        answer:
          'Yes—for legacy models such as older Furuno GP-90 units, read our GPS week rollover guide and request firmware confirmation on quotation.',
      },
    ],
    internalLinks: [
      { label: 'All GPS & DGPS Units', href: '/products/navigation/gps' },
      { label: 'Used Furuno GP-170 Complete Set', href: '/products/used-furuno-gp-170-gps-navigator-complete-set' },
      { label: 'Used Furuno GP-150 Complete Set', href: '/products/used-furuno-gp-150-gps-navigator-complete-set' },
      { label: 'Used Furuno GP-90 Complete Set', href: '/products/used-furuno-gp-90-gps-navigator-complete-set' },
      { label: 'GPS Week Rollover Guide', href: '/blog/gps-week-rollover-marine-gps-navigators' },
      { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
    ],
    externalSources: [
      { label: 'IMO Safety of Navigation (SOLAS Chapter V)', url: 'https://www.imo.org/en/OurWork/Safety/Pages/Navigation.aspx' },
    ],
  },
  {
    slug: 'sailor-tt-3027-vs-tt-3027d-vs-tt-3027lt',
    title: 'Sailor TT-3027 vs TT-3027D vs TT-3027LT: Buyer Guide',
    seoTitle: 'Sailor TT-3027 vs TT-3027D vs TT-3027LT | Aarfa Marine',
    metaDescription:
      'Compare Sailor Cobham TT-3027, TT-3027D and TT-3027LT variants before ordering used SSAS/Sat-C spares. 3-mo used warranty. Request a quote.',
    primaryKeyword: 'Sailor TT-3027 vs TT-3027D vs TT-3027LT',
    category: 'Communication & GMDSS',
    image: '/images/marine-radio.jpg',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Practical guide for ship managers and buyers matching used Sailor / Cobham TT-3027, TT-3027D, and TT-3027LT satellite / SSAS units without ordering the wrong variant.',
    sections: [
      {
        id: 'why-suffix-matters',
        heading: 'Why does the exact suffix matter between Sailor TT-3027, TT-3027D, and TT-3027LT?',
        answerLead:
          'Even when the housings look nearly identical from a distance, the suffix letters on Sailor / Cobham TT-3027 units (TT-3027, TT-3027D, and TT-3027LT) identify different model configurations. Always match the exact full model code on your vessel’s nameplate and manual before ordering a replacement.',
        paragraphs: [
          'Used marine satellite and SSAS hardware is sourced from decommissioned commercial vessels, so two units described casually as "Sailor TT-3027" may differ in their intended configuration, connector interface, or included accessories.',
          'Before requesting a price or approving shipment, send clear photos of the existing unit’s base/nameplate sticker and connector plug so our Bhavnagar team can confirm whether the stocked variant matches your installation.',
        ],
        table: {
          headers: ['Listed Model', 'What to Confirm Before Ordering', 'Catalog Reference'],
          rows: [
            [
              'Sailor Cobham TT-3027 SSAS',
              'Full nameplate code, SSAS/system interface, base connector & cable scope',
              '/products/sailor-cobham-tt-3027-ssas',
            ],
            [
              'Sailor Cobham TT-3027D',
              'Confirm "D" suffix on sticker, mounting & connector compatibility per maker manual',
              '/products/sailor-cobham-tt-3027d',
            ],
            [
              'Sailor Cobham TT-3027LT',
              'Confirm "LT" suffix on sticker, LRIT/terminal setup & included accessories',
              '/products/saillor-cobham-tt-3027lt',
            ],
            [
              'Related Sailor Units',
              'Check whether your vessel needs a Sat-C 3000 terminal or matching ATU instead',
              'Sailor Sat-C 3000 / Sailor ATU',
            ],
          ],
        },
      },
      {
        id: 'photo-checklist',
        heading: 'What should you check before ordering a used Sailor / Cobham unit?',
        answerLead:
          'Verify four items in writing on your quotation: exact model suffix from the nameplate, physical photos of the actual unit and radome/base, included vs excluded cables/brackets/terminals, and applicable warranty terms.',
        paragraphs: [
          'Never assume an antenna dome listing includes the transceiver deck unit, mounting bracket, SSAS alert buttons, or coaxial cabling unless each item is listed on the quotation. Re-commissioning, registration, or statutory checks on board remain the vessel operator’s responsibility.',
          'Aarfa Marine provides 3 months warranty on used equipment and 6 months warranty on new equipment, confirming real shelf photos and condition notes in writing prior to dispatch from Bhavnagar, Gujarat.',
        ],
        bullets: [
          'Send a sharp photo of the full model and serial label on the existing unit.',
          'Send a photo of the rear/bottom connector layout and any junction box.',
          'State clearly if you need the antenna/dome unit only, transceiver, ATU, or full kit.',
          'Include quantity, vessel port (Indian ports or worldwide export), and arrival date (ETA).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I swap a Sailor TT-3027, TT-3027D, and TT-3027LT interchangeably?',
        answer:
          'Do not assume they are interchangeable without verifying the exact suffix code, wiring, and interface specs in the manufacturer’s documentation. Share your existing unit’s nameplate photo so compatibility can be checked before ordering.',
      },
      {
        question: 'What warranty applies to used Sailor / Cobham equipment from Aarfa Marine?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty, with physical condition notes confirmed in writing on each quotation.',
      },
      {
        question: 'Do you also stock Sailor Sat-C 3000 and Sailor ATU units?',
        answer:
          'Yes, subject to current Alang stock. Send your model number or nameplate photo via the Contact page to confirm availability and photos.',
      },
      {
        question: 'Do you ship Sailor spares outside India (such as UAE or Bangladesh)?',
        answer:
          'Yes. Aarfa Marine supplies vessels across Indian ports and dispatches internationally from Bhavnagar, Gujarat. Share your destination port or address for freight details on quotation.',
      },
    ],
    internalLinks: [
      { label: 'Sailor Cobham TT-3027 SSAS', href: '/products/sailor-cobham-tt-3027-ssas' },
      { label: 'Sailor Cobham TT-3027D', href: '/products/sailor-cobham-tt-3027d' },
      { label: 'Sailor Cobham TT-3027LT', href: '/products/saillor-cobham-tt-3027lt' },
      { label: 'Sailor Sat-C 3000', href: '/products/sailor-sat-c-3000' },
      { label: 'Marine Communication Equipment', href: '/products/communication' },
      { label: 'Marine Communication & GMDSS Parts', href: '/parts/marine-communication-gmdss-parts' },
      { label: 'Sailor Marine Spares', href: '/brands/sailor' },
      { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
      { label: 'Contact Aarfa Marine', href: '/contact' },
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

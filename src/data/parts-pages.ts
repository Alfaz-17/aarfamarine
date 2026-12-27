export interface PartsTable {
  heading: string
  headers: string[]
  rows: string[][]
}

export interface PartsLink {
  label: string
  href: string
}

export interface PartsFaq {
  question: string
  answer: string
}

export interface PartsPageEntry {
  slug: string
  title: string
  seoTitle: string
  metaDescription: string
  primaryKeyword: string
  strategy: string
  badge: string
  heroImage: string
  introParagraphs: string[]
  table: PartsTable
  checklistHeading: string
  checklist: string[]
  brandsMentioned: string[]
  faqs: PartsFaq[]
  categoryLinks: PartsLink[]
  brandLinks: PartsLink[]
  guideLinks: PartsLink[]
  productLinks?: PartsLink[]
}

export const PARTS_PAGES: PartsPageEntry[] = [
  {
    slug: 'marine-radar-spare-parts',
    title: 'Marine Radar Spare Parts & Assemblies',
    seoTitle: 'Marine Radar Spare Parts Supplier India | Aarfa Marine',
    metaDescription:
      'Used marine radar spare parts in India: displays, processors, magnetrons & scanners (Furuno, JRC, Kelvin Hughes). 3-mo warranty. Request a quote.',
    primaryKeyword: 'marine radar spare parts',
    strategy: 'Component breakdown (display vs processor vs scanner vs magnetron)',
    badge: 'Navigation Parts · Radar',
    heroImage: '/images/marine-bridge.jpg',
    introParagraphs: [
      'When a commercial ship radar fails, replacing the entire mast scanner and cabling run is rarely necessary. Aarfa Marine supplies individual used and reconditioned marine radar spare parts—displays, processors, control keyboards, power supplies, scanners, and magnetrons—so you match the exact failed assembly and keep existing cables intact.',
      'Operating from Bhavnagar beside Alang Shipbreaking Yard since 2018, we back used equipment with a 3-month warranty and new equipment with a 6-month warranty, confirming unit photos, condition notes, and exact scope in writing on every quotation.',
    ],
    table: {
      heading: 'Radar Sub-Assembly Replacement Guide',
      headers: ['Failed Part', 'Verify Before Ordering', 'Catalog Models Referenced'],
      rows: [
        ['Display / Monitor', 'Exact model code, screen size, video connector, DC/AC input', 'Furuno 1623, Furuno 1935, JRC JMA-7122'],
        ['Processor / Keyboard', 'Series revision, compatible scanner interface, keypad layout', 'JRC JMA-9922, Kelvin Hughes Manta Digital 2600'],
        ['Magnetron / RF Unit', 'X-Band vs S-Band, magnetron part code, flange orientation', 'Match strictly to installed radar transceiver'],
        ['Scanner Gearbox', 'Antenna length, voltage, rotary coupler & mast bolt pattern', 'Confirm exact OEM series before dispatch'],
      ],
    },
    checklistHeading: 'What to send for a fast radar parts quote',
    checklist: [
      'Photo of the radar display, processor, and scanner nameplate labels.',
      'State clearly whether your radar is X-Band or S-Band.',
      'Specify the exact sub-assembly needed (display only, magnetron, PCB, keyboard, or full set).',
      'Include vessel port and ETA (Indian ports or worldwide export).',
    ],
    brandsMentioned: ['Furuno', 'JRC', 'Kelvin Hughes', 'Sperry Marine', 'Tokyo Keiki'],
    faqs: [
      {
        question: 'Can I buy a used radar display or magnetron without buying a full radar set?',
        answer:
          'Yes. Most vessels order single replacement assemblies to match healthy mast cabling and scanner gearboxes already on board.',
      },
      {
        question: 'Can a Furuno radar display connect to a JRC radar scanner?',
        answer:
          'No. Displays, processors, and scanners must match compatible OEM series and band specifications.',
      },
      {
        question: 'What warranty applies to marine radar spare parts?',
        answer:
          'Aarfa Marine offers 3 months warranty on used equipment and 6 months warranty on new equipment.',
      },
    ],
    categoryLinks: [
      { label: 'Marine Radar Inventory', href: '/products/navigation/marine-radar' },
      { label: 'Radar Magnetrons', href: '/products/navigation/magnetrons' },
      { label: 'All Navigation Equipment', href: '/products/navigation' },
    ],
    brandLinks: [
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
      { label: 'Kelvin Hughes Spares', href: '/brands/kelvin-hughes' },
    ],
    guideLinks: [
      { label: 'How to Buy Used Marine Radar', href: '/blog/how-to-buy-used-marine-radar' },
      { label: 'Furuno vs JRC Radar Spares', href: '/blog/furuno-vs-jrc-radar' },
    ],
    productLinks: [
      { label: 'Furuno 1623 Marine Radar', href: '/products/furuno-1623-marine-radar' },
      { label: 'Furuno 1935 Marine Radar', href: '/products/furuno-1935-marine-radar' },
      { label: 'JRC JMA-7122 Marine Radar', href: '/products/jrc-jma-7122-marine-radar' },
    ],
  },
  {
    slug: 'navtex-receiver-parts',
    title: 'NAVTEX Receiver Spare Parts, Antennas & Printers',
    seoTitle: 'NAVTEX Receiver Spare Parts in India | Aarfa Marine',
    metaDescription:
      'Used NAVTEX receiver parts in India: Furuno NX-700A, UTP-58E-FU printer, JRC NCR-333, NAW-333 & Samyung SNX-300. 3-mo warranty. Get a quote.',
    primaryKeyword: 'NAVTEX receiver spare parts',
    strategy: 'Printer vs paperless LCD comparison + display-only vs full kit split',
    badge: 'Navigation Parts · NAVTEX',
    heroImage: '/images/marine-bridge.jpg',
    introParagraphs: [
      'Aarfa Marine stocks used and reconditioned GMDSS NAVTEX receivers, display-only replacement units, active mast antennas, and built-in thermal printer modules sourced from Alang Shipyard near Bhavnagar, Gujarat.',
      'Before ordering, match the exact receiver type—built-in printer vs paperless LCD—and confirm whether your existing active antenna and coaxial cable are still healthy so you do not pay for parts you do not need.',
    ],
    table: {
      heading: 'Common NAVTEX Spare Configurations',
      headers: ['Model', 'Message Format', 'Matched Antenna / Spare Part'],
      rows: [
        ['Furuno NX-700A / NX-700B', 'Built-in thermal printer + display', 'UTP-58E-FU thermal printer module sold separately'],
        ['JRC NCR-333', 'Paperless 5.7-inch LCD display', 'JRC NAW-333 active antenna (full set or display only)'],
        ['Samyung SNX-300', 'Paperless LCD display', 'Samyung SAN-300 active antenna (full set or display only)'],
      ],
    },
    checklistHeading: 'Before requesting NAVTEX parts',
    checklist: [
      'Confirm whether you need display only, thermal printer module, active antenna, or full set.',
      'Note the production year (helpful for Furuno NX-700A revisions).',
      'Send rear connector and antenna base photos to verify cable compatibility.',
      'Include your Indian port or overseas shipping destination for quotation.',
    ],
    brandsMentioned: ['Furuno', 'JRC', 'Samyung', 'Cobham'],
    faqs: [
      {
        question: 'Can I replace only the thermal printer inside a Furuno NX-700A?',
        answer:
          'Yes, subject to stock. Send your NX-700A nameplate photo to confirm compatibility for the UTP-58E-FU printer module.',
      },
      {
        question: 'Are NAW-333 and SAN-300 antennas included with display-only NAVTEX listings?',
        answer:
          'No. Display-only listings exclude active antennas and cables; select a full-set listing or request the matching antenna separately.',
      },
      {
        question: 'What warranty covers used NAVTEX receivers and parts?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
    categoryLinks: [
      { label: 'All NAVTEX Receivers', href: '/products/navigation/navtex' },
      { label: 'Marine Printers', href: '/products/navigation/printer' },
      { label: 'All Navigation Equipment', href: '/products/navigation' },
    ],
    brandLinks: [
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
      { label: 'Samyung Marine Spares', href: '/brands/samyung' },
    ],
    guideLinks: [
      { label: 'Furuno NX-700 vs Samyung SNX-300 vs JRC NCR-333', href: '/blog/used-navtex-receiver-comparison' },
      { label: 'Used NAVTEX Pre-Order Checklist', href: '/blog/used-navtex-what-to-check' },
    ],
    productLinks: [
      { label: 'Used Furuno NX-700A Receiver', href: '/products/furuno-nx-700a-nx-700-navtex-receiver-used' },
      { label: 'Used Furuno NX-700A Thermal Printer', href: '/products/furuno-nx-700a-thermal-printer-used' },
      { label: 'Used JRC NCR-333 Full Set', href: '/products/jrc-ncr-333-navtex-receiver-naw-333-antenna-full-set-used' },
      { label: 'Used Samyung SNX-300 Full Set', href: '/products/samyung-snx-300-navtex-receiver-san-300-antenna-full-set-used' },
    ],
  },
  {
    slug: 'class-a-ais-parts',
    title: 'Class A AIS Spare Parts, Displays & Junction Boxes',
    seoTitle: 'Class A AIS Spare Parts & Displays | Aarfa Marine',
    metaDescription:
      'Used Class A AIS parts in India: Koden KAT-100, JB-16 junction box, NSR NSI-1000 display, FT-8800 & McMurdo M5. 3-mo warranty. Get a quote.',
    primaryKeyword: 'Class A AIS spare parts',
    strategy: 'Architecture split (integrated transceiver vs MKD display vs junction box)',
    badge: 'Navigation Parts · AIS',
    heroImage: '/images/marine-bridge.jpg',
    introParagraphs: [
      'Commercial Class A AIS systems follow two different bridge layouts: single-chassis transceiver-plus-display units and two-box installations with a separate MKD display panel. Understanding which box failed avoids buying unnecessary hardware.',
      'Aarfa Marine supplies used AIS transceivers, display/control panels, and interface junction boxes from Bhavnagar, Gujarat with 3 months warranty on used units (6 months new) and full scope confirmation on quotation.',
    ],
    table: {
      heading: 'AIS Hardware Architecture & Scope',
      headers: ['System Layout', 'Catalog Example', 'What to Confirm'],
      rows: [
        ['Compact Transceiver + LCD', 'Koden KAT-100 Class A AIS', 'Matching JB-16 junction box & antenna scope'],
        ['Standalone Junction Box', 'Koden JB-16 Junction Box', 'Existing KAT-100 unit match & plug layout'],
        ['Display / MKD Panel Only', 'NSR NSI-1000, FTGMDC FT-8800', 'Transponder & antennas excluded unless quoted'],
        ['Transponder + JB Set', 'McMurdo SmartFind M5, JRC JHS-182/183', 'GPS antenna, pilot plug, and MMSI update step'],
      ],
    },
    checklistHeading: 'AIS spare ordering checklist',
    checklist: [
      'Confirm whether the faulty item is the display panel (MKD), transponder, or junction box.',
      'Share front nameplate and rear connector photos.',
      'Remember used AIS transponders require MMSI/static vessel data reprogramming on board.',
      'List delivery port and expected arrival date for quotation.',
    ],
    brandsMentioned: ['Koden', 'NSR', 'McMurdo', 'JRC', 'FTGMDC', 'ComNav', 'Jotron'],
    faqs: [
      {
        question: 'Does a display-only AIS listing include the transponder and antennas?',
        answer:
          'No. Display/control-unit listings cover the MKD panel only; transponders, VHF/GPS antennas, and cables must be requested separately.',
      },
      {
        question: 'Can I order a Koden JB-16 junction box on its own?',
        answer:
          'Yes, subject to stock. Send a photo of your fitted KAT-100 AIS and junction box to confirm the match.',
      },
      {
        question: 'What warranty is included on used AIS units?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
    categoryLinks: [
      { label: 'All Class A AIS Units', href: '/products/navigation/ais' },
      { label: 'All Navigation Equipment', href: '/products/navigation' },
    ],
    brandLinks: [
      { label: 'Koden Marine Spares', href: '/brands/koden' },
      { label: 'NSR Marine Spares', href: '/brands/nsr' },
      { label: 'McMurdo Marine Spares', href: '/brands/mcmurdo' },
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
    ],
    guideLinks: [
      { label: 'Class A AIS Guide: KAT-100 & NSI-1000', href: '/blog/class-a-ais-guide' },
      { label: 'How to Check a Used Class A AIS', href: '/blog/how-to-check-used-ais-before-buying' },
    ],
    productLinks: [
      { label: 'Used Koden KAT-100 Class A AIS', href: '/products/used-koden-kat-100-class-a-ais-transceiver-display-unit' },
      { label: 'Used Koden JB-16 Junction Box', href: '/products/used-koden-jb-16-junction-box-kat-100-ais' },
      { label: 'Used NSR NSI-1000 AIS Display', href: '/products/nsr-nsi-1000-shipborne-ais-class-a-display' },
    ],
  },
  {
    slug: 'gps-dgps-navigation-parts',
    title: 'Marine GPS & DGPS Spare Parts & Antennas',
    seoTitle: 'Marine GPS & DGPS Spare Parts India | Aarfa Marine',
    metaDescription:
      'Used marine GPS & DGPS parts in India: Furuno GP-170, GP-150, GP-90, GPA-019S antenna, JRC JLR-7700 MKII & Koden KGP. 3-mo warranty. Request quote.',
    primaryKeyword: 'marine GPS DGPS spare parts',
    strategy: 'Full-set vs display-only + legacy GPS week rollover advisory',
    badge: 'Navigation Parts · GPS / DGPS',
    heroImage: '/images/marine-bridge.jpg',
    introParagraphs: [
      'GPS and DGPS receivers supply position, COG, and SOG to bridge radar, ECDIS, AIS, and autopilot systems. We supply complete used sets as well as standalone displays and antennas sourced from Alang Shipyard, Bhavnagar.',
      'For older models such as the Furuno GP-90, buyers should check firmware/GPS week number rollover notices when date outputs feed connected bridge equipment.',
    ],
    table: {
      heading: 'GPS & DGPS Spares Check Table',
      headers: ['Option', 'Catalog Models', 'Buyer Note'],
      rows: [
        ['Complete GPS Set', 'Furuno GP-170, GP-150, GP-90, Samyung SPR-1400', 'Confirm antenna, bracket & cable lengths on quote'],
        ['DGPS Navigator', 'JRC JLR-7700 MKII, Koden KGP-915 / 920 / 922', 'Confirm differential antenna & output ports'],
        ['Standalone Antenna', 'Furuno GPA-019S DGPS, NSR NGR-3000 antenna', 'Verify coax connector & mast mount'],
      ],
    },
    checklistHeading: 'GPS / DGPS quote checklist',
    checklist: [
      'Clarify whether you need a complete set (display + antenna) or display/antenna only.',
      'Share connected bridge peripherals (radar, ECDIS, AIS, VDR) to verify NMEA outputs.',
      'Ask for firmware verification on legacy receivers (such as older GP-90 units).',
      'Provide port of call and ETA for Indian or worldwide dispatch.',
    ],
    brandsMentioned: ['Furuno', 'JRC', 'Koden', 'NSR', 'Samyung'],
    faqs: [
      {
        question: 'Can I buy a marine GPS antenna separately?',
        answer:
          'Yes. Antennas such as the Furuno GPA-019S DGPS antenna and NSR GPS antennas are supplied separately subject to stock.',
      },
      {
        question: 'Is the Furuno GP-90 affected by GPS week rollover?',
        answer:
          'Furuno’s published notice flags older GP-90 firmware revisions for rollover date behaviour. Ask us to verify unit label/firmware details before dispatch.',
      },
      {
        question: 'What warranty applies to used GPS and DGPS equipment?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
    categoryLinks: [
      { label: 'All GPS & DGPS Units', href: '/products/navigation/gps' },
      { label: 'Marine Antennas', href: '/products/navigation/antenna' },
      { label: 'All Navigation Equipment', href: '/products/navigation' },
    ],
    brandLinks: [
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
      { label: 'Koden Marine Spares', href: '/brands/koden' },
      { label: 'NSR Marine Spares', href: '/brands/nsr' },
    ],
    guideLinks: [
      { label: 'GPS vs DGPS: Marine Buying Guide', href: '/blog/gps-vs-dgps' },
      { label: 'GPS Week Rollover Guide', href: '/blog/gps-week-rollover-marine-gps-navigators' },
    ],
    productLinks: [
      { label: 'Used JRC JLR-7700 MKII DGPS', href: '/products/jrc-jlr-7700-mkii-dgps-navigator-used' },
      { label: 'Used Furuno GP-170 Complete Set', href: '/products/used-furuno-gp-170-gps-navigator-complete-set' },
      { label: 'Used Furuno GP-150 Complete Set', href: '/products/used-furuno-gp-150-gps-navigator-complete-set' },
    ],
  },
  {
    slug: 'ecdis-marine-display-parts',
    title: 'ECDIS & Marine Bridge Display Spare Parts',
    seoTitle: 'ECDIS & Marine Display Spare Parts | Aarfa Marine',
    metaDescription:
      'Used ECDIS consoles & marine monitors in India: Hatteland JH23T14, JRC JAN-7201 / JAN-9201 & Kelvin Hughes Manta Digital. 3-mo warranty. Get a quote.',
    primaryKeyword: 'ECDIS marine display spare parts',
    strategy: 'Console retrofit matching (monitor cutout, video ports & sensor inputs)',
    badge: 'Navigation Parts · ECDIS',
    heroImage: '/images/bridge-nav.jpg',
    introParagraphs: [
      'When an ECDIS bridge monitor dims or a console computer fails, replacing only the matching display or workstation saves panel rewiring and drydock time. We supply used marine ECDIS displays, Hatteland monitors, and workstation hardware from Alang Shipyard, Bhavnagar.',
      'Chart permits, software licenses, and vessel statutory approvals remain the operator’s responsibility—always verify exact model codes and interface ports before ordering.',
    ],
    table: {
      heading: 'ECDIS & Display Replacement Checklist',
      headers: ['Assembly', 'What to Match', 'Catalog Examples'],
      rows: [
        ['Marine LCD Monitor', 'Screen size, panel cutout, video input, power rating', 'Hatteland JH23T14 Display'],
        ['ECDIS Workstation / Console', 'OEM series code, processor revision, NMEA/LAN ports', 'JRC JAN-7201, JRC JAN-9201'],
        ['Integrated Bridge Console', 'Display + trackball + processor scope confirmed', 'Kelvin Hughes Manta Digital 2600'],
      ],
    },
    checklistHeading: 'Before ordering ECDIS or display spares',
    checklist: [
      'Send exact monitor/workstation nameplate photo and rear input connector view.',
      'Confirm AC/DC power input and console cutout dimensions.',
      'Clarify whether you need the display monitor only, trackball, or processor chassis.',
      'Verify chart license & flag compliance needs with your superintendent or surveyor.',
    ],
    brandsMentioned: ['Hatteland', 'JRC', 'Kelvin Hughes', 'Transas'],
    faqs: [
      {
        question: 'Can I replace only a failed Hatteland display without changing the ECDIS processor?',
        answer:
          'Yes, provided the replacement display matches screen size, video connector, mounting cutout, and power rating.',
      },
      {
        question: 'Are ENC chart licenses included with used ECDIS units?',
        answer:
          'No. Chart permits, licenses, and class/flag approvals must be arranged separately by the vessel operator.',
      },
      {
        question: 'What warranty applies to used ECDIS displays and units?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
    categoryLinks: [
      { label: 'Marine ECDIS Inventory', href: '/products/navigation/marine-ecdis' },
      { label: 'Hatteland Displays', href: '/products/navigation/hatteland-display' },
      { label: 'All Navigation Equipment', href: '/products/navigation' },
    ],
    brandLinks: [
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
      { label: 'Kelvin Hughes Spares', href: '/brands/kelvin-hughes' },
      { label: 'Transas Marine Spares', href: '/brands/transas' },
    ],
    guideLinks: [
      { label: 'Buying Used ECDIS: What to Check', href: '/blog/buying-used-ecdis-checklist' },
      { label: 'Used Marine Navigation Buyer Checklist', href: '/blog/used-marine-navigation-equipment-checklist' },
    ],
  },
  {
    slug: 'gyro-compass-repeater-parts',
    title: 'Gyro Compass & Bearing Repeater Spare Parts',
    seoTitle: 'Gyro Compass & Repeater Parts India | Aarfa Marine',
    metaDescription:
      'Used gyro compass & bearing repeater parts: Raytheon Anschütz Std 22, Tokyo Keiki TG-6000 & Yokogawa CMZ-700. 3-mo warranty. Request a quote.',
    primaryKeyword: 'gyro compass repeater parts',
    strategy: 'Fault-isolation strategy (master compass vs single repeater signal format)',
    badge: 'Navigation Parts · Gyro',
    heroImage: '/images/marine-bridge.jpg',
    introParagraphs: [
      'Before ordering a full master gyro compass, verify whether the fault is isolated to a single bearing or steering repeater, signal line, or power changeover switch. Aarfa Marine supplies master gyro units, bearing repeaters, and control assemblies sourced from Alang Shipyard near Bhavnagar.',
      'We confirm exact part numbers, rear signal specs, and real unit photos before dispatch, backed by 3 months warranty on used equipment (6 months new).',
    ],
    table: {
      heading: 'Gyro vs Repeater Spare Guide',
      headers: ['Symptom / Need', 'Likely Part Needed', 'Catalog Examples'],
      rows: [
        ['One repeater disagrees with master', 'Matching bearing / steering repeater', 'Raytheon Anschütz 133-407 / 133-560, Tokimec R-165'],
        ['Master gyro heading fault / overhaul', 'Master compass / control assembly', 'Raytheon Anschütz Std 22, Tokyo Keiki TG-6000'],
        ['Legacy heading distribution check', 'Verify stepper / synchro / NMEA format', 'Yokogawa CMZ-700, Sperry Marine heading units'],
      ],
    },
    checklistHeading: 'Before ordering gyro or repeater spares',
    checklist: [
      'Compare master gyro heading against every bridge-wing and steering repeater.',
      'Note any alarm/error code and power supply breaker status—never open sealed gyro spheres.',
      'Share front/rear nameplate photos and signal format (stepper, synchro, or NMEA 0183).',
      'Include vessel port and ETA if requesting urgent dispatch or engineer attendance.',
    ],
    brandsMentioned: ['Raytheon Anschütz', 'Tokyo Keiki', 'Tokimec', 'Yokogawa', 'Sperry Marine'],
    faqs: [
      {
        question: 'Can I replace one faulty gyro repeater without changing the master compass?',
        answer:
          'Yes, provided the replacement repeater matches your master gyro model and signal format.',
      },
      {
        question: 'Do you cover Tokimec and Tokyo Keiki heading spares?',
        answer:
          'Yes. Tokimec navigation systems fall under the Tokyo Keiki brand family—share your exact nameplate photo so we confirm stock.',
      },
      {
        question: 'What warranty applies to used gyro compass and repeater parts?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
    categoryLinks: [
      { label: 'Gyro Compass Inventory', href: '/products/navigation/gyro-compass' },
      { label: 'Bearing Repeaters', href: '/products/navigation/bearing-repeater' },
      { label: 'All Navigation Equipment', href: '/products/navigation' },
    ],
    brandLinks: [
      { label: 'Raytheon Anschütz Spares', href: '/brands/raytheon-anschutz' },
      { label: 'Tokyo Keiki / Tokimec Spares', href: '/brands/tokyo-keiki' },
    ],
    guideLinks: [
      { label: 'Gyro Compass Not Working? Basic Checks', href: '/blog/gyro-compass-troubleshooting' },
      { label: 'Used Marine Navigation Buyer Checklist', href: '/blog/used-marine-navigation-equipment-checklist' },
    ],
    productLinks: [
      { label: 'Raytheon Anschütz Std 22', href: '/products/raytheon-anschutz-std-22' },
      { label: 'Yokogawa CMZ-700', href: '/products/yokogawa-cmz-700' },
    ],
  },
  {
    slug: 'vdr-svdr-spare-parts',
    title: 'VDR & S-VDR Spare Parts, Capsules & Modules',
    seoTitle: 'VDR & S-VDR Spare Parts Supplier India | Aarfa Marine',
    metaDescription:
      'Used VDR & S-VDR spare parts: Danelec DM-100, JRC JCY-1850, Netwave NW-6000, Consilium F1/F2 & NSR NVR-9000. 3-mo warranty. Request a quote.',
    primaryKeyword: 'VDR SVDR spare parts',
    strategy: 'Discontinued-platform module recovery (DCU, capsule, HDD, video PCB)',
    badge: 'Navigation Parts · VDR / S-VDR',
    heroImage: '/images/marine-bridge.jpg',
    introParagraphs: [
      'Keeping legacy VDR and S-VDR systems running often depends on sourcing individual sub-assemblies—data collection units (DCUs), protective capsules (DRUs), hard disks, power modules, or interface PCBs—rather than replacing the entire bridge suite.',
      'Aarfa Marine supplies used and reconditioned VDR/S-VDR spare hardware from Bhavnagar near Alang Shipyard. Annual performance tests (APT) and statutory approvals remain the vessel operator’s responsibility.',
    ],
    table: {
      heading: 'VDR / S-VDR Sub-Assembly Matching Table',
      headers: ['Module', 'Key Check Before Ordering', 'Catalog Platforms'],
      rows: [
        ['Data Collection Unit (DCU)', 'Exact chassis code, hardware/firmware revision', 'JRC JCY-1850, NSR NVR-9000, Headway VDR'],
        ['Protective Capsule (DRU)', 'Fixed vs float-free model, connector type', 'Danelec DM-100, Netwave NW-6000, Samsung SRPS-3000'],
        ['Video / Interface PCB & HDD', 'Silkscreen PCB code & slot compatibility', 'Consilium VDR F1 / F2, Kelvin Hughes VDR'],
      ],
    },
    checklistHeading: 'VDR spare inquiry checklist',
    checklist: [
      'Identify the exact sub-assembly (DCU, DRU capsule, hard disk, PCB, or power module).',
      'Send crisp nameplate and PCB silkscreen label photos.',
      'Verify whether any battery, beacon, or APT service must be arranged separately on board.',
      'Include vessel port and ETA.',
    ],
    brandsMentioned: ['Danelec', 'JRC', 'Consilium', 'Kelvin Hughes', 'NSR', 'Netwave', 'Samsung'],
    faqs: [
      {
        question: 'Can I buy a single VDR PCB, hard disk, or capsule instead of a full system?',
        answer:
          'Yes, subject to current stock. Share your module label and OEM part code so we confirm exact compatibility.',
      },
      {
        question: 'Does a used VDR capsule include a fresh Annual Performance Test (APT)?',
        answer:
          'No. Hardware is supplied as spares; statutory APT and surveys must be carried out on board by an approved technician.',
      },
      {
        question: 'What warranty applies to VDR/S-VDR spare parts?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
    categoryLinks: [
      { label: 'VDR & S-VDR Inventory', href: '/products/navigation/vdr-svdr' },
      { label: 'All Navigation Equipment', href: '/products/navigation' },
    ],
    brandLinks: [
      { label: 'Danelec Marine Spares', href: '/brands/danelec' },
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
      { label: 'Kelvin Hughes Spares', href: '/brands/kelvin-hughes' },
    ],
    guideLinks: [
      { label: 'How to Choose Used VDR / S-VDR Spares', href: '/blog/how-to-choose-used-s-vdr' },
      { label: 'VDR Installation & Service', href: '/services/vdr' },
    ],
    productLinks: [
      { label: 'Danelec DM-100 VDR/S-VDR', href: '/products/danelec-dm-100-vdr-svdr' },
      { label: 'JRC JCY-1850 VDR', href: '/products/jrc-jcy-1850' },
      { label: 'Netwave NW-6000 VDR/S-VDR', href: '/products/netwave-nw-6000-vdr-svdr' },
    ],
  },
  {
    slug: 'magnetic-satellite-compass-parts',
    title: 'Magnetic & Satellite Compass Spare Parts',
    seoTitle: 'Marine Magnetic & Satellite Compass Parts | Aarfa Marine',
    metaDescription:
      'Used marine magnetic & GPS satellite compass parts: Goldsea compass bowls & JRC JLR-31 (NNN-31) sensor sets. 3-mo warranty. Request a quote.',
    primaryKeyword: 'marine compass spare parts',
    strategy: 'Mechanical fit (bowl/fluid/gimbals) vs electronic GNSS heading sensor (NNN-31)',
    badge: 'Navigation Parts · Compasses',
    heroImage: '/images/marine-bridge.jpg',
    introParagraphs: [
      'Both traditional magnetic compasses and GNSS satellite compasses serve critical heading roles on board. Replacing a magnetic compass focuses on bowl dimensions, liquid seals, and gimbal fit, while a satellite compass order focuses on matching sensor units, displays, and bridge outputs.',
      'All used units come from Alang Shipyard near Bhavnagar, Gujarat with a 3-month warranty on used equipment (6 months new) and photos confirmed before dispatch.',
    ],
    table: {
      heading: 'Magnetic vs Satellite Compass Ordering Checks',
      headers: ['Compass Type', 'Critical Inspection Points', 'Catalog Examples'],
      rows: [
        ['Magnetic Compass', 'Clear fluid (no large bubbles), card clarity, flange/gimbal diameter, lighting', 'Goldsea Magnetic Compass'],
        ['Satellite / GPS Compass', 'Sensor + display match, cable scope, heading/ROT/motion outputs', 'JRC JLR-31 (NNN-31 sensor + NWZ-4701 display)'],
      ],
    },
    checklistHeading: 'Compass spare ordering checklist',
    checklist: [
      'For magnetic compasses: share bowl top-view photos, mounting diameter, and bolt-hole pattern.',
      'For satellite compasses: confirm sensor-only vs full set with display unit.',
      'Ask explicitly for accessories such as azimuth circles, reflector tubes, or mounting brackets.',
      'Schedule onboard deviation adjustment after fitting a replacement magnetic compass.',
    ],
    brandsMentioned: ['Goldsea', 'JRC'],
    faqs: [
      {
        question: 'Does a replacement magnetic compass need deviation adjustment on board?',
        answer:
          'Yes. After installation, deviation must be checked and adjusted according to your vessel’s flag and class rules.',
      },
      {
        question: 'Does the JRC JLR-31 GPS compass listing include the NNN-31 sensor unit?',
        answer:
          'Check the specific listing scope—full-set quotes confirm both the NNN-31 sensor unit and display in writing before dispatch.',
      },
      {
        question: 'What warranty applies to marine compass spare parts?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
    categoryLinks: [
      { label: 'Magnetic Compasses', href: '/products/navigation/magnetic-compass' },
      { label: 'Satellite Compasses', href: '/products/navigation/satellite-compass' },
      { label: 'All Navigation Equipment', href: '/products/navigation' },
    ],
    brandLinks: [
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
    ],
    guideLinks: [
      { label: 'Marine Magnetic Compass Buying Guide', href: '/blog/marine-magnetic-compass-guide' },
      { label: 'GPS vs DGPS Guide', href: '/blog/gps-vs-dgps' },
    ],
    productLinks: [
      { label: 'JRC JLR-31 / NNN-31 GPS Compass', href: '/products/jrc-jlr-31-gps-compass-nnn-31-sensor-unit-used' },
      { label: 'Goldsea Magnetic Compass', href: '/products/goldsea-magnetic-compass' },
    ],
  },
  {
    slug: 'echo-sounder-speed-log-parts',
    title: 'Echo Sounder & Doppler Speed Log Spare Parts',
    seoTitle: 'Echo Sounder & Speed Log Parts India | Aarfa Marine',
    metaDescription:
      'Used echo sounder & speed log parts: Furuno FE-700/800, DS-30, Skipper GDS-101, Consilium SAL R1A & Sperry Naviknot III. 3-mo warranty. Get quote.',
    primaryKeyword: 'echo sounder speed log parts',
    strategy: 'Under-keel depth & velocity interface matching (display vs transducer)',
    badge: 'Navigation Parts · Depth & Speed',
    heroImage: '/images/marine-bridge.jpg',
    introParagraphs: [
      'Echo sounders and Doppler speed logs keep bridge depth and speed inputs feeding your radar, ECDIS, and autopilot. Often only the bridge display, matching box, or junction board fails—meaning you can replace the electronic unit without drydocking to touch the hull transducer.',
      'Aarfa Marine supplies used and reconditioned echo sounder and speed log units from Bhavnagar, Gujarat with 3 months warranty on used equipment (6 months new).',
    ],
    table: {
      heading: 'Depth & Speed Log Spare Matching',
      headers: ['System Type', 'Confirm Before Ordering', 'Catalog Models Referenced'],
      rows: [
        ['Echo Sounder', 'Display vs matching box vs transducer; frequency match', 'Furuno FE-700, Furuno FE-800, Skipper GDS-101, Kelvin Hughes GDS-101'],
        ['Doppler Speed Log', 'Bridge display, processor/JB, or transducer; NMEA/pulse output', 'Furuno DS-30, Consilium SAL R1A, Sperry Marine Naviknot III'],
      ],
    },
    checklistHeading: 'Before ordering echo sounder or speed log spares',
    checklist: [
      'Specify display unit only, junction/matching box, or hull transducer.',
      'Verify transducer frequency and cable connectors against your existing manual.',
      'Send front and rear nameplate photos of the unit being replaced.',
      'Confirm delivery port and vessel ETA for quotation.',
    ],
    brandsMentioned: ['Furuno', 'Skipper', 'Kelvin Hughes', 'Consilium', 'Sperry Marine'],
    faqs: [
      {
        question: 'Are hull transducers included with used echo sounder or speed log listings?',
        answer:
          'Not unless itemized on your written quotation. Many buyers replace only the bridge display or processor while keeping the existing hull transducer.',
      },
      {
        question: 'Can you check stock for older Furuno FE-700 or Skipper GDS-101 units?',
        answer:
          'Yes. Send the exact model number and nameplate photo and our Bhavnagar team will verify current availability.',
      },
      {
        question: 'What warranty applies?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
    categoryLinks: [
      { label: 'Echo Sounders', href: '/products/navigation/echo-sounders' },
      { label: 'Doppler Speed Logs', href: '/products/navigation/doppler-speedlog' },
      { label: 'All Navigation Equipment', href: '/products/navigation' },
    ],
    brandLinks: [
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
      { label: 'Skipper Marine Spares', href: '/brands/skipper' },
      { label: 'Kelvin Hughes Spares', href: '/brands/kelvin-hughes' },
    ],
    guideLinks: [
      { label: 'IMO SOLAS Navigation Requirements', href: '/blog/imo-solas-navigation-requirements' },
      { label: 'Used Marine Navigation Buyer Checklist', href: '/blog/used-marine-navigation-equipment-checklist' },
    ],
  },
  {
    slug: 'marine-communication-gmdss-parts',
    title: 'Marine Communication & GMDSS Spare Parts Supplier',
    seoTitle: 'Marine Communication Parts Supplier India | Aarfa Marine',
    metaDescription:
      'Used marine communication & GMDSS parts in India: Sailor Cobham TT-3027, Sat-C 3000, ATU, antennas & printers. 3-mo warranty. Request a quote.',
    primaryKeyword: 'marine communication parts supplier',
    strategy: 'Communication & GMDSS gap-closer targeting Sailor/Cobham & satcom searches',
    badge: 'Communication & GMDSS Parts',
    heroImage: '/images/marine-radio.jpg',
    introParagraphs: [
      'Aarfa Marine supplies used and reconditioned marine communication and GMDSS equipment parts from Bhavnagar, Gujarat (near Alang Shipbreaking Yard)—supporting Indian ports and international vessels needing satellite terminals, antenna tuning units (ATUs), antennas, radios, and bridge printers.',
      'Exact variants matter closely on Sailor / Cobham terminals and ATU assemblies. Share a nameplate photo so we confirm the match, condition photos, and 3-month used warranty (6 months new) on your written quotation.',
    ],
    table: {
      heading: 'Marine Communication Parts Overview',
      headers: ['Part Category', 'Verify Before Ordering', 'Catalog Examples'],
      rows: [
        ['Sat-C / SSAS Terminals', 'Exact model suffix (TT-3027 vs D vs LT) & connector type', 'Sailor Cobham TT-3027, TT-3027D, TT-3027LT, Sat-C 3000'],
        ['Antenna Tuning Units (ATU)', 'Matching MF/HF radio model & tuning connector', 'Sailor ATU, Furuno AT-1560-15'],
        ['VHF / GMDSS & Printers', 'Parent terminal model, voltage, cable scope', 'Jotron TR-8000, OKI Microline 280 Elite'],
      ],
    },
    checklistHeading: 'What to send for a communication parts quote',
    checklist: [
      'Clear nameplate photo showing exact suffix letters (for example TT-3027 vs TT-3027D vs TT-3027LT).',
      'State whether you need the antenna dome/unit, transceiver, ATU, printer, or complete kit.',
      'Confirm power supply rating and mounting cable compatibility per maker manual.',
      'Include vessel port and ETA.',
    ],
    brandsMentioned: ['Sailor', 'Cobham', 'Furuno', 'Jotron', 'OKI'],
    faqs: [
      {
        question: 'Can you confirm the exact Sailor TT-3027 variant before shipping?',
        answer:
          'Yes. Share a photo of the existing unit nameplate and plug layout so we verify TT-3027, TT-3027D, or TT-3027LT before dispatch.',
      },
      {
        question: 'Do you supply matching marine ATU units and antennas?',
        answer:
          'Yes, subject to stock. Send your radio or satellite terminal model number so compatibility can be confirmed on quotation.',
      },
      {
        question: 'What warranty applies to used communication and GMDSS parts?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
    categoryLinks: [
      { label: 'Communication Equipment', href: '/products/communication' },
      { label: 'Antenna Tuning Units (ATU)', href: '/products/navigation/atu' },
      { label: 'Marine Antennas', href: '/products/navigation/antenna' },
    ],
    brandLinks: [
      { label: 'Sailor Marine Spares', href: '/brands/sailor' },
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
    ],
    guideLinks: [
      { label: 'Sailor TT-3027 vs TT-3027D vs TT-3027LT', href: '/blog/sailor-tt-3027-vs-tt-3027d-vs-tt-3027lt' },
      { label: 'Used Marine Navigation Buyer Checklist', href: '/blog/used-marine-navigation-equipment-checklist' },
      { label: 'Indian Ports Supply Guide', href: '/blog/marine-navigation-supplier-indian-ports' },
    ],
    productLinks: [
      { label: 'Sailor Cobham TT-3027 SSAS', href: '/products/sailor-cobham-tt-3027-ssas' },
      { label: 'Sailor Sat-C 3000', href: '/products/sailor-sat-c-3000' },
      { label: 'Sailor ATU', href: '/products/sailor-atu' },
    ],
  },
]

export function getPartsPageBySlug(slug: string): PartsPageEntry | undefined {
  return PARTS_PAGES.find((p) => p.slug === slug)
}

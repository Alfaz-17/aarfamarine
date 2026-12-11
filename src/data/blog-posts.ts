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
    slug: 'alang-reusable-marine-electronics',
    title: 'Alang Ship Breaking: What Marine Electronics Can Be Reused',
    metaDescription:
      'Alang ship breaking marine electronics guide: which bridge radars, ECDIS, gyro compasses, GMDSS, and automation units can be tested and reused.',
    primaryKeyword: 'Alang ship breaking marine electronics',
    category: 'Alang Sourcing',
    image: '/images/why-choose-us.jpg',
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-11',
    readingTime: '6 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Discover how bridge radars, ECDIS units, gyro compasses, GMDSS consoles, and engine automation modules recovered at Alang keep global fleets running.',
    sections: [
      {
        id: 'what-can-be-reused',
        heading: 'What Alang ship breaking marine electronics can be safely reused?',
        answerLead:
          'Marine radars, ECDIS displays, gyro compasses, GPS receivers, AIS transponders, VDR modules, GMDSS radios, and engine room alarm panels recovered from vessels at Alang can be reused after cleaning, visual PCB inspection, and bench testing.',
        paragraphs: [
          'Commercial vessels arriving at Alang Shipbreaking Yard in Bhavnagar, Gujarat typically sail under their own power until beaching. Many carry bridge navigation suites installed during mid-life refits, as well as unused OEM spare cards stored in shipboard lockers.',
          'Because marine OEMs routinely discontinue models after 7 to 10 years, technical superintendents often face long factory lead times or costly full-console retrofits. Tested spares from Alang let vessels replace a single failed PCB, power board, or display monitor without changing existing bridge wiring.',
        ],
        bullets: [
          'Navigation Bridge: X-Band and S-Band Radar displays, processor units, magnetrons, ECDIS, GPS, AIS, Autopilot, Speed Log, Echo Sounder, and Hatteland monitors.',
          'Heading & Safety: Gyro compass master units, steering repeaters, bearing repeaters, NAVTEX, BNWAS, and VDR/SVDR modules.',
          'Communication: Sailor and JRC MF/HF GMDSS consoles, Inmarsat-C terminals, VHF DSC radios, and antenna tuning units (ATU).',
          'Engine Room Automation: Kongsberg and Consilium alarm monitoring cards, fire alarm panels, oil mist detectors (OMD), 15 PPM bilge monitors, and tank gauging sensors.',
        ],
      },
      {
        id: 'triage-process',
        heading: 'How do engineers separate reusable electronics from scrap?',
        answerLead:
          'Technicians inspect PCB condition for salt corrosion, verify AC/DC power supply rails under load, check LCD brightness and keypad input, and confirm sensor/NMEA communication before approving any unit for inventory.',
        paragraphs: [
          'Hardware exposed to moisture, burnt high-voltage transformers, or heavily degraded radar magnetrons is rejected during workshop triage in Bhavnagar.',
          'Approved modules undergo dust removal, connector inspection, and bench power-up testing. Serial-numbered test photos and videos are provided to buyers upon request before shipping.',
        ],
      },
      {
        id: 'why-superintendents-source',
        heading: 'When should a fleet source Alang spares instead of a new bridge retrofit?',
        answerLead:
          'Sourcing an exact matching OEM module from Alang is practical when the rest of the vessel’s cabling, scanner gearbox, and type approval remain intact and you need rapid restoration to clear Port State Control.',
        paragraphs: [
          'If a vessel is due for a scheduled drydock fleet standardization or requires updated software compliance that legacy hardware no longer supports, ordering new OEM equipment is the better long-term option.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are Alang ship breaking marine electronics genuine OEM parts?',
        answer:
          'Yes. Equipment recovered from ocean-going vessels at Alang consists of original OEM hardware manufactured by Furuno, JRC, Sailor, Raytheon Anschutz, Kongsberg, Sperry Marine, and other certified marine makers.',
      },
      {
        question: 'Do reconditioned parts from Alang come tested?',
        answer:
          'Yes. Aarfa Marine bench-tests electronics in Bhavnagar prior to dispatch and provides a functional startup warranty.',
      },
    ],
    internalLinks: [
      { label: 'Marine Navigation Equipment', href: '/products/navigation' },
      { label: 'Marine Automation Spares', href: '/products/automation' },
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
      { label: 'How We Test Reconditioned Units', href: '/blog/testing-reconditioned-marine-electronics' },
    ],
  },
  {
    slug: 'used-vs-new-marine-radar',
    title: 'Used vs New Marine Radar: How to Choose',
    metaDescription:
      'Used vs new marine radar comparison: cost, lead time, cablings, SOLAS compliance, and when to choose a brand-new OEM radar instead.',
    primaryKeyword: 'used vs new marine radar',
    category: 'Radar & Navigation',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-11-12',
    updatedAt: '2026-12-11',
    readingTime: '6 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'A practical engineering comparison of tested used marine radars and spare assemblies versus brand-new OEM bridge radar installations.',
    sections: [
      {
        id: 'used-vs-new-comparison',
        heading: 'How do used and new marine radars compare?',
        answerLead:
          'A tested used marine radar restores a failed bridge installation quickly using existing cables and scanner gearboxes, while a brand-new OEM radar makes sense during drydock refits or when multi-year OEM support is required.',
        paragraphs: [
          'Replacing a defective X-Band or S-Band radar on a trading ship affects mast cabling, console cutouts, gyro/speed interfaces, and class records. Matching the vessel’s installed OEM series avoids yard fabrication delays.',
        ],
        table: {
          headers: ['Factor', 'Tested Used / Reconditioned Radar', 'Brand-New OEM Radar'],
          rows: [
            ['Dispatch Speed', '24-hour dispatch from stocked units in Bhavnagar', 'Subject to OEM factory/distributor stock lead time'],
            ['Bridge Cabling & Mounting', 'Matches existing scanner cable and console cutout', 'Often requires new mast cable and bracket work'],
            ['Capital Outlay', 'Lower upfront cost (exact savings depend on model)', 'Full new OEM list pricing plus yard retrofit labor'],
            ['Best Use Case', 'Urgent repair, legacy fleet continuity, spare modules', 'Newbuildings and planned drydock fleet upgrades'],
          ],
        },
      },
      {
        id: 'when-to-choose-new',
        heading: 'When should you choose a brand-new radar instead of used?',
        answerLead:
          'Choose a brand-new OEM radar when your vessel is undergoing a planned full bridge upgrade, when class/flag rules require a new-generation solid-state radar, or when your existing scanner gearbox and mast cable are beyond repair.',
        paragraphs: [
          'If both the topside gearbox and below-deck processor have deteriorated simultaneously, or if your fleet standardizes on solid-state Doppler radar technology for multi-year charter contracts, investing in a new OEM installation prevents future part obsolescence.',
        ],
      },
      {
        id: 'checks-before-buying',
        heading: 'What checks matter before ordering a used marine radar?',
        answerLead:
          'Confirm exact model code, X-Band vs S-Band frequency, input voltage (24VDC vs 110/220VAC), ARPA/AIS interface boards, and test verification photos before dispatch.',
        paragraphs: [
          'At Aarfa Marine, engineers verify keyboard controls, trackball response, display clarity, self-test diagnostics, and heading/speed signal inputs before shipping any used radar unit.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a used Furuno or JRC marine radar pass PSC inspection?',
        answer:
          'Yes, provided the installed unit meets IMO MSC.192(79) carriage rules for your vessel tonnage, displays clear targets, and receives valid gyro and speed log inputs.',
      },
      {
        question: 'Do you sell radar magnetrons and scanner parts separately?',
        answer:
          'Yes. We supply magnetrons, modulators, rotary couplers, and processor PCBs alongside complete radar displays.',
      },
    ],
    internalLinks: [
      { label: 'Marine Radar Inventory', href: '/products/navigation/marine-radar' },
      { label: 'Radar Magnetrons', href: '/products/navigation/magnetrons' },
      { label: 'Radar Installation Service', href: '/services/radar' },
    ],
    externalSources: [
      { label: 'IMO Safety of Navigation (SOLAS Chapter V)', url: 'https://www.imo.org/en/OurWork/Safety/Pages/Navigation.aspx' },
    ],
  },
  {
    slug: 'testing-reconditioned-marine-electronics',
    title: 'How Reconditioned Marine Electronics Are Tested Before Sale',
    metaDescription:
      'Inside Aarfa Marine’s Bhavnagar workshop: our 5-stage bench testing process for reconditioned marine radar, ECDIS, gyro compass, GMDSS, and automation spares.',
    primaryKeyword: 'how to test reconditioned marine electronics',
    category: 'Testing & Quality',
    image: '/images/about-workshop.png',
    publishedAt: '2026-11-14',
    updatedAt: '2026-12-11',
    readingTime: '5 min read',
    author: 'Javed Deraiya',
    authorRole: 'Service Engineer Manager',
    excerpt:
      'See the 5-stage bench inspection, power-up testing, NMEA signal simulation, and serial-number verification behind every unit we ship.',
    sections: [
      {
        id: 'five-stage-testing',
        heading: 'How are reconditioned marine electronics tested before shipping?',
        answerLead:
          'Every unit passes through five workshop checks in Bhavnagar: PCB corrosion inspection, current-limited AC/DC power-up, internal self-test diagnostics, NMEA 0183/sensor input simulation, and burn-in verification with photo or video proof.',
        paragraphs: [
          'Untested surplus hardware pulled directly from vessels often suffers from salt humidity, oxidized connectors, or aged power capacitors. Systematic bench verification catches these faults before the unit ever reaches an air courier.',
        ],
        bullets: [
          'Stage 1 — Mechanical & PCB Inspection: Check solder joints, capacitors, connector pins, cooling fans, and gaskets.',
          'Stage 2 — Regulated Power-Up: Test 24VDC and 110/220VAC rails on a bench supply with current limiting.',
          'Stage 3 — Display & Control Diagnostics: Verify LCD/CRT brightness, button matrix, trackball, and alarm buzzers.',
          'Stage 4 — Interface Simulation: Feed test NMEA 0183 heading/GPS signals to confirm port communication.',
          'Stage 5 — Test Proof & Anti-Static Packing: Share serial-numbered test media on request and pack in shock-safe foam.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I see a bench test video before shipping?',
        answer:
          'Yes. Our engineers can send photos and bench power-up videos showing your unit model and serial number prior to dispatch.',
      },
      {
        question: 'Do reconditioned units include warranty support?',
        answer:
          'Yes. Tested units supplied by Aarfa Marine carry a functional startup warranty plus remote engineering troubleshooting.',
      },
    ],
    internalLinks: [
      { label: 'All Tested Marine Products', href: '/products' },
      { label: 'Installation & Commissioning Services', href: '/services' },
      { label: 'About Our Workshop', href: '/about' },
    ],
  },
  {
    slug: 'buying-used-ecdis-checklist',
    title: 'Buying Used ECDIS: What to Check',
    metaDescription:
      'Buyer checklist for used ECDIS units and Hatteland monitors: IHO S-52 compatibility, ENC license handling, NMEA ports, and dual-station checks.',
    primaryKeyword: 'buying used ECDIS',
    category: 'ECDIS & Navigation',
    image: '/images/bridge-nav.jpg',
    publishedAt: '2026-11-16',
    updatedAt: '2026-12-11',
    readingTime: '6 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Essential compatibility and compliance checks when sourcing a replacement ECDIS workstation or marine display for commercial vessels.',
    sections: [
      {
        id: 'ecdis-checklist',
        heading: 'What should you verify before buying a used ECDIS?',
        answerLead:
          'Verify exact OEM model and hardware revision, IHO S-52 Presentation Library compliance for your software build, dongle/ENC license transferability, sensor serial/LAN ports, and certified marine display dimming health.',
        paragraphs: [
          'ECDIS is a primary SOLAS navigation instrument, and Port State Control inspects chart presentation standards closely. Before replacing a faulty Furuno FEA-2107, JRC JAN-901B/701B, Kelvin Hughes MantaDigital, or Transas console, confirm whether you need the full processor or only a certified Hatteland monitor or trackball unit.',
          'Matching the exact computer hardware often lets you move your vessel’s licensed drive or security dongle directly into the replacement processor.',
        ],
        bullets: [
          'Hardware Revision: Match CPU generation, video interface (DVI/VGA), and AC/DC power input.',
          'IHO S-52 / S-63 Support: Confirm chart software compatibility with your fleet’s ENC provider.',
          'Marine Monitor Health: Verify backlight uniformity and bridge night-dimming control on 19"–26" panels.',
          'Sensor Ports: Test NMEA inputs for GPS, Gyro, Speed Log, AIS, and Radar overlay.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I replace just the ECDIS monitor instead of the whole workstation?',
        answer:
          'Yes. Many ECDIS display faults are caused by aged LCD backlights or power boards inside Hatteland or OEM panels. Swapping the certified monitor keeps your chart computer and licenses intact.',
      },
    ],
    internalLinks: [
      { label: 'Marine ECDIS Inventory', href: '/products/navigation/marine-ecdis' },
      { label: 'Hatteland Marine Displays', href: '/products/navigation/hatteland-display' },
      { label: 'ECDIS Commissioning Service', href: '/services/ecdis' },
    ],
    externalSources: [
      { label: 'International Hydrographic Organization (IHO)', url: 'https://iho.int/' },
    ],
  },
  {
    slug: 'furuno-vs-jrc-radar',
    title: 'Furuno vs JRC Radar: Key Differences',
    metaDescription:
      'Furuno vs JRC radar comparison for ship managers: modular spares commonality, RF units, interface setup, and when to choose each brand.',
    primaryKeyword: 'Furuno vs JRC radar',
    category: 'Brand Comparison',
    image: '/images/marine-radio.jpg',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-11',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'A practical engineering breakdown of Furuno and JRC marine radars for fleet superintendents sourcing replacement units or spares.',
    sections: [
      {
        id: 'furuno-vs-jrc-table',
        heading: 'How do Furuno and JRC marine radars differ in service and spares?',
        answerLead:
          'Both Furuno and JRC build rugged IMO-approved X-Band and S-Band radars: Furuno FAR-21x7/28x7 series excels in interchangeable spare-board availability across mixed fleets, while JRC JMA-71xx/91xx consoles feature clean modular chassis diagnostics for integrated bridges.',
        paragraphs: [
          'Because both brands are widely installed on commercial bulkers, tankers, and container ships, spares from Alang are consistently accessible across both ecosystems.',
        ],
        table: {
          headers: ['Comparison Area', 'Furuno Marine Radar', 'JRC Marine Radar'],
          rows: [
            ['Common Shipboard Series', 'FAR-2117, FAR-2127, FAR-2827, FR-1935, 1623', 'JMA-7122, JMA-9122, JMA-5312, JMR-7230'],
            ['Spares Interchangeability', 'High sub-assembly commonality across FAR series', 'Modular processor & RF cards matched per series'],
            ['RF & Magnetron Servicing', 'Widely stocked X-Band (12/25kW) & S-Band (30kW)', 'Durable RF assemblies with model-specific PCBs'],
          ],
        },
      },
      {
        id: 'when-to-choose-either',
        heading: 'When should you choose Furuno vs when to stick with JRC?',
        answerLead:
          'Stick with JRC when maintaining an existing JRC scanner, mast cable, or integrated bridge console to avoid costly rewiring; choose Furuno when equipping a vessel from scratch or standardizing common spares across multiple ships.',
        paragraphs: [
          'Always match the processor and display to the scanner already fitted on your radar mast unless you are performing a complete radar refit.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a Furuno radar display work with a JRC scanner?',
        answer:
          'No. Radar processors, displays, and topside scanners must belong to the same compatible OEM series.',
      },
    ],
    internalLinks: [
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
      { label: 'Marine Radar Category', href: '/products/navigation/marine-radar' },
    ],
  },
  {
    slug: 'gyro-compass-troubleshooting',
    title: 'Gyro Compass Troubleshooting Basics',
    metaDescription:
      'How to test a reconditioned gyro compass and troubleshoot common shipboard faults: heading drift, repeater mismatch, and 24VDC power issues.',
    primaryKeyword: 'how to test a reconditioned gyro compass',
    category: 'Navigation Troubleshooting',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-11',
    readingTime: '6 min read',
    author: 'Javed Deraiya',
    authorRole: 'Service Engineer Manager',
    excerpt:
      'Diagnostic fundamentals for Yokogawa, Tokimec, Raytheon Anschutz, Sperry Marine, and Robertson gyro compasses and bearing repeaters.',
    sections: [
      {
        id: 'gyro-fault-checks',
        heading: 'How do you test and troubleshoot a marine gyro compass?',
        answerLead:
          'Start by checking 24VDC main/emergency power stability, sensitive element spin-up current and temperature, speed/latitude correction feeds, and verifying whether heading mismatch occurs at the master unit or only on a downstream repeater.',
        paragraphs: [
          'Because gyro heading feeds radar stabilization, autopilot steering, AIS, and ECDIS simultaneously, isolating whether a fault lives inside the master control box or a bridge-wing repeater prevents unnecessary downtime.',
        ],
        bullets: [
          'Heading Drift: Confirm GPS/Speed Log speed-latitude input and check gyrosphere temperature and inverter output.',
          'Single Repeater Mismatch: Compare master readout against bridge-wing repeater; local mismatch typically points to stepper motor or NMEA driver board faults.',
          'Power-Down Fault: Inspect 24VDC changeover relays, fuses, and power board capacitors.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I replace one faulty gyro repeater without changing the master compass?',
        answer:
          'Yes, provided the replacement steering or bearing repeater matches your master gyro signal format (NMEA 0183 or step/synchro ratio).',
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
      'Checklist for buying marine automation spares: engine alarm monitoring cards, oil mist detectors, fire alarm loops, and temperature/pressure controllers.',
    primaryKeyword: 'marine automation spares',
    category: 'Engine Room Automation',
    image: '/images/categories/Automation.png',
    publishedAt: '2026-11-22',
    updatedAt: '2026-12-11',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Four essential nameplate and signal checks to prevent wrong part orders for engine room automation PCBs and safety sensors.',
    sections: [
      {
        id: 'automation-checklist',
        heading: 'What must you confirm before ordering marine automation spares?',
        answerLead:
          'Confirm the exact OEM part code, PCB hardware/firmware revision label, supply voltage, and I/O signal type (PT100, 4–20mA, relay, CAN/Modbus) with clear front and terminal photos before shipping.',
        paragraphs: [
          'Engine room modules from Kongsberg, Consilium, Wartsila, or Schaller often share identical outer housings across incompatible firmware revisions. Sending a sharp photo of the PCB sticker lets our Bhavnagar team confirm an exact match before dispatch.',
        ],
        bullets: [
          'Full OEM Part Code & Revision Sticker.',
          'Input Supply & Signal Rating (24VDC vs 110/230VAC; PT100 vs 4–20mA).',
          'Terminal Wiring & Calibration Range (for 15 PPM monitors, pressure switches, OMD sensors).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can Aarfa Marine source obsolete Kongsberg or Consilium boards?',
        answer:
          'Yes. We regularly recover and bench-test discontinued engine alarm, fire alarm, OMD, and tank gauging boards from ships at Alang.',
      },
    ],
    internalLinks: [
      { label: 'Marine Automation Catalog', href: '/products/automation' },
      { label: 'Engine Alarm Monitoring', href: '/products/automation/engine-alarm-monitoring-system' },
      { label: 'Fire Alarm Systems', href: '/products/automation/fire-alarm-system' },
    ],
  },
  {
    slug: 'marine-navigation-suppliers-india',
    title: 'Marine Navigation Equipment Suppliers in India',
    metaDescription:
      'Guide to evaluating marine navigation equipment suppliers in India: Bhavnagar & Alang sourcing, bench testing, export paperwork, and port attendance.',
    primaryKeyword: 'marine navigation equipment suppliers in India',
    category: 'Industry Guide',
    image: '/images/office-outside.jpeg',
    publishedAt: '2026-11-24',
    updatedAt: '2026-12-11',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Why Bhavnagar and Alang form India’s primary hub for tested marine electronics, and how fleet managers verify supplier quality.',
    sections: [
      {
        id: 'bhavnagar-alang-hub',
        heading: 'Why are leading marine navigation equipment suppliers based in Bhavnagar, India?',
        answerLead:
          'Bhavnagar sits next to Alang Shipbreaking Yard, giving specialized suppliers direct physical access to complete OEM bridge navigation, GMDSS, and automation systems for workshop testing and worldwide air export.',
        paragraphs: [
          'Proximity to Alang is only part of reliability. Ship buyers should verify whether a supplier performs in-house power-up testing, provides serial-numbered test media, and maintains commercial export capability via DHL, FedEx, and air cargo.',
          'Disclosure: Aarfa Marine operates its office and testing workshop in Bhavnagar, Gujarat, supplying tested spares globally and attending vessels at Gujarat ports.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Aarfa Marine export outside India?',
        answer:
          'Yes. We ship tested marine spares worldwide to ship owners, technical managers, and port agents.',
      },
    ],
    internalLinks: [
      { label: 'About Aarfa Marine', href: '/about' },
      { label: 'Navigation Equipment Catalog', href: '/products/navigation' },
      { label: 'Contact Sales Desk', href: '/contact' },
    ],
  },
  {
    slug: 'fast-marine-spares-port-delivery',
    title: 'How to Get Marine Spares Delivered Fast to a Port',
    metaDescription:
      'Step-by-step maritime logistics guide for getting urgent marine navigation spares dispatched to your vessel’s next port of call within 24 hours.',
    primaryKeyword: 'fast marine spares delivery to port',
    category: 'Maritime Logistics',
    image: '/images/why-choose-us.jpg',
    publishedAt: '2026-11-26',
    updatedAt: '2026-12-11',
    readingTime: '5 min read',
    author: 'Fejal Gundigara',
    authorRole: 'Operations Manager',
    excerpt:
      'Preparation checklist to prevent paperwork bottlenecks and clear express marine electronics spares before your ship sails.',
    sections: [
      {
        id: 'urgent-port-dispatch',
        heading: 'How can ship managers speed up urgent marine spares delivery to port?',
        answerLead:
          'Send a nameplate photo, vessel IMO number, next port of call, ETD window, and appointed port agent details at initial inquiry so your supplier can verify compatibility, test, pack, and ship within 24 hours.',
        paragraphs: [
          'Most port delivery delays occur during incomplete part verification or missing consignee paperwork rather than flight transit. Preparing vessel and agent consignee details up front cuts turnaround dramatically.',
        ],
        bullets: [
          'Send clear nameplate/PCB photos and fault description via WhatsApp (+91 9081811248).',
          'Confirm workshop bench-test photo or video before dispatch.',
          'Provide Ship Name, IMO, Port Agent address, phone, and sailing deadline.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you deliver directly to a ship agent at international ports?',
        answer:
          'Yes. We ship directly to appointed ship agents and freight forwarders worldwide with commercial export invoices.',
      },
    ],
    internalLinks: [
      { label: 'Request Urgent Spare Quote', href: '/contact' },
      { label: 'Browse Ready Stock', href: '/products' },
    ],
  },
  {
    slug: 'imo-solas-navigation-requirements',
    title: 'IMO Carriage Requirements: Navigation Equipment Overview',
    metaDescription:
      'Summary of IMO SOLAS Chapter V Regulation 19 bridge navigation equipment requirements: Radar, ECDIS, Gyro Compass, AIS, VDR/SVDR, Speed Log, and BNWAS.',
    primaryKeyword: 'IMO carriage requirements for ships',
    category: 'SOLAS Compliance',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-11',
    readingTime: '6 min read',
    author: 'Mr. Afjal Sarvaiya',
    authorRole: 'Founder & Marine Electronics Engineer',
    excerpt:
      'Overview of mandatory SOLAS Chapter V navigation instruments on commercial vessels and how tested spares maintain port state readiness.',
    sections: [
      {
        id: 'solas-chapter-v',
        heading: 'What navigation equipment do IMO carriage requirements mandate on ships?',
        answerLead:
          'IMO SOLAS Chapter V Regulation 19 mandates calibrated magnetic and gyro compasses, GNSS/GPS, AIS, X-Band and S-Band marine radars (by tonnage), ECDIS, Echo Sounder, Speed and Distance Measuring Device, VDR or SVDR, and BNWAS.',
        paragraphs: [
          'Keeping mandatory bridge navigation instruments operational avoids Port State Control deficiencies and vessel detention. When an instrument fails mid-voyage, installing a compatible, tested OEM unit keeps existing class installations intact.',
        ],
        table: {
          headers: ['Navigation Equipment', 'Compliance Function', 'Spares Available'],
          rows: [
            ['Marine Radar (X/S-Band)', 'Collision avoidance & ARPA target tracking', 'Displays, processors, magnetrons, scanners'],
            ['ECDIS', 'Electronic chart passage planning & monitoring', 'Workstations, Hatteland displays, trackballs'],
            ['Gyro Compass & Repeaters', 'True heading feed to radar, AIS & steering', 'Master units, gyrospheres, repeaters'],
            ['AIS & VDR / SVDR', 'Vessel identification & voyage data capture', 'Transponders, junction boxes, capsules'],
            ['BNWAS, Echo Sounder, Speed Log', 'Watch alarm, under-keel depth, water speed', 'Displays, transducers, interface PCBs'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Can reconditioned OEM units maintain SOLAS compliance?',
        answer:
          'Yes, when the replacement hardware matches the vessel’s type-approved installation or updated safety equipment certificate requirements and passes functional testing.',
      },
    ],
    internalLinks: [
      { label: 'Navigation Equipment Catalog', href: '/products/navigation' },
      { label: 'VDR & SVDR Systems', href: '/products/navigation/vdr-svdr' },
      { label: 'BNWAS Equipment', href: '/products/navigation/bnwas' },
      { label: 'On-Board Commissioning Services', href: '/services' },
    ],
    externalSources: [
      { label: 'IMO SOLAS Chapter V Navigation Overview', url: 'https://www.imo.org/en/OurWork/Safety/Pages/Navigation.aspx' },
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

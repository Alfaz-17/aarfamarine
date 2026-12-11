export interface BlogSection {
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
  excerpt: string
  sections: BlogSection[]
  faqs: Array<{ question: string; answer: string }>
  internalLinks: Array<{ label: string; href: string }>
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'alang-ship-breaking-reusable-marine-electronics',
    title: 'Alang Ship Breaking: What Marine Electronics Can Be Reused',
    metaDescription:
      'Learn which marine navigation, communication, and automation electronics recovered at Alang Shipbreaking Yard can be safely tested and reused on commercial vessels.',
    primaryKeyword: 'Alang ship breaking marine electronics',
    category: 'Alang Sourcing',
    image: '/images/why-choose-us.jpg',
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-05',
    readingTime: '6 min read',
    author: 'Mr. Afjal Sarvaiya',
    excerpt:
      'Discover how bridge radars, ECDIS units, gyro compasses, GMDSS consoles, and engine automation modules recovered from Alang vessels keep global fleets running.',
    sections: [
      {
        heading: 'What marine electronics can be safely reused from Alang Shipyard?',
        answerLead:
          'Marine radars, ECDIS displays, gyro compasses, GPS receivers, AIS transponders, VDR modules, GMDSS radios, and engine room alarm panels recovered from Alang ships can be safely reused once cleaned, inspected, and bench-tested.',
        paragraphs: [
          'Commercial vessels arriving at Alang Shipbreaking Yard in Bhavnagar, Gujarat are frequently operational until their final voyage. Many carry functional bridge and engine-room electronics installed within the last 5 to 15 years, alongside OEM spare boards kept sealed in shipboard lockers.',
          'Because maritime manufacturers often discontinue models every 7 to 10 years, ship managers face long backorders or costly full-bridge retrofits for older vessels. Sourcing tested OEM assemblies from Alang lets fleets replace failed processor boards, CRT/LCD displays, radar transceivers, or automation I/O cards at a fraction of new replacement cost.',
        ],
        bullets: [
          'Navigation Bridge: X-Band & S-Band Radar displays, processor units, magnetrons, ECDIS, GPS, AIS, Autopilot, Speed Log, Echo Sounder, and Hatteland monitors.',
          'Heading & Safety: Gyro compass master units, steering repeaters, bearing repeaters, NAVTEX, BNWAS, and VDR/SVDR control panels.',
          'Communication: Sailor and JRC MF/HF GMDSS consoles, Inmarsat-C terminals, VHF DSC units, and antenna tuning units (ATU).',
          'Engine Room Automation: Kongsberg and Consilium alarm monitoring cards, fire alarm panels, oil mist detectors (OMD), 15 PPM bilge monitors, and tank gauging sensors.',
        ],
      },
      {
        heading: 'How do engineers decide if an Alang-sourced unit is fit for service?',
        answerLead:
          'Technicians inspect physical PCB condition for salt corrosion, verify power supply rails under load, test display brightness and keypad response, and confirm sensor or NMEA 0183/2000 communication before listing.',
        paragraphs: [
          'Not every recovered item is suitable for resale. Water-damaged boards, burnt high-voltage transformers, or degraded radar magnetrons with low emission output are rejected during initial triage in our Bhavnagar workshop.',
          'Approved units undergo dust removal, connector inspection, firmware verification, and continuous burn-in testing. Buyers can request live power-up photos or bench test videos showing serial numbers prior to air courier dispatch.',
        ],
      },
      {
        heading: 'Why do fleet technical superintendents source legacy spares from Alang?',
        answerLead:
          'Alang provides immediate access to discontinued OEM modules without rewriting class-approved bridge wiring or purchasing complete new radar and automation suites.',
        paragraphs: [
          'When a Furuno FAR-2117 processor board or a Raytheon Anschutz Standard 22 repeater fails at port, a ship faces Port State Control detention if navigation equipment is inoperative. Replacing only the matching OEM module avoids bracket fabrication, cable rerouting, and lengthy commissioning.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are Alang ship breaking marine electronics genuine OEM parts?',
        answer:
          'Yes. Equipment recovered from ocean-going vessels at Alang consists of original OEM hardware manufactured by Furuno, JRC, Sailor, Raytheon Anschutz, Kongsberg, Sperry Marine, and other certified brands.',
      },
      {
        question: 'Do reconditioned parts from Alang come with a test check?',
        answer:
          'Yes. Aarfa Marine bench-tests every electronics unit in Bhavnagar before packing and provides a functional startup warranty.',
      },
    ],
    internalLinks: [
      { label: 'Marine Navigation Equipment', href: '/products/navigation' },
      { label: 'Marine Automation Spares', href: '/products/automation' },
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
      { label: 'How We Test Reconditioned Units', href: '/blog/how-reconditioned-marine-electronics-are-tested' },
    ],
  },
  {
    slug: 'used-vs-new-marine-radar-how-to-choose',
    title: 'Used vs New Marine Radar: How to Choose',
    metaDescription:
      'Compare used reconditioned marine radar vs new OEM radar systems on cost, IMO SOLAS compliance, installation speed, magnetron life, and warranty.',
    primaryKeyword: 'used vs new marine radar',
    category: 'Radar & Navigation',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-11-12',
    updatedAt: '2026-12-05',
    readingTime: '6 min read',
    author: 'Mr. Afjal Sarvaiya',
    excerpt:
      'A practical guide for fleet managers comparing tested used radars and magnetron spares against new OEM bridge radar installations.',
    sections: [
      {
        heading: 'Should you buy a used marine radar or a new radar system?',
        answerLead:
          'Choose a tested used marine radar when replacing a failed unit on an existing vessel to keep existing cabling, scanner, and class approvals intact, or choose new radar during full bridge newbuilds and mandatory long-term fleet standardization.',
        paragraphs: [
          'Replacing a defective X-Band or S-Band radar on an operational merchant ship involves more than buying a display. New radar models often require new mast cabling, updated scanner gearboxes, modified wheelhouse cutouts, and updated ECDIS/AIS interfaces.',
          'By installing a matching reconditioned display, processor unit, or RF transceiver (such as Furuno FAR-2117/2228 or JRC JMA-7122/9122 series), engineering teams restore full ARPA and target tracking within hours instead of waiting weeks for yard fabrication.',
        ],
        table: {
          headers: ['Factor', 'Tested Used / Reconditioned Radar', 'Brand-New OEM Radar'],
          rows: [
            ['Lead Time', '24-hour dispatch from Bhavnagar stock', '2 to 6 weeks factory/distributor lead time'],
            ['Bridge Cabling & Mounting', 'Drop-in match for existing vessel setup', 'Often requires new mast cable and bracket work'],
            ['Cost Savings', '40% to 70% lower capital expense', 'Full OEM retail pricing'],
            ['Best Use Case', 'Urgent repair, legacy fleet support, spare units', 'Newbuildings and full bridge refits'],
          ],
        },
      },
      {
        heading: 'What checks matter most when buying a used marine radar?',
        answerLead:
          'Always verify exact model and band (X-Band vs S-Band), magnetron hours or RF output, display backlight health, ARPA/AIS interface boards, and power supply voltage before ordering.',
        paragraphs: [
          'Marine radars operate under 24VDC or 110/220VAC depending on processor and scanner configuration. Confirm whether you need only the processor/keyboard, the display monitor, the RF transceiver inside the scanner, or a complete system.',
          'At Aarfa Marine, we verify keyboard controls, trackball responsiveness, self-test diagnostics, and video/heading signal inputs before dispatch.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a used Furuno or JRC marine radar pass PSC inspection?',
        answer:
          'Yes, provided the installed model meets your vessel size IMO carriage requirement, displays targets clearly, and integrates properly with gyro heading and speed log inputs.',
      },
      {
        question: 'Do you sell radar magnetrons and scanner parts separately?',
        answer:
          'Yes. We stock magnetrons, modulators, rotary couplers, and processor PCBs in addition to complete radar consoles.',
      },
    ],
    internalLinks: [
      { label: 'Browse Marine Radar Inventory', href: '/products/navigation/marine-radar' },
      { label: 'Radar Magnetrons', href: '/products/navigation/magnetrons' },
      { label: 'Radar Installation Service', href: '/services/radar' },
    ],
  },
  {
    slug: 'how-reconditioned-marine-electronics-are-tested',
    title: 'How Reconditioned Marine Electronics Are Tested Before Sale',
    metaDescription:
      'Step-by-step look inside Aarfa Marine’s Bhavnagar testing workshop: how used radar, ECDIS, gyro compass, GMDSS, and automation spares are inspected and certified.',
    primaryKeyword: 'how to test reconditioned marine electronics',
    category: 'Testing & Quality',
    image: '/images/about-workshop.png',
    publishedAt: '2026-11-14',
    updatedAt: '2026-12-05',
    readingTime: '5 min read',
    author: 'Javed Deraiya',
    excerpt:
      'See the exact 5-stage bench inspection, burn-in, NMEA simulation, and visual verification process behind every unit dispatched from Aarfa Marine.',
    sections: [
      {
        heading: 'How are reconditioned marine electronics tested before export?',
        answerLead:
          'Every unit undergoes a five-stage inspection: visual and PCB corrosion audit, regulated power-up testing, internal built-in diagnostic self-tests, NMEA/sensor input simulation, and a continuous burn-in run with documented photo or video verification.',
        paragraphs: [
          'Buying used marine spares fails when suppliers ship unpowered hardware straight from scrap yards. Salt humidity, loose ribbon cables, or dried power-supply capacitors can cause failures immediately after installation on board.',
          'In our Bhavnagar technical workshop, qualified marine electronics engineers open, clean, and test each assembly on regulated AC/DC marine power benches before approving it for stock.',
        ],
        bullets: [
          'Stage 1 — Mechanical & PCB Inspection: Check solder joints, electrolytic capacitors, connector pins, cooling fans, and moisture seals.',
          'Stage 2 — Regulated Power-Up: Test 24VDC and 110/220VAC rails with current limiting to detect short circuits safely.',
          'Stage 3 — Display & Control Diagnostics: Verify LCD/CRT brightness, button matrix, rotary encoders, and alarm buzzers.',
          'Stage 4 — Data & Interface Simulation: Inject test NMEA 0183 / heading / GPS sentences to confirm communication ports lock cleanly.',
          'Stage 5 — Video Proof & Shock-Safe Packing: Record serial-number test proof on request and pack with anti-static and foam protection.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I see a test video before paying for shipping?',
        answer:
          'Yes. Our Bhavnagar engineers can share photos and bench power-up videos showing your unit model and serial number prior to dispatch.',
      },
      {
        question: 'What happens if a unit shows an issue on board?',
        answer:
          'All tested reconditioned equipment includes our functional startup warranty plus remote engineering troubleshooting via phone or WhatsApp.',
      },
    ],
    internalLinks: [
      { label: 'All Tested Products', href: '/products' },
      { label: 'Installation & Commissioning Services', href: '/services' },
      { label: 'About Our Workshop', href: '/about' },
    ],
  },
  {
    slug: 'buying-used-ecdis-what-to-check',
    title: 'Buying Used ECDIS: What to Check',
    metaDescription:
      'Essential buyer checklist for purchasing a used or reconditioned marine ECDIS: IHO S-52/S-63 compatibility, OS & chart updates, display health, and dual-station setup.',
    primaryKeyword: 'buying used ECDIS',
    category: 'ECDIS & Navigation',
    image: '/images/bridge-nav.jpg',
    publishedAt: '2026-11-16',
    updatedAt: '2026-12-05',
    readingTime: '6 min read',
    author: 'Mr. Afjal Sarvaiya',
    excerpt:
      'Avoid costly compliance errors when sourcing a replacement ECDIS workstation or marine Hatteland display for commercial vessels.',
    sections: [
      {
        heading: 'What should you check before buying a used ECDIS?',
        answerLead:
          'Before ordering a used ECDIS, check the exact OEM model and hardware revision, verify IHO Presentation Library S-52 Ed 4.0 compatibility, confirm dongle/license requirements, test all NMEA sensor inputs, and inspect the marine display backlight.',
        paragraphs: [
          'ECDIS (Electronic Chart Display and Information System) is mandatory across SOLAS vessels, and Port State Control inspectors routinely check chart presentation standards and backup arrangements. When replacing a damaged Furuno FEA-2107, JRC JAN-901B/701B, Kelvin Hughes MantaDigital, or Transas Navi-Sailor unit, hardware compatibility is only half the story.',
          'Always confirm whether your ship requires the complete ECDIS processor, only the type-approved Hatteland marine monitor, or the dedicated trackball/keyboard control panel. Reusing your existing licensed HDD/dongle in a tested matching processor unit is often the fastest path back to compliance.',
        ],
        bullets: [
          'Exact Model & Part Number: Verify CPU generation, video card output (DVI/RGB), and power supply voltage.',
          'Chart & Presentation Library Support: Confirm S-57/S-63 ENC support and current IHO S-52 compliance for your fleet software.',
          'Monitor Certification: If replacing the display, match certified marine LCD sizes (19", 23", 24", 26") and dimming controls.',
          'Sensor Ports: Confirm working serial/LAN ports for GPS, Gyro, Speed Log, AIS, and Radar overlay.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I replace just the ECDIS monitor instead of the whole system?',
        answer:
          'Yes. Many ECDIS faults are caused by aged LCD backlights or power boards inside Hatteland or OEM marine displays. Replacing the monitor preserves your existing chart computer and licenses.',
      },
      {
        question: 'Does Aarfa Marine support ECDIS commissioning?',
        answer:
          'Yes. Our service team assists with ECDIS installation, sensor interfacing, and commissioning checks.',
      },
    ],
    internalLinks: [
      { label: 'Marine ECDIS Inventory', href: '/products/navigation/marine-ecdis' },
      { label: 'Hatteland Marine Displays', href: '/products/navigation/hatteland-display' },
      { label: 'ECDIS Commissioning Service', href: '/services/ecdis' },
    ],
  },
  {
    slug: 'furuno-vs-jrc-radar-key-differences',
    title: 'Furuno vs JRC Radar: Key Differences',
    metaDescription:
      'Compare Furuno and JRC (Japan Radio Co.) marine radars across spare parts availability, interface integration, maintenance, and reconditioned unit sourcing.',
    primaryKeyword: 'Furuno vs JRC radar',
    category: 'Brand Comparison',
    image: '/images/marine-radio.jpg',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-05',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    excerpt:
      'An engineering comparison between Furuno and JRC marine radar systems for superintendents sourcing spares or replacement units.',
    sections: [
      {
        heading: 'How do Furuno and JRC marine radars compare for ship operators?',
        answerLead:
          'Both Furuno and JRC produce rugged IMO-approved X-Band and S-Band radars, with Furuno offering wide global spare commonality across FAR-21x7/28x7 series while JRC JMA-71xx/91xx radars are prized for crisp target processing and straightforward board-level diagnostics.',
        paragraphs: [
          'Among deep-sea cargo vessels and tankers arriving at Alang, Furuno and JRC represent the two largest shares of marine navigation radars. Understanding their modular architecture makes sourcing replacement spares significantly faster.',
        ],
        table: {
          headers: ['Comparison Area', 'Furuno Marine Radar', 'JRC Marine Radar'],
          rows: [
            ['Popular Legacy Models', 'FAR-2117, FAR-2127, FAR-2827, FR-1935, 1623', 'JMA-7122, JMA-9122, JMA-5312, JMR-7230'],
            ['Spares Commonality', 'Very high across FAR-21x7/28x7 sub-assemblies', 'Modular transceiver & processor chassis per series'],
            ['Magnetron & RF Unit', 'Widely stocked X-Band (12/25kW) & S-Band (30kW)', 'High durability RF sections; model-specific PCBs'],
            ['Best Choice When', 'Standardizing spares across mixed commercial fleets', 'Maintaining existing JRC integrated bridge consoles'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Can a Furuno radar display work with a JRC scanner?',
        answer:
          'No. Radar displays, processors, and scanners must match the same OEM series and interface protocol unless using an external radar video processor.',
      },
      {
        question: 'Which brand has easier replacement spares from Alang?',
        answer:
          'Both Furuno and JRC spares are heavily available in Bhavnagar/Alang, including processors, keyboards, power units, and magnetrons.',
      },
    ],
    internalLinks: [
      { label: 'Furuno Marine Spares', href: '/brands/furuno' },
      { label: 'JRC Marine Spares', href: '/brands/jrc' },
      { label: 'Marine Radar Category', href: '/products/navigation/marine-radar' },
    ],
  },
  {
    slug: 'gyro-compass-troubleshooting-basics',
    title: 'Gyro Compass Troubleshooting Basics',
    metaDescription:
      'Learn common marine gyro compass faults—heading drift, repeater mismatch, sensitive element oil/power errors—and how to troubleshoot or source tested spares.',
    primaryKeyword: 'how to test a reconditioned gyro compass',
    category: 'Navigation Troubleshooting',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-05',
    readingTime: '6 min read',
    author: 'Javed Deraiya',
    excerpt:
      'Diagnostic fundamentals for Yokogawa, Tokimec, Raytheon Anschutz, Sperry Marine, and Robertson gyro compasses and steering repeaters.',
    sections: [
      {
        heading: 'How do you troubleshoot common marine gyro compass faults?',
        answerLead:
          'Start by verifying 24VDC main and backup power stability, checking sensitive element spin-up voltage and temperature, confirming speed/latitude correction inputs, and isolating whether heading drift affects only a repeater or the master compass.',
        paragraphs: [
          'A malfunctioning gyro compass disrupts autopilot steering, radar north-up stabilization, AIS heading data, and ECDIS vector overlays simultaneously. Separating a master gyro fault from a repeater distribution failure saves hours of unnecessary teardown.',
          'For older spinning-mass units like Yokogawa CMZ-700, Tokimec TG-5000/ES-110, or Raytheon Anschutz Standard 20/22, common wear points include supporting fluid/gyrosphere age, slip rings, inverter PCBs, and step/NMEA repeater driver boards.',
        ],
        bullets: [
          'Heading Drift or Slow Settling: Check latitude/speed input from GPS/Speed Log and inspect gyrosphere temperature and inverter output.',
          'Repeater Out of Sync: Compare master readout with bridge wing bearing repeater; faults limited to one repeater usually indicate a stepper motor or NMEA converter board issue.',
          'Total Loss of Output: Check 24VDC battery changeover unit, main fuses, and power supply capacitors inside the control box.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I replace a single faulty gyro repeater without changing the master compass?',
        answer:
          'Yes. As long as the replacement bearing or steering repeater matches your master gyro signal format (NMEA 0183 or step/synchro ratio), it can be swapped independently.',
      },
      {
        question: 'Do you supply tested Yokogawa, Tokimec, and Anschutz gyro spares?',
        answer:
          'Yes. Aarfa Marine stocks tested master units, control boxes, inverter PCBs, and repeaters across major gyro brands.',
      },
    ],
    internalLinks: [
      { label: 'Gyro Compass Inventory', href: '/products/navigation/gyro-compass' },
      { label: 'Bearing Repeaters', href: '/products/navigation/bearing-repeater' },
      { label: 'Raytheon Anschutz Spares', href: '/brands/raytheon-anschutz' },
    ],
  },
  {
    slug: 'marine-automation-spares-buyers-checklist',
    title: "Marine Automation Spares: A Buyer's Checklist",
    metaDescription:
      'Avoid wrong part orders when buying engine alarm monitoring systems, oil mist detectors, fire alarm modules, and pressure/temperature controllers.',
    primaryKeyword: 'marine automation spares',
    category: 'Engine Room Automation',
    image: '/images/categories/Automation.png',
    publishedAt: '2026-11-22',
    updatedAt: '2026-12-05',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    excerpt:
      'Five essential checks to ensure exact compatibility when ordering engine room automation PCBs, sensors, and safety monitors.',
    sections: [
      {
        heading: 'What information do you need before ordering marine automation spares?',
        answerLead:
          'Always record the exact OEM part number, hardware/firmware revision printed on the PCB label, supply voltage, I/O signal type (4–20mA, PT100, relay, CAN/Modbus), and a clear photo of the terminal strip before ordering.',
        paragraphs: [
          'Unlike bridge navigation consoles, engine room automation components often exist in multiple hardware revisions under the same family name. A Kongsberg K-Chief I/O module, Consilium fire detector loop card, or Schaller/Graviner OMD sensor head may look identical externally while differing in firmware or voltage rating.',
          'Sending a sharp photo of both the front faceplate and side/PCB barcode label lets our Bhavnagar team verify an exact match before shipping.',
        ],
        bullets: [
          'Full Part Number & Revision Code (e.g., PCB code, DIP-switch bank layout).',
          'Power & Signal Rating (24VDC vs 110/230VAC, PT100 vs 4–20mA).',
          'System Integration (Fire alarm loop addressability, 15 PPM bilge separator valve output, AVR excitation rating).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can Aarfa Marine source discontinued Kongsberg or Consilium modules?',
        answer:
          'Yes. We regularly recover and bench-test discontinued engine alarm, fire detection, OMD, and tank gauging modules from vessels at Alang.',
      },
    ],
    internalLinks: [
      { label: 'Marine Automation Catalog', href: '/products/automation' },
      { label: 'Engine Alarm Monitoring', href: '/products/automation/engine-alarm-monitoring-system' },
      { label: 'Fire Alarm Systems', href: '/products/automation/fire-alarm-system' },
    ],
  },
  {
    slug: 'marine-navigation-equipment-suppliers-india',
    title: 'Marine Navigation Equipment Suppliers in India',
    metaDescription:
      'How to evaluate marine navigation equipment suppliers in India: Bhavnagar & Alang sourcing advantages, bench testing, export documentation, and port support.',
    primaryKeyword: 'marine navigation equipment suppliers in India',
    category: 'Industry Guide',
    image: '/images/office-outside.jpeg',
    publishedAt: '2026-11-24',
    updatedAt: '2026-12-05',
    readingTime: '5 min read',
    author: 'Mr. Afjal Sarvaiya',
    excerpt:
      'Why Bhavnagar and Alang form India’s primary hub for tested used marine electronics, and what global buyers should look for in a supplier.',
    sections: [
      {
        heading: 'Why is Bhavnagar, Gujarat the hub for marine navigation suppliers in India?',
        answerLead:
          'Bhavnagar sits directly beside Alang — the world’s largest ship recycling yard — giving specialized Indian marine electronics suppliers immediate physical access to complete OEM navigation, communication, and engine automation systems for testing and global export.',
        paragraphs: [
          'Shipping companies across India, the Middle East, Southeast Asia, Europe, and South America contact Bhavnagar suppliers daily for urgent bridge spares. However, proximity to Alang alone is not enough: buyers should prioritize suppliers with in-house marine electronics engineers, dedicated testing benches, transparent photos/videos, and fast air export logistics.',
          'Founded in 2018 by marine electronics engineer Mr. Afjal Sarvaiya, Aarfa Marine combines direct Alang sourcing with engineering verification, installation support at Indian ports, and 24-hour global courier dispatch.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Aarfa Marine export outside India?',
        answer:
          'Yes. We regularly export tested marine electronics to ship owners and managers in Vietnam, UAE, Greece, Austria, Venezuela, Singapore, and ports worldwide.',
      },
    ],
    internalLinks: [
      { label: 'About Aarfa Marine', href: '/about' },
      { label: 'Navigation Equipment Catalog', href: '/products/navigation' },
      { label: 'Contact Sales Desk', href: '/contact' },
    ],
  },
  {
    slug: 'fast-marine-spares-delivery-to-port',
    title: 'How to Get Marine Spares Delivered Fast to a Port',
    metaDescription:
      'Practical guide to getting urgent marine electronics dispatched to vessels in port: preparing IMO details, agent coordination, customs packing, and 24hr air courier.',
    primaryKeyword: 'fast marine spares delivery to port',
    category: 'Maritime Logistics',
    image: '/images/why-choose-us.jpg',
    publishedAt: '2026-11-26',
    updatedAt: '2026-12-05',
    readingTime: '5 min read',
    author: 'Fejal Gundigara',
    excerpt:
      'Step-by-step logistics checklist to get urgent ship navigation spares cleared and delivered before your vessel sails.',
    sections: [
      {
        heading: 'How can ship managers speed up urgent spare parts delivery to a vessel in port?',
        answerLead:
          'Share the exact model/part photo, vessel IMO number, next port of call, ETA/ETD window, and appointed port agent contact up front so your supplier can test, invoice, and ship via express air courier within 24 hours.',
        paragraphs: [
          'Every day a vessel waits for bridge equipment costs thousands of dollars in off-hire or charter delay. Most shipping delays happen not during transit, but during incomplete technical confirmation or missing ship-agent consignee paperwork.',
          'At Aarfa Marine, once you confirm the unit via our test video, our Bhavnagar dispatch team prepares commercial invoices, HS codes, and shock-resistant packaging for immediate handover to DHL, FedEx, or air freight to your port agent.',
        ],
        bullets: [
          'Step 1: Send nameplate photo and fault symptom via WhatsApp (+91 9081811248).',
          'Step 2: Confirm bench-test video and serial number before payment.',
          'Step 3: Provide Ship Name, IMO, Port Agent address, and ETD.',
          'Step 4: Receive airway bill tracking within 24 hours of order confirmation.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you deliver directly to a ship agent at international ports?',
        answer:
          'Yes. We ship directly to your appointed vessel agent or freight forwarder with complete commercial export documentation.',
      },
    ],
    internalLinks: [
      { label: 'Request Urgent Spare Quote', href: '/contact' },
      { label: 'Browse Ready Stock', href: '/products' },
    ],
  },
  {
    slug: 'imo-carriage-requirements-navigation-equipment',
    title: 'IMO Carriage Requirements: Navigation Equipment Overview',
    metaDescription:
      'Overview of SOLAS Chapter V IMO carriage requirements for commercial vessels: Gyro Compass, Radar, ECDIS, AIS, VDR/SVDR, BNWAS, Speed Log, and Echo Sounder.',
    primaryKeyword: 'IMO carriage requirements for ships',
    category: 'SOLAS Compliance',
    image: '/images/marine-bridge.jpg',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-05',
    readingTime: '6 min read',
    author: 'Mr. Afjal Sarvaiya',
    excerpt:
      'Summary of mandatory SOLAS Chapter V bridge navigation equipment by vessel gross tonnage and how reconditioned spares maintain compliance.',
    sections: [
      {
        heading: 'What navigation equipment does IMO SOLAS Chapter V require on ships?',
        answerLead:
          'Under SOLAS Chapter V Regulation 19, commercial vessels must carry calibrated magnetic and gyro compasses, AIS, GPS/GNSS receivers, X-Band and S-Band marine radars (by tonnage), ECDIS, Echo Sounder, Speed Log, VDR/SVDR, and BNWAS.',
        paragraphs: [
          'Maintaining SOLAS Chapter V compliance is critical for class annual surveys and Port State Control inspections. When any mandatory bridge instrument develops a fault, quick replacement with a type-approved OEM spare restores safe navigation without waiting for drydock.',
        ],
        table: {
          headers: ['Navigation Equipment', 'Primary Compliance Role', 'Available Spares at Aarfa Marine'],
          rows: [
            ['Marine Radar (X/S-Band)', 'Collision avoidance & ARPA target tracking', 'Displays, processors, magnetrons, scanners'],
            ['ECDIS', 'Primary electronic chart navigation', 'Workstations, Hatteland displays, trackballs'],
            ['Gyro Compass & Repeaters', 'True heading feed to radar, AIS, autopilot', 'Master units, gyrospheres, bearing repeaters'],
            ['AIS & VDR / SVDR', 'Vessel identification & voyage data recording', 'Transponders, junction boxes, capsules'],
            ['BNWAS, Echo Sounder, Speed Log', 'Watch alarm, depth under keel, speed through water', 'Displays, transducers, sensor PCBs'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Can reconditioned OEM units maintain SOLAS compliance?',
        answer:
          'Yes, provided the replacement unit matches the vessel’s type-approved installation or updated Radio/Safety Equipment certificate requirements and passes functional testing.',
      },
    ],
    internalLinks: [
      { label: 'Navigation Equipment Catalog', href: '/products/navigation' },
      { label: 'VDR & SVDR Systems', href: '/products/navigation/vdr-svdr' },
      { label: 'BNWAS Equipment', href: '/products/navigation/bnwas' },
      { label: 'On-Board Commissioning Services', href: '/services' },
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

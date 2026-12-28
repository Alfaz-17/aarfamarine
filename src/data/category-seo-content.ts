export interface CategorySeoLink {
  label: string
  href: string
}

export interface CategorySeoEntry {
  mainSlug: 'navigation' | 'communication'
  subSlug: string
  displayName: string
  title: string
  metaDescription: string
  keywords: string[]
  h1: string
  body: string
  faq: { question: string; answer: string }
  relatedLinks: CategorySeoLink[]
  productLinks?: CategorySeoLink[]
}

export const CATEGORY_WHY_BUY_TEXT =
  'Why buy from Aarfa Marine: We supply used and reconditioned marine equipment from Bhavnagar, Gujarat, near the Alang shipbreaking yard, with worldwide dispatch. Condition notes and inspection details are confirmed in writing on each quotation. Warranty: 3 months on used equipment and 6 months on new equipment.'

export const CATEGORY_HOW_TO_ORDER_TEXT =
  'How to order: Send the brand, model, part number and a nameplate photo to sales@aarfamarine.com or WhatsApp +91 9081811248.'

export const CATEGORY_SEO_CONTENT: CategorySeoEntry[] = [
  // ─── NAVIGATION (16) ───────────────────────────────────────────────
  {
    mainSlug: 'navigation',
    subSlug: 'ais',
    displayName: 'AIS',
    title: 'Used Marine AIS Transponders & Spares | Aarfa Marine',
    metaDescription:
      'Used and reconditioned Class A AIS transponders, display units and junction boxes from Bhavnagar, India. Request a quote.',
    keywords: ['used AIS transponder', 'Class A AIS', 'marine AIS spares'],
    h1: 'Used Marine AIS Transponders and Spares',
    body: 'The Automatic Identification System (AIS) exchanges a vessel’s identity, position, course and speed with nearby ships and shore stations. We supply used Class A transponders, minimum keyboard and display units, antennas and junction boxes for replacement and spare needs, from makers such as Furuno, JRC, NSR and McMurdo. A replacement unit must be programmed with your vessel’s MMSI and static data, and class or flag requirements should be checked before installation.',
    faq: {
      question: 'Can a used AIS be fitted on my ship?',
      answer:
        'Ask your class surveyor or flag authority, and share the required approval with us when you enquire.',
    },
    relatedLinks: [
      { label: 'Class A AIS Spare Parts Hub', href: '/parts/class-a-ais-parts' },
      { label: 'Class A AIS Guide: KAT-100 & NSI-1000', href: '/blog/class-a-ais-guide' },
      { label: 'How to Check a Used Class A AIS', href: '/blog/how-to-check-used-ais-before-buying' },
      { label: 'Marine GPS & DGPS', href: '/products/navigation/gps' },
      { label: 'Marine Radar', href: '/products/navigation/marine-radar' },
    ],
    productLinks: [
      { label: 'Used Koden KAT-100 Class A AIS', href: '/products/used-koden-kat-100-class-a-ais-transceiver-display-unit' },
      { label: 'Used Koden JB-16 Junction Box', href: '/products/used-koden-jb-16-junction-box-kat-100-ais' },
      { label: 'Used NSR NSI-1000 AIS Display', href: '/products/nsr-nsi-1000-shipborne-ais-class-a-display' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'anemometer',
    displayName: 'Anemometer',
    title: 'Used Marine Anemometer & Wind Sensors | Aarfa Marine',
    metaDescription:
      'Used marine anemometers, wind sensors and wind displays for ships. Sourced from Alang, supplied worldwide. Request a quote.',
    keywords: ['marine anemometer', 'ship wind sensor', 'wind speed display'],
    h1: 'Marine Anemometers, Wind Sensors and Displays',
    body: 'A marine anemometer shows wind speed and direction for manoeuvring, berthing, cargo work and logbook entries. We supply masthead sensors, converters and bridge displays for replacement. Tell us whether you need the sensor, the display or a full set, and include the output signal and supply voltage of your current system.',
    faq: {
      question: 'Will any sensor work with my display?',
      answer:
        'Not always. Signal type and wiring must match, so send both nameplates.',
    },
    relatedLinks: [
      { label: 'Doppler Speed Logs', href: '/products/navigation/doppler-speedlog' },
      { label: 'Echo Sounders', href: '/products/navigation/echo-sounders' },
      { label: 'Navigation Buyer Checklist', href: '/blog/used-marine-navigation-equipment-checklist' },
      { label: 'Marine Navigation Parts Hub', href: '/parts' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'autopilots',
    displayName: 'Autopilots',
    title: 'Used Marine Autopilot Units & Spares | Aarfa Marine',
    metaDescription:
      'Used marine autopilot control units and spares, including Tokyo Keiki and Raytheon Anschütz. Request a quote from India.',
    keywords: ['used marine autopilot', 'autopilot control unit', 'heading control system'],
    h1: 'Used Marine Autopilots and Heading Control Units',
    body: 'An autopilot holds a ship on a set heading or track, reducing manual steering on passage. We supply control units, processors, rudder feedback units and related spares. Compatibility depends on the gyro or heading input and the steering gear interface, so share your system model and part numbers.',
    faq: {
      question: 'Do you supply single boards or panels?',
      answer: 'Availability varies. Send the part number and we will check.',
    },
    relatedLinks: [
      { label: 'Gyro Compasses', href: '/products/navigation/gyro-compass' },
      { label: 'Bearing Repeaters', href: '/products/navigation/bearing-repeater' },
      { label: 'Gyro Compass & Repeater Parts', href: '/parts/gyro-compass-repeater-parts' },
      { label: 'Navigation Buyer Checklist', href: '/blog/used-marine-navigation-equipment-checklist' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'bearing-repeater',
    displayName: 'Bearing Repeater',
    title: 'Used Gyro Bearing Repeaters for Ships | Aarfa Marine',
    metaDescription:
      'Used gyro compass bearing and steering repeaters for replacement on ships. Send your part number for a quote.',
    keywords: ['bearing repeater', 'gyro repeater', 'steering repeater'],
    h1: 'Gyro Compass Bearing and Steering Repeaters',
    body: 'Repeaters display the master gyro heading at bridge wings, steering stations and other positions. We supply used units from makers such as Raytheon Anschütz, Tokyo Keiki and Sperry Marine. Signal type (step or serial) and voltage must match your gyro system.',
    faq: {
      question: 'What should I send?',
      answer: 'A photo of the repeater nameplate and the master gyro model.',
    },
    relatedLinks: [
      { label: 'Gyro Compasses', href: '/products/navigation/gyro-compass' },
      { label: 'Magnetic Compasses', href: '/products/navigation/magnetic-compass' },
      { label: 'Gyro Compass & Repeater Parts', href: '/parts/gyro-compass-repeater-parts' },
      { label: 'Gyro Compass Troubleshooting Steps', href: '/blog/gyro-compass-troubleshooting' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'bnwas',
    displayName: 'BNWAS',
    title: 'Used BNWAS Units & Spares for Ships | Aarfa Marine',
    metaDescription:
      'Used Bridge Navigational Watch Alarm System (BNWAS) panels and spares. Supplied from Bhavnagar, India. Request a quote.',
    keywords: ['BNWAS', 'bridge watch alarm system', 'BNWAS panel'],
    h1: 'Bridge Navigational Watch Alarm Systems (BNWAS)',
    body: 'A BNWAS monitors bridge watch activity and raises alarms if the officer does not respond, alerting other crew when needed. We supply central units, reset panels, timer panels and cabin alarm units. Check the approval required for your vessel before replacing a unit.',
    faq: {
      question: 'Can I buy only a reset button panel?',
      answer: 'Send us the system model and we will confirm availability.',
    },
    relatedLinks: [
      { label: 'IMO SOLAS Navigation Requirements', href: '/blog/imo-solas-navigation-requirements' },
      { label: 'Navigation Buyer Checklist', href: '/blog/used-marine-navigation-equipment-checklist' },
      { label: 'VDR / S-VDR Spares', href: '/products/navigation/vdr-svdr' },
      { label: 'Marine Navigation Parts Hub', href: '/parts' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'doppler-speedlog',
    displayName: 'Doppler Speed Log',
    title: 'Used Doppler Speed Logs & Spares | Aarfa Marine',
    metaDescription:
      'Used Doppler speed log displays, processors and transducers for ships. Request a quote with your model number.',
    keywords: ['Doppler speed log', 'marine speed log', 'speed log transducer'],
    h1: 'Doppler Speed Logs, Displays and Transducers',
    body: 'A speed log measures the vessel’s speed and distance run, supplying data to radar, ECDIS and other bridge systems. We supply displays, distribution units, processors and transducers. Transducer frequency, cable length and hull fitting must suit your system.',
    faq: {
      question: 'Is a transducer interchangeable between models?',
      answer: 'Usually only within specified ranges. Confirm the part number first.',
    },
    relatedLinks: [
      { label: 'Echo Sounder & Speed Log Parts', href: '/parts/echo-sounder-speed-log-parts' },
      { label: 'Echo Sounders', href: '/products/navigation/echo-sounders' },
      { label: 'IMO SOLAS Navigation Requirements', href: '/blog/imo-solas-navigation-requirements' },
      { label: 'Marine Radar', href: '/products/navigation/marine-radar' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'echo-sounders',
    displayName: 'Echo Sounders',
    title: 'Used Marine Echo Sounders & Transducers | Aarfa Marine',
    metaDescription:
      'Used marine echo sounders, displays and transducers from Skipper, Samyung and more. Worldwide supply from India.',
    keywords: ['used echo sounder', 'marine depth sounder', 'echo sounder transducer'],
    h1: 'Used Marine Echo Sounders and Transducers',
    body: 'An echo sounder measures the depth of water below the vessel, an essential aid in coastal and shallow waters. We supply display units, recorders, junction boxes and transducers, including models such as the Skipper GDS-101. State the operating frequency and depth range you need.',
    faq: {
      question: 'Can I reuse my existing transducer?',
      answer: 'Only if frequency and impedance match the new display.',
    },
    relatedLinks: [
      { label: 'Echo Sounder & Speed Log Parts', href: '/parts/echo-sounder-speed-log-parts' },
      { label: 'Doppler Speed Logs', href: '/products/navigation/doppler-speedlog' },
      { label: 'IMO SOLAS Navigation Requirements', href: '/blog/imo-solas-navigation-requirements' },
      { label: 'Skipper Marine Spares', href: '/brands/skipper' },
    ],
    productLinks: [
      { label: 'Skipper GDS-101', href: '/products/skipper-gds-101' },
      { label: 'Furuno FE-700', href: '/products/furuno-fe-700' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'gps',
    displayName: 'GPS',
    title: 'Used Marine GPS & DGPS Navigators | Aarfa Marine',
    metaDescription:
      'Used GPS and DGPS navigators, displays and antennas from Furuno, JRC, Koden and more. Request a quote.',
    keywords: ['used marine GPS', 'DGPS navigator', 'Furuno GP-170', 'JRC GPS antenna'],
    h1: 'Used Marine GPS and DGPS Navigators',
    body: 'Marine GPS receivers provide position, course, speed and time to the bridge and to connected equipment. Our range includes complete sets, display units and antennas from Furuno, JRC, Koden, NSR and Samyung, such as the Furuno GP-170 and JRC JLR-7700 MKII. Confirm whether you need the antenna and cables.',
    faq: {
      question: 'Is a display-only unit enough?',
      answer: 'Yes, if your antenna and cabling are compatible and working.',
    },
    relatedLinks: [
      { label: 'GPS & DGPS Spare Parts Hub', href: '/parts/gps-dgps-navigation-parts' },
      { label: 'GPS vs DGPS Guide', href: '/blog/gps-vs-dgps' },
      { label: 'GPS Week Rollover Guide', href: '/blog/gps-week-rollover-marine-gps-navigators' },
      { label: 'Satellite Compass', href: '/products/navigation/satellite-compass' },
    ],
    productLinks: [
      { label: 'Used JRC JLR-7700 MKII DGPS', href: '/products/jrc-jlr-7700-mkii-dgps-navigator-used' },
      { label: 'Used Furuno GP-170 Complete Set', href: '/products/used-furuno-gp-170-gps-navigator-complete-set' },
      { label: 'Used Furuno GP-150 Complete Set', href: '/products/used-furuno-gp-150-gps-navigator-complete-set' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'gyro-compass',
    displayName: 'Gyro Compass',
    title: 'Used Gyro Compass & Spare Parts | Aarfa Marine',
    metaDescription:
      'Used marine gyro compasses and spares from Tokyo Keiki, Sperry Marine and Anschütz. Request a quote.',
    keywords: ['used gyro compass', 'gyro compass spares', 'Anschütz STD 22'],
    h1: 'Used Marine Gyro Compasses and Spare Parts',
    body: 'A gyro compass gives a true-north heading reference to the helm, autopilot, radar and ECDIS. We supply master compasses, control boxes, sensitive elements and boards, including spares for Anschütz STD 22 and Tokyo Keiki TG series systems. Share the serial number and service history of your system if available.',
    faq: {
      question: 'Who should install it?',
      answer: 'A qualified gyro service engineer, followed by settling and error checks.',
    },
    relatedLinks: [
      { label: 'Gyro Compass & Repeater Parts', href: '/parts/gyro-compass-repeater-parts' },
      { label: 'Bearing Repeaters', href: '/products/navigation/bearing-repeater' },
      { label: 'Autopilots', href: '/products/navigation/autopilots' },
      { label: 'Gyro Compass Troubleshooting Steps', href: '/blog/gyro-compass-troubleshooting' },
    ],
    productLinks: [
      { label: 'Raytheon Anschütz Std 22', href: '/products/raytheon-anschutz-std-22' },
      { label: 'Yokogawa CMZ-700', href: '/products/yokogawa-cmz-700' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'hatteland-display',
    displayName: 'Hatteland Display',
    title: 'Used Hatteland Marine Displays | Aarfa Marine',
    metaDescription:
      'Used Hatteland bridge monitors for ECDIS and radar replacement. Send the model code for stock and price.',
    keywords: ['Hatteland display', 'marine bridge monitor', 'ECDIS monitor'],
    h1: 'Used Hatteland Marine Bridge Displays',
    body: 'Hatteland marine monitors are used in ECDIS, radar and integrated bridge workstations. We supply used units, such as the JH23T14, to replace failed monitors. Check screen size, video inputs, supply voltage, mounting and any type approval tied to your navigation system.',
    faq: {
      question: 'Will any size-matched monitor work?',
      answer: 'No. ECDIS and radar approvals may require a specific model.',
    },
    relatedLinks: [
      { label: 'ECDIS & Display Spare Parts Hub', href: '/parts/ecdis-marine-display-parts' },
      { label: 'Marine ECDIS', href: '/products/navigation/marine-ecdis' },
      { label: 'Buying Used ECDIS Checklist', href: '/blog/buying-used-ecdis-checklist' },
      { label: 'Marine Radar', href: '/products/navigation/marine-radar' },
    ],
    productLinks: [
      { label: 'Hatteland JH23T14 Display', href: '/products/hatteland-jh23t14-display' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'magnetic-compass',
    displayName: 'Magnetic Compass',
    title: 'Used Marine Magnetic Compass | Aarfa Marine',
    metaDescription:
      'Used ship magnetic compasses, bowls and binnacle parts from Alang, India. Request photos and a quote.',
    keywords: ['marine magnetic compass', 'ship compass', 'compass binnacle'],
    h1: 'Used Marine Magnetic Compasses',
    body: 'The magnetic compass is an independent heading reference that needs no power to indicate direction. We supply used compasses, bowls, binnacles and periscope parts. After installation, the compass should be adjusted by a qualified compass adjuster and a new deviation card issued.',
    faq: {
      question: 'What size do you have?',
      answer: 'Tell us the card diameter and mounting type you need.',
    },
    relatedLinks: [
      { label: 'Magnetic & Satellite Compass Parts', href: '/parts/magnetic-satellite-compass-parts' },
      { label: 'Marine Magnetic Compass Guide', href: '/blog/marine-magnetic-compass-guide' },
      { label: 'Gyro Compasses', href: '/products/navigation/gyro-compass' },
      { label: 'Bearing Repeaters', href: '/products/navigation/bearing-repeater' },
    ],
    productLinks: [
      { label: 'Goldsea Magnetic Compass', href: '/products/goldsea-magnetic-compass' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'magnetrons',
    displayName: 'Magnetrons',
    title: 'Marine Radar Magnetrons | Aarfa Marine',
    metaDescription:
      'Magnetrons for marine radar transceivers. Send the magnetron or radar model to check stock and condition.',
    keywords: ['marine radar magnetron', 'X-band magnetron', 'S-band magnetron'],
    h1: 'Marine Radar Magnetrons',
    body: 'The magnetron generates the microwave pulses in a conventional marine radar. A weak one can reduce range and target detection. We supply magnetrons for X-band and S-band sets subject to stock. Quote the printed magnetron number, and let a trained technician replace it because of high voltage and strong magnets.',
    faq: {
      question: 'Are they new or used?',
      answer: 'Condition is stated on each quotation.',
    },
    relatedLinks: [
      { label: 'Marine Radar Spare Parts Hub', href: '/parts/marine-radar-spare-parts' },
      { label: 'Marine Radar', href: '/products/navigation/marine-radar' },
      { label: 'How to Buy Used Marine Radar', href: '/blog/how-to-buy-used-marine-radar' },
      { label: 'Furuno vs JRC Radar Guide', href: '/blog/furuno-vs-jrc-radar' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'marine-ecdis',
    displayName: 'Marine ECDIS',
    title: 'Used Marine ECDIS Systems & Spares | Aarfa Marine',
    metaDescription:
      'Used ECDIS units, processors and displays from Furuno, JRC, Sperry and more. Request a compatibility check.',
    keywords: ['used ECDIS', 'ECDIS spares', 'Furuno FMD-3200'],
    h1: 'Used Marine ECDIS Systems and Spares',
    body: 'An Electronic Chart Display and Information System (ECDIS) shows the vessel’s position on electronic charts and supports route planning and monitoring. We supply processors, monitors, control units and spares. Software version, licences, chart permits and type approval must be checked for your vessel.',
    faq: {
      question: 'Are chart licences included?',
      answer: 'Do not assume so. Ask us to state it on the quotation.',
    },
    relatedLinks: [
      { label: 'ECDIS & Display Spare Parts Hub', href: '/parts/ecdis-marine-display-parts' },
      { label: 'Hatteland Displays', href: '/products/navigation/hatteland-display' },
      { label: 'Buying Used ECDIS Checklist', href: '/blog/buying-used-ecdis-checklist' },
      { label: 'ECDIS Service', href: '/services/ecdis' },
    ],
    productLinks: [
      { label: 'JRC JAN-7201 ECDIS', href: '/products/jrc-jan-7201-ecdis' },
      { label: 'Kelvin Hughes Manta Digital 2600 ECDIS', href: '/products/kelvin-hughes-manta-digital-2600-ecdis' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'marine-radar',
    displayName: 'Marine Radar',
    title: 'Used Marine Radar Systems & Spares | Aarfa Marine',
    metaDescription:
      'Used marine radar displays, scanners and processors from Furuno, JRC and more. Supplied worldwide from India.',
    keywords: ['used marine radar', 'radar scanner unit', 'Furuno 1935', 'JRC JMA-7122'],
    h1: 'Used Marine Radar Systems and Spare Parts',
    body: 'Marine radar detects vessels, coastlines and obstacles for collision avoidance and navigation, including in poor visibility. We supply displays, antennas, scanner units, transceivers and processors, with models such as the Furuno 1623, Furuno 1935 and JRC JMA-7122. State the band, power and part needed.',
    faq: {
      question: 'Can I mix a display and scanner from different models?',
      answer: 'Only where the maker lists them as compatible.',
    },
    relatedLinks: [
      { label: 'Marine Radar Spare Parts Hub', href: '/parts/marine-radar-spare-parts' },
      { label: 'Radar Magnetrons', href: '/products/navigation/magnetrons' },
      { label: 'How to Buy Used Marine Radar', href: '/blog/how-to-buy-used-marine-radar' },
      { label: 'Furuno vs JRC Radar Guide', href: '/blog/furuno-vs-jrc-radar' },
    ],
    productLinks: [
      { label: 'Furuno 1623 Marine Radar', href: '/products/furuno-1623-marine-radar' },
      { label: 'Furuno 1935 Marine Radar', href: '/products/furuno-1935-marine-radar' },
      { label: 'JRC JMA-7122 Marine Radar', href: '/products/jrc-jma-7122-marine-radar' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'satellite-compass',
    displayName: 'Satellite Compass',
    title: 'Used Marine Satellite Compass | Aarfa Marine',
    metaDescription:
      'Used satellite (GPS) compasses, sensors and displays for ships. Request a quote with your model number.',
    keywords: ['satellite compass', 'GPS compass', 'JRC JLR-31'],
    h1: 'Used Marine Satellite (GPS) Compasses',
    body: 'A satellite compass calculates heading from GNSS signals received at multiple antennas, and feeds radar, AIS, ECDIS and autopilot. We supply sensors, displays and full sets, such as the JRC JLR-31. It needs a clear view of the sky and accurate alignment with the ship’s centreline.',
    faq: {
      question: 'Does it replace a gyro compass?',
      answer: 'It depends on vessel type and rules. Check with class before substituting.',
    },
    relatedLinks: [
      { label: 'Magnetic & Satellite Compass Parts', href: '/parts/magnetic-satellite-compass-parts' },
      { label: 'GPS & DGPS Navigators', href: '/products/navigation/gps' },
      { label: 'GPS vs DGPS Guide', href: '/blog/gps-vs-dgps' },
      { label: 'Gyro Compasses', href: '/products/navigation/gyro-compass' },
    ],
    productLinks: [
      { label: 'Used JRC JLR-31 / NNN-31 GPS Compass', href: '/products/jrc-jlr-31-gps-compass-nnn-31-sensor-unit-used' },
    ],
  },
  {
    mainSlug: 'navigation',
    subSlug: 'vdr-svdr',
    displayName: 'VDR / SVDR',
    title: 'Used VDR & S-VDR Units and Spares | Aarfa Marine',
    metaDescription:
      'Used VDR and S-VDR modules, capsules and spares for ships. Send your system model for availability.',
    keywords: ['VDR spares', 'S-VDR', 'voyage data recorder'],
    h1: 'Voyage Data Recorder (VDR and S-VDR) Spares',
    body: 'A voyage data recorder stores bridge audio, position, radar images and other data for incident investigation. We supply used processor units, interface boxes, microphones and related spares. Capsules, batteries and beacons have expiry dates, and the system needs performance testing by an authorised technician.',
    faq: {
      question: 'Can I install a used capsule?',
      answer: 'Confirm its service status and your maker’s and class requirements first.',
    },
    relatedLinks: [
      { label: 'VDR & S-VDR Spare Parts Hub', href: '/parts/vdr-svdr-spare-parts' },
      { label: 'How to Choose Used VDR / S-VDR', href: '/blog/how-to-choose-used-s-vdr' },
      { label: 'VDR Installation & Service', href: '/services/vdr' },
      { label: 'IMO SOLAS Navigation Requirements', href: '/blog/imo-solas-navigation-requirements' },
    ],
    productLinks: [
      { label: 'Danelec DM-100 VDR/S-VDR', href: '/products/danelec-dm-100-vdr-svdr' },
      { label: 'JRC JCY-1850 VDR', href: '/products/jrc-jcy-1850' },
      { label: 'Netwave NW-6000 VDR/S-VDR', href: '/products/netwave-nw-6000-vdr-svdr' },
    ],
  },

  // ─── COMMUNICATION (9) ─────────────────────────────────────────────
  {
    mainSlug: 'communication',
    subSlug: 'antenna',
    displayName: 'Antenna',
    title: 'Used Marine Communication Antennas | Aarfa Marine',
    metaDescription:
      'Used satcom, NAVTEX & radio antennas from Sailor, JRC and more. 3-mo used / 6-mo new warranty, worldwide dispatch from India. Request a quote.',
    keywords: ['marine antenna', 'Sailor TT-3027C', 'Sat-C antenna'],
    h1: 'Used Marine Communication Antennas',
    body: 'Antennas link shipboard radio and satellite terminals to the outside world. Our range covers Inmarsat-C, VSAT and FleetBroadband, NAVTEX and radio antennas, such as Sailor TT-3027 series units. Match the part number to your terminal before ordering.',
    faq: {
      question: 'Are cables included?',
      answer: 'Only if listed on the quotation.',
    },
    relatedLinks: [
      { label: 'Communication & GMDSS Parts Hub', href: '/parts/marine-communication-gmdss-parts' },
      { label: 'Sailor TT-3027 vs D vs LT Guide', href: '/blog/sailor-tt-3027-vs-tt-3027d-vs-tt-3027lt' },
      { label: 'Inmarsat & SatCom', href: '/products/communication/inmarsat-satcom' },
      { label: 'MF/HF ATU Units', href: '/products/communication/atu' },
    ],
    productLinks: [
      { label: 'Sailor Cobham TT-3027 SSAS', href: '/products/sailor-cobham-tt-3027-ssas' },
      { label: 'Sailor Cobham TT-3027D', href: '/products/sailor-cobham-tt-3027d' },
      { label: 'Sailor Cobham TT-3027LT', href: '/products/saillor-cobham-tt-3027lt' },
    ],
  },
  {
    mainSlug: 'communication',
    subSlug: 'atu',
    displayName: 'ATU',
    title: 'Used MF/HF Antenna Tuning Units (ATU) | Aarfa Marine',
    metaDescription:
      'Used marine ATU units, including Furuno AT-1560-15 & Samyung SAT-100. 3-mo used / 6-mo new warranty, worldwide supply. Request a quote.',
    keywords: ['antenna tuning unit', 'marine ATU', 'Furuno AT-1560-15'],
    h1: 'Marine MF/HF Antenna Tuning Units',
    body: 'An ATU matches the antenna to the MF/HF transceiver so that power transfers efficiently across frequencies. We supply used units such as the Furuno AT-1560-15 and Samyung SAT-100. Send your radio model to confirm the match.',
    faq: {
      question: 'Why is my radio not tuning?',
      answer: 'The cause may be the ATU, cable, earth or antenna, so have it checked first.',
    },
    relatedLinks: [
      { label: 'MF/HF Radio Equipment', href: '/products/communication/mf-hf-radio' },
      { label: 'Communication Antennas', href: '/products/communication/antenna' },
      { label: 'Communication & GMDSS Parts Hub', href: '/parts/marine-communication-gmdss-parts' },
      { label: 'Sailor Marine Spares', href: '/brands/sailor' },
    ],
    productLinks: [
      { label: 'Sailor ATU', href: '/products/sailor-atu' },
      { label: 'Samyung SAT-100', href: '/products/samyung-sat-100' },
    ],
  },
  {
    mainSlug: 'communication',
    subSlug: 'navtex',
    displayName: 'NAVTEX',
    title: 'Used NAVTEX Receivers & Printers | Aarfa Marine',
    metaDescription:
      'Used NAVTEX receivers, antennas & printers: Furuno NX-700A, JRC NCR-333, Samyung SNX-300. 3-mo used / 6-mo new warranty. Request a quote.',
    keywords: ['NAVTEX receiver', 'Furuno NX-700A', 'JRC NCR-333'],
    h1: 'Used NAVTEX Receivers, Antennas and Printers',
    body: 'NAVTEX receives navigational warnings, weather forecasts and safety messages broadcast to ships. We supply receivers, display units, antennas and printers, including the Furuno NX-700A, JRC NCR-333 and Samyung SNX-300.',
    faq: {
      question: 'Is the antenna included?',
      answer: 'It depends on the listing: full set or display only.',
    },
    relatedLinks: [
      { label: 'NAVTEX Receiver Spare Parts Hub', href: '/parts/navtex-receiver-parts' },
      { label: 'Furuno NX-700 vs Samyung SNX-300 vs JRC NCR-333', href: '/blog/used-navtex-receiver-comparison' },
      { label: 'Used NAVTEX Pre-Order Checklist', href: '/blog/used-navtex-what-to-check' },
      { label: 'Communication Antennas', href: '/products/communication/antenna' },
    ],
    productLinks: [
      { label: 'Used Furuno NX-700A Receiver', href: '/products/furuno-nx-700a-nx-700-navtex-receiver-used' },
      { label: 'Used JRC NCR-333 Full Set', href: '/products/jrc-ncr-333-navtex-receiver-naw-333-antenna-full-set-used' },
      { label: 'Used Samyung SNX-300 Full Set', href: '/products/samyung-snx-300-navtex-receiver-san-300-antenna-full-set-used' },
    ],
  },
  {
    mainSlug: 'communication',
    subSlug: 'd-fax',
    displayName: 'D-Fax (Weather Facsimile)',
    title: 'Used Marine Weather Fax Receivers | Aarfa Marine',
    metaDescription:
      'Used marine weather facsimile (D-Fax) receivers and spares from Alang, India. 3-mo used / 6-mo new warranty. Send model number for a quote.',
    keywords: ['marine weather fax', 'weather facsimile receiver'],
    h1: 'Marine Weather Facsimile Receivers',
    body: 'Weather fax receivers print or display meteorological charts broadcast by radio stations. We supply used receivers and spares subject to stock. Check broadcast coverage on your route and paper availability for your model.',
    faq: {
      question: 'Do you supply paper?',
      answer: 'Ask with your model number.',
    },
    relatedLinks: [
      { label: 'NAVTEX Receivers', href: '/products/communication/navtex' },
      { label: 'Communication & GMDSS Parts Hub', href: '/parts/marine-communication-gmdss-parts' },
      { label: 'Navigation Buyer Checklist', href: '/blog/used-marine-navigation-equipment-checklist' },
    ],
  },
  {
    mainSlug: 'communication',
    subSlug: 'vhf-radio',
    displayName: 'VHF Radio',
    title: 'Used Marine VHF Radios | Aarfa Marine',
    metaDescription:
      'Used marine VHF, DSC radios, handsets & GMDSS handhelds for ships. 3-mo used / 6-mo new warranty, worldwide supply. Request a quote.',
    keywords: ['used marine VHF', 'VHF DSC radio', 'GMDSS handheld'],
    h1: 'Used Marine VHF Radios and Handsets',
    body: 'VHF is the main short-range radio for ship-to-ship, ship-to-shore and distress communication. We supply fixed DSC radios, portable GMDSS handhelds, handsets and chargers subject to stock. Battery condition and approval should be checked.',
    faq: {
      question: 'Does a DSC radio need programming?',
      answer: 'Yes, it needs your vessel’s MMSI.',
    },
    relatedLinks: [
      { label: 'MF/HF Radio Equipment', href: '/products/communication/mf-hf-radio' },
      { label: 'Communication & GMDSS Parts Hub', href: '/parts/marine-communication-gmdss-parts' },
      { label: 'EPIRB Supply & Spares', href: '/products/communication/epirb' },
      { label: 'SART Supply for Ships', href: '/products/communication/sart' },
    ],
  },
  {
    mainSlug: 'communication',
    subSlug: 'mf-hf-radio',
    displayName: 'MF/HF Radio',
    title: 'Used MF/HF Marine Radio Equipment | Aarfa Marine',
    metaDescription:
      'Used marine MF/HF transceivers, control units & spares from Furuno, JRC, Sailor and more. 3-mo used / 6-mo new warranty. Request a quote.',
    keywords: ['MF/HF radio', 'marine SSB', 'GMDSS transceiver'],
    h1: 'Used Marine MF/HF Radio Equipment',
    body: 'MF/HF radio provides medium and long-range voice and DSC communication beyond VHF range. We supply transceivers, control heads, power units and handsets subject to stock.',
    faq: {
      question: 'Is the ATU included?',
      answer: 'Only if stated. See our ATU category.',
    },
    relatedLinks: [
      { label: 'MF/HF ATU Units', href: '/products/communication/atu' },
      { label: 'VHF Radios', href: '/products/communication/vhf-radio' },
      { label: 'Communication Antennas', href: '/products/communication/antenna' },
      { label: 'Communication & GMDSS Parts Hub', href: '/parts/marine-communication-gmdss-parts' },
    ],
  },
  {
    mainSlug: 'communication',
    subSlug: 'inmarsat-satcom',
    displayName: 'Inmarsat and SatCom',
    title: 'Used Inmarsat & Marine SatCom Spares | Aarfa Marine',
    metaDescription:
      'Used Inmarsat-C, FleetBroadband and VSAT equipment and spares. Send the model for a compatibility check.',
    keywords: ['Inmarsat C terminal', 'marine VSAT', 'FleetBroadband'],
    h1: 'Used Inmarsat and Marine SatCom Equipment',
    body: 'Satellite terminals carry distress alerts, ship security alerts, messages and data far from shore. We supply terminals, below-deck units and accessories subject to stock. Activation is arranged with a service provider and depends on network support for the model.',
    faq: {
      question: 'Will an old terminal still activate?',
      answer: 'Check with your airtime provider before buying.',
    },
    relatedLinks: [
      { label: 'Sailor TT-3027 vs D vs LT Guide', href: '/blog/sailor-tt-3027-vs-tt-3027d-vs-tt-3027lt' },
      { label: 'Communication Antennas', href: '/products/communication/antenna' },
      { label: 'Communication & GMDSS Parts Hub', href: '/parts/marine-communication-gmdss-parts' },
      { label: 'Sailor Marine Spares', href: '/brands/sailor' },
    ],
    productLinks: [
      { label: 'Sailor Cobham TT-3027 SSAS', href: '/products/sailor-cobham-tt-3027-ssas' },
      { label: 'Sailor Sat-C 3000', href: '/products/sailor-sat-c-3000' },
    ],
  },
  {
    mainSlug: 'communication',
    subSlug: 'epirb',
    displayName: 'EPIRB',
    title: 'Marine EPIRB Supply & Spares | Aarfa Marine',
    metaDescription:
      'Marine EPIRBs, brackets and accessories. Ask about battery and release unit expiry dates before ordering.',
    keywords: ['marine EPIRB', 'EPIRB bracket', 'hydrostatic release'],
    h1: 'Marine EPIRBs and Accessories',
    body: 'An EPIRB sends a distress signal and identity to search and rescue services by satellite. We supply units, brackets and accessories subject to stock. Every unit must be registered or reprogrammed for your vessel, tested, and within battery and release-unit expiry.',
    faq: {
      question: 'Can I use a second-hand EPIRB as it is?',
      answer: 'No. Have it reprogrammed, registered and tested by an approved station.',
    },
    relatedLinks: [
      { label: 'SART Supply for Ships', href: '/products/communication/sart' },
      { label: 'VHF Radios', href: '/products/communication/vhf-radio' },
      { label: 'Communication & GMDSS Parts Hub', href: '/parts/marine-communication-gmdss-parts' },
      { label: 'IMO SOLAS Navigation Requirements', href: '/blog/imo-solas-navigation-requirements' },
    ],
  },
  {
    mainSlug: 'communication',
    subSlug: 'sart',
    displayName: 'SART',
    title: 'Marine SART Supply for Ships | Aarfa Marine',
    metaDescription:
      'Radar SART & AIS-SART units and brackets for ships. Check battery expiry, 3-mo used / 6-mo new warranty. Request a quote from India.',
    keywords: ['radar SART', 'AIS SART', 'search and rescue transponder'],
    h1: 'Search and Rescue Transponders (SART)',
    body: 'A SART helps rescuers locate a survival craft. A radar SART shows on X-band radar, while an AIS-SART reports position to AIS receivers. We supply units and brackets subject to stock. Confirm battery expiry and approval before purchase.',
    faq: {
      question: 'Radar SART or AIS-SART?',
      answer: 'Both are recognised types. Choose according to your vessel’s requirements.',
    },
    relatedLinks: [
      { label: 'EPIRB Supply & Spares', href: '/products/communication/epirb' },
      { label: 'Class A AIS', href: '/products/navigation/ais' },
      { label: 'Marine Radar', href: '/products/navigation/marine-radar' },
      { label: 'Communication & GMDSS Parts Hub', href: '/parts/marine-communication-gmdss-parts' },
    ],
  },
]

export function getCategorySeoEntry(mainSlug: string, subSlug: string): CategorySeoEntry | undefined {
  const m = String(mainSlug || '').trim().toLowerCase()
  const s = String(subSlug || '').trim().toLowerCase()
  return CATEGORY_SEO_CONTENT.find((entry) => entry.mainSlug === m && entry.subSlug === s)
}

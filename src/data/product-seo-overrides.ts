import type { FAQItem } from '@/lib/catalog-seo'
import { toSlug } from '@/lib/site-config'

export interface ProductSEOOverride {
  seoTitle: string
  metaDescription: string
  h1: string
  introParagraphs: string[]
  specRows: Array<[string, string]>
  faqs: FAQItem[]
}

export const PRODUCT_SEO_OVERRIDES: Record<string, ProductSEOOverride> = {
  'jrc-jlr-31-gps-compass-nnn-31-sensor-unit-used': {
    seoTitle: 'Used JRC JLR-31 GPS Compass Full Set (NNN-31) | Aarfa Marine',
    metaDescription:
      'Used JRC JLR-31 GPS compass full set with NNN-31 sensor unit. Heading, position and ship-motion data. Worldwide supply. Get a quote.',
    h1: 'Used JRC JLR-31 GPS Compass Full Set (NNN-31)',
    introParagraphs: [
      'The JRC JLR-31 GPS compass, also known as a 3D dynamic sensor, provides heading, position, SOG, COG, rate of turn, roll, pitch and heave to equipment such as radar, ECDIS, AIS and autopilot. This used full set includes the NNN-31 sensor unit and NWZ-4701 display.',
      'Supplied by Aarfa Marine from Bhavnagar / Alang, Gujarat, India for ship repair, navigation system replacement, and shipboard spare needs, subject to system compatibility confirmation on quotation.',
    ],
    specRows: [
      ['Brand', 'JRC'],
      ['Model', 'JLR-31 (NNN-31 Sensor Unit / NWZ-4701 Display)'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide'],
      ['Navigation Outputs', 'Heading, Position, SOG, COG, ROT, Roll, Pitch, Heave'],
      ['Compatibility', 'Radar, ECDIS, AIS, Autopilot, GPS Plotter (subject to system interface confirmation)'],
    ],
    faqs: [
      {
        question: 'How can I confirm compatibility of this JRC JLR-31 / NNN-31 GPS compass with my bridge?',
        answer:
          'It provides heading, position, SOG, COG, rate of turn, roll, pitch, and heave to compatible Radar, ECDIS, AIS, and Autopilot systems. Share your existing unit nameplate and interface setup when requesting a quote so our team can confirm compatibility.',
      },
      {
        question: 'What is included with this JRC JLR-31 / NNN-31 listing?',
        answer:
          'This used full set listing includes the NNN-31 sensor unit and NWZ-4701 display. Exact cabling, brackets, and accessories are confirmed in writing on your quotation prior to dispatch.',
      },
      {
        question: 'Do you ship the JRC JLR-31 GPS compass worldwide?',
        answer:
          'Yes. Aarfa Marine dispatches worldwide from Bhavnagar / Alang, India. Request a quote or message us on WhatsApp (+91 9081811248) with your destination port for stock, photos, and freight timing.',
      },
    ],
  },
  'ftgmdc-ft-8800-class-a-ais-display-control-unit-used': {
    seoTitle: 'Used FT-8800 Class A AIS Display Control Unit | Aarfa Marine',
    metaDescription:
      'Used FT-8800 Class A AIS display control unit (display only) for replacement and spares. Shipped worldwide from Alang. Get a quote.',
    h1: 'Used FTGMDC FT-8800 Class A AIS Display Control Unit',
    introParagraphs: [
      'This is the display and control unit for the FT-8800 Class A AIS, supplied as a display only. It presents AIS target and navigation data on a 6-inch high-brightness screen.',
      'The transceiver, antennas and accessories of the full system are not part of this listing, so please verify compatibility with your existing FT-8800 installation before ordering.',
    ],
    specRows: [
      ['Brand', 'FTGMDC'],
      ['Model', 'FT-8800 Class-A AIS Display Control Unit'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide'],
      ['Display Size', '6-inch high-brightness marine screen'],
    ],
    faqs: [
      {
        question: 'How do I verify compatibility with my existing FT-8800 AIS installation?',
        answer:
          'Share photos or model details of your fitted FT-8800 transceiver unit when submitting your inquiry so we can confirm match and pinout compatibility before dispatch.',
      },
      {
        question: 'What is included with this FT-8800 listing?',
        answer:
          'This listing covers the FT-8800 Class A AIS display control unit only. Transceiver unit, VHF antenna, GPS antenna, and connection accessories are excluded unless quoted separately.',
      },
      {
        question: 'Do you offer worldwide shipping for the FT-8800 display unit?',
        answer:
          'Yes. Aarfa Marine ships worldwide from Bhavnagar / Alang, India. Contact our sales team with your port or shipping address for pricing and dispatch timelines.',
      },
    ],
  },
  'jrc-jlr-7700-mkii-dgps-navigator-used': {
    seoTitle: 'Used JRC JLR-7700 MKII DGPS Navigator | Aarfa Marine',
    metaDescription:
      'Used JRC JLR-7700 MKII DGPS navigator with 3-month warranty. Worldwide supply from Alang, India. Confirm included units & request a quote.',
    h1: 'Used JRC JLR-7700 MKII DGPS Navigator',
    introParagraphs: [
      'Aarfa Marine supplies the used JRC JLR-7700 MKII marine GPS / DGPS navigator for replacement, repair, and spare requirements on commercial vessels. Share your existing unit nameplate and antenna details so we can confirm compatibility and exact set contents before dispatch.',
      'Sourced from Alang Shipyard near Bhavnagar, Gujarat, India. Used units carry a 3-month warranty (6 months on new equipment), with physical photos, condition notes, and included accessories confirmed in writing on your quotation.',
    ],
    specRows: [
      ['Brand', 'JRC'],
      ['Model', 'JLR-7700 MKII DGPS Navigator'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'Does this JRC JLR-7700 MKII listing include the antenna and cables?',
        answer:
          'Exact included items (display, sensor/antenna, cables, brackets) depend on the unit in stock and are itemized in writing on your quotation before payment.',
      },
      {
        question: 'What warranty applies to this used JRC JLR-7700 MKII?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty. Condition notes and inspection photos are shared on quotation.',
      },
      {
        question: 'Do you deliver to Indian ports and worldwide?',
        answer:
          'Yes. Aarfa Marine serves Indian ports (including Kandla, Hazira, Mundra, Mumbai, and more) and dispatches worldwide from Bhavnagar, Gujarat.',
      },
    ],
  },
  'furuno-nx-700a-nx-700-navtex-receiver-used': {
    seoTitle: 'Used Furuno NX-700 NAVTEX Receiver (NX-700A) | Aarfa Marine',
    metaDescription:
      'Used Furuno NX-700 / NX-700A NAVTEX receiver (thermal printer UTP-58E-FU). 3-month warranty, real photos & worldwide supply from India. Get price & stock.',
    h1: 'Used Furuno NX-700 / NX-700A NAVTEX Receiver',
    introParagraphs: [
      'The Furuno NX-700 (NX-700A) is a commercial GMDSS NAVTEX receiver featuring a built-in thermal printer (UTP-58E-FU). Supplied used for vessel replacement and bridge spare needs, with production year, printer condition, and included antenna/cables confirmed on your written quotation.',
      'Available from Aarfa Marine in Bhavnagar near Alang Shipyard, India with a 3-month warranty on used equipment (6 months on new equipment) and worldwide shipping.',
    ],
    specRows: [
      ['Brand', 'Furuno'],
      ['Model', 'NX-700 / NX-700A NAVTEX Receiver'],
      ['Output', 'Built-in thermal printer (UTP-58E-FU) + display'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'Is the Furuno NX-700 / NX-700A supplied with the NAVTEX antenna or as receiver only?',
        answer:
          'Scope varies by stocked unit. Ask for a quote and we will confirm in writing whether the listing is receiver only or includes the antenna and cables, plus the unit year.',
      },
      {
        question: 'What should I check before ordering a used Furuno NX-700 / NX-700A?',
        answer:
          'Confirm whether you need the full set (with antenna and cable), receiver unit only, or just the UTP-58E-FU thermal printer module. Share a photo of your existing unit nameplate so we confirm the exact variant, production year, and printer condition on your quotation.',
      },
      {
        question: 'Can I buy just the NX-700A thermal printer module?',
        answer:
          'Yes, subject to stock. We also list the Furuno NX-700A thermal printer module (UTP-58E-FU) separately.',
      },
      {
        question: 'What warranty is offered on used Furuno NX-700 / NX-700A units?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
  },
  'furuno-nx-700a-thermal-printer-used': {
    seoTitle: 'Used Furuno NX-700A Thermal Printer | Aarfa Marine',
    metaDescription:
      'Used Furuno NX-700A thermal printer module (UTP-58E-FU) for NAVTEX receivers. 3-month used warranty, worldwide supply. Request a quote.',
    h1: 'Used Furuno NX-700A Thermal Printer Module (UTP-58E-FU)',
    introParagraphs: [
      'Replacement thermal printer module (UTP-58E-FU) for the Furuno NX-700A NAVTEX receiver. Ideal when your existing NX-700A receives broadcasts normally but needs a replacement printing assembly.',
      'Supplied used from Alang Shipyard near Bhavnagar, India with a 3-month warranty on used equipment and written photos/condition notes confirmed on quotation.',
    ],
    specRows: [
      ['Brand', 'Furuno'],
      ['Model / Part', 'NX-700A Thermal Printer (UTP-58E-FU)'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'Does this printer module fit any Furuno NX-700A NAVTEX receiver?',
        answer:
          'Send a photo of your existing NX-700A nameplate and printer connector so we can confirm compatibility before dispatch.',
      },
      {
        question: 'Is this the complete NAVTEX receiver or only the thermal printer?',
        answer:
          'This listing covers the UTP-58E-FU thermal printer module only. Complete NX-700A receivers are listed separately.',
      },
      {
        question: 'What warranty applies to this used printer module?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
  },
  'jrc-ncr-333-navtex-receiver-naw-333-antenna-full-set-used': {
    seoTitle: 'Used JRC NCR-333 NAVTEX Receiver + NAW-333 | Aarfa Marine',
    metaDescription:
      'Used JRC NCR-333 NAVTEX receiver full set with NAW-333 active antenna & 5.7" LCD. 3-month warranty, real photos & worldwide supply. Get price & stock.',
    h1: 'Used JRC NCR-333 NAVTEX Receiver with NAW-333 Antenna (Full Set)',
    introParagraphs: [
      'The JRC NCR-333 NAVTEX receiver is a paperless 5.7-inch LCD marine unit paired with the NAW-333 active NAVTEX antenna. This full set listing suits vessels needing both the bridge display unit and matching mast antenna.',
      'Supplied used from Alang Shipyard, Bhavnagar, India with a 3-month warranty on used equipment (6 months new). Exact cable lengths, brackets, and real unit photos are confirmed on your written quotation.',
    ],
    specRows: [
      ['Brand', 'JRC'],
      ['Model', 'NCR-333 NAVTEX Receiver + NAW-333 Active Antenna'],
      ['Display', 'Paperless 5.7-inch LCD message display'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'Is the NAW-333 active antenna included in this listing?',
        answer:
          'Yes, this full set pairs the NCR-333 display unit with the NAW-333 antenna. Coaxial cable and mounting brackets are confirmed in writing on your quotation.',
      },
      {
        question: 'What should I check before ordering a used JRC NCR-333 NAVTEX receiver?',
        answer:
          'Verify whether you need the full set (NCR-333 display plus NAW-333 active antenna) or the display unit only. Share a nameplate photo of your existing setup so we confirm connectors, DC supply, and coaxial cable scope in writing on your quotation.',
      },
      {
        question: 'Can I order the NCR-333 display unit only?',
        answer:
          'Yes. We list the JRC NCR-333 display unit separately if your existing NAW-333 antenna and cable are still healthy.',
      },
      {
        question: 'What warranty is included?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
  },
  'jrc-ncr-333-navtex-receiver-display-unit': {
    seoTitle: 'Used JRC NCR-333 NAVTEX Display Only | Aarfa Marine',
    metaDescription:
      'Used JRC NCR-333 NAVTEX display unit only (NAW-333 antenna excluded). 3-month warranty, worldwide dispatch from India. Request a quote.',
    h1: 'Used JRC NCR-333 NAVTEX Receiver (Display Unit Only)',
    introParagraphs: [
      'This listing covers the used JRC NCR-333 paperless 5.7-inch LCD NAVTEX display unit only—ideal for replacing a damaged display when your existing NAW-333 antenna and cabling are still serviceable.',
      'The NAW-333 active antenna and coaxial cable are not included unless quoted separately. Supplied with a 3-month warranty on used equipment from Bhavnagar, Gujarat, India.',
    ],
    specRows: [
      ['Brand', 'JRC'],
      ['Model', 'NCR-333 NAVTEX Display Unit Only'],
      ['Scope', 'Display unit only (NAW-333 antenna excluded)'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'Is the JRC NAW-333 antenna included with this display-only unit?',
        answer:
          'No. This listing is the NCR-333 display unit only. If you need both display and antenna, request our JRC NCR-333 + NAW-333 full set listing.',
      },
      {
        question: 'How do I confirm compatibility with my existing NCR-333 setup?',
        answer:
          'Share a nameplate photo of your fitted NCR-333 unit and antenna connector so our team can verify the match before dispatch.',
      },
      {
        question: 'What warranty applies?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
  },
  'used-furuno-gp-150-gps-navigator-complete-set': {
    seoTitle: 'Used Furuno GP-150 GPS Complete Set | Aarfa Marine',
    metaDescription:
      'Used Furuno GP-150 GPS navigator complete set with antenna. 3-month warranty, worldwide supply from Alang, India. Request a quote.',
    h1: 'Used Furuno GP-150 GPS Navigator (Complete Set)',
    introParagraphs: [
      'Complete used Furuno GP-150 marine GPS navigator set (display unit with GPS antenna) for replacement and spare requirements on commercial vessels. Confirm exact cable lengths, mounting bracket, and rear interface connectors on your written quotation.',
      'Sourced from Alang Shipyard near Bhavnagar, Gujarat, India. Includes a 3-month warranty on used equipment (6 months on new equipment) with worldwide shipping.',
    ],
    specRows: [
      ['Brand', 'Furuno'],
      ['Model', 'GP-150 GPS Navigator (Complete Set)'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'What is confirmed with the Furuno GP-150 complete set?',
        answer:
          'This listing covers the GP-150 display unit and GPS antenna. Exact cabling, brackets, and real unit photos are confirmed in writing on your quotation.',
      },
      {
        question: 'Can I confirm NMEA interface compatibility with my bridge?',
        answer:
          'Yes. Share your existing GPS model and connected equipment (radar, ECDIS, AIS, autopilot) when requesting a quote.',
      },
      {
        question: 'What warranty applies to this used GP-150 set?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
  },
  'used-furuno-gp-170-gps-navigator-complete-set': {
    seoTitle: 'Used Furuno GP-170 GPS Complete Set | Aarfa Marine',
    metaDescription:
      'Used Furuno GP-170 GPS navigator complete set with antenna. 3-month warranty, worldwide supply from Alang, India. Request a quote.',
    h1: 'Used Furuno GP-170 GPS Navigator (Complete Set)',
    introParagraphs: [
      'Complete used Furuno GP-170 marine GPS navigator set (display unit with GPS antenna) for commercial vessel replacement and spare use. Send your existing nameplate photo and port ETA so our team can confirm stock, photos, and exact set contents.',
      'Supplied from Bhavnagar near Alang Shipyard, Gujarat, India with a 3-month warranty on used equipment (6 months on new equipment) and worldwide dispatch.',
    ],
    specRows: [
      ['Brand', 'Furuno'],
      ['Model', 'GP-170 GPS Navigator (Complete Set)'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'What is included with the Furuno GP-170 complete set?',
        answer:
          'Display unit with GPS antenna; exact cables, brackets, and accessories are itemized in writing on your quotation before payment.',
      },
      {
        question: 'Do you ship the GP-170 worldwide and to Indian ports?',
        answer:
          'Yes. Aarfa Marine supplies Indian ports and ships worldwide from Bhavnagar, Gujarat, India.',
      },
      {
        question: 'What warranty is included?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
  },
  'samyung-snx-300-navtex-receiver-san-300-antenna-full-set-used': {
    seoTitle: 'Used Samyung SNX-300 + SAN-300 Set | Aarfa Marine',
    metaDescription:
      'Used Samyung SNX-300 NAVTEX receiver with SAN-300 active antenna full set. 3-month warranty, worldwide supply. Request a quote.',
    h1: 'Used Samyung SNX-300 NAVTEX Receiver with SAN-300 Antenna (Full Set)',
    introParagraphs: [
      'The Samyung SNX-300 is a paperless LCD marine NAVTEX receiver paired with the SAN-300 active antenna. Suitable for commercial vessel replacement when both display and mast antenna are required.',
      'Supplied used from Alang Shipyard near Bhavnagar, Gujarat, India with a 3-month warranty on used equipment (6 months new). Real unit photos and cable details are confirmed on quotation.',
    ],
    specRows: [
      ['Brand', 'Samyung'],
      ['Model', 'SNX-300 Receiver + SAN-300 Active Antenna'],
      ['Output', 'Paperless LCD message display'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'Is the SAN-300 active antenna included in this listing?',
        answer:
          'Yes, this full set pairs the SNX-300 display with the SAN-300 antenna. Confirm cable lengths and brackets on your written quotation.',
      },
      {
        question: 'Can I buy the Samyung SNX-300 display unit only?',
        answer:
          'Yes. A display-unit-only listing is available separately if your SAN-300 antenna is already installed and working.',
      },
      {
        question: 'What warranty is included?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
  },
  'samyung-snx-300-navtex-receiver-display-unit-only-used': {
    seoTitle: 'Used Samyung SNX-300 NAVTEX Display Unit | Aarfa Marine',
    metaDescription:
      'Used SNX-300 NAVTEX display unit only (antenna excluded). 3-month warranty, real photos & worldwide supply from India. Request a quote.',
    h1: 'Used Samyung SNX-300 NAVTEX Receiver (Display Unit Only)',
    introParagraphs: [
      'This listing covers the used Samyung SNX-300 paperless LCD NAVTEX display unit only—ideal for replacing a faulty display when your fitted SAN-300 antenna and cable are healthy.',
      'The SAN-300 antenna and coaxial cable are not included unless quoted separately. Includes a 3-month warranty on used equipment from Bhavnagar, Gujarat, India.',
    ],
    specRows: [
      ['Brand', 'Samyung'],
      ['Model', 'SNX-300 NAVTEX Display Unit Only'],
      ['Scope', 'Display unit only (SAN-300 antenna excluded)'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'Is the SAN-300 antenna included with this display-only SNX-300?',
        answer:
          'No. This listing is the display unit only. Choose our SNX-300 + SAN-300 full set listing if you need the antenna as well.',
      },
      {
        question: 'How do I confirm compatibility before ordering?',
        answer:
          'Send a nameplate photo of your existing SNX-300 unit and rear connectors when requesting a quote.',
      },
      {
        question: 'What warranty applies?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
  },
  'furuno-1623-marine-radar': {
    seoTitle: 'Used Furuno 1623 Marine Radar & Spares | Aarfa Marine',
    metaDescription:
      'Used Furuno 1623 marine radar and spares. 3-month used warranty. Confirm display, scanner or parts needed on quotation. Request a quote.',
    h1: 'Used Furuno 1623 Marine Radar',
    introParagraphs: [
      'Used Furuno 1623 marine radar and spares. Tell us whether you need the display, scanner or another part. We confirm what is included, its condition and the warranty on your quotation.',
      'Supplied by Aarfa Marine from Bhavnagar near Alang Shipyard, Gujarat, India with a 3-month warranty on used equipment (6 months on new equipment) and worldwide dispatch.',
    ],
    specRows: [
      ['Brand', 'Furuno'],
      ['Model', '1623 Marine Radar'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'Can I request the Furuno 1623 display, scanner, or individual spares?',
        answer:
          'Yes, subject to current stock. Tell us whether you need the display unit, scanner, cable, or another spare part when requesting a quote.',
      },
      {
        question: 'How are condition and included items confirmed?',
        answer:
          'We confirm what is included, condition notes, real unit photos, and warranty terms in writing on your quotation before payment.',
      },
      {
        question: 'What warranty applies to a used Furuno 1623?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
    ],
  },
  'sailor-cobham-tt-3027-ssas': {
    seoTitle: 'Used Sailor Cobham TT-3027 SSAS | Aarfa Marine',
    metaDescription:
      'Used Sailor Cobham TT-3027 SSAS / mini-C satellite terminal unit. 3-month warranty, worldwide supply from Alang, India. Get a quote.',
    h1: 'Used Sailor Cobham TT-3027 SSAS Terminal',
    introParagraphs: [
      'Aarfa Marine supplies the used Sailor Cobham TT-3027 SSAS unit for shipboard replacement and spare requirements. Share your existing terminal nameplate and system details so we can confirm the exact variant, contents, and compatibility before quoting.',
      'Sourced from Alang Shipyard near Bhavnagar, Gujarat, India. Includes a 3-month warranty on used equipment (6 months on new equipment), with real photos and written condition notes confirmed on quotation.',
    ],
    specRows: [
      ['Brand', 'Sailor / Cobham'],
      ['Model', 'TT-3027 SSAS'],
      ['Condition', 'Used / Reconditioned'],
      ['Warranty', '3 months (used) / 6 months (new)'],
      ['Supply', 'Worldwide (Bhavnagar / Alang, Gujarat, India)'],
      ['Pricing', 'Price on request (submit Request Quote form)'],
    ],
    faqs: [
      {
        question: 'How do I verify the exact TT-3027 variant before ordering?',
        answer:
          'Share a clear photo of your existing unit nameplate and connectors (e.g. TT-3027, TT-3027D, or TT-3027LT) so we confirm the exact match before dispatch.',
      },
      {
        question: 'What warranty applies to this used Sailor Cobham TT-3027?',
        answer:
          'Used equipment carries a 3-month warranty and new equipment carries a 6-month warranty.',
      },
      {
        question: 'Do you ship worldwide from India?',
        answer:
          'Yes. Aarfa Marine dispatches worldwide and across Indian ports from Bhavnagar, Gujarat.',
      },
    ],
  },
}

export function getProductSEOOverride(product: any): ProductSEOOverride | null {
  if (!product) return null
  const rawSlug = String(product.slug || '').trim()
  const normalizedSlug = rawSlug ? toSlug(rawSlug) : ''
  if (rawSlug && PRODUCT_SEO_OVERRIDES[rawSlug]) {
    return PRODUCT_SEO_OVERRIDES[rawSlug]
  }
  if (normalizedSlug && PRODUCT_SEO_OVERRIDES[normalizedSlug]) {
    return PRODUCT_SEO_OVERRIDES[normalizedSlug]
  }
  return null
}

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
      ['Included items', 'Full set with NNN-31 sensor unit and NWZ-4701 display (confirm cables on quotation)'],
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
      ['Included items', 'Display control unit only (transceiver, VHF/GPS antennas and cables excluded)'],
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

import type { FAQItem } from '@/lib/catalog-seo'

export interface ProductSEOOverride {
  seoTitle: string
  metaDescription: string
  h1: string
  introParagraphs: string[]
  specRows: Array<[string, string]>
  faqs: FAQItem[]
}

export const PRODUCT_SEO_OVERRIDES: Record<string, ProductSEOOverride> = {
  'JRC-JLR-31-GPS-COMPASS-NNN-31-SENSOR-UNIT-USED': {
    seoTitle: 'JRC JLR-31 GPS Compass (NNN-31) | Aarfa Marine',
    metaDescription:
      'Used JRC JLR-31 GPS Satellite Compass set with NNN-31 sensor unit & NWZ-4701 display at Aarfa Marine, Bhavnagar. Outputs heading, SOG, COG. Request quote.',
    h1: 'JRC JLR-31 GPS Compass with NNN-31 Sensor Unit',
    introParagraphs: [
      'The JRC JLR-31 is a marine GPS satellite compass full set supplied with the JRC NNN-31 sensor unit and NWZ-4701 display. Designed as a 3D dynamic sensor system for commercial vessels, it provides heading, position, speed over ground (SOG), course over ground (COG), rate of turn (ROT), roll, pitch, and heave data.',
      'This used JRC JLR-31 and NNN-31 system is available from Aarfa Marine in Bhavnagar, Gujarat, India (sourced from Alang shipyard) for ship repair, vessel refit, navigation system replacement, and shipboard spares. It supports navigation data output to compatible Radar, ECDIS, AIS, Autopilot, and GPS Plotter systems.',
    ],
    specRows: [
      ['Brand', 'JRC'],
      ['Model', 'JRC JLR-31'],
      ['Sensor Unit', 'NNN-31 GPS Compass Sensor Unit'],
      ['Display Unit', 'NWZ-4701 Display'],
      ['System Type', 'GPS Compass / 3D Dynamic Sensor System'],
      ['Navigation Outputs', 'Heading, Position, SOG, COG, ROT, Roll, Pitch, Heave'],
      ['Compatible Shipboard Systems', 'Radar, ECDIS, AIS, Autopilot, GPS Plotter'],
      ['Condition', 'Used'],
      ['Availability', 'In Stock'],
      ['Supplier Location', 'Bhavnagar, Gujarat, India (Alang shipyard sourcing)'],
      ['Testing & Warranty Terms', 'Confirmed on quotation'],
    ],
    faqs: [
      {
        question: 'What is included in this JRC JLR-31 / NNN-31 listing?',
        answer:
          'This listing is for the used JRC JLR-31 GPS compass full set including the NNN-31 sensor unit and NWZ-4701 display. Request a quote to confirm exact cabling and included accessories.',
      },
      {
        question: 'What navigation data does the JRC JLR-31 with NNN-31 provide?',
        answer:
          'The JRC JLR-31 system provides heading, position, speed over ground (SOG), course over ground (COG), rate of turn (ROT), roll, pitch, and heave information.',
      },
      {
        question: 'Which bridge equipment can connect to the JRC JLR-31?',
        answer:
          'It can supply navigation data to compatible marine equipment including Radar, ECDIS, AIS, Autopilot, and GPS Plotter systems.',
      },
      {
        question: 'How can I verify unit condition and request a quote for the JRC NNN-31?',
        answer:
          'Use the Request Quote button, WhatsApp, or email sales@aarfamarine.com to confirm current stock status, inspection details, shipping terms, and pricing.',
      },
    ],
  },
  'FTGMDC-FT-8800-CLASS-A-AIS-DISPLAY-CONTROL-UNIT-USED': {
    seoTitle: 'FTGMDC FT-8800 Class-A AIS Display | Aarfa Marine',
    metaDescription:
      'Used FTGMDC FT-8800 Class-A AIS display control unit (display only, 6-inch screen) from Aarfa Marine, Bhavnagar. Request a quote for availability and pricing.',
    h1: 'FTGMDC FT-8800 Class-A AIS Display Control Unit',
    introParagraphs: [
      'The FTGMDC FT-8800 Class-A AIS Display Control Unit is a 6-inch high-brightness marine AIS display and control component used to show ship dynamic, static, and voyage data. This listing is for the display control unit only and does not include the transceiver unit, VHF antenna, or GPS antenna.',
      'Available in used condition from Aarfa Marine in Bhavnagar, Gujarat, India for AIS maintenance, replacement, and vessel refit requirements. Buyers should confirm compatibility with their existing FT-8800 transceiver system before ordering.',
    ],
    specRows: [
      ['Brand / Series', 'FTGMDC'],
      ['Model', 'FT-8800 Class-A AIS Display Control Unit'],
      ['Scope of Supply', 'Display Control Unit Only (no transceiver or antennas)'],
      ['Screen Size', '6-inch high-brightness display'],
      ['Condition', 'Used'],
      ['Availability', 'In Stock'],
      ['Supplier Location', 'Bhavnagar, Gujarat, India (Alang shipyard sourcing)'],
      ['Testing & Warranty Terms', 'Confirmed on quotation'],
    ],
    faqs: [
      {
        question: 'Does this FTGMDC FT-8800 listing include a complete AIS system?',
        answer:
          'No. This item is the FT-8800 Class-A AIS display control unit only and does not include the transceiver unit, VHF antenna, or GPS antenna.',
      },
      {
        question: 'How do I confirm compatibility with my existing FT-8800 installation?',
        answer:
          'Send photos or model details of your existing FT-8800 transceiver when requesting a quote so our team can verify compatibility prior to dispatch.',
      },
    ],
  },
}

export function getProductSEOOverride(product: any): ProductSEOOverride | null {
  if (!product) return null
  const slug = String(product.slug || '').trim()
  if (slug && PRODUCT_SEO_OVERRIDES[slug]) {
    return PRODUCT_SEO_OVERRIDES[slug]
  }
  return null
}

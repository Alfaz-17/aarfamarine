import React from 'react'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import { PortPageView, type PortPageContent } from '@/components/ports/port-page-view'

const SIKKA_CONTENT: PortPageContent = {
  slug: 'marine-navcom-supplier-sikka',
  portName: 'Sikka Port',
  regionLabel: 'Jamnagar · Southern Gulf of Kutch, Gujarat',
  seoTitle: 'Marine Navcom Supplier in Sikka',
  seoDescription:
    'Marine navcom supplier in Sikka (Jamnagar, Gulf of Kutch): navigation & GMDSS communication spares, 3-mo used / 6-mo new warranty. Request quote.',
  heroTitle: 'Marine Navcom Supplier in Sikka',
  heroSubtitle:
    'Navigation and GMDSS communication (NavCom) equipment, displays, and spare parts for tanker, SBM, and commercial vessel calls at Sikka, Jamnagar.',
  heroImage: '/images/marine-radio.jpg',
  overviewHeading: 'Navigation & GMDSS Communication Spares for Sikka Port Calls',
  overviewParagraphs: [
    'Need a marine navcom supplier in Sikka? Located on the southern shore of the Gulf of Kutch near Jamnagar, Sikka handles tankers, SBM/offshore terminal traffic, bulk, and coastal commercial vessels where reliable bridge navigation and GMDSS communication are essential before clearance.',
    'Operating from Bhavnagar beside Alang Shipbreaking Yard, Aarfa Marine handles enquiries for used, reconditioned, and new NavCom units and sub-assemblies—helping vessel superintendents, owners, and ship agents source hard-to-find OEM displays, antennas, transceivers, and spare modules.',
    'Every quotation states exact physical condition, real unit photographs, included vs excluded items, and written warranty coverage: 3 months warranty on used equipment and 6 months warranty on new equipment.',
  ],
  equipmentHeading: 'NavCom Systems Commonly Enquired for Sikka Vessels',
  equipmentItems: [
    'COM — GMDSS & SatCom units: Sailor Cobham TT-3027, TT-3027D, TT-3027LT, Sat-C 3000, Sailor ATU, Furuno AT-1560-15, VHF radios & bridge printers.',
    'COM — NAVTEX receivers, display-only replacements, active antennas & printer spares (Furuno NX-700A / UTP-58E-FU, JRC NCR-333 / NAW-333, Samyung SNX-300 / SAN-300).',
    'NAV — Class A AIS transponders, MKD display panels & junction boxes (Koden KAT-100 / JB-16, NSR NSI-1000, FTGMDC FT-8800, McMurdo SmartFind M5).',
    'NAV — Radar displays/magnetrons (Furuno, JRC, Kelvin Hughes), GPS/DGPS navigators (GP-90/150/170, JLR-7700 MKII), gyro repeaters, echo sounders & speed logs.',
  ],
  coordinationHeading: 'Sikka Dispatch, Agent Gate-Pass & Quotation Process',
  coordinationParagraphs: [
    'For Sikka anchorage, jetty, or SBM-related inquiries, share your local ship agent contact early alongside your required model code. Because Sikka terminal security and boat/launch transfers depend on operator rules and weather windows, courier or road dispatch timing from Bhavnagar to Jamnagar/Sikka is confirmed honestly in writing on each quotation rather than guessed in advance.',
    'If you are replacing a single sub-assembly—such as a NAVTEX display panel, thermal printer module, AIS MKD, or Sailor dome/variant—a sharp nameplate photo ensures we match exact suffix letters before shipping.',
  ],
  inquiryChecklist: [
    'Brand, full model code (include suffix e.g. D / LT / A) & OEM part number',
    'Nameplate & rear plug photo (essential for GMDSS / AIS / repeater spares)',
    'Quantity and exact scope (complete kit vs display / antenna / PCB only)',
    'Vessel name, Sikka berth/anchorage/SBM, local agent contact & ETA',
  ],
  faqs: [
    {
      question: 'Do you supply marine NavCom equipment and spares to Sikka / Jamnagar?',
      answer:
        'Yes. From Bhavnagar near Alang Shipyard, Aarfa Marine handles navigation and communication (NavCom) equipment enquiries and coordination for vessels, managers, and ship agents at Sikka Port.',
    },
    {
      question: 'What warranty do you provide on used and new NavCom equipment?',
      answer:
        'Aarfa Marine provides 3 months warranty on used equipment and 6 months warranty on new equipment. Real photos and written condition notes are confirmed on your quotation prior to order.',
    },
    {
      question: 'Are delivery times to Sikka fixed?',
      answer:
        'No fixed transit time is promised without checking stock readiness, shipment dimensions, road/courier schedules between Bhavnagar and Jamnagar/Sikka, and terminal or agent gate-pass procedures. Share your ETA for a realistic written quote.',
    },
    {
      question: 'Can I verify whether a listing is display-only or a full NavCom set?',
      answer:
        'Yes. Every formal quotation clearly states whether antennas, coaxial cables, junction boxes, or mounting brackets are included or excluded.',
    },
  ],
  relatedLinks: [
    { label: 'Marine Navcom Supplier in Kandla', href: '/marine-electronics-kandla' },
    { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
    { label: 'Communication & GMDSS Parts', href: '/parts/marine-communication-gmdss-parts' },
    { label: 'Sailor TT-3027 vs D vs LT Guide', href: '/blog/sailor-tt-3027-vs-tt-3027d-vs-tt-3027lt' },
    { label: 'NAVTEX Receiver Spare Parts', href: '/parts/navtex-receiver-parts' },
    { label: 'Browse All Communication Equipment', href: '/products/communication' },
    { label: 'Contact Sales Desk', href: '/contact' },
  ],
}

const SikkaPortPage: NextPageWithLayout = () => <PortPageView content={SIKKA_CONTENT} />

SikkaPortPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default SikkaPortPage

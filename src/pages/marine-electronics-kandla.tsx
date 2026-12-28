import React from 'react'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import { PortPageView, type PortPageContent } from '@/components/ports/port-page-view'

const KANDLA_CONTENT: PortPageContent = {
  slug: 'marine-electronics-kandla',
  portName: 'Kandla Port',
  regionLabel: 'Deendayal Port Authority · Gulf of Kutch, Gujarat',
  seoTitle: 'Marine Navcom Supplier in Kandla',
  seoDescription:
    'Marine navcom supplier in Kandla (Deendayal Port): navigation & communication spares, 3-mo used / 6-mo new warranty. Send model & ETA for quote.',
  heroTitle: 'Marine Navcom Supplier in Kandla',
  heroSubtitle:
    'Used and reconditioned marine navigation and communication (NavCom) equipment and spares for vessels calling at Kandla / Deendayal Port.',
  heroImage: '/images/marine-bridge.jpg',
  overviewHeading: 'NavCom Supply & Spare Parts for Kandla (Deendayal Port) Calls',
  overviewParagraphs: [
    'Looking for a reliable marine navcom supplier in Kandla? Aarfa Marine operates from Bhavnagar beside Alang Shipbreaking Yard and supplies navigation and communication equipment, replacement displays, and shipboard spare parts for vessels, ship managers, and repair firms calling at Kandla (Deendayal Port Authority) on the Gulf of Kutch.',
    'Because cargo, bulk carrier, and tanker turnaround windows at Kandla are tight, send your exact brand, model or suffix code, nameplate photo, and vessel ETA in advance. We check physical stock, send real shelf photographs, and confirm scope (display only vs full set) plus dispatch options in writing before you order.',
    'Used equipment supplied by Aarfa Marine carries a 3-month warranty, and new equipment carries a 6-month warranty—helping technical superintendents order replacement NavCom spares with clear written terms.',
  ],
  equipmentHeading: 'Marine Navigation & Communication Equipment for Kandla',
  equipmentItems: [
    'NAV — Marine radar displays, processors, scanners & magnetrons (Furuno 1623 / 1935, JRC JMA-7122 / 9922, Kelvin Hughes).',
    'NAV — GPS/DGPS navigators (Furuno GP-90 / GP-150 / GP-170, JRC JLR-7700 MKII, Koden KGP-915), Class A AIS (Koden KAT-100, NSR NSI-1000, McMurdo M5), echo sounders & speed logs.',
    'NAV — Gyro compasses, bearing/steering repeaters, magnetic & satellite compasses (Raytheon Anschütz, Tokyo Keiki / Tokimec, Yokogawa, JRC JLR-31 / NNN-31, Goldsea).',
    'COM — GMDSS & satellite communication parts: NAVTEX receivers & printers (Furuno NX-700A, JRC NCR-333, Samyung SNX-300), Sailor Cobham TT-3027 / D / LT, Sat-C 3000, ATUs & marine antennas.',
  ],
  coordinationHeading: 'How Kandla NavCom Dispatch & Port Coordination Work',
  coordinationParagraphs: [
    'All used and reconditioned NavCom items are sourced and checked at our Bhavnagar base near Alang Shipyard. For Kandla vessel calls, courier or road dispatch timing and any port-entry or engineer attendance requirements depend on parcel size, local ship agent gate-pass formalities, and your vessel berth or anchorage schedule.',
    'Send your requirement and ETA early so we confirm realistic delivery timing, actual unit photos, included vs excluded accessories, and written warranty terms on your formal quotation.',
  ],
  inquiryChecklist: [
    'Exact brand, model, suffix code, or OEM part number',
    'Nameplate & rear connector photo (prevents mismatches)',
    'Scope needed (full set, display only, antenna, or printer)',
    'Vessel name, Kandla berth/anchorage, agent contact & ETA',
  ],
  faqs: [
    {
      question: 'Are you a marine navcom supplier serving Kandla (Deendayal Port)?',
      answer:
        'Yes. From Bhavnagar beside Alang Shipbreaking Yard, Aarfa Marine supplies marine navigation and communication (NavCom) equipment and spare parts for vessels, managers, and agents at Kandla Port.',
    },
    {
      question: 'What warranty applies to NavCom equipment supplied to Kandla?',
      answer:
        'Aarfa Marine provides 3 months warranty on used equipment and 6 months warranty on new equipment. Condition notes, unit photos, and exact included items are confirmed in writing on each quotation.',
    },
    {
      question: 'How fast can you deliver spares to Kandla?',
      answer:
        'Dispatch timing depends on stock readiness, shipment dimensions, road/courier transport between Bhavnagar and Kandla, and your ship agent gate-pass schedule. Share your ETA and model number so we confirm realistic timing before you order.',
    },
    {
      question: 'What details should I send for a quick Kandla NavCom quotation?',
      answer:
        'Send the brand, exact model/part number, a nameplate photo, quantity, vessel name, and expected arrival date at Kandla.',
    },
  ],
  relatedLinks: [
    { label: 'Marine Navcom Supplier in Sikka', href: '/marine-navcom-supplier-sikka' },
    { label: 'Marine Navigation Supplier India', href: '/marine-navigation-equipment-supplier' },
    { label: 'Communication & GMDSS Parts', href: '/parts/marine-communication-gmdss-parts' },
    { label: 'NAVTEX Receiver Spare Parts', href: '/parts/navtex-receiver-parts' },
    { label: 'Browse All Navigation Equipment', href: '/products/navigation' },
    { label: 'Hazira Port Supply & Service', href: '/marine-electronics-hazira' },
    { label: 'Contact Sales Desk', href: '/contact' },
  ],
}

const KandlaPortPage: NextPageWithLayout = () => <PortPageView content={KANDLA_CONTENT} />

KandlaPortPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default KandlaPortPage

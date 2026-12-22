import React from 'react'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import { PortPageView, type PortPageContent } from '@/components/ports/port-page-view'

const KANDLA_CONTENT: PortPageContent = {
  slug: 'marine-electronics-kandla',
  portName: 'Kandla Port',
  regionLabel: 'Gulf of Kutch, Gujarat · Coordinated from Bhavnagar',
  seoTitle: 'Marine Electronics Supplier in Kandla',
  seoDescription:
    'Navigation and communication equipment for vessels calling at Kandla Port. Send your model number, quantity, and arrival date for a quote.',
  heroTitle: 'Marine Electronics Supply and Service in Kandla',
  heroSubtitle:
    'Navigation and communication equipment for vessels calling at Kandla. Send your model number and arrival date.',
  heroImage: '/images/marine-bridge.jpg',
  overviewHeading: 'Bridge Spares & Technical Support for Kandla Port Calls',
  overviewParagraphs: [
    'Aarfa Marine operates from Bhavnagar beside Alang Shipbreaking Yard and supports vessels, ship managers, and marine repair firms calling at Kandla (Deendayal Port Authority) on the Gulf of Kutch.',
    'Because turnaround windows for bulk carriers, tankers, and cargo vessels calling at Kandla are often tight, send the exact brand, model number, nameplate photo, and vessel ETA before arrival so stock availability and dispatch logistics can be confirmed early.',
  ],
  equipmentHeading: 'Marine Systems Covered for Kandla Inquiries',
  equipmentItems: [
    'Marine radar units, displays, magnetrons, and transceiver spares (Furuno, JRC, Kelvin Hughes, Koden).',
    'GPS navigators, AIS transponders, NAVTEX receivers, and echo sounder transducers or displays.',
    'Gyro compasses, bearing/steering repeaters, and autopilot interface spares (Raytheon Anschutz, Tokyo Keiki, Sperry Marine).',
    'ECDIS displays, VDR/SVDR spares, VHF/GMDSS communication equipment, and engine-room automation modules.',
  ],
  coordinationHeading: 'How Kandla Dispatch & Attendance Work',
  coordinationParagraphs: [
    'All used and reconditioned items are sourced and checked from our Bhavnagar base near Alang Shipyard. For Kandla vessel calls, courier or road dispatch timing and any port-entry or engineer attendance requirements depend on item size, customs or agent gate-pass clearances, and vessel berth or anchorage schedule.',
    'Once you share your requirement and ETA, we confirm available condition notes, photos, delivery method, and estimated lead time in writing on your quotation before you place an order.',
  ],
  inquiryChecklist: [
    'Brand, exact model, or part number',
    'Nameplate or PCB label photo (recommended)',
    'Quantity required',
    'Vessel name, berth/anchorage, and ETA at Kandla',
  ],
  faqs: [
    {
      question: 'Do you supply used and reconditioned equipment to Kandla Port?',
      answer:
        'Yes. We supply used and reconditioned marine navigation, communication, and automation equipment sourced from Alang Shipyard near Bhavnagar. Inspection details, condition notes, and any warranty or return terms are confirmed in writing on your quotation.',
    },
    {
      question: 'How fast can you deliver spares to Kandla?',
      answer:
        'Dispatch timing depends on whether the unit is ready on the shelf, shipment dimensions, transport availability between Bhavnagar and Kandla, and your ship agent gate-pass schedule. Send your ETA and model number so we can confirm a realistic delivery timeline before ordering.',
    },
    {
      question: 'What details do you need for a Kandla port quotation?',
      answer:
        'Please share the brand, model number, quantity, delivery port (Kandla), and expected arrival date. For spares or repeaters, a clear photo of the existing nameplate helps verify compatibility.',
    },
  ],
  relatedLinks: [
    { label: 'Browse All Marine Equipment', href: '/products' },
    { label: 'Navigation Equipment Category', href: '/products/navigation' },
    { label: 'Marine Electronics Services', href: '/services' },
    { label: 'Hazira Port Supply & Service', href: '/marine-electronics-hazira' },
    { label: 'Contact Sales Desk', href: '/contact' },
  ],
}

const KandlaPortPage: NextPageWithLayout = () => <PortPageView content={KANDLA_CONTENT} />

KandlaPortPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default KandlaPortPage

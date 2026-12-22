import React from 'react'
import { NextPageWithLayout } from '@/interfaces/layout'
import { MainLayout } from '@/components/layout'
import { PortPageView, type PortPageContent } from '@/components/ports/port-page-view'

const HAZIRA_CONTENT: PortPageContent = {
  slug: 'marine-electronics-hazira',
  portName: 'Hazira Port',
  regionLabel: 'Surat, Gulf of Khambhat · Coordinated from Bhavnagar',
  seoTitle: 'Marine Electronics Supplier in Hazira',
  seoDescription:
    'Marine navigation and communication equipment and service support for vessels at Hazira Port, Surat. Send model number and ETA for availability.',
  heroTitle: 'Marine Electronics Supply and Service in Hazira',
  heroSubtitle:
    'Used and reconditioned navigation, communication, and automation spares for vessels and contractors at Hazira Port, Surat.',
  heroImage: '/images/marine-radio.jpg',
  overviewHeading: 'Navigation & NavCom Support for Vessels Calling at Hazira',
  overviewParagraphs: [
    'Located across the Gulf of Khambhat from Bhavnagar and Alang Shipbreaking Yard, Hazira serves heavy industrial cargo, project vessels, tankers, and offshore-related traffic near Surat. Aarfa Marine handles used and reconditioned marine navcom spares inquiries and service coordination for ship operators and repair teams working at Hazira.',
    'Share your model number, fault description, or nameplate photo in advance so our Bhavnagar engineering team can check current stock, verify part compatibility, and coordinate quotation details before your vessel arrives.',
  ],
  equipmentHeading: 'Common Equipment & Spares Enquired for Hazira',
  equipmentItems: [
    'Bridge navcom replacements: VHF/GMDSS radios, Sailor and JRC communication units, antennas, and NAVTEX receivers.',
    'Positioning and traffic systems: GPS navigators, Class A AIS transponders, speed logs, and echo sounders.',
    'Radar and heading systems: X/S-band radar displays, scanners, ECDIS units, and gyro compass repeaters.',
    'Automation and alarm spares: engine-room monitoring modules, pressure/temperature controllers, and PCB replacements.',
  ],
  coordinationHeading: 'How Hazira Quotations & Coordination Work',
  coordinationParagraphs: [
    'Before dispatching parts or confirming technician attendance for Hazira, we verify part revisions using nameplate photos and confirm vessel access details with your local ship agent.',
    'Shipping options, estimated delivery timing from Bhavnagar to Hazira, physical condition photos, and any applicable testing or warranty terms are stated clearly in writing on every quotation.',
  ],
  inquiryChecklist: [
    'Equipment brand, model, or OEM part code',
    'Fault summary (if requesting technician attendance)',
    'Quantity needed and local agent contact',
    'Vessel name and Hazira ETA / berth details',
  ],
  faqs: [
    {
      question: 'Can I request both marine navcom spares and on-board troubleshooting at Hazira?',
      answer:
        'Yes. Send the equipment model, vessel arrival date, and a short fault description. Our team will confirm whether matching spares are in stock and discuss technician availability for your port call.',
    },
    {
      question: 'Are delivery times from Bhavnagar to Hazira fixed?',
      answer:
        'No fixed transit time is promised without checking stock status, parcel size, road transport availability, and port gate-pass procedures. Once you share your ETA and required model, we confirm realistic timing in your quotation.',
    },
    {
      question: 'What condition are your marine electronics supplied in?',
      answer:
        'Aarfa Marine trades in used and reconditioned marine electronics sourced from Alang Shipyard near Bhavnagar. Condition details, available photos, inspection notes, and any warranty or return terms are confirmed in writing on each quote.',
    },
  ],
  relatedLinks: [
    { label: 'Marine Electronics Services', href: '/services' },
    { label: 'Communication & GMDSS Spares', href: '/products/communication' },
    { label: 'Navigation Equipment Category', href: '/products/navigation' },
    { label: 'Kandla Port Supply & Service', href: '/marine-electronics-kandla' },
    { label: 'Request a Quote', href: '/contact' },
  ],
}

const HaziraPortPage: NextPageWithLayout = () => <PortPageView content={HAZIRA_CONTENT} />

HaziraPortPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>

export default HaziraPortPage

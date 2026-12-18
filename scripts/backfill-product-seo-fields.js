require('dotenv').config()
const mongoose = require('mongoose')

const SITE_WARRANTY_NOTE =
  'Used and reconditioned marine equipment sourced from Alang shipyard in Bhavnagar, Gujarat. Inspection details, condition notes, and warranty or return terms are confirmed in writing on each quotation.'

function toSlug(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const UPPER_TOKENS = new Set([
  'JRC', 'NSR', 'GPS', 'AIS', 'ECDIS', 'VDR', 'SVDR', 'SSAS', 'GMDSS', 'BNWAS',
  'NAVTEX', 'ATU', 'VHF', 'UHF', 'MF', 'HF', 'OMD', 'AVR', 'PPM', 'SOG', 'COG',
  'ROT', 'LCD', 'CRT', 'TFT', 'IMO', 'SOLAS', 'FTGMDC', 'OEM', 'AC', 'DC',
  'II', 'III', 'IV', 'AMI', 'DEIF', 'OKI', 'MKD', 'MK2', 'MKII', 'REV', 'WSDI',
  'MID', 'DGPS',
])

function toReadableTitle(text) {
  const trimmed = String(text || '').replace(/\s+/g, ' ').trim()
  if (!trimmed) return ''
  const letters = trimmed.replace(/[^a-zA-Z]/g, '')
  const isAllCaps = letters.length > 4 && letters === letters.toUpperCase()
  if (!isAllCaps) return trimmed
  const words = trimmed.split(' ')
  return words
    .map((word, idx) => {
      const cleanToken = word.replace(/[^A-Za-z0-9-]/g, '')
      const nextToken = words[idx + 1] || ''
      if (UPPER_TOKENS.has(cleanToken.toUpperCase())) return word.toUpperCase()
      if (/[0-9]/.test(cleanToken) && cleanToken.length <= 16) return word.toUpperCase()
      if (/^[A-Z]{2,5}$/i.test(cleanToken) && /^[0-9]/.test(nextToken)) return word.toUpperCase()
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })
    .join(' ')
}

const SINGULAR_CATEGORY_LABELS = {
  'gyro compass': 'Gyro Compass',
  'marine ecdis': 'Marine ECDIS',
  autopilots: 'Marine Autopilot',
  'vdr svdr': 'VDR / SVDR',
  'satellite compass': 'Satellite Compass',
  'echo sounders': 'Echo Sounder',
  'doppler speedlog': 'Doppler Speed Log',
  gps: 'GPS Navigator',
  ais: 'AIS System',
  navtex: 'NAVTEX Receiver',
  printer: 'Marine Printer',
  'd fax': 'Weather Fax',
  antenna: 'Marine Antenna',
  anemometer: 'Marine Anemometer',
  'bearing repeater': 'Bearing Repeater',
  bnwas: 'BNWAS System',
  'magnetic compass': 'Magnetic Compass',
  atu: 'Antenna Tuning Unit',
  'marine radar': 'Marine Radar',
  'hatteland display': 'Marine Display',
  'control equipment': 'Marine Control Equipment',
}

function getSingularCategoryLabel(catName) {
  const key = String(catName || '').trim().toLowerCase()
  if (!key) return 'Marine Equipment'
  return SINGULAR_CATEGORY_LABELS[key] || toReadableTitle(catName)
}

function fitSeoTitle(baseTitle) {
  const suffix = ' | Aarfa Marine'
  const clean = String(baseTitle || '')
    .replace(/\s*\|\s*Aarfa Marine\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
  const maxBase = 60 - suffix.length // 45 chars
  if (clean.length <= maxBase) return `${clean}${suffix}`
  const sliced = clean.slice(0, maxBase)
  const sp = sliced.lastIndexOf(' ')
  return `${(sp > 14 ? sliced.slice(0, sp) : sliced).trim()}${suffix}`
}

function fitMetaDesc(desc, maxLen = 155) {
  const clean = String(desc || '').replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLen) return clean
  const sliced = clean.slice(0, maxLen - 1)
  const sp = sliced.lastIndexOf(' ')
  return `${(sp > 50 ? sliced.slice(0, sp) : sliced).trim()}.`
}

function firstTwoSentences(text) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return ''
  const parts = clean.split(/(?<=[.!?])\s+/)
  let out = ''
  for (const p of parts) {
    if ((out ? `${out} ${p}` : p).length <= 240) {
      out = out ? `${out} ${p}` : p
    } else {
      break
    }
  }
  return out || fitMetaDesc(clean, 220)
}

function deriveNotIncluded(includedItems, title) {
  const inc = String(includedItems || '').trim()
  const paren = inc.match(/\(([^)]+)\)/)
  if (paren && /not included|excluded|depend|separately|confirm/i.test(paren[1])) {
    return paren[1].charAt(0).toUpperCase() + paren[1].slice(1)
  }
  const low = `${title} ${inc}`.toLowerCase()
  if (low.includes('display only') || low.includes('display unit only')) {
    return 'Transceiver, sensors, external antennas, and junction cables excluded unless listed on quotation.'
  }
  if (low.includes('antenna')) {
    return 'Transceiver/receiver unit, coaxial feed cable, and mounting mast excluded unless itemized on quotation.'
  }
  if (low.includes('junction box') || low.includes('printer')) {
    return 'Parent display terminal and interface cables excluded unless stated on your formal quotation.'
  }
  return 'External antennas, cables, sensors, and spare fuses excluded unless itemized on quotation.'
}

function buildAltTexts(h1Text, allImages) {
  if (!Array.isArray(allImages) || allImages.length === 0) return []
  const base = h1Text.replace(/\s+/g, ' ').trim()
  return allImages.map((_, idx) =>
    idx === 0 ? `${base} marine spare unit` : `${base} inspection photo ${idx + 1}`
  )
}

function buildUniqueSeoTitle(baseTitle, product, usedSet) {
  const suffix = ' | Aarfa Marine'
  let candidate = fitSeoTitle(baseTitle)
  if (!usedSet.has(candidate.toLowerCase())) {
    usedSet.add(candidate.toLowerCase())
    return candidate
  }

  // Generate factual non-colliding differentiators for secondary/duplicate listings
  const rawBase = String(baseTitle || '')
    .replace(/\s*\|\s*Aarfa Marine\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim()

  const slugWords = String(product.slug || '')
    .split('-')
    .filter((w) => w && !['used', 'class', 'a', 'ais', 'marine'].includes(w))
  const shortTag = slugWords.includes('panel')
    ? 'Panel Unit'
    : slugWords.includes('1')
      ? 'Unit Ref'
      : slugWords.includes('atu')
        ? 'ATU Spare'
        : slugWords.includes('alt')
          ? 'Spare Unit'
          : null

  const variants = [
    shortTag ? `${rawBase} (${shortTag})` : null,
    `${rawBase} Spare`,
    `${rawBase} Unit`,
    `${rawBase} Assembly`,
    `${toReadableTitle(product.title)} (${product.sku || 'Spare'})`,
  ].filter(Boolean)

  for (const v of variants) {
    const fitted = fitSeoTitle(v)
    if (!usedSet.has(fitted.toLowerCase())) {
      usedSet.add(fitted.toLowerCase())
      return fitted
    }
  }

  let idx = 2
  while (true) {
    const tag = ` #${idx}`
    const maxLen = 60 - suffix.length - tag.length
    const clipped = rawBase.slice(0, maxLen).trim()
    const numbered = `${clipped}${tag}${suffix}`
    if (!usedSet.has(numbered.toLowerCase())) {
      usedSet.add(numbered.toLowerCase())
      return numbered
    }
    idx += 1
  }
}

async function run() {
  const dryRun = process.argv.includes('--dry-run')
  await mongoose.connect(process.env.DB_URI, { bufferCommands: false })
  const db = mongoose.connection.db
  const productsCol = db.collection('products')
  const catsCol = db.collection('categories')
  const brandsCol = db.collection('brands')

  const [products, categories, brands] = await Promise.all([
    productsCol.find({}).sort({ createdAt: 1, _id: 1 }).toArray(),
    catsCol.find({}).toArray(),
    brandsCol.find({}).toArray(),
  ])

  const catById = new Map(categories.map((c) => [String(c._id), c]))
  const brandById = new Map(brands.map((b) => [String(b._id), b]))

  // Sort primary listings (canonical) before secondary duplicates so primaries retain exact clean titles
  const ordered = [...products].sort((a, b) => {
    const aIsSecondary = Boolean(a.canonicalSlug && a.canonicalSlug !== a.slug)
    const bIsSecondary = Boolean(b.canonicalSlug && b.canonicalSlug !== b.slug)
    if (aIsSecondary !== bIsSecondary) return aIsSecondary ? 1 : -1
    return 0
  })

  const usedSeoTitles = new Set()
  let updatedCount = 0
  const multiCommaSamples = []

  for (const p of ordered) {
    const readableTitle = toReadableTitle(String(p.title || 'Marine Equipment').replace(/\s+-\s+/g, ' '))
    const cat = catById.get(String(p.category || ''))
    const brandObj = brandById.get(String(p.brand || ''))
    const brandName = (brandObj?.name || p.brandName || '').trim()

    if ((p.description || '').split(',').length > 8) {
      multiCommaSamples.push({ slug: p.slug, desc: p.description })
    }

    const baseTitleForSeo =
      p.seoTitle ||
      p.metaTitle ||
      `Used ${brandName && !readableTitle.toLowerCase().includes(brandName.toLowerCase()) ? `${brandName} ` : ''}${readableTitle}${cat?.name ? ` ${cat.name}` : ''}`

    const seoTitle = buildUniqueSeoTitle(baseTitleForSeo, p, usedSeoTitles)
    const metaDescription = fitMetaDesc(
      p.metaDescription ||
        `${p.sku || readableTitle} in used condition (${p.includedItems || 'unit as pictured'}), supplied worldwide from Alang. Request a quote.`,
      155
    )

    const catName = String(cat?.name || '').trim()
    const singularCat = getSingularCategoryLabel(catName)
    const catKeywords = singularCat
      .toLowerCase()
      .split(/[\s/]+/)
      .filter((w) => w.length >= 3 && !['marine', 'system', 'equipment', 'unit'].includes(w))
    const hasCatKw = !catName || catKeywords.some((kw) => readableTitle.toLowerCase().includes(kw))
    const baseH1 = hasCatKw ? readableTitle : `${readableTitle} ${singularCat}`

    const cleanH1 =
      p.h1 ||
      (/^used\b/i.test(baseH1) ? baseH1 : `Used ${baseH1}`)

    const longDesc = (p.longDescription || p.description || '').trim()
    const shortDesc = (p.shortDescription || firstTwoSentences(longDesc)).trim()
    const includedItems = (p.includedItems || 'Unit as pictured (subject to quotation confirmation)').trim()
    const notIncluded = (p.notIncluded || deriveNotIncluded(includedItems, readableTitle)).trim()
    const condition = p.condition === 'reconditioned' ? 'reconditioned' : 'used'
    const conditionNote = (p.conditionNote || SITE_WARRANTY_NOTE).trim()

    const allImages = [p.image, ...(Array.isArray(p.images) ? p.images : [])]
      .filter((x) => typeof x === 'string' && x.trim() !== '')
      .filter((val, idx, arr) => arr.indexOf(val) === idx)

    const imageAltTexts =
      Array.isArray(p.imageAltTexts) && p.imageAltTexts.length === allImages.length
        ? p.imageAltTexts
        : buildAltTexts(cleanH1, allImages)

    const existingFaq = Array.isArray(p.faq) && p.faq.length > 0 ? p.faq : null
    const faq = existingFaq || [
      {
        question: `How can I confirm compatibility of this ${readableTitle} with my vessel?`,
        answer:
          'Compatibility depends on your existing onboard model, series, and cabling. Share a nameplate photo and model details of your fitted equipment when requesting a quote so we can confirm the match before dispatch.',
      },
      {
        question: `What is included with this used ${readableTitle} listing?`,
        answer: `${includedItems}. Excluded unless stated: ${notIncluded}`,
      },
      {
        question: `Do you ship the ${readableTitle} worldwide from Alang, India?`,
        answer:
          'Yes. Aarfa Marine supplies and exports marine navigation spares worldwide from Bhavnagar / Alang, Gujarat, India. Use the Request Quote form, WhatsApp (+91 9081811248), or sales@aarfamarine.com for freight and dispatch details.',
      },
      ...(/\bgp-?90\b/i.test(`${p.slug || ''} ${p.title || ''}`)
        ? [
            {
              question: 'Is the Furuno GP-90 affected by GPS week number rollover?',
              answer:
                'Furuno’s published GPS week number rollover notice identifies older GP-90 units as affected depending on installed software/firmware. Request a quote to verify unit nameplate and firmware details before dispatch.',
            },
          ]
        : []),
    ]

    if (!dryRun) {
      await productsCol.updateOne(
        { _id: p._id },
        {
          $set: {
            seoTitle,
            metaTitle: seoTitle,
            metaDescription,
            h1: cleanH1,
            shortDescription: shortDesc,
            longDescription: longDesc,
            description: longDesc,
            includedItems,
            notIncluded,
            condition,
            conditionNote,
            faq,
            imageAltTexts,
          },
        }
      )
    }
    updatedCount += 1
  }

  console.log(JSON.stringify({
    dryRun,
    totalProducts: products.length,
    processedCount: updatedCount,
    uniqueSeoTitlesCount: usedSeoTitles.size,
    multiCommaSamples,
  }, null, 2))

  await mongoose.disconnect()
}

run().catch(async (err) => {
  console.error(err)
  try { await mongoose.disconnect() } catch {}
  process.exit(1)
})

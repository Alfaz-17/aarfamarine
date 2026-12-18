require('dotenv').config()
const fs = require('fs')
const path = require('path')
const mongoose = require('mongoose')

function toSlug(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

async function run() {
  const dbUri = process.env.DB_URI
  if (!dbUri) {
    throw new Error('DB_URI is not set in environment')
  }

  const dryRun = process.argv.includes('--dry-run')
  const csvIdx = process.argv.indexOf('--csv')
  const csvOutPath = csvIdx !== -1 ? process.argv[csvIdx + 1] : null

  await mongoose.connect(dbUri, { bufferCommands: false })
  const col = mongoose.connection.db.collection('products')

  const products = await col
    .find({}, { projection: { _id: 1, title: 1, slug: 1, canonicalSlug: 1 } })
    .sort({ createdAt: 1, _id: 1 })
    .toArray()

  const reservedSlugs = new Set()
  for (const p of products) {
    if (p.slug) {
      const normalized = toSlug(p.slug)
      if (normalized === p.slug) {
        reservedSlugs.add(p.slug)
      }
    }
  }

  const slugChanges = []
  const idRedirects = []

  for (const p of products) {
    const idStr = String(p._id)
    const currentSlug = typeof p.slug === 'string' ? p.slug : ''
    let targetSlug = toSlug(currentSlug || p.title || idStr) || idStr

    if (!reservedSlugs.has(targetSlug) || currentSlug === targetSlug) {
      reservedSlugs.add(targetSlug)
    } else {
      let n = 2
      while (reservedSlugs.has(`${targetSlug}-${n}`)) {
        n += 1
      }
      targetSlug = `${targetSlug}-${n}`
      reservedSlugs.add(targetSlug)
    }

    const update = {}
    if (currentSlug !== targetSlug) {
      update.slug = targetSlug
      slugChanges.push({
        _id: idStr,
        oldSlug: currentSlug,
        newSlug: targetSlug,
      })
    }

    if (typeof p.canonicalSlug === 'string' && p.canonicalSlug.trim()) {
      const normalizedCanonical = toSlug(p.canonicalSlug)
      if (normalizedCanonical && normalizedCanonical !== p.canonicalSlug) {
        update.canonicalSlug = normalizedCanonical
      }
    }

    if (!dryRun && Object.keys(update).length > 0) {
      await col.updateOne({ _id: p._id }, { $set: update })
    }

    const finalCanonical = update.canonicalSlug || (typeof p.canonicalSlug === 'string' && p.canonicalSlug.trim() ? toSlug(p.canonicalSlug) : targetSlug)
    idRedirects.push({
      oldUrl: `/products/${idStr}`,
      newUrl: `/products/${finalCanonical || targetSlug}`,
      status: '301',
      reason: 'ObjectId URL to canonical product slug',
    })
  }

  // Re-verify post-migration state
  const postDocs = await col
    .find({}, { projection: { _id: 1, slug: 1, canonicalSlug: 1 } })
    .toArray()
  const remainingInvalid = postDocs.filter((p) => !p.slug || toSlug(p.slug) !== p.slug)

  console.log(JSON.stringify({
    dryRun,
    totalProducts: postDocs.length,
    updatedSlugsCount: slugChanges.length,
    slugChanges,
    remainingNonNormalizedCount: remainingInvalid.length,
  }, null, 2))

  if (csvOutPath) {
    const csvRows = [
      'old_url,new_url,status_code,redirect_type',
      '/product/:id,/products/:id,301,Legacy singular product route',
      '/products/jrc-nnn-31,/products/jrc-jlr-31-gps-compass-nnn-31-sensor-unit-used,301,Legacy short slug',
      '/blog/used-vs-new-marine-radar,/blog/how-to-buy-used-marine-radar,301,Legacy blog slug',
      'https://www.aarfamarine.com/:path*,https://aarfamarine.com/:path*,301,Host canonicalization (www -> non-www)',
    ]

    for (const ch of slugChanges) {
      const encodedOld = `/products/${encodeURI(ch.oldSlug)}`
      const newUrl = `/products/${ch.newSlug}`
      csvRows.push(`"${encodedOld.replace(/"/g, '""')}","${newUrl}",301,Slug lowercase/hyphen normalization`)
      if (encodedOld !== `/products/${ch.oldSlug}`) {
        csvRows.push(`"/products/${ch.oldSlug.replace(/"/g, '""')}","${newUrl}",301,Slug space normalization`)
      }
    }

    for (const row of idRedirects) {
      csvRows.push(`"${row.oldUrl}","${row.newUrl}",${row.status},${row.reason}`)
    }

    fs.mkdirSync(path.dirname(csvOutPath), { recursive: true })
    fs.writeFileSync(csvOutPath, csvRows.join('\n') + '\n', 'utf8')
    console.log(`CSV written to ${csvOutPath} (${csvRows.length - 1} redirect rules)`)
  }

  await mongoose.disconnect()
}

run().catch(async (err) => {
  console.error(err)
  try {
    await mongoose.disconnect()
  } catch {}
  process.exit(1)
})

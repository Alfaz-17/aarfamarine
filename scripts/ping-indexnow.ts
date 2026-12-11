import 'dotenv/config'
import axios from 'axios'
import { SITE_CONFIG } from '../src/lib/site-config'

const HOST = 'aarfamarine.com'
const KEY = SITE_CONFIG.indexNowKey
const KEY_LOCATION = `${SITE_CONFIG.siteUrl}/${KEY}.txt`
const SITEMAP_URL = `${SITE_CONFIG.siteUrl}/sitemap.xml`

async function getUrlsFromArgsOrSitemap(): Promise<string[]> {
  const cliArgs = process.argv.slice(2).filter((arg) => arg.startsWith('http'))
  if (cliArgs.length > 0) {
    return cliArgs
  }

  console.log(`Fetching sitemap from ${SITEMAP_URL}...`)
  const { data } = await axios.get<string>(SITEMAP_URL, { timeout: 15000 })
  const matches = Array.from(data.matchAll(/<loc>(.*?)<\/loc>/g))
  return matches.map((m) => m[1].trim()).filter(Boolean)
}

async function main() {
  const urlList = await getUrlsFromArgsOrSitemap()
  if (urlList.length === 0) {
    console.log('No URLs found to submit.')
    return
  }

  const batchSize = 500
  for (let i = 0; i < urlList.length; i += batchSize) {
    const batch = urlList.slice(i, i + batchSize)
    console.log(`Submitting ${batch.length} URL(s) to IndexNow...`)
    const res = await axios.post(
      'https://api.indexnow.org/indexnow',
      {
        host: HOST,
        key: KEY,
        keyLocation: KEY_LOCATION,
        urlList: batch,
      },
      { headers: { 'Content-Type': 'application/json; charset=utf-8' }, timeout: 15000 }
    )
    console.log(`IndexNow response: HTTP ${res.status}`)
  }
}

main().catch((err) => {
  console.error('IndexNow submission failed:', err.response?.data || err.message)
  process.exit(1)
})

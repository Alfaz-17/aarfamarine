import 'dotenv/config'
import axios from 'axios'
import { SITE_CONFIG } from '../src/lib/site-config'
import { pingIndexNow } from '../src/lib/indexnow'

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

  console.log(`Submitting ${urlList.length} URL(s) to IndexNow...`)
  const statuses = await pingIndexNow(urlList)
  console.log('IndexNow responses:', statuses.map((s) => `HTTP ${s}`).join(', '))
}

main().catch((err) => {
  console.error('IndexNow submission failed:', err.response?.data || err.message)
  process.exit(1)
})

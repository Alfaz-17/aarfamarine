import axios from 'axios'
import { SITE_CONFIG } from '@/lib/site-config'

const HOST = 'aarfamarine.com'

export async function pingIndexNow(urlList: string[]): Promise<number[]> {
  const validUrls = urlList
    .map((u) => String(u || '').trim())
    .filter((u) => u.startsWith('http://') || u.startsWith('https://'))

  if (validUrls.length === 0) return []

  const key = SITE_CONFIG.indexNowKey
  const keyLocation = `${SITE_CONFIG.siteUrl}/${key}.txt`
  const statuses: number[] = []
  const batchSize = 500

  for (let i = 0; i < validUrls.length; i += batchSize) {
    const batch = validUrls.slice(i, i + batchSize)
    const res = await axios.post(
      'https://api.indexnow.org/indexnow',
      {
        host: HOST,
        key,
        keyLocation,
        urlList: batch,
      },
      { headers: { 'Content-Type': 'application/json; charset=utf-8' }, timeout: 10000 }
    )
    statuses.push(res.status)
  }

  return statuses
}

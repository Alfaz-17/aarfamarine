import type { NextApiRequest, NextApiResponse } from 'next'
import { GoogleGenAI } from '@google/genai'
import connectToDatabase from '@/lib/db'
import { Product, Settings } from '@/lib/models'
import { getSession } from '@/lib/auth'
import { SITE_CONFIG } from '@/lib/site-config'
import {
  COMPETITOR_RESEARCH_SYSTEM_PROMPT,
  CompetitorResearchResult,
  ProductSeoDraft,an
  SEO_DRAFT_SYSTEM_PROMPT,
  SeoCatalogReference,
  buildCompetitorResearchPrompt,
  buildSeoDraftPrompt,
  buildSeoRepairPrompt,
  cleanText as safeString,
  extractJsonObject,
  normalizeCompetitorResearch,
  normalizeSeoDraft,
  validateSeoDraft,
} from '@/lib/seo-prompts'

const requests = new Map<string, number[]>()
const requestLimit = 20
const requestWindowMs = 60 * 60 * 1000

function responseText(body: any): string {
  if (typeof body?.output_text === 'string' && body.output_text) return body.output_text
  return Array.isArray(body?.output)
    ? body.output.flatMap((item: any) => Array.isArray(item?.content) ? item.content : []).filter((item: any) => item?.type === 'output_text').map((item: any) => item.text || '').join('')
    : ''
}

async function callGroq(apiKey: string, model: string, payload: Record<string, unknown>, timeoutMs: number): Promise<string> {
  const response = await fetch('https://api.groq.com/openai/v1/responses', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(timeoutMs),
    body: JSON.stringify({ model, store: false, ...payload }),
  })
  if (!response.ok) {
    const providerError = (await response.text()).slice(0, 400)
    console.error(`Groq SEO request failed (${response.status}): ${providerError}`)
    if (response.status === 401 || response.status === 403) throw Object.assign(new Error('Groq rejected the API key. Check the key in Admin Settings.'), { status: 502 })
    if (response.status === 429) throw Object.assign(new Error('Groq rate limit reached. Wait a moment and try again.'), { status: 429 })
    throw Object.assign(new Error(`Groq request failed (${response.status}). Check the model name and try again.`), { status: 502 })
  }
  return responseText(await response.json())
}

async function callGemini(apiKey: string, model: string, userPrompt: string, systemInstruction: string): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey })
    const result = await ai.models.generateContent({
      model,
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.3,
        responseMimeType: 'application/json',
      },
    })
    return result.text || ''
  } catch (error: any) {
    const msg = String(error?.message || '')
    if (error?.status === 429 || msg.includes('429')) {
      throw Object.assign(new Error('Gemini rate limit reached. Wait a moment and try again.'), { status: 429 })
    }
    if (error?.status === 401 || error?.status === 403 || msg.includes('API key')) {
      throw Object.assign(new Error('Gemini rejected the API key or model access. Check the settings in Admin Settings.'), { status: 502 })
    }
    throw Object.assign(new Error(`Gemini request failed. (${safeString(msg, 180)})`), { status: 502 })
  }
}

async function researchGroqCompetitors(
  apiKey: string,
  model: string,
  urls: string[],
  targetKeyword: string,
  currentPage: Record<string, unknown>
): Promise<CompetitorResearchResult | null> {
  if (!urls.length) return null
  if (!/^openai\/gpt-oss-/i.test(model)) {
    return {
      accessed: [],
      notAccessed: urls,
      contentGaps: [],
      ourAdvantages: [],
      unansweredBuyerQuestions: [],
      keywordOpportunities: [],
      note: 'Live competitor search is unavailable for this Groq model. Do not guess what those pages contain.',
    }
  }
  try {
    const raw = await callGroq(apiKey, model, {
      temperature: 0.3,
      max_output_tokens: 1800,
      reasoning: { effort: 'low' },
      tools: [{ type: 'browser_search' }],
      input: [
        { role: 'system', content: COMPETITOR_RESEARCH_SYSTEM_PROMPT },
        { role: 'user', content: buildCompetitorResearchPrompt(targetKeyword, urls, currentPage) },
      ],
    }, 45000)
    return normalizeCompetitorResearch(raw, urls)
  } catch (error: any) {
    if (error?.status === 429) throw error
    return {
      accessed: [],
      notAccessed: urls,
      contentGaps: [],
      ourAdvantages: [],
      unansweredBuyerQuestions: [],
      keywordOpportunities: [],
      note: `Competitor pages could not be accessed. Do not guess. (${safeString(error?.message, 200)})`,
    }
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const session: any = await getSession(req)
  if (!session) return res.status(401).json({ error: 'Please sign in to generate an SEO draft.' })
  const adminId = String(session.id || session._id || session.email || session.sub || 'admin')
  const now = Date.now()
  const recentRequests = (requests.get(adminId) || []).filter((time) => now - time < requestWindowMs)
  if (recentRequests.length >= requestLimit) return res.status(429).json({ error: 'SEO draft limit reached. Try again later.' })
  recentRequests.push(now)
  requests.set(adminId, recentRequests)

  try {
    const product = req.body?.product || {}
    const title = safeString(product.title, 240)
    if (!title) return res.status(400).json({ error: 'Add the page or product name first.' })

    await connectToDatabase()
    const settings = await Settings.findOne().lean() as any
    const provider = settings?.aiProvider === 'groq' ? 'groq' : 'gemini'
    const competitorUrls = safeString(req.body?.competitorUrls, 2000).split(/[\s,]+/).filter((value: string) => /^https:\/\//i.test(value)).slice(0, 3)
    const focusKeyword = safeString(req.body?.focusKeyword, 200)
    const facts = {
      business: {
        name: SITE_CONFIG.name,
        location: `${SITE_CONFIG.address.city}, ${SITE_CONFIG.address.region}, ${SITE_CONFIG.address.countryName}`,
        scope: SITE_CONFIG.tagline,
        quoteTerms: 'Inspection details, condition notes, and warranty or return terms are confirmed in writing on each quotation.',
      },
      title,
      brand: safeString(product.brand, 200),
      category: safeString(product.category, 200),
      partNumber: safeString(product.partNumber, 200),
      condition: safeString(product.condition, 100),
      description: safeString(product.description, 5000),
      specifications: product.specifications && typeof product.specifications === 'object' ? product.specifications : {},
      keywords: Array.isArray(product.keywords) ? product.keywords.slice(0, 30) : [],
      focusKeyword,
      audience: safeString(req.body?.audience, 500),
      competitorNotes: safeString(req.body?.competitorNotes, 5000),
      existingUrlSlug: safeString(product.slug, 200),
    }

    const existingUrlSlug = facts.existingUrlSlug as string
    const catalogFilter: Record<string, unknown> = existingUrlSlug
      ? { slug: { $ne: existingUrlSlug } }
      : { title: { $ne: title } }
    const catalogProducts = (await Product.find(catalogFilter)
      .select('slug title seoTitle metaTitle description')
      .lean()) as SeoCatalogReference[]

    let competitorResearchResult = null as Awaited<ReturnType<typeof researchGroqCompetitors>>
    if (provider === 'groq') {
      const apiKey = settings?.groqApiKey || process.env.GROQ_API_KEY
      if (!apiKey) return res.status(503).json({ error: 'Groq is selected, but no key is configured. Add one in Admin Settings or set GROQ_API_KEY on the server.' })
      const model = settings?.groqModel || process.env.GROQ_MODEL || 'openai/gpt-oss-120b'
      competitorResearchResult = await researchGroqCompetitors(apiKey, model, competitorUrls, focusKeyword, {
        title,
        brand: facts.brand,
        category: facts.category,
        slug: existingUrlSlug,
        currentSeoTitle: safeString(product.currentSeoTitle, 200),
        currentMetaDescription: safeString(product.currentMetaDescription, 300),
        currentDescription: facts.description,
      })
      if (competitorResearchResult) {
        ;(facts as any).competitorResearch = competitorResearchResult
        ;(facts as any).competitorUrls = competitorUrls
      }
    } else if (competitorUrls.length) {
      ;(facts as any).competitorResearch = {
        accessed: [],
        notAccessed: competitorUrls,
        note: 'Competitor URLs were supplied, but this provider does not browse live URLs in this workflow. State clearly that competitor pages were not accessed.',
      }
    }

    const prompt = buildSeoDraftPrompt(facts)
    let generateWithProvider: (userPrompt: string) => Promise<string>

    if (provider === 'groq') {
      const apiKey = settings?.groqApiKey || process.env.GROQ_API_KEY
      const model = settings?.groqModel || process.env.GROQ_MODEL || 'openai/gpt-oss-120b'
      const schema = {
        type: 'object', additionalProperties: false,
        properties: {
          seoTitle: { type: 'string' }, metaDescription: { type: 'string' }, h1: { type: 'string' },
          shortDescription: { type: 'string' }, description: { type: 'string' },
          faq: { type: 'array', items: { type: 'object', additionalProperties: false, properties: { question: { type: 'string' }, answer: { type: 'string' } }, required: ['question', 'answer'] } },
          keywords: { type: 'array', items: { type: 'string' } }, imageAltTexts: { type: 'array', items: { type: 'string' } },
          internalLinkSuggestions: { type: 'array', items: { type: 'string' } }, competitorAnalysis: { type: 'string' }, ownerQuestions: { type: 'array', items: { type: 'string' } },
        },
        required: ['seoTitle', 'metaDescription', 'h1', 'shortDescription', 'description', 'faq', 'keywords', 'imageAltTexts', 'internalLinkSuggestions', 'competitorAnalysis', 'ownerQuestions'],
      }
      generateWithProvider = (userPrompt: string) => callGroq(apiKey, model, {
        temperature: 0.3,
        max_output_tokens: 3000,
        ...( /^openai\/gpt-oss-|^qwen\//i.test(model) ? { reasoning: { effort: 'low' } } : {}),
        input: [
          { role: 'system', content: SEO_DRAFT_SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
        text: { format: { type: 'json_schema', name: 'aarfa_product_seo_draft', strict: true, schema } },
      }, 60000)
    } else {
      const apiKey = settings?.geminiApiKey || process.env.GEMINI_API_KEY
      if (!apiKey) return res.status(503).json({ error: 'Gemini is selected, but no key is configured. Add one in Admin Settings or set GEMINI_API_KEY on the server.' })
      const model = settings?.geminiModel || process.env.GEMINI_MODEL || 'gemini-2.5-flash'
      generateWithProvider = (userPrompt: string) => callGemini(apiKey, model, userPrompt, SEO_DRAFT_SYSTEM_PROMPT)
    }

    let raw = await generateWithProvider(prompt)
    if (!raw) throw new Error('The AI returned an empty draft. Please try again.')

    let parsed: Partial<ProductSeoDraft>
    try {
      parsed = extractJsonObject<Partial<ProductSeoDraft>>(raw)
    } catch {
      raw = await generateWithProvider(
        buildSeoRepairPrompt(
          [{ field: 'json', message: 'Return one valid JSON object matching OUTPUT SCHEMA with no markdown code fences.' }],
          raw
        )
      )
      parsed = extractJsonObject<Partial<ProductSeoDraft>>(raw)
    }

    let draft = normalizeSeoDraft(parsed, false)
    let validation = validateSeoDraft(draft, focusKeyword, catalogProducts)

    if (validation.repairChecks.length > 0) {
      const repairedRaw = await generateWithProvider(buildSeoRepairPrompt(validation.repairChecks, JSON.stringify(draft)))
      try {
        const repairedParsed = extractJsonObject<Partial<ProductSeoDraft>>(repairedRaw)
        draft = normalizeSeoDraft(repairedParsed, false)
        validation = validateSeoDraft(draft, focusKeyword, catalogProducts)
      } catch (repairError) {
        console.warn('SEO draft repair parse failed, keeping normalized initial draft:', repairError)
      }
    }

    // Apply word-boundary safe clamping only after validation/repair checks pass
    draft = normalizeSeoDraft(draft, true)

    const providerName = provider === 'groq' ? 'Groq' : 'Gemini'
    const researchNote = provider === 'groq' && competitorUrls.length
      ? competitorResearchResult && competitorResearchResult.accessed.length === 0
        ? ' Competitor URLs could not be accessed cleanly; check the returned notes before relying on them.'
        : ' Groq was asked to research the supplied URLs; check the returned competitor notes before relying on them.'
      : competitorUrls.length
        ? ' Competitor URLs were not browsed by this provider; only your pasted notes were used.'
        : ''
    const warningNote = validation.warnings.length ? ` Warnings: ${validation.warnings.join(' ')}` : ''
    return res.status(200).json({
      draft,
      warnings: validation.warnings,
      note: `Draft generated with ${providerName} from the facts and notes supplied.${researchNote}${warningNote}`,
    })
  } catch (error: any) {
    console.error('SEO draft generation failed:', error?.message || error)
    const status = error?.status === 429 ? 429 : 502
    return res.status(status).json({ error: status === 429 ? 'AI limit reached. Wait a moment and try again.' : error?.status ? error.message : 'Could not generate a draft. Check the AI configuration and try again.' })
  }
}

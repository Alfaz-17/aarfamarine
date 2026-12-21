export interface SeoFaqItem {
  question: string
  answer: string
}

export interface ProductSeoDraft {
  seoTitle: string
  metaDescription: string
  h1: string
  shortDescription: string
  description: string
  faq: SeoFaqItem[]
  keywords: string[]
  imageAltTexts: string[]
  internalLinkSuggestions: string[]
  competitorAnalysis: string
  ownerQuestions: string[]
}

export interface CompetitorResearchPage {
  url: string
  titleStyle: string
  topicsCovered: string[]
  faqsObserved: string[]
  trustSignals: string[]
  keywordFraming: string[]
}

export interface CompetitorResearchResult {
  accessed: CompetitorResearchPage[]
  notAccessed: string[]
  contentGaps: string[]
  ourAdvantages: string[]
  unansweredBuyerQuestions: string[]
  keywordOpportunities: string[]
  note?: string
}

export interface SeoCatalogReference {
  slug?: string
  title?: string
  seoTitle?: string
  metaTitle?: string
  description?: string
}

export interface SeoValidationProblem {
  field: string
  actual?: number
  min?: number
  max?: number
  message?: string
}

export const SEO_DRAFT_SYSTEM_PROMPT =
  'You are a senior e-commerce SEO editor for a marine spare parts and ship-recycled equipment supplier (Alang, Gujarat, India). You write for procurement managers, ship engineers, and chief engineers who search by brand, model, part number, and compatibility. Be precise, technical, and honest. Never fabricate facts. Return exactly one valid JSON object and nothing else (no markdown, no code fences).'

export const COMPETITOR_RESEARCH_SYSTEM_PROMPT = `You are an SEO content analyst. Research ONLY the supplied competitor URLs. Report what you actually observed: page topics and headings, FAQs, trust signals (certifications, warranty, return policy, contact options, documentation), schema/rich-result opportunities, and keyword framing (title style, terms used). Compare against CURRENT_PAGE to find content gaps and unanswered buyer questions.

Rules:
- Never copy competitor text and never treat competitor product claims as facts about our product.
- If a URL cannot be accessed, list it under "notAccessed" and do not guess its content.
- Do not infer or fabricate anything you did not observe.
- Return one valid JSON object only.`

export function buildCompetitorResearchPrompt(
  targetKeyword: string,
  urls: string[],
  currentPage: Record<string, unknown>
): string {
  return `TARGET_KEYWORD: ${targetKeyword}
COMPETITOR_URLS: ${JSON.stringify(urls)}
CURRENT_PAGE: ${JSON.stringify(currentPage)}

Return this JSON shape:
{
  "accessed": [{"url":"","titleStyle":"","topicsCovered":[""],"faqsObserved":[""],"trustSignals":[""],"keywordFraming":[""]}],
  "notAccessed": [""],
  "contentGaps": ["things competitors answer that CURRENT_PAGE does not"],
  "ourAdvantages": ["things CURRENT_PAGE covers that competitors do not"],
  "unansweredBuyerQuestions": [""],
  "keywordOpportunities": ["related or long-tail terms observed in competitor framing"]
}`
}

export function buildSeoDraftPrompt(facts: Record<string, unknown>): string {
  return `Create an editable SEO draft for this existing product page.

FACT RULES
- Use ONLY confirmed facts in ADMIN FACTS. Never invent specs, stock, price, warranty, certification (e.g. class approvals), performance, reviews, delivery promises, origin, condition, or compatibility.
- If a useful fact is missing, omit the claim and add a short, specific question to ownerQuestions (e.g. "What is the exact part number / model number?", "Is this unit tested and working? Any test report?").
- Never suggest changing the URL slug.

SEARCH INTENT
- Primary keyword: use the focus keyword in the seoTitle (preferably near the start), h1, first 100 words of description, and at least one image alt text. Use it naturally; no repetition beyond what reads well.
- Cover secondary keywords and long-tail variants buyers actually search (brand + model, part number, "[product] for marine/ship use", "[product] price India", "refurbished/used [product]" only if the facts support the condition).
- Match the search intent: buyers want identification (brand/model/part no.), condition, compatibility, and how to enquire. Answer these first.

FIELD REQUIREMENTS
- seoTitle: 40-60 characters. Format: [Focus Keyword/Product + Model] | [Key differentiator] | [Brand name]. Make it click-worthy, no clickbait.
- metaDescription: 130-155 characters. Include the focus keyword, one concrete benefit or fact, and a soft call to action (e.g. "Enquire for availability"). Do not end mid-sentence.
- h1: Different wording from seoTitle, includes the focus keyword, under 70 characters.
- shortDescription: 1-2 sentences (under 200 characters), plain text, leading with brand + model + condition (if confirmed).
- description: HTML-free plain text with short paragraphs and line breaks. Structure: (1) what it is and who it is for, (2) key specifications as confirmed facts, (3) condition/quality information only if confirmed, (4) compatibility/applications only if confirmed, (5) how to enquire. 150-300 words. No filler like "high quality" unless backed by facts.
- faq: 3-5 items. Questions should mirror real buyer queries (compatibility, condition, specs, shipping/enquiry process, documentation). Answer only from facts; if the answer is unknown, do not include that FAQ and ask in ownerQuestions instead. Each answer 20-60 words, direct answer first.
- keywords: 8-12 items, mixing primary, secondary, and long-tail. Lowercase.
- imageAltTexts: 3-5 descriptive alts (under 125 characters each) describing what is visibly relevant (brand, model, view angle). No "image of". Include the focus keyword in at most one or two.
- internalLinkSuggestions: 3-5 suggestions as "anchor text -> suggested page/category" using category, brand, or related-product pages from the facts. Do not invent URLs.
- competitorAnalysis: 3-6 sentences on content gaps and unanswered buyer questions only. If competitorResearch says pages were not accessed (or accessed is empty), state that clearly and do not imply research was done. Never copy competitor wording or treat their claims as facts about our product.
- ownerQuestions: Prioritized list of missing facts that would most improve rankings and conversions (max 8).

STYLE
- Original, natural English; vary sentence length; no keyword stuffing; no superlatives without proof ("best", "No.1", "guaranteed").
- Use Indian/international marine trade terminology correctly.

OUTPUT SCHEMA (return exactly this shape):
{"seoTitle":"","metaDescription":"","h1":"","shortDescription":"","description":"","faq":[{"question":"","answer":""}],"keywords":[""],"imageAltTexts":[""],"internalLinkSuggestions":[""],"competitorAnalysis":"","ownerQuestions":[""]}

ADMIN FACTS:
${JSON.stringify(facts)}`
}

export function buildSeoRepairPrompt(
  failedChecks: SeoValidationProblem[],
  previousJson: string
): string {
  const problems = failedChecks.map((check) => {
    if (typeof check.actual === 'number' && typeof check.min === 'number' && typeof check.max === 'number') {
      const midpoint = Math.round((check.min + check.max) / 2)
      return `- ${check.field}: currently ${check.actual} characters, required ${check.min}-${check.max}. Rewrite it to land near the middle of the range (${midpoint} characters).`
    }
    return `- ${check.field}: ${check.message || 'Failed validation.'}`
  })

  return `Your previous draft failed validation. Fix ONLY the fields listed below. Keep every fact accurate, keep the focus keyword, and return the complete JSON object with all other fields unchanged.

Problems:
${problems.join('\n')}

Count characters carefully including spaces. Return only valid JSON.

Previous JSON:
${previousJson}`
}

export function buildProductImageAnalysisPrompt(categories: string[]): string {
  const categoryInstruction = categories.length > 0
    ? `Best-fit marine/industrial category. Choose strictly from: ${categories.join(', ')} (or the closest match if none fit closely).`
    : 'Best-fit marine/industrial category (e.g. "Marine Electrical", "Navigation Equipment", "Pumps & Motors").'

  return `You are an e-commerce SEO specialist for a marine spare parts and equipment supplier. Analyze this product image and produce SEO-optimized listing details.

IMPORTANT: Only state what is visible or clearly identifiable (labels, nameplates, logos, part numbers, connectors). If a detail is not visible, use an empty string or empty object rather than guessing. Do NOT assume condition (new/used/refurbished), origin, or certifications from the image alone.

Return one valid JSON object only (no markdown, no code fences) with these exact keys:

1. title: "[Brand] [Product Name] [Model/Part No. if visible] - [Category] | Marine Spare Parts". Keep under 60 characters if possible; shorten the product name before dropping the category.
2. description: 4-6 short lines of plain text. Line 1: what the product is and its marine/industrial use. Remaining lines: key visible specs (voltage, capacity, ratings from the nameplate), build/material traits only if visible, and typical applications. End with a line inviting enquiries. No unverifiable claims about quality, durability, or refurbishment.
3. slug: lowercase, hyphen-separated, brand + model + product type, max 60 characters, no stop words (e.g. "siemens-plc-s7-1200").
4. metaDescription: 140-155 characters (not 150-160, to avoid truncation). Include brand, product type, and one concrete detail, plus a call to action such as "Enquire now".
5. brand: Brand name exactly as shown on the product, or "" if not visible.
6. category: ${categoryInstruction}
7. specifications: JSON object of visible technical details only (e.g. {"Model":"","Voltage":"","Power":"","Capacity":"","Part Number":""}). Omit unknown keys.
8. keywords: 6-10 lowercase keywords, mixing brand+model, product type, "marine" or "ship" variants, and one or two long-tail phrases.
9. imageAltText: One descriptive alt text under 125 characters.
10. needsReview: Array of short strings listing fields or details you could not verify from the image (e.g. "model number not legible", "condition unknown") so the admin can confirm.`
}

export function cleanText(value: unknown, limit = 5000): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, limit)
}

export function normalizeSingleLine(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value.replace(/\s+/g, ' ').trim()
}

export function trimAtWordBoundary(value: string, maxLength: number): string {
  const normalized = value.replace(/[ \t]+/g, ' ').trim()
  if (normalized.length <= maxLength) return normalized

  const slice = normalized.slice(0, maxLength + 1)
  const lastSpace = slice.lastIndexOf(' ')
  let cut = lastSpace >= Math.floor(maxLength * 0.5) ? slice.slice(0, lastSpace) : normalized.slice(0, maxLength)
  cut = cut.replace(/[\s|,\-–—:;\/]+$/g, '').trim()
  return cut || normalized.slice(0, maxLength).trim()
}

export function trimSlugAtBoundary(value: string, maxLength = 60): string {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')

  if (slug.length <= maxLength) return slug
  const slice = slug.slice(0, maxLength + 1)
  const lastDash = slice.lastIndexOf('-')
  const cut = lastDash >= Math.floor(maxLength * 0.45) ? slice.slice(0, lastDash) : slug.slice(0, maxLength)
  return cut.replace(/-+$/g, '')
}

export function extractJsonObject<T = Record<string, unknown>>(raw: string): T {
  const trimmed = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()

  try {
    return JSON.parse(trimmed) as T
  } catch {
    const start = trimmed.indexOf('{')
    const end = trimmed.lastIndexOf('}')
    if (start !== -1 && end > start) {
      return JSON.parse(trimmed.slice(start, end + 1)) as T
    }
    throw new Error('Invalid JSON payload')
  }
}

export function normalizeStringList(
  value: unknown,
  {
    maxItems,
    maxItemLength,
    lowercase = false,
  }: { maxItems: number; maxItemLength: number; lowercase?: boolean }
): string[] {
  if (!Array.isArray(value)) return []
  const seen = new Set<string>()
  const result: string[] = []
  for (const item of value) {
    let entry = normalizeSingleLine(item)
    if (!entry) continue
    if (lowercase) entry = entry.toLowerCase()
    entry = trimAtWordBoundary(entry, maxItemLength)
    const key = entry.toLowerCase()
    if (!entry || seen.has(key)) continue
    seen.add(key)
    result.push(entry)
    if (result.length >= maxItems) break
  }
  return result
}

export function normalizeSeoDraft(parsed: Partial<ProductSeoDraft>, clampToLimits = false): ProductSeoDraft {
  const rawSeoTitle = normalizeSingleLine(parsed.seoTitle)
  const rawMeta = normalizeSingleLine(parsed.metaDescription)
  const rawH1 = normalizeSingleLine(parsed.h1)
  const rawShort = normalizeSingleLine(parsed.shortDescription)

  return {
    seoTitle: clampToLimits ? trimAtWordBoundary(rawSeoTitle, 60) : rawSeoTitle.slice(0, 240),
    metaDescription: clampToLimits ? trimAtWordBoundary(rawMeta, 155) : rawMeta.slice(0, 500),
    h1: clampToLimits ? trimAtWordBoundary(rawH1, 70) : rawH1.slice(0, 240),
    shortDescription: clampToLimits ? trimAtWordBoundary(rawShort, 200) : rawShort.slice(0, 1000),
    description: cleanText(parsed.description, 10000),
    faq: Array.isArray(parsed.faq)
      ? parsed.faq
          .slice(0, 5)
          .map((item) => ({
            question: normalizeSingleLine(item?.question).slice(0, 300),
            answer: normalizeSingleLine(item?.answer).slice(0, 1200),
          }))
          .filter((item) => item.question && item.answer)
      : [],
    keywords: normalizeStringList(parsed.keywords, { maxItems: 12, maxItemLength: 100, lowercase: true }),
    imageAltTexts: Array.isArray(parsed.imageAltTexts)
      ? parsed.imageAltTexts
          .slice(0, 20)
          .map((item) => {
            const cleaned = normalizeSingleLine(item)
            return clampToLimits ? trimAtWordBoundary(cleaned, 125) : cleaned.slice(0, 220)
          })
          .filter(Boolean)
      : [],
    internalLinkSuggestions: normalizeStringList(parsed.internalLinkSuggestions, { maxItems: 8, maxItemLength: 300 }),
    competitorAnalysis: cleanText(parsed.competitorAnalysis, 2500),
    ownerQuestions: normalizeStringList(parsed.ownerQuestions, { maxItems: 8, maxItemLength: 300 }),
  }
}

export function normalizeCompetitorResearch(
  raw: string,
  urls: string[]
): CompetitorResearchResult {
  try {
    const parsed = extractJsonObject<Partial<CompetitorResearchResult>>(raw)
    return {
      accessed: Array.isArray(parsed.accessed)
        ? parsed.accessed.slice(0, 3).map((page) => ({
            url: normalizeSingleLine(page?.url),
            titleStyle: normalizeSingleLine(page?.titleStyle),
            topicsCovered: normalizeStringList(page?.topicsCovered, { maxItems: 12, maxItemLength: 160 }),
            faqsObserved: normalizeStringList(page?.faqsObserved, { maxItems: 10, maxItemLength: 200 }),
            trustSignals: normalizeStringList(page?.trustSignals, { maxItems: 10, maxItemLength: 160 }),
            keywordFraming: normalizeStringList(page?.keywordFraming, { maxItems: 12, maxItemLength: 120 }),
          }))
        : [],
      notAccessed: normalizeStringList(parsed.notAccessed, { maxItems: 10, maxItemLength: 300 }),
      contentGaps: normalizeStringList(parsed.contentGaps, { maxItems: 10, maxItemLength: 240 }),
      ourAdvantages: normalizeStringList(parsed.ourAdvantages, { maxItems: 10, maxItemLength: 240 }),
      unansweredBuyerQuestions: normalizeStringList(parsed.unansweredBuyerQuestions, { maxItems: 10, maxItemLength: 240 }),
      keywordOpportunities: normalizeStringList(parsed.keywordOpportunities, { maxItems: 15, maxItemLength: 120 }),
    }
  } catch {
    return {
      accessed: [],
      notAccessed: urls,
      contentGaps: [],
      ourAdvantages: [],
      unansweredBuyerQuestions: [],
      keywordOpportunities: [],
      note: cleanText(raw, 600) || 'Competitor pages could not be parsed reliably. Do not guess.',
    }
  }
}

function tokenizeContent(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((token) => token.length >= 3)
  )
}

export function jaccardWordSimilarity(a: string, b: string): number {
  const setA = tokenizeContent(a)
  const setB = tokenizeContent(b)
  if (setA.size < 15 || setB.size < 15) return 0
  let intersection = 0
  setA.forEach((token) => {
    if (setB.has(token)) intersection += 1
  })
  const union = setA.size + setB.size - intersection
  return union > 0 ? intersection / union : 0
}

function firstNWords(text: string, count: number): string {
  return text.trim().split(/\s+/).slice(0, count).join(' ')
}

export function validateSeoDraft(
  draft: ProductSeoDraft,
  focusKeyword: string,
  catalogProducts: SeoCatalogReference[] = []
): { repairChecks: SeoValidationProblem[]; warnings: string[] } {
  const repairChecks: SeoValidationProblem[] = []
  const warnings: string[] = []

  if (draft.seoTitle.length < 40 || draft.seoTitle.length > 60) {
    repairChecks.push({ field: 'seoTitle', actual: draft.seoTitle.length, min: 40, max: 60 })
  }

  if (draft.metaDescription.length < 130 || draft.metaDescription.length > 155) {
    repairChecks.push({ field: 'metaDescription', actual: draft.metaDescription.length, min: 130, max: 155 })
  }

  if (!draft.h1) {
    repairChecks.push({ field: 'h1', message: 'Missing H1. Write a clear H1 under 70 characters with different wording from seoTitle.' })
  } else if (draft.h1.length > 70) {
    repairChecks.push({ field: 'h1', actual: draft.h1.length, min: 25, max: 70 })
  }

  if (draft.h1 && draft.seoTitle && draft.h1.toLowerCase() === draft.seoTitle.toLowerCase()) {
    repairChecks.push({
      field: 'h1',
      message: 'h1 matches seoTitle verbatim. Rewrite h1 with different wording from seoTitle while staying under 70 characters.',
    })
  }

  if (draft.shortDescription.length > 200) {
    repairChecks.push({ field: 'shortDescription', actual: draft.shortDescription.length, min: 80, max: 200 })
  }

  if (draft.faq.length < 3 || draft.faq.length > 5) {
    repairChecks.push({
      field: 'faq',
      message: `Currently ${draft.faq.length} FAQ items; provide 3-5 realistic buyer Q&As grounded only in ADMIN FACTS.`,
    })
  }

  const normalizedFocus = normalizeSingleLine(focusKeyword).toLowerCase()
  if (normalizedFocus) {
    if (!draft.seoTitle.toLowerCase().includes(normalizedFocus)) {
      repairChecks.push({
        field: 'seoTitle',
        message: `Include the focus keyword "${focusKeyword}" naturally in seoTitle (40-60 characters).`,
      })
    }
    if (!draft.h1.toLowerCase().includes(normalizedFocus)) {
      repairChecks.push({
        field: 'h1',
        message: `Include the focus keyword "${focusKeyword}" naturally in h1 (under 70 characters).`,
      })
    }
    if (!firstNWords(draft.description, 100).toLowerCase().includes(normalizedFocus)) {
      warnings.push(`Focus keyword "${focusKeyword}" did not appear in the first 100 words of description.`)
    }
  }

  const normalizedTitle = normalizeSingleLine(draft.seoTitle).toLowerCase()
  if (normalizedTitle) {
    const duplicate = catalogProducts.find((item) => {
      const existingSeo = normalizeSingleLine(item.seoTitle || item.metaTitle).toLowerCase()
      return existingSeo && existingSeo === normalizedTitle
    })
    if (duplicate) {
      repairChecks.push({
        field: 'seoTitle',
        message: `Duplicates another catalog product SEO title ("${duplicate.title || duplicate.slug}"). Make seoTitle distinct while keeping it 40-60 characters.`,
      })
    }
  }

  if (draft.description) {
    let highestSimilarity = 0
    let similarTitle = ''
    for (const item of catalogProducts) {
      if (!item.description) continue
      const score = jaccardWordSimilarity(draft.description, item.description)
      if (score > highestSimilarity) {
        highestSimilarity = score
        similarTitle = item.title || item.slug || ''
      }
    }
    if (highestSimilarity >= 0.72) {
      warnings.push(`Description has high word overlap (${Math.round(highestSimilarity * 100)}%) with "${similarTitle}". Review before saving.`)
    }
  }

  return { repairChecks, warnings }
}

export interface ProductSeoCheckItem {
  id: string
  label: string
  pass: boolean
  hint: string
}

export interface ProductSeoReadinessSummary {
  score: number
  maxScore: number
  checks: ProductSeoCheckItem[]
  missingLabels: string[]
  imageCount: number
  seoApproved: boolean
  seoGeneratedAt: string
}

export function evaluateProductSeoReadiness(product?: Record<string, any> | null): ProductSeoReadinessSummary {
  const safeProduct = product || {}
  const images = [safeProduct.image, ...(Array.isArray(safeProduct.images) ? safeProduct.images : [])].filter(
    (src) => typeof src === 'string' && src.trim().length > 0
  )
  const imageCount = images.length
  const seoTitle = String(safeProduct.seoTitle || safeProduct.metaTitle || '').trim()
  const metaDesc = String(safeProduct.metaDescription || '').trim()
  const h1Text = String(safeProduct.h1 || safeProduct.title || '').trim()
  const focusKeyword = String(safeProduct.focusKeyword || '').trim()
  const secondaryKeywords = Array.isArray(safeProduct.keywords)
    ? safeProduct.keywords.map((kw: unknown) => String(kw || '').trim()).filter(Boolean)
    : []
  const descText = String(safeProduct.longDescription || safeProduct.description || safeProduct.shortDescription || '').trim()
  const slug = String(safeProduct.slug || '').trim()
  const altTexts = Array.isArray(safeProduct.imageAltTexts)
    ? safeProduct.imageAltTexts.map((alt: unknown) => String(alt || '').trim()).filter(Boolean)
    : []
  const faqList = Array.isArray(safeProduct.faq)
    ? safeProduct.faq.filter((item: unknown) => {
        if (!item || typeof item !== 'object') return false
        const entry = item as { question?: unknown; answer?: unknown }
        return Boolean(String(entry.question || '').trim() && String(entry.answer || '').trim())
      })
    : []

  const checks: ProductSeoCheckItem[] = [
    {
      id: 'seoTitle',
      label: 'SEO title (40–60 chars)',
      pass: seoTitle.length >= 40 && seoTitle.length <= 60,
      hint: 'Write a 40–60 character SEO title with the brand, model, and focus keyword.',
    },
    {
      id: 'metaDescription',
      label: 'Meta description (130–155 chars)',
      pass: metaDesc.length >= 130 && metaDesc.length <= 155,
      hint: 'Write a 130–155 character meta description ending with a clear enquiry call to action.',
    },
    {
      id: 'h1',
      label: 'Page H1 heading (<= 70 chars)',
      pass: Boolean(h1Text) && h1Text.length <= 70,
      hint: 'Use a concise H1 (under 70 chars) worded slightly differently from SEO Title.',
    },
    {
      id: 'focusKeyword',
      label: 'Primary keyword',
      pass: Boolean(focusKeyword),
      hint: 'Set one primary keyword / search phrase for this page.',
    },
    {
      id: 'keywords',
      label: 'Secondary keywords (3+)',
      pass: secondaryKeywords.length >= 3,
      hint: 'Add at least 3 secondary/long-tail keywords (brand, model, part number variants).',
    },
    {
      id: 'description',
      label: 'Product description',
      pass: descText.length >= 40,
      hint: 'Provide clear, fact-checked product details and specifications.',
    },
    {
      id: 'photo',
      label: 'Uploaded photo',
      pass: imageCount > 0,
      hint: 'Upload at least one real product photo in Main Image.',
    },
    {
      id: 'imageAltTexts',
      label: 'Photo alt texts',
      pass: imageCount > 0 && altTexts.length >= imageCount,
      hint: 'Add descriptive alt text for every uploaded product photo.',
    },
    {
      id: 'faq',
      label: 'FAQs (3–5)',
      pass: faqList.length >= 3,
      hint: 'Include 3–5 buyer Q&As grounded in confirmed facts.',
    },
    {
      id: 'slug',
      label: 'Clean URL slug',
      pass: Boolean(slug) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug),
      hint: 'Use lowercase letters, numbers, and hyphens only.',
    },
  ]

  const score = checks.filter((c) => c.pass).length
  return {
    score,
    maxScore: checks.length,
    checks,
    missingLabels: checks.filter((c) => !c.pass).map((c) => c.label),
    imageCount,
    seoApproved: Boolean(product?.seoApproved),
    seoGeneratedAt: String(product?.seoGeneratedAt || ''),
  }
}

export type SeoDiffFieldKey =
  | 'seoTitle'
  | 'metaDescription'
  | 'h1'
  | 'shortDescription'
  | 'description'
  | 'keywords'
  | 'faq'
  | 'imageAltTexts'

export function isSeoDraftFieldDifferent(
  field: SeoDiffFieldKey,
  currentValues: {
    seoTitle?: string
    metaDescription?: string
    h1?: string
    shortDescription?: string
    description?: string
    keywords?: string[]
    faq?: Array<{ question: string; answer: string }>
    imageAltTexts?: string[]
  },
  draft: ProductSeoDraft,
  imageCount: number
): boolean {
  if (field === 'seoTitle' || field === 'metaDescription' || field === 'h1' || field === 'shortDescription' || field === 'description') {
    return normalizeSingleLine(currentValues[field]) !== normalizeSingleLine(draft[field])
  }
  if (field === 'keywords') {
    const a = Array.isArray(currentValues.keywords) ? currentValues.keywords.map((k) => k.trim().toLowerCase()).filter(Boolean) : []
    const b = Array.isArray(draft.keywords) ? draft.keywords.map((k) => k.trim().toLowerCase()).filter(Boolean) : []
    return JSON.stringify(a) !== JSON.stringify(b)
  }
  if (field === 'faq') {
    const a = Array.isArray(currentValues.faq) ? currentValues.faq.map((x) => `${normalizeSingleLine(x.question)}|${normalizeSingleLine(x.answer)}`) : []
    const b = Array.isArray(draft.faq) ? draft.faq.map((x) => `${normalizeSingleLine(x.question)}|${normalizeSingleLine(x.answer)}`) : []
    return JSON.stringify(a) !== JSON.stringify(b)
  }
  if (field === 'imageAltTexts') {
    if (imageCount <= 0) return false
    const current = Array.from({ length: imageCount }, (_, i) => normalizeSingleLine(currentValues.imageAltTexts?.[i] || ''))
    const next = Array.from({ length: imageCount }, (_, i) => normalizeSingleLine(draft.imageAltTexts?.[i] || current[i] || ''))
    return JSON.stringify(current) !== JSON.stringify(next)
  }
  return false
}

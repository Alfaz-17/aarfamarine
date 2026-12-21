import React, { useEffect, useMemo, useState } from 'react'
import { Check, CheckCircle2, AlertTriangle, Loader2, Plus, Save, Sparkles, Trash2, Undo2, Image as ImageIcon } from 'lucide-react'
import api from '@/lib/api'
import {
  ProductSeoDraft,
  SeoDiffFieldKey,
  evaluateProductSeoReadiness,
  isSeoDraftFieldDifferent,
} from '@/lib/seo-prompts'

export interface ProductSeoFormValues {
  slug: string
  canonicalSlug?: string
  seoTitle: string
  metaDescription: string
  h1: string
  shortDescription: string
  condition: string
  availability?: string
  sku?: string
  conditionNote: string
  includedItems?: string
  notIncluded?: string
  focusKeyword?: string
  seoApproved?: boolean
  seoGeneratedAt?: string
  seoPromptVersion?: string
  noindex?: boolean
  faq: Array<{ question: string; answer: string }>
  imageAltTexts: string[]
  title?: string
  brandName?: string
  description?: string
  keywords?: string[]
  specifications?: Record<string, unknown>
}

interface AdminProductSeoFieldsProps {
  values: ProductSeoFormValues
  onChange: (name: string, value: any) => void
  onBatchChange?: (updates: Partial<ProductSeoFormValues>) => void
  galleryPreviews: string[]
  productFacts?: Record<string, unknown>
  savedSnapshot?: Partial<ProductSeoFormValues> | null
  onSaveSeo?: () => Promise<void>
  isSavingSeo?: boolean
  pendingImageUploadCount?: number
}

const DIFF_FIELDS: Array<{ key: SeoDiffFieldKey; label: string }> = [
  { key: 'seoTitle', label: 'SEO Title (40–60 chars)' },
  { key: 'h1', label: 'Page H1 Heading' },
  { key: 'metaDescription', label: 'Meta Description (130–155 chars)' },
  { key: 'shortDescription', label: 'Short Summary' },
  { key: 'description', label: 'Full Product Description' },
  { key: 'keywords', label: 'SEO Keywords' },
  { key: 'imageAltTexts', label: 'Uploaded Photo Alt Texts' },
  { key: 'faq', label: 'Buyer FAQs (3–5)' },
]

function summarizeFieldValue(key: SeoDiffFieldKey, val: unknown): string {
  if (key === 'keywords') {
    const arr = Array.isArray(val) ? val.filter(Boolean) : []
    return arr.length ? `${arr.length} keywords: ${arr.slice(0, 5).join(', ')}${arr.length > 5 ? '…' : ''}` : '(none)'
  }
  if (key === 'faq') {
    const arr = Array.isArray(val) ? val : []
    return arr.length ? `${arr.length} Q&As (${arr[0]?.question || ''})` : '(none)'
  }
  if (key === 'imageAltTexts') {
    const arr = Array.isArray(val) ? val.filter(Boolean) : []
    return arr.length ? `${arr.length} alt text(s): ${arr[0]}` : '(none)'
  }
  const str = String(val || '').trim()
  if (!str) return '(empty)'
  return str.length > 140 ? `${str.slice(0, 140)}…` : str
}

function getDraftValueForField(
  draft: ProductSeoDraft,
  field: SeoDiffFieldKey,
  galleryCount: number,
  currentAltTexts: string[]
): ProductSeoDraft[SeoDiffFieldKey] {
  if (field === 'imageAltTexts') {
    return Array.from({ length: galleryCount }, (_, index) => draft.imageAltTexts[index] || currentAltTexts[index] || '')
  }
  return draft[field]
}

export function AdminProductSeoFields({
  values,
  onChange,
  onBatchChange,
  galleryPreviews,
  productFacts,
  savedSnapshot,
  onSaveSeo,
  isSavingSeo = false,
  pendingImageUploadCount = 0,
}: AdminProductSeoFieldsProps): React.ReactElement {
  const [audience, setAudience] = useState('')
  const [competitorUrls, setCompetitorUrls] = useState('')
  const [competitorNotes, setCompetitorNotes] = useState('')
  const [keywordsText, setKeywordsText] = useState(
    Array.isArray(values.keywords) ? values.keywords.join(', ') : ''
  )
  const [draft, setDraft] = useState<ProductSeoDraft | null>(null)
  const [draftWarnings, setDraftWarnings] = useState<string[]>([])
  const [preDraftValues, setPreDraftValues] = useState<Partial<ProductSeoFormValues> | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [aiStatus, setAiStatus] = useState<{ type: 'info' | 'success' | 'error'; text: string } | null>(null)

  const keywordsSignature = Array.isArray(values.keywords) ? values.keywords.join(', ') : ''
  useEffect(() => {
    const normalizedInput = keywordsText
      .split(',')
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean)
      .join(', ')
    const normalizedProp = Array.isArray(values.keywords)
      ? values.keywords.map((item) => item.trim().toLowerCase()).filter(Boolean).join(', ')
      : ''
    if (normalizedInput !== normalizedProp) {
      setKeywordsText(keywordsSignature)
    }
    // Sync external updates (AI apply / product switch) without clobbering trailing commas while typing
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keywordsSignature])

  const applyUpdates = (updates: Partial<ProductSeoFormValues>): void => {
    if (onBatchChange) {
      onBatchChange(updates)
      return
    }
    for (const [key, val] of Object.entries(updates)) {
      onChange(key, val)
    }
  }

  const effectiveTitle = String(productFacts?.title || values.title || '').trim()
  const activeFocusKeyword = String(values.focusKeyword || '').trim()

  const readiness = useMemo(
    () =>
      evaluateProductSeoReadiness({
        ...values,
        image: galleryPreviews[0] || '',
        images: galleryPreviews.slice(1),
      }),
    [values, galleryPreviews]
  )

  const hasUnsavedChanges = useMemo(() => {
    if (!savedSnapshot) return false
    const scalarKeys: Array<keyof ProductSeoFormValues> = [
      'slug',
      'canonicalSlug',
      'seoTitle',
      'metaDescription',
      'h1',
      'shortDescription',
      'condition',
      'availability',
      'sku',
      'conditionNote',
      'description',
      'focusKeyword',
      'seoApproved',
      'noindex',
    ]
    for (const k of scalarKeys) {
      if ((values[k] ?? '') !== (savedSnapshot[k] ?? '')) return true
    }
    if (JSON.stringify(values.faq || []) !== JSON.stringify(savedSnapshot.faq || [])) return true
    if (JSON.stringify(values.keywords || []) !== JSON.stringify(savedSnapshot.keywords || [])) return true
    if (JSON.stringify(values.imageAltTexts || []) !== JSON.stringify(savedSnapshot.imageAltTexts || [])) return true
    return false
  }, [values, savedSnapshot])

  const generateDraft = async (): Promise<void> => {
    setIsGenerating(true)
    setDraft(null)
    setDraftWarnings([])
    setPreDraftValues(null)
    setAiStatus({ type: 'info', text: 'Generating AI SEO draft from your confirmed product details…' })
    try {
      const response = await api.post('/ai/seo-draft', {
        product: {
          ...productFacts,
          title: effectiveTitle,
          brand: productFacts?.brand || values.brandName,
          partNumber: values.sku || productFacts?.partNumber,
          description: productFacts?.description || values.description,
          specifications: productFacts?.specifications || values.specifications || {},
          keywords: productFacts?.keywords || values.keywords || [],
          slug: values.slug,
          condition: values.condition,
          currentSeoTitle: values.seoTitle,
          currentMetaDescription: values.metaDescription,
        },
        focusKeyword: activeFocusKeyword,
        audience,
        competitorUrls,
        competitorNotes,
      })

      const generated = response.data.draft as ProductSeoDraft
      setDraft(generated)
      setDraftWarnings(Array.isArray(response.data.warnings) ? response.data.warnings : [])
      setPreDraftValues({
        seoTitle: values.seoTitle,
        metaDescription: values.metaDescription,
        h1: values.h1,
        shortDescription: values.shortDescription,
        description: values.description,
        faq: values.faq,
        keywords: values.keywords,
        imageAltTexts: values.imageAltTexts,
      })
      setAiStatus({
        type: 'success',
        text: response.data.note || 'AI SEO draft ready below. Review each change, apply what you want, and then Save.',
      })
    } catch (error: any) {
      setAiStatus({
        type: 'error',
        text: error.response?.data?.error || 'Could not generate the draft. Your current form fields were not changed.',
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const applySingleField = (field: SeoDiffFieldKey): void => {
    if (!draft) return
    const val = getDraftValueForField(draft, field, galleryPreviews.length, values.imageAltTexts)
    const nowStamp = new Date().toLocaleString()
    applyUpdates({
      [field]: val,
      ...(activeFocusKeyword ? { focusKeyword: activeFocusKeyword } : {}),
      seoGeneratedAt: nowStamp,
      seoPromptVersion: 'v2',
    } as Partial<ProductSeoFormValues>)
    setAiStatus({ type: 'info', text: `Applied AI update to "${DIFF_FIELDS.find((f) => f.key === field)?.label}". Remember to Save to update the live site.` })
  }

  const revertSingleField = (field: SeoDiffFieldKey): void => {
    if (!preDraftValues || !(field in preDraftValues)) return
    onChange(field, preDraftValues[field])
  }

  const applyAllDraft = (): void => {
    if (!draft) return
    const nowStamp = new Date().toLocaleString()
    const updates: Partial<ProductSeoFormValues> = {
      seoTitle: draft.seoTitle,
      metaDescription: draft.metaDescription,
      h1: draft.h1,
      shortDescription: draft.shortDescription,
      description: draft.description,
      faq: draft.faq,
      keywords: draft.keywords,
      ...(activeFocusKeyword ? { focusKeyword: activeFocusKeyword } : {}),
      seoGeneratedAt: nowStamp,
      seoPromptVersion: 'v2',
    }
    if (galleryPreviews.length) {
      updates.imageAltTexts = galleryPreviews.map((_, index) => draft.imageAltTexts[index] || values.imageAltTexts[index] || '')
    }
    applyUpdates(updates)
    setAiStatus({
      type: 'success',
      text: 'All AI SEO suggestions applied to the form! Review the fields below, check "Approved for public pages", and click Save SEO.',
    })
  }

  const diffRows = useMemo(() => {
    if (!draft) return []
    return DIFF_FIELDS.map((item) => {
      const stillDiffers = isSeoDraftFieldDifferent(item.key, values, draft, galleryPreviews.length)
      const baseline = preDraftValues ?? values
      const changedFromOriginal = isSeoDraftFieldDifferent(item.key, baseline, draft, galleryPreviews.length)
      const isApplied = !stillDiffers && changedFromOriginal
      return {
        ...item,
        stillDiffers,
        changedFromOriginal,
        isApplied,
        currentText: summarizeFieldValue(item.key, values[item.key]),
        draftText: summarizeFieldValue(item.key, getDraftValueForField(draft, item.key, galleryPreviews.length, values.imageAltTexts)),
      }
    })
  }, [draft, values, preDraftValues, galleryPreviews.length])

  const pendingDraftCount = diffRows.filter((r) => r.stillDiffers).length
  const appliedDraftCount = diffRows.filter((r) => r.isApplied).length

  const handleFaqChange = (idx: number, field: 'question' | 'answer', val: string): void => {
    const next = [...values.faq]
    next[idx] = { ...next[idx], [field]: val }
    onChange('faq', next)
  }

  const handleAddFaq = (): void => {
    onChange('faq', [...values.faq, { question: '', answer: '' }])
  }

  const handleRemoveFaq = (idx: number): void => {
    onChange(
      'faq',
      values.faq.filter((_, i) => i !== idx)
    )
  }

  const handleAltChange = (idx: number, val: string): void => {
    const next = galleryPreviews.map((_, i) => values.imageAltTexts[i] || '')
    next[idx] = val
    onChange('imageAltTexts', next)
  }

  const slugValid = Boolean(values.slug.trim()) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(values.slug.trim())
  const seoTitleLen = values.seoTitle.length
  const metaDescLen = values.metaDescription.length
  const h1Len = values.h1.length

  return (
    <section className="space-y-6 rounded border border-slate-200 bg-white p-6 text-slate-900 shadow-sm" aria-labelledby="seo-panel-heading">
      {/* Top Header with Live SEO Readiness & Save Status */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 id="seo-panel-heading" className="m-0 text-base font-extrabold uppercase tracking-tight text-slate-900">
            AI SEO &amp; Search Optimization
          </h2>
          <p className="mb-0 mt-1 text-xs text-slate-600">
            1. Generate AI draft → 2. Review &amp; apply changes → 3. Approve &amp; Save.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded border px-3 py-1.5 text-xs font-bold ${
              readiness.score === readiness.maxScore
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-amber-300 bg-amber-50 text-amber-800'
            }`}
          >
            SEO Readiness {readiness.score}/{readiness.maxScore}
          </span>

          {hasUnsavedChanges ? (
            <span className="rounded border border-amber-400 bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900">
              Unsaved Changes (Not Saved Yet)
            </span>
          ) : values.seoApproved ? (
            <span className="rounded border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
              ✓ Approved &amp; Saved
            </span>
          ) : values.seoGeneratedAt ? (
            <span className="rounded border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-900">
              AI Draft Saved · Pending Approval
            </span>
          ) : (
            <span className="rounded border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
              Not Optimized Yet
            </span>
          )}
        </div>
      </div>

      {/* Uploaded Product Photos Status Bar */}
      <div className="rounded border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
            <ImageIcon className="h-4 w-4 text-[#1E5FA6]" />
            <span>
              Uploaded Photos ({galleryPreviews.length})
              {pendingImageUploadCount > 0 ? ` · ${pendingImageUploadCount} new file(s) ready for upload` : ''}
            </span>
          </div>
          {galleryPreviews.length > 0 ? (
            <span className="text-[11px] font-semibold text-emerald-700">✓ Photos linked for Google &amp; Alt Texts</span>
          ) : (
            <span className="text-[11px] font-semibold text-amber-800">
              ⚠ No photo uploaded yet — upload a Main Image first to add photo alt texts.
            </span>
          )}
        </div>

        {galleryPreviews.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2.5">
            {galleryPreviews.map((src, idx) => (
              <div key={`${src}-${idx}`} className="flex items-center gap-2 rounded border border-slate-200 bg-white p-1.5 pr-2.5">
                <img
                  src={src}
                  alt={values.imageAltTexts[idx] || `Uploaded photo ${idx + 1}`}
                  className="h-10 w-10 rounded object-cover border border-slate-200"
                />
                <div className="text-[10px] leading-tight">
                  <div className="font-bold text-slate-800">{idx === 0 ? 'Main Photo' : `Gallery #${idx}`}</div>
                  <div className={values.imageAltTexts[idx]?.trim() ? 'text-emerald-700' : 'text-amber-700'}>
                    {values.imageAltTexts[idx]?.trim() ? 'Alt text set ✓' : 'Missing alt text'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Step 1: AI SEO Generator */}
      <div className="space-y-4 rounded border border-[#1E5FA6]/30 bg-sky-50/40 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="m-0 flex items-center gap-2 text-sm font-bold text-slate-900">
              <Sparkles className="h-4 w-4 text-[#1E5FA6]" /> Step 1: Generate AI SEO Draft
            </h3>
            <p className="mb-0 mt-1 text-xs text-slate-600">
              Generates improved title, H1, meta description, structured copy, keywords, FAQs, and alt texts. Nothing changes until you apply below.
            </p>
          </div>
          <button
            type="button"
            onClick={generateDraft}
            disabled={isGenerating || !effectiveTitle}
            className="inline-flex cursor-pointer items-center gap-2 rounded border-0 bg-[#1E5FA6] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#174b85] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {isGenerating ? 'Generating AI Draft…' : draft ? 'Regenerate AI Draft' : 'Generate AI SEO Draft'}
          </button>
        </div>

        {!effectiveTitle && (
          <p className="m-0 rounded border border-amber-300 bg-amber-50 p-2.5 text-xs font-medium text-amber-900">
            Enter a <strong>Product Name</strong> above first to enable AI SEO generation.
          </p>
        )}

        <div className="grid gap-3 md:grid-cols-2">
          <label className="space-y-1 text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Primary Keyword (Focus Keyword) <span className="font-normal normal-case text-slate-500">(target search query)</span>
            <input
              value={values.focusKeyword || ''}
              onChange={(event) => onChange('focusKeyword', event.target.value)}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs font-normal text-slate-900 outline-none focus:border-[#1E5FA6]"
              placeholder="e.g. used Furuno AT-1560-15"
            />
          </label>
          <label className="space-y-1 text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Target Buyer <span className="font-normal normal-case text-slate-500">(optional)</span>
            <input
              value={audience}
              onChange={(event) => setAudience(event.target.value)}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs font-normal text-slate-900 outline-none focus:border-[#1E5FA6]"
              placeholder="e.g. Chief engineers, marine superintendents"
            />
          </label>
        </div>

        <details className="text-xs text-slate-700">
          <summary className="cursor-pointer font-semibold text-slate-800">Optional: Competitor URLs or research notes</summary>
          <div className="mt-2 space-y-2">
            <input
              aria-label="Competitor URLs"
              value={competitorUrls}
              onChange={(event) => setCompetitorUrls(event.target.value)}
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
              placeholder="Up to 3 HTTPS competitor URLs (space or comma separated)"
            />
            <textarea
              aria-label="Competitor page observations"
              value={competitorNotes}
              onChange={(event) => setCompetitorNotes(event.target.value)}
              className="min-h-[75px] w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
              placeholder="Topics or questions competitors cover cleanly (never paste their copy)."
            />
          </div>
        </details>

        {aiStatus && (
          <div
            role="status"
            className={`rounded border p-3 text-xs font-medium ${
              aiStatus.type === 'error'
                ? 'border-red-300 bg-red-50 text-red-900'
                : aiStatus.type === 'success'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-sky-300 bg-white text-slate-800'
            }`}
          >
            {aiStatus.text}
          </div>
        )}

        {/* Step 2: AI Diff Review Table (shows exact What Changed / Apply Status) */}
        {draft && (
          <div className="space-y-4 rounded border border-slate-300 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h4 className="m-0 text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Step 2: Review AI Changes (Current vs AI Draft)
                </h4>
                <p className="mb-0 mt-0.5 text-[11px] text-slate-600">
                  {pendingDraftCount > 0
                    ? `${pendingDraftCount} field(s) have unapplied AI updates · ${appliedDraftCount} applied.`
                    : 'All suggested AI updates have been applied to the form below.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {pendingDraftCount > 0 && (
                  <button
                    type="button"
                    onClick={applyAllDraft}
                    className="cursor-pointer rounded border-0 bg-emerald-600 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-700"
                  >
                    Apply All Changes ({pendingDraftCount})
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setDraft(null)}
                  className="cursor-pointer rounded border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Hide Draft
                </button>
              </div>
            </div>

            {draftWarnings.length > 0 && (
              <div className="rounded border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                <strong className="flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5" /> Validation notices:
                </strong>
                <ul className="mb-0 mt-1 list-disc pl-5">
                  {draftWarnings.map((warning, i) => (
                    <li key={i}>{warning}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="divide-y divide-slate-200">
              {diffRows.map((row) => (
                <div key={row.key} className="grid gap-3 py-3 md:grid-cols-[180px_1fr_1fr_auto] md:items-start">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{row.label}</div>
                    <div className="mt-1">
                      {row.isApplied ? (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          <Check className="h-3 w-3" /> Applied
                        </span>
                      ) : row.stillDiffers ? (
                        <span className="inline-block rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                          Changed
                        </span>
                      ) : (
                        <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                          Unchanged
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="rounded bg-slate-50 p-2 text-[11px] text-slate-600">
                    <span className="block text-[9px] font-bold uppercase text-slate-400">Current</span>
                    {row.currentText}
                  </div>

                  <div className="rounded bg-sky-50/70 p-2 text-[11px] text-slate-900">
                    <span className="block text-[9px] font-bold uppercase text-[#1E5FA6]">AI Improved Draft</span>
                    {row.draftText}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {row.stillDiffers ? (
                      <button
                        type="button"
                        onClick={() => applySingleField(row.key)}
                        className="cursor-pointer rounded border border-[#1E5FA6] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#1E5FA6] hover:bg-sky-50"
                      >
                        Apply
                      </button>
                    ) : row.isApplied && preDraftValues ? (
                      <button
                        type="button"
                        onClick={() => revertSingleField(row.key)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        <Undo2 className="h-3 w-3" /> Undo
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            {draft.ownerQuestions.length > 0 && (
              <div className="rounded border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <strong>Questions to double-check against your physical stock:</strong>
                <ul className="mb-0 mt-1 list-disc pl-5">
                  {draft.ownerQuestions.map((q, index) => (
                    <li key={index}>{q}</li>
                  ))}
                </ul>
              </div>
            )}

            {draft.competitorAnalysis && (
              <div className="rounded border border-sky-200 bg-sky-50 p-3 text-xs text-slate-800">
                <strong>Competitor Content Gaps:</strong>
                <p className="mb-0 mt-1 whitespace-pre-wrap leading-relaxed">{draft.competitorAnalysis}</p>
              </div>
            )}

            {draft.internalLinkSuggestions.length > 0 && (
              <div className="text-xs text-slate-600">
                <strong className="text-slate-800">Suggested internal links:</strong> {draft.internalLinkSuggestions.join(' · ')}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Editable SEO Fields (All live SEO & Schema fields) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Primary Keyword (Focus Keyword)
          </label>
          <input
            name="focusKeyword"
            placeholder="e.g. used Furuno GP-90 GPS navigator"
            className="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
            value={values.focusKeyword || ''}
            onChange={(e) => onChange('focusKeyword', e.target.value)}
          />
          <p className="m-0 text-[10px] text-slate-500">
            Used in SEO Title, H1, description intro, and page meta keywords.
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
              Secondary Keywords (comma separated)
            </label>
            <span className="font-mono text-[10px] text-slate-500">
              {Array.isArray(values.keywords) ? values.keywords.filter(Boolean).length : 0} keywords
            </span>
          </div>
          <input
            name="keywords"
            placeholder="furuno gp-90, used marine gps, alang navigation spares"
            className="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
            value={keywordsText}
            onChange={(e) => {
              const raw = e.target.value
              setKeywordsText(raw)
              onChange(
                'keywords',
                raw
                  .split(',')
                  .map((item) => item.trim().toLowerCase())
                  .filter(Boolean)
              )
            }}
          />
          <p className="m-0 text-[10px] text-slate-500">
            Added to the page meta keywords tag alongside your primary keyword.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
            URL Slug (Lowercase Hyphens)
          </label>
          <input
            name="slug"
            placeholder="used-furuno-gp-90-gps-navigator"
            className="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
            value={values.slug}
            onChange={(e) => onChange('slug', e.target.value)}
          />
          <p className={`m-0 text-[10px] ${!values.slug ? 'text-slate-500' : slugValid ? 'text-emerald-700' : 'text-amber-700'}`}>
            {!values.slug
              ? 'Auto-generated if left blank.'
              : slugValid
                ? 'Valid URL slug.'
                : 'Lowercase letters, numbers, hyphens only.'}
          </p>
        </div>

        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Canonical URL Override <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input
            name="canonicalSlug"
            placeholder="Leave blank to match URL slug"
            className="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
            value={values.canonicalSlug || ''}
            onChange={(e) => onChange('canonicalSlug', e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Part No. / SKU (Schema MPN)
          </label>
          <input
            name="sku"
            placeholder="e.g. AT-1560-15"
            className="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
            value={values.sku || ''}
            onChange={(e) => onChange('sku', e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Condition (Schema ItemCondition)
          </label>
          <select
            name="condition"
            className="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-900 outline-none focus:border-[#1E5FA6]"
            value={values.condition}
            onChange={(e) => onChange('condition', e.target.value)}
          >
            <option value="used">Used</option>
            <option value="reconditioned">Reconditioned</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Stock Availability (Schema &amp; Spec Table)
          </label>
          <select
            name="availability"
            className="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-900 outline-none focus:border-[#1E5FA6]"
            value={values.availability || 'in-stock'}
            onChange={(e) => onChange('availability', e.target.value)}
          >
            <option value="in-stock">In Stock</option>
            <option value="on-demand">On Demand</option>
            <option value="out-of-stock">Available on Sourcing Request</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
              SEO Title (Target 40–60 chars)
            </label>
            <span className={`font-mono text-[10px] font-bold ${seoTitleLen >= 40 && seoTitleLen <= 60 ? 'text-emerald-700' : 'text-amber-700'}`}>
              {seoTitleLen}/60
            </span>
          </div>
          <input
            name="seoTitle"
            maxLength={60}
            placeholder="Used Brand Model Product | Aarfa Marine"
            className="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
            value={values.seoTitle}
            onChange={(e) => onChange('seoTitle', e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
              Page H1 Heading (Under 70 chars)
            </label>
            <span className={`font-mono text-[10px] font-bold ${h1Len > 0 && h1Len <= 70 ? 'text-emerald-700' : 'text-slate-500'}`}>
              {h1Len}/70
            </span>
          </div>
          <input
            name="h1"
            placeholder="Used Furuno GP-90 GPS Navigator"
            className="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
            value={values.h1}
            onChange={(e) => onChange('h1', e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Meta Description (Target 130–155 chars)
          </label>
          <span className={`font-mono text-[10px] font-bold ${metaDescLen >= 130 && metaDescLen <= 155 ? 'text-emerald-700' : 'text-amber-700'}`}>
            {metaDescLen}/155
          </span>
        </div>
        <textarea
          name="metaDescription"
          maxLength={155}
          placeholder="Brand model in used condition with key confirmed fact, worldwide supply. Enquire for availability."
          className="min-h-[75px] w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
          value={values.metaDescription}
          onChange={(e) => onChange('metaDescription', e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Short Description (Intro Summary, under 200 chars)
          </label>
          <span className="font-mono text-[10px] text-slate-500">{values.shortDescription.length}/200</span>
        </div>
        <textarea
          name="shortDescription"
          placeholder="Concise summary of unit, vessel fit, and confirmed condition."
          className="min-h-[68px] w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
          value={values.shortDescription}
          onChange={(e) => onChange('shortDescription', e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Full Product SEO Description <span className="font-normal text-slate-500">(synced with Description)</span>
          </label>
          <span className="font-mono text-[10px] text-slate-500">{(values.description || '').trim().split(/\s+/).filter(Boolean).length} words</span>
        </div>
        <textarea
          name="seoDescriptionBody"
          placeholder="Factual description covering equipment role, confirmed specs, condition, and how to enquire."
          className="min-h-[120px] w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
          value={values.description || ''}
          onChange={(e) => onChange('description', e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
          Condition &amp; Inspection Note
        </label>
        <textarea
          name="conditionNote"
          placeholder="Physical inspection status, testing confirmation, and quotation warranty terms."
          className="min-h-[68px] w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
          value={values.conditionNote}
          onChange={(e) => onChange('conditionNote', e.target.value)}
        />
      </div>

      {/* Image Alt Texts paired directly with Uploaded Image Thumbnails */}
      <div className="space-y-3">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
          Image Alt Texts ({galleryPreviews.length} uploaded image{galleryPreviews.length === 1 ? '' : 's'})
        </label>
        {galleryPreviews.length === 0 ? (
          <p className="m-0 rounded border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
            Upload a main or gallery product image to edit image alt text descriptions.
          </p>
        ) : (
          <div className="space-y-2.5">
            {galleryPreviews.map((src, idx) => {
              const altVal = values.imageAltTexts[idx] || ''
              return (
                <div key={`${src}-${idx}`} className="flex items-center gap-3 rounded border border-slate-200 bg-slate-50 p-2.5">
                  <img
                    src={src}
                    alt={altVal || `Product preview ${idx + 1}`}
                    className="h-12 w-12 shrink-0 rounded border border-slate-200 bg-white object-cover"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-slate-700">{idx === 0 ? 'Main Image Alt Text' : `Gallery Image #${idx} Alt Text`}</span>
                      <span className={`font-mono ${altVal.length > 0 && altVal.length <= 125 ? 'text-emerald-700' : 'text-slate-500'}`}>
                        {altVal.length}/125
                      </span>
                    </div>
                    <input
                      maxLength={125}
                      placeholder="e.g. Furuno AT-1560-15 ATU front nameplate view"
                      className="w-full rounded border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
                      value={altVal}
                      onChange={(e) => handleAltChange(idx, e.target.value)}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Buyer FAQs */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Product FAQs ({values.faq.length} — 3 to 5 recommended)
          </label>
          <button
            type="button"
            onClick={handleAddFaq}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-700 hover:border-[#1E5FA6] hover:text-[#1E5FA6]"
          >
            <Plus className="h-3.5 w-3.5" /> Add FAQ
          </button>
        </div>
        {values.faq.map((row, idx) => (
          <div key={idx} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold text-slate-500">FAQ #{idx + 1}</span>
              <button
                type="button"
                onClick={() => handleRemoveFaq(idx)}
                className="cursor-pointer border-0 bg-transparent text-red-600 hover:text-red-700"
                title="Remove FAQ"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <input
              placeholder="Question"
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
              value={row.question}
              onChange={(e) => handleFaqChange(idx, 'question', e.target.value)}
            />
            <textarea
              placeholder="Answer"
              className="min-h-[55px] w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
              value={row.answer}
              onChange={(e) => handleFaqChange(idx, 'answer', e.target.value)}
            />
          </div>
        ))}
      </div>

      {/* Google Search Result Preview + Live Readiness Pills */}
      <div className="space-y-3 border-t border-slate-200 pt-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">Google Search Preview &amp; Checklist</div>
        <div className="rounded border border-slate-200 bg-slate-50 p-4">
          <div className="text-sm font-semibold text-blue-800">{values.seoTitle || effectiveTitle || 'SEO Title Preview'}</div>
          <div className="mt-0.5 text-xs text-emerald-800">https://aarfamarine.com/products/{values.canonicalSlug || values.slug || 'product-slug'}</div>
          <p className="mb-0 mt-1 text-xs leading-relaxed text-slate-600">
            {values.metaDescription || 'Meta description preview will appear here once entered or generated with AI.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px]">
          {readiness.checks.map((item) => (
            <span key={item.id} title={item.hint} className={item.pass ? 'font-semibold text-emerald-700' : 'text-slate-500'}>
              {item.pass ? '✓' : '○'} {item.label}
            </span>
          ))}
        </div>
      </div>

      {/* Step 3: Approve, Noindex & Direct Save Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded border border-slate-200 bg-slate-50 p-4">
        <div className="space-y-1.5">
          <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-900">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[#1E5FA6]"
              checked={Boolean(values.seoApproved)}
              onChange={(e) => onChange('seoApproved', e.target.checked)}
            />
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Approved &amp; Ready (mark this product SEO as done)
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-[11px] font-semibold text-slate-700">
            <input
              type="checkbox"
              className="h-3.5 w-3.5 accent-amber-600"
              checked={Boolean(values.noindex)}
              onChange={(e) => onChange('noindex', e.target.checked)}
            />
            Noindex (keep live URL off Google search if thin or incomplete)
          </label>
          {values.seoGeneratedAt && (
            <p className="m-0 pl-6 text-[10px] text-slate-500">
              AI SEO timestamp: {values.seoGeneratedAt} · Prompt {values.seoPromptVersion || 'v2'}
            </p>
          )}
        </div>

        {onSaveSeo ? (
          <div className="flex flex-col items-end gap-1">
            <button
              type="button"
              disabled={isSavingSeo}
              onClick={onSaveSeo}
              className="inline-flex cursor-pointer items-center gap-2 rounded border-0 bg-emerald-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSavingSeo ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {isSavingSeo ? 'Saving SEO…' : hasUnsavedChanges ? 'Save SEO Changes Now' : 'Save SEO'}
            </button>
            {pendingImageUploadCount > 0 && (
              <span className="text-[10px] font-semibold text-amber-800">
                Note: You also added new photo files — use &quot;Save Changes&quot; to upload images too.
              </span>
            )}
          </div>
        ) : (
          <span className="text-[11px] font-semibold text-slate-600">
            Click &quot;Add Product to Catalog&quot; below to save product + SEO together.
          </span>
        )}
      </div>
    </section>
  )
}

import React, { useState } from 'react'
import { Loader2, Plus, Sparkles, Trash2 } from 'lucide-react'
import api from '@/lib/api'

export interface ProductSeoFormValues {
  slug: string
  seoTitle: string
  metaDescription: string
  h1: string
  shortDescription: string
  condition: string
  conditionNote: string
  includedItems: string
  notIncluded: string
  faq: Array<{ question: string; answer: string }>
  imageAltTexts: string[]
  title?: string
  brandName?: string
  description?: string
  keywords?: string[]
  specifications?: Record<string, unknown>
}

interface ProductSeoDraft {
  seoTitle: string
  metaDescription: string
  h1: string
  shortDescription: string
  description: string
  faq: Array<{ question: string; answer: string }>
  keywords: string[]
  imageAltTexts: string[]
  internalLinkSuggestions: string[]
  competitorAnalysis: string
  ownerQuestions: string[]
}

interface AdminProductSeoFieldsProps {
  values: ProductSeoFormValues
  onChange: (name: string, value: any) => void
  galleryPreviews: string[]
  productFacts?: Record<string, unknown>
}

export function AdminProductSeoFields({
  values,
  onChange,
  galleryPreviews,
  productFacts,
}: AdminProductSeoFieldsProps) {
  const [focusKeyword, setFocusKeyword] = useState('')
  const [audience, setAudience] = useState('')
  const [competitorUrls, setCompetitorUrls] = useState('')
  const [competitorNotes, setCompetitorNotes] = useState('')
  const [draft, setDraft] = useState<ProductSeoDraft | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [aiMessage, setAiMessage] = useState('')

  const generateDraft = async () => {
    setIsGenerating(true)
    setDraft(null)
    setAiMessage('')
    try {
      const response = await api.post('/ai/seo-draft', {
        product: {
          ...productFacts,
          title: productFacts?.title || values.title,
          brand: productFacts?.brand || values.brandName,
          description: productFacts?.description || values.description,
          specifications: productFacts?.specifications || values.specifications || {},
          keywords: productFacts?.keywords || values.keywords || [],
          slug: values.slug,
          condition: values.condition,
        },
        focusKeyword,
        audience,
        competitorUrls,
        competitorNotes,
      })
      setDraft(response.data.draft)
      setAiMessage(response.data.note || 'Draft ready to review.')
    } catch (error: any) {
      setAiMessage(error.response?.data?.error || 'Could not generate the draft. Your current form content is unchanged.')
    } finally {
      setIsGenerating(false)
    }
  }

  const applyDraft = () => {
    if (!draft) return
    onChange('seoTitle', draft.seoTitle)
    onChange('metaDescription', draft.metaDescription)
    onChange('h1', draft.h1)
    onChange('shortDescription', draft.shortDescription)
    onChange('description', draft.description)
    onChange('faq', draft.faq)
    onChange('keywords', draft.keywords)
    if (galleryPreviews.length) {
      onChange('imageAltTexts', galleryPreviews.map((_, index) => draft.imageAltTexts[index] || values.imageAltTexts[index] || ''))
    }
    setAiMessage('Draft copied into the form. Review it and use the page Save button to keep these changes.')
  }

  const handleFaqChange = (idx: number, field: 'question' | 'answer', val: string) => {
    const next = [...values.faq]
    next[idx] = { ...next[idx], [field]: val }
    onChange('faq', next)
  }

  const handleAddFaq = () => {
    onChange('faq', [...values.faq, { question: '', answer: '' }])
  }

  const handleRemoveFaq = (idx: number) => {
    onChange(
      'faq',
      values.faq.filter((_, i) => i !== idx)
    )
  }

  const handleAltChange = (idx: number, val: string) => {
    const next = galleryPreviews.map((_, i) => values.imageAltTexts[i] || '')
    next[idx] = val
    onChange('imageAltTexts', next)
  }

  return (
    <div className="space-y-6 bg-primary/55 p-8 border border-primary-light/20 relative">
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary-light/40" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary-light/40" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary-light/40" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary-light/40" />

      <h2 className="text-sm font-mono font-bold uppercase tracking-widest text-primary-light border-b border-slate-800 pb-4 m-0">
        SEO, Content Scope &amp; Alt Texts
      </h2>

      <section className="space-y-4 rounded-lg border border-primary-light/30 bg-slate-950/50 p-5" aria-labelledby="seo-draft-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 id="seo-draft-heading" className="m-0 flex items-center gap-2 text-sm font-bold text-white"><Sparkles className="h-4 w-4 text-primary-light" /> AI SEO draft</h3>
            <p className="mb-0 mt-1 text-xs text-slate-400">Uses the product details already entered. Nothing is saved until you review and save the product.</p>
          </div>
          <button type="button" onClick={generateDraft} disabled={isGenerating || !(productFacts?.title || values.title)} className="inline-flex items-center gap-2 border-0 bg-primary-light px-4 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">
            {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {isGenerating ? 'Creating draft…' : 'Generate SEO draft'}
          </button>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <label className="space-y-1 text-[10px] font-bold uppercase tracking-wider text-slate-300">Main search phrase <span className="font-normal normal-case text-slate-500">(optional)</span>
            <input value={focusKeyword} onChange={(event) => setFocusKeyword(event.target.value)} className="mt-1 w-full border border-slate-700 bg-slate-900 px-3 py-2 text-xs normal-case text-white outline-none focus:border-primary-light" placeholder="What should this page be found for?" />
          </label>
          <label className="space-y-1 text-[10px] font-bold uppercase tracking-wider text-slate-300">Intended visitor <span className="font-normal normal-case text-slate-500">(optional)</span>
            <input value={audience} onChange={(event) => setAudience(event.target.value)} className="mt-1 w-full border border-slate-700 bg-slate-900 px-3 py-2 text-xs normal-case text-white outline-none focus:border-primary-light" placeholder="Who is this page for?" />
          </label>
        </div>
        <details className="text-xs text-slate-300">
          <summary className="cursor-pointer font-semibold">Optional competitor research notes</summary>
          <p className="my-2 text-slate-400">Paste observations or add up to three HTTPS URLs. Groq may research URLs with web search; Gemini uses only the notes you paste.</p>
          <input aria-label="Competitor URLs" value={competitorUrls} onChange={(event) => setCompetitorUrls(event.target.value)} className="mb-2 w-full border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-primary-light" placeholder="Competitor page URLs (optional)" />
          <textarea aria-label="Competitor page observations" value={competitorNotes} onChange={(event) => setCompetitorNotes(event.target.value)} className="min-h-[90px] w-full border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-primary-light" placeholder="What topics, questions or useful details did you observe? Do not paste their copy." />
        </details>
        {aiMessage && <p className="m-0 text-xs text-slate-300" role="status">{aiMessage}</p>}
        {draft && <div className="space-y-3 border-t border-slate-700 pt-4">
          <h4 className="m-0 text-xs font-bold uppercase tracking-wider text-white">Review your draft</h4>
          <div className="grid gap-2 text-xs text-slate-300 md:grid-cols-2">
            <p className="m-0"><strong>Title:</strong> {draft.seoTitle} ({draft.seoTitle.length}/60)</p>
            <p className="m-0"><strong>Description:</strong> {draft.metaDescription} ({draft.metaDescription.length}/155)</p>
          </div>
          {draft.ownerQuestions.length > 0 && <div className="text-xs text-amber-200"><strong>Check these facts before using the copy:</strong><ul className="my-1 list-disc pl-5">{draft.ownerQuestions.map((question, index) => <li key={index}>{question}</li>)}</ul></div>}
          {draft.competitorAnalysis && <div className="rounded border border-slate-700 bg-slate-900 p-3 text-xs leading-relaxed text-slate-300"><strong className="text-white">Competitor content gaps to review:</strong><p className="mb-0 mt-1 whitespace-pre-wrap">{draft.competitorAnalysis}</p></div>}
          {draft.internalLinkSuggestions.length > 0 && <div className="text-xs text-slate-300"><strong>Internal link ideas:</strong> {draft.internalLinkSuggestions.join(' · ')}</div>}
          <button type="button" onClick={applyDraft} className="border border-primary-light bg-transparent px-4 py-2 text-xs font-bold text-primary-light hover:bg-primary-light/10">Use this draft in the form</button>
        </div>}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
            URL Slug (Lowercase Hyphens)
          </label>
          <input
            name="slug"
            placeholder="used-furuno-gp-90-gps-navigator"
            className="w-full px-4 py-3 bg-slate-950/60 border border-primary-light/20 focus:border-primary-light focus:bg-slate-950 outline-none text-xs text-white font-mono"
            value={values.slug}
            onChange={(e) => onChange('slug', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
            Condition
          </label>
          <select
            name="condition"
            className="w-full px-4 py-3 bg-slate-950/60 border border-primary-light/20 focus:border-primary-light focus:bg-slate-950 outline-none text-xs font-bold font-mono text-white tracking-widest uppercase"
            value={values.condition}
            onChange={(e) => onChange('condition', e.target.value)}
          >
            <option value="used" className="bg-slate-950 text-white">Used</option>
            <option value="reconditioned" className="bg-slate-950 text-white">Reconditioned</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
              SEO Title (Max 60 chars)
            </label>
            <span className="text-[10px] font-mono text-slate-400">{values.seoTitle.length}/60</span>
          </div>
          <input
            name="seoTitle"
            maxLength={60}
            placeholder="Used Brand Model Product | Aarfa Marine"
            className="w-full px-4 py-3 bg-slate-950/60 border border-primary-light/20 focus:border-primary-light focus:bg-slate-950 outline-none text-xs text-white font-mono"
            value={values.seoTitle}
            onChange={(e) => onChange('seoTitle', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
            Page H1 Heading
          </label>
          <input
            name="h1"
            placeholder="Used Furuno GP-90 GPS Navigator"
            className="w-full px-4 py-3 bg-slate-950/60 border border-primary-light/20 focus:border-primary-light focus:bg-slate-950 outline-none text-xs text-white font-mono"
            value={values.h1}
            onChange={(e) => onChange('h1', e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
            Meta Description (Max 155 chars)
          </label>
          <span className="text-[10px] font-mono text-slate-400">{values.metaDescription.length}/155</span>
        </div>
        <textarea
          name="metaDescription"
          maxLength={155}
          placeholder="Model + condition + what is included + worldwide supply. Request a quote."
          className="w-full px-4 py-3 bg-slate-950/60 border border-primary-light/20 focus:border-primary-light focus:bg-slate-950 outline-none text-xs text-white font-mono min-h-[75px]"
          value={values.metaDescription}
          onChange={(e) => onChange('metaDescription', e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
          Short Description (Intro Summary)
        </label>
        <textarea
          name="shortDescription"
          placeholder="2 sentence summary of unit, vessel fit, and condition."
          className="w-full px-4 py-3 bg-slate-950/60 border border-primary-light/20 focus:border-primary-light focus:bg-slate-950 outline-none text-xs text-white font-mono min-h-[75px]"
          value={values.shortDescription}
          onChange={(e) => onChange('shortDescription', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
            What Is Included
          </label>
          <textarea
            name="includedItems"
            placeholder="e.g. Display unit & GPS antenna"
            className="w-full px-4 py-3 bg-slate-950/60 border border-primary-light/20 focus:border-primary-light focus:bg-slate-950 outline-none text-xs text-white font-mono min-h-[75px]"
            value={values.includedItems}
            onChange={(e) => onChange('includedItems', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
            What Is Not Included
          </label>
          <textarea
            name="notIncluded"
            placeholder="e.g. Coaxial feed cable & transom mount excluded unless quoted"
            className="w-full px-4 py-3 bg-slate-950/60 border border-primary-light/20 focus:border-primary-light focus:bg-slate-950 outline-none text-xs text-white font-mono min-h-[75px]"
            value={values.notIncluded}
            onChange={(e) => onChange('notIncluded', e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
          Condition &amp; Inspection Note
        </label>
        <textarea
          name="conditionNote"
          placeholder="Physical inspection status, testing confirmation, and quotation warranty terms."
          className="w-full px-4 py-3 bg-slate-950/60 border border-primary-light/20 focus:border-primary-light focus:bg-slate-950 outline-none text-xs text-white font-mono min-h-[75px]"
          value={values.conditionNote}
          onChange={(e) => onChange('conditionNote', e.target.value)}
        />
      </div>

      {galleryPreviews.length > 0 && (
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <label className="text-[10px] font-mono font-bold text-primary-light uppercase tracking-widest block">
            Per-Image Alt Texts ({galleryPreviews.length})
          </label>
          <div className="space-y-2">
            {galleryPreviews.map((_, idx) => (
              <input
                key={idx}
                placeholder={`Image ${idx + 1} alt text (e.g. Used Furuno GP-90 display unit front view)`}
                className="w-full px-3 py-2.5 bg-slate-950/60 border border-primary-light/20 focus:border-primary-light focus:bg-slate-950 outline-none text-xs text-white font-mono"
                value={values.imageAltTexts[idx] || ''}
                onChange={(e) => handleAltChange(idx, e.target.value)}
              />
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3 pt-2 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-mono font-bold text-primary-light uppercase tracking-widest block">
            Product FAQs ({values.faq.length})
          </label>
          <button
            type="button"
            onClick={handleAddFaq}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-primary-light/30 text-[10px] font-mono font-bold text-white uppercase tracking-wider cursor-pointer hover:border-primary-light"
          >
            <Plus className="w-3 h-3" /> Add FAQ
          </button>
        </div>
        {values.faq.map((row, idx) => (
          <div key={idx} className="p-3 bg-slate-950/50 border border-slate-800 space-y-2 relative">
            <div className="flex justify-between items-center gap-2">
              <span className="text-[10px] font-mono text-slate-400">FAQ #{idx + 1}</span>
              <button
                type="button"
                onClick={() => handleRemoveFaq(idx)}
                className="text-red-400 hover:text-red-300 bg-transparent border-0 cursor-pointer"
                title="Remove FAQ"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <input
              placeholder="Question"
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 outline-none text-xs text-white font-mono"
              value={row.question}
              onChange={(e) => handleFaqChange(idx, 'question', e.target.value)}
            />
            <textarea
              placeholder="Answer"
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 outline-none text-xs text-white font-mono min-h-[55px]"
              value={row.answer}
              onChange={(e) => handleFaqChange(idx, 'answer', e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

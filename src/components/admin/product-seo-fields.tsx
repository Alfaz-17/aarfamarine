import React from 'react'
import { Plus, Trash2 } from 'lucide-react'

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
}

interface AdminProductSeoFieldsProps {
  values: ProductSeoFormValues
  onChange: (name: string, value: any) => void
  galleryPreviews: string[]
}

export function AdminProductSeoFields({
  values,
  onChange,
  galleryPreviews,
}: AdminProductSeoFieldsProps) {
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

import React from 'react'

interface ProductFormGuideProps {
  title: string
  category: string
  imageCount: number
  seoScore: number
  seoMaxScore: number
  seoApproved: boolean
  hasUnsavedChanges?: boolean
}

export function ProductFormGuide({
  title,
  category,
  imageCount,
  seoScore,
  seoMaxScore,
  seoApproved,
  hasUnsavedChanges = false,
}: ProductFormGuideProps): React.ReactElement {
  const steps = [
    {
      title: '1. Basic Details',
      detail: title.trim() && category
        ? 'Product name and category filled.'
        : 'Enter Product Name and choose Category (required to save).',
      done: Boolean(title.trim() && category),
      required: true,
    },
    {
      title: '2. Uploaded Photos',
      detail:
        imageCount > 0
          ? `${imageCount} product photo${imageCount > 1 ? 's' : ''} attached and ready for gallery & alt text.`
          : 'Upload Main Product Image first so storefront gallery & image alt texts show.',
      done: imageCount > 0,
      required: true,
    },
    {
      title: '3. AI SEO & Save',
      detail: hasUnsavedChanges
        ? 'Edits applied — click Save SEO or Save Changes below to publish updates.'
        : seoApproved
          ? `Approved & ready (${seoScore}/${seoMaxScore} checks passed).`
          : `Readiness ${seoScore}/${seoMaxScore}. Generate AI SEO, review diff, mark Approved, then Save.`,
      done: seoApproved && !hasUnsavedChanges,
      required: false,
    },
  ]

  return (
    <section className="rounded border border-slate-200 bg-white p-5 sm:p-6 shadow-sm" aria-label="Product setup workflow">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="m-0 text-sm font-bold text-slate-900">Product &amp; SEO Checklist — What to do</h2>
          <p className="mb-0 mt-1 text-xs text-slate-600">
            Follow these 3 steps so your product details, uploaded images, and AI SEO improvements are saved properly.
          </p>
        </div>
        {hasUnsavedChanges && (
          <span className="rounded border border-amber-300 bg-amber-50 px-3 py-1.5 text-[11px] font-bold text-amber-800">
            Unsaved changes in form
          </span>
        )}
      </div>

      <ol className="mb-0 mt-4 grid list-none gap-3 p-0 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-3 rounded border border-slate-200 bg-slate-50 p-3.5">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                step.done
                  ? 'bg-emerald-100 text-emerald-800'
                  : step.required
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-slate-200 text-slate-700'
              }`}
            >
              {step.done ? '✓' : index + 1}
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900">
                {step.title}{' '}
                <span className="font-normal text-slate-500">({step.required ? 'required' : 'recommended'})</span>
              </div>
              <p className="mb-0 mt-1 text-[11px] leading-relaxed text-slate-600">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2, Download, ExternalLink, Search, Sparkles, X } from 'lucide-react'
import { useAdminCache } from '@/hooks/use-admin-cache'
import AdminLayout from '@/components/admin/admin-layout'
import { AdminProductSeoFields, ProductSeoFormValues } from '@/components/admin/product-seo-fields'
import { evaluateProductSeoReadiness } from '@/lib/seo-prompts'
import { SITE_CONFIG } from '@/lib/site-config'
import api from '@/lib/api'

interface QuickSeoState extends ProductSeoFormValues {
  _id: string
  title: string
  brandName: string
  categoryName: string
  sku: string
  description: string
  keywords: string[]
  specifications: Record<string, unknown>
}

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '').replace(/\r?\n/g, ' ')
  return `"${str.replace(/"/g, '""')}"`
}

function toQuickSeoState(product: any): QuickSeoState {
  return {
    _id: String(product._id || ''),
    title: product.title || '',
    brandName: product.brandName || product.brand?.name || '',
    categoryName: product.category?.name || '',
    sku: product.sku || '',
    slug: product.slug || '',
    canonicalSlug: product.canonicalSlug || '',
    seoTitle: product.seoTitle || product.metaTitle || '',
    metaDescription: product.metaDescription || '',
    h1: product.h1 || '',
    shortDescription: product.shortDescription || '',
    description: product.longDescription || product.description || '',
    condition: product.condition === 'reconditioned' ? 'reconditioned' : 'used',
    availability: product.availability || 'in-stock',
    conditionNote: product.conditionNote || '',
    focusKeyword: product.focusKeyword || '',
    seoApproved: Boolean(product.seoApproved),
    seoGeneratedAt: product.seoGeneratedAt || '',
    seoPromptVersion: product.seoPromptVersion || 'v2',
    noindex: Boolean(product.noindex),
    faq: Array.isArray(product.faq) ? product.faq : [],
    imageAltTexts: Array.isArray(product.imageAltTexts) ? product.imageAltTexts : [],
    keywords: Array.isArray(product.keywords) ? product.keywords : [],
    specifications: product.specifications && typeof product.specifications === 'object' ? product.specifications : {},
  }
}

export default function AdminSeoCenterPage(): React.ReactElement {
  const { data, isLoading, mutate } = useAdminCache<any[]>('/products?limit=500')
  const products = useMemo(() => (Array.isArray(data) ? data : []), [data])
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<'needs-work' | 'all' | 'ready'>('needs-work')
  const [editingProduct, setEditingProduct] = useState<any | null>(null)
  const [quickForm, setQuickForm] = useState<QuickSeoState | null>(null)
  const [savedSnapshot, setSavedSnapshot] = useState<QuickSeoState | null>(null)
  const [saving, setSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const audited = useMemo(
    () => products.map((product) => ({ product, report: evaluateProductSeoReadiness(product) })),
    [products]
  )

  const counts = useMemo(
    () => ({
      all: audited.length,
      needs: audited.filter(({ report }) => report.score < report.maxScore || !report.seoApproved).length,
      ready: audited.filter(({ report }) => report.score === report.maxScore && report.seoApproved).length,
      unapproved: audited.filter(({ report }) => !report.seoApproved).length,
    }),
    [audited]
  )

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase()
    return audited
      .filter(({ product, report }) => {
        const matchesQuery =
          !term ||
          [product.title, product.brandName, product.brand?.name, product.sku, product.slug, product.focusKeyword].some(
            (val) => String(val || '').toLowerCase().includes(term)
          )
        const isDone = report.score === report.maxScore && report.seoApproved
        const matchesTab =
          tab === 'all' || (tab === 'needs-work' && !isDone) || (tab === 'ready' && isDone)
        return matchesQuery && matchesTab
      })
      .sort((a, b) => a.report.score - b.report.score)
  }, [audited, query, tab])

  const openQuickEditor = (product: any): void => {
    setSaveMessage(null)
    const initial = toQuickSeoState(product)
    setEditingProduct(product)
    setQuickForm(initial)
    setSavedSnapshot(initial)
  }

  const closeQuickEditor = (): void => {
    setEditingProduct(null)
    setQuickForm(null)
    setSavedSnapshot(null)
  }

  const handleQuickSave = async (): Promise<void> => {
    if (!editingProduct || !quickForm) return
    setSaving(true)
    setSaveMessage(null)
    try {
      const payload = {
        slug: quickForm.slug.trim() || undefined,
        canonicalSlug: quickForm.canonicalSlug?.trim() || undefined,
        seoTitle: quickForm.seoTitle,
        metaTitle: quickForm.seoTitle,
        metaDescription: quickForm.metaDescription,
        h1: quickForm.h1,
        shortDescription: quickForm.shortDescription,
        description: quickForm.description,
        longDescription: quickForm.description,
        condition: quickForm.condition,
        availability: quickForm.availability || 'in-stock',
        sku: quickForm.sku || '',
        conditionNote: quickForm.conditionNote,
        focusKeyword: quickForm.focusKeyword,
        seoApproved: Boolean(quickForm.seoApproved),
        seoGeneratedAt: quickForm.seoGeneratedAt || undefined,
        seoPromptVersion: quickForm.seoPromptVersion || 'v2',
        noindex: Boolean(quickForm.noindex),
        keywords: quickForm.keywords,
        faq: quickForm.faq,
        imageAltTexts: quickForm.imageAltTexts,
      }
      const res = await api.put(`/products/${editingProduct._id}`, payload)
      await mutate()
      const updated = { ...quickForm, ...(res.data || {}), slug: res.data?.slug || quickForm.slug }
      setSavedSnapshot(toQuickSeoState({ ...editingProduct, ...updated }))
      setQuickForm(toQuickSeoState({ ...editingProduct, ...updated }))
      setSaveMessage({
        type: 'success',
        text: `Saved SEO updates for "${editingProduct.title}"${quickForm.seoApproved ? ' (Marked Approved & Done)' : ''}.`,
      })
      closeQuickEditor()
    } catch (err: any) {
      setSaveMessage({
        type: 'error',
        text: err?.response?.data?.error || err?.message || 'Could not save SEO updates.',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleExportCsv = (): void => {
    const headers = [
      'URL',
      'Product',
      'Brand',
      'SKU',
      'Photos Uploaded',
      'Readiness Score',
      'SEO Title',
      'Meta Description',
      'SEO Approved',
      'AI Generated At',
      'Missing Checks',
    ]
    const csvRows = audited.map(({ product, report }) => [
      `${SITE_CONFIG.siteUrl}/products/${product.slug || product._id}`,
      product.title,
      product.brandName || product.brand?.name || '',
      product.sku || '',
      report.imageCount,
      `${report.score}/${report.maxScore}`,
      product.seoTitle || product.metaTitle || '',
      product.metaDescription || '',
      report.seoApproved ? 'Yes' : 'No',
      report.seoGeneratedAt || '',
      report.missingLabels.join('; '),
    ])
    const csv = [headers, ...csvRows].map((r) => r.map(escapeCsvCell).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `aarfa-seo-audit-${new Date().toISOString().split('T')[0]}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  if (isLoading) {
    return <div className="p-10 text-xs font-mono uppercase tracking-widest text-[#1E5FA6]">Loading SEO Center…</div>
  }

  const editingPhotos = editingProduct
    ? [editingProduct.image, ...(Array.isArray(editingProduct.images) ? editingProduct.images : [])].filter(Boolean)
    : []

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-20">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="m-0 text-3xl font-extrabold uppercase tracking-tight text-slate-900">SEO Center</h1>
          <p className="mb-0 mt-1.5 text-xs text-slate-600">
            See product photos, check missing SEO fields, generate AI drafts, and save directly — all from one place.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex cursor-pointer items-center gap-2 rounded border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 hover:border-[#1E5FA6]"
          >
            <Download className="h-3.5 w-3.5" /> Export Audit CSV
          </button>
          <Link href="/admin/products/new">
            <a className="inline-flex items-center rounded bg-[#1E5FA6] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white no-underline hover:bg-[#174b85]">
              Add Product
            </a>
          </Link>
        </div>
      </header>

      {saveMessage && (
        <div
          className={`rounded border-l-4 p-4 text-xs font-bold ${
            saveMessage.type === 'success'
              ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
              : 'border-red-500 bg-red-50 text-red-900'
          }`}
        >
          {saveMessage.text}
        </div>
      )}

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Products', counts.all, 'Total catalog'],
          ['Needs SEO Work', counts.needs, 'Missing checks or unapproved'],
          ['Pending Approval', counts.unapproved, 'Not marked approved yet'],
          ['Ready & Approved', counts.ready, '10/10 checks + approved'],
        ].map(([label, value, sub]) => (
          <div key={String(label)} className="rounded border border-slate-200 bg-white p-4">
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{label}</div>
            <div className="mt-1.5 text-2xl font-black text-slate-900">{value}</div>
            <div className="mt-0.5 text-[11px] text-slate-500">{sub}</div>
          </div>
        ))}
      </section>

      <section className="rounded border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
        <strong className="uppercase tracking-wider text-slate-900">What the 10/10 checks measure:</strong>{' '}
        SEO Title (40–60), Meta Description (130–155), Page H1, Primary Keyword, Secondary Keywords (3+), Description, Uploaded Photo, Photo Alt Texts, Buyer FAQs (3–5), and Clean URL Slug. Click <strong>Quick SEO</strong> to inspect, run AI, review what changes, and save.
      </section>

      <section className="space-y-4 rounded border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {([
              ['needs-work', `Needs work (${counts.needs})`],
              ['all', `All (${counts.all})`],
              ['ready', `Approved & ready (${counts.ready})`],
            ] as const).map(([tabId, label]) => (
              <button
                key={tabId}
                type="button"
                onClick={() => setTab(tabId)}
                className={`cursor-pointer rounded border px-3 py-2 text-xs font-bold uppercase ${
                  tab === tabId
                    ? 'border-[#1E5FA6] bg-[#1E5FA6] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#1E5FA6]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <label className="relative block min-w-[240px]">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, brand, SKU, slug..."
              className="w-full rounded border border-slate-300 py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-[#1E5FA6]"
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead>
              <tr className="border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <th className="py-3 pr-4">Product &amp; Uploaded Photo</th>
                <th className="px-4 py-3">SEO Status</th>
                <th className="px-4 py-3">Needs Attention</th>
                <th className="py-3 pl-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map(({ product, report }) => {
                const liveUrl = `${SITE_CONFIG.siteUrl}/products/${product.slug || product._id}`
                const richTestUrl = `https://search.google.com/test/rich-results?url=${encodeURIComponent(liveUrl)}`
                return (
                  <tr key={product._id}>
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded border border-slate-200 bg-slate-100">
                          {product.image ? (
                            <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
                          ) : (
                            <span className="text-[9px] font-bold uppercase text-amber-800">No Img</span>
                          )}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900">{product.title}</div>
                          <div className="mt-0.5 text-[11px] text-slate-500">
                            {product.brandName || product.brand?.name || 'Brand not set'} · {product.sku || product.slug || 'No SKU'} · {report.imageCount} photo{report.imageCount === 1 ? '' : 's'}
                          </div>
                          {product.focusKeyword && (
                            <div className="mt-0.5 text-[10px] font-semibold text-[#1E5FA6]">KW: {product.focusKeyword}</div>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className={`text-xs font-bold ${report.score === report.maxScore ? 'text-emerald-700' : 'text-amber-700'}`}>
                        {report.score}/{report.maxScore} checks
                      </div>
                      <div className="mt-1">
                        {report.seoApproved ? (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" /> Approved
                          </span>
                        ) : report.seoGeneratedAt ? (
                          <span className="inline-block rounded bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-900">
                            AI Saved · Needs Approval
                          </span>
                        ) : (
                          <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                            Not Optimized
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex max-w-sm flex-wrap gap-1">
                        {report.checks
                          .filter((check) => !check.pass)
                          .map((check) => (
                            <span
                              key={check.label}
                              title={check.hint}
                              className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800"
                            >
                              {check.label}
                            </span>
                          ))}
                        {report.score === report.maxScore && (
                          <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                            All 10 checks passed
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 pl-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openQuickEditor(product)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded border-0 bg-[#1E5FA6] px-3 py-1.5 text-[11px] font-bold uppercase text-white hover:bg-[#174b85]"
                        >
                          <Sparkles className="h-3 w-3" /> Quick SEO
                        </button>
                        <a
                          href={richTestUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded border border-slate-300 px-2.5 py-1.5 text-[10px] font-bold uppercase text-slate-700 no-underline hover:border-[#1E5FA6]"
                        >
                          Rich Test
                        </a>
                        <Link href={`/admin/products/${product._id}`}>
                          <a className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-[#1E5FA6] underline">
                            Full Edit <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </Link>
                        {product.slug && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 no-underline hover:text-slate-900"
                            title="Open live page"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {rows.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No products match this view.</p>}
      </section>

      <button
        type="button"
        onClick={() => mutate()}
        className="cursor-pointer rounded border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase text-slate-700 hover:border-[#1E5FA6]"
      >
        Refresh Overview
      </button>

      {/* Tawwakal-style Quick SEO Modal */}
      {editingProduct && quickForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="my-6 w-full max-w-4xl rounded border border-slate-200 bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white p-5">
              <div>
                <h2 className="m-0 text-base font-extrabold uppercase tracking-tight text-slate-900">
                  Quick SEO — {editingProduct.title}
                </h2>
                <p className="mb-0 mt-0.5 text-xs text-slate-600">
                  Generate AI SEO, compare Current vs AI Draft, review uploaded photos &amp; alt texts, approve, and click Save SEO.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link href={`/admin/products/${editingProduct._id}`}>
                  <a className="text-xs font-bold text-[#1E5FA6] underline">Edit Photos / Specs in Full View</a>
                </Link>
                <button
                  type="button"
                  onClick={closeQuickEditor}
                  className="cursor-pointer rounded border border-slate-200 bg-white p-1.5 text-slate-500 hover:text-slate-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="space-y-5 p-5">
              {saveMessage?.type === 'error' && (
                <div className="rounded border border-red-300 bg-red-50 p-3 text-xs font-semibold text-red-900">
                  {saveMessage.text}
                </div>
              )}

              <AdminProductSeoFields
                values={quickForm}
                onChange={(name, val) =>
                  setQuickForm((prev) =>
                    prev ? { ...prev, [name]: val, ...(name === 'seoTitle' ? { metaTitle: val } : {}) } : prev
                  )
                }
                onBatchChange={(updates) =>
                  setQuickForm((prev) => (prev ? { ...prev, ...updates } : prev))
                }
                galleryPreviews={editingPhotos}
                productFacts={{
                  title: quickForm.title,
                  brand: quickForm.brandName,
                  category: quickForm.categoryName,
                  partNumber: quickForm.sku,
                  description: quickForm.description,
                  specifications: quickForm.specifications,
                  keywords: quickForm.keywords,
                }}
                savedSnapshot={savedSnapshot}
                onSaveSeo={handleQuickSave}
                isSavingSeo={saving}
              />

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={closeQuickEditor}
                  className="cursor-pointer rounded border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold uppercase text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleQuickSave}
                  className="cursor-pointer rounded border-0 bg-[#1E5FA6] px-6 py-2.5 text-xs font-bold uppercase text-white hover:bg-[#174b85] disabled:opacity-50"
                >
                  {saving ? 'Saving SEO…' : 'Save SEO Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

AdminSeoCenterPage.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>
}

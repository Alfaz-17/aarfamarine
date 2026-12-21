import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { ExternalLink, Search } from 'lucide-react'
import { useAdminCache } from '@/hooks/use-admin-cache'
import AdminLayout from '@/components/admin/admin-layout'
import { SITE_CONFIG } from '@/lib/site-config'

type SeoCheck = { label: string; pass: boolean; hint: string }

function inspectProduct(product: any) {
  const imageCount = (product.image ? 1 : 0) + (Array.isArray(product.images) ? product.images.length : 0)
  const checks: SeoCheck[] = [
    { label: 'Page title', pass: Boolean(String(product.seoTitle || product.metaTitle || '').trim()), hint: 'Add a clear search title.' },
    { label: 'Meta description', pass: Boolean(String(product.metaDescription || '').trim()), hint: 'Write a concise search description.' },
    { label: 'Main heading', pass: Boolean(String(product.h1 || product.title || '').trim()), hint: 'Use one clear page heading.' },
    { label: 'Product description', pass: Boolean(String(product.longDescription || product.description || product.shortDescription || '').trim()), hint: 'Add useful, fact-checked product details.' },
    { label: 'Product photo', pass: imageCount > 0, hint: 'Upload a real photo of the item.' },
    { label: 'Photo alt text', pass: imageCount > 0 && Array.isArray(product.imageAltTexts) && product.imageAltTexts.filter(Boolean).length >= imageCount, hint: 'Add a short description for each photo.' },
    { label: 'FAQ', pass: Array.isArray(product.faq) && product.faq.some((faq: any) => faq.question && faq.answer), hint: 'Add buyer questions that can be answered from confirmed facts.' },
    { label: 'Readable URL', pass: Boolean(String(product.slug || '').trim()) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(product.slug || '')), hint: 'Check the URL slug; keep live URLs stable.' },
  ]
  const score = checks.filter((check) => check.pass).length
  return { checks, score, max: checks.length }
}

export default function AdminSeoCenterPage() {
  const { data, isLoading, mutate } = useAdminCache<any[]>('/products')
  const products = Array.isArray(data) ? data : []
  const [query, setQuery] = useState('')
  const rows = useMemo(() => products.map((product) => ({ product, audit: inspectProduct(product) }))
    .filter(({ product }) => `${product.title || ''} ${product.brandName || ''} ${product.sku || ''} ${product.slug || ''}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.audit.score - b.audit.score), [products, query])
  const needWork = products.filter((product) => inspectProduct(product).score < 8).length
  const ready = products.length - needWork

  if (isLoading) return <div className="p-10 text-xs font-mono uppercase tracking-widest text-primary-light">Loading SEO overview…</div>

  return <div className="mx-auto max-w-6xl space-y-8 pb-20">
    <header className="flex flex-wrap items-end justify-between gap-5 border-b border-slate-200 pb-6">
      <div><h1 className="m-0 text-3xl font-extrabold uppercase tracking-tight text-primary">SEO Center</h1><p className="mb-0 mt-2 text-sm text-slate-600">Review product page basics, open AI SEO drafts, and see what needs attention.</p></div>
      <Link href="/admin/products/new" className="bg-primary-light px-5 py-3 text-xs font-bold uppercase tracking-wider text-white no-underline">Add Product</Link>
    </header>

    <section className="grid gap-4 sm:grid-cols-3">
      {[['Products', products.length], ['Need attention', needWork], ['All checks passed', ready]].map(([label, value]) => <div key={String(label)} className="border border-slate-200 bg-white p-5"><div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{label}</div><div className="mt-2 text-3xl font-black text-primary">{value}</div></div>)}
    </section>

    <section className="border border-sky-200 bg-sky-50 p-4 text-xs leading-relaxed text-sky-950"><strong>Indexing status:</strong> Not connected in Aarfa’s admin yet. This page does not guess whether Google indexed a product. Connect Google Search Console separately to verify indexing. The checks below measure page completeness only, not rankings.</section>

    <section className="space-y-5 border border-slate-200 bg-white p-5">
      <label className="relative block max-w-md"><Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products, brand or SKU" className="w-full border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary-light" /></label>
      <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left"><thead><tr className="border-b border-slate-200 text-[10px] uppercase tracking-widest text-slate-500"><th className="py-3 pr-4">Product</th><th className="px-4 py-3">Readiness</th><th className="px-4 py-3">Needs attention</th><th className="py-3 pl-4">Actions</th></tr></thead><tbody className="divide-y divide-slate-100">{rows.map(({ product, audit }) => <tr key={product._id}><td className="py-4 pr-4"><div className="font-bold text-primary">{product.title}</div><div className="mt-1 text-[10px] text-slate-500">{product.brandName || product.brand?.name || 'Brand not set'} · {product.sku || product.slug || 'SKU not set'}</div></td><td className="px-4 py-4"><span className={`text-sm font-bold ${audit.score === audit.max ? 'text-green-700' : 'text-amber-700'}`}>{audit.score}/{audit.max}</span><div className="text-[10px] text-slate-500">Content readiness</div></td><td className="px-4 py-4"><div className="flex max-w-sm flex-wrap gap-1">{audit.checks.filter((check) => !check.pass).map((check) => <span key={check.label} title={check.hint} className="rounded bg-amber-50 px-2 py-1 text-[9px] font-semibold text-amber-800">{check.label}</span>)}{audit.score === audit.max && <span className="rounded bg-green-50 px-2 py-1 text-[9px] font-semibold text-green-800">All checks passed</span>}</div></td><td className="py-4 pl-4"><div className="flex flex-wrap gap-3"><Link href={`/admin/products/${product._id}`} className="bg-[#1E5FA6] px-3 py-2 text-[10px] font-bold uppercase text-white no-underline">Edit SEO</Link>{product.slug && <a href={`${SITE_CONFIG.siteUrl}/products/${product.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 border border-slate-200 px-3 py-2 text-[10px] font-bold uppercase text-slate-700 no-underline">View page <ExternalLink className="h-3 w-3" /></a>}</div></td></tr>)}</tbody></table></div>
      {rows.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No products match this search.</p>}
    </section>
    <button type="button" onClick={() => mutate()} className="border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase text-slate-700">Refresh overview</button>
  </div>
}

AdminSeoCenterPage.getLayout = function getLayout(page: React.ReactElement) { return <AdminLayout>{page}</AdminLayout> }

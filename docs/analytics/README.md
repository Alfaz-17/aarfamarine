# Aarfa Marine — SEO Analytics & Conversion Tracking Deliverables

> Template & implementation documentation for `https://aarfamarine.com` (Next.js 12.1.5 Pages Router on Vercel).  
> No live Google accounts, GTM containers, or production deployments were modified automatically.

---

## 1. Technology & Existing Analytics Audit Summary
- **Stack**: Next.js `12.1.5` (Pages Router), React `18.2.0`, MUI `5.6.2`, Tailwind CSS `3.4.19`, MongoDB/Mongoose `9.7.2`, Sanity `3.36.0`, Cloudinary `2.10.0`.
- **Previous state**: Direct `gtag.js` snippet gated on `NEXT_PUBLIC_GA_ID`, no GTM, no SPA `routeChangeComplete` tracking, no Consent Mode v2, `trackEvent` lacked `dataLayer.push`, and `product-inquiry-card.tsx` previously sent `company: cleanName` (PII) to GA4.
- **Fixed**: PII leak removed, Consent Mode v2 + cookie banner added, GTM-first with direct GA4 fallback wired, `/admin/*`, `/studio/*`, and `/api/*` excluded, SPA route-change `page_view` tracking added, and standardized events instrumented across all public CTAs and forms.

## 2. Environment Variables Required

| Variable | Required? | Where to Set | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_GTM_ID` | **Recommended** | Vercel Project → Settings → Environment Variables (`Production`) | GTM Web Container ID (`GTM-XXXXXXX`). Enables GTM-first `dataLayer` mode. |
| `NEXT_PUBLIC_GA_ID` | Fallback only | Vercel Environment Variables (`Production`) | GA4 Measurement ID (`G-XXXXXXXXXX`). Used **only** if `NEXT_PUBLIC_GTM_ID` is empty. Do not load GA4 inside GTM AND via `NEXT_PUBLIC_GA_ID` if both could fire independently — keep `NEXT_PUBLIC_GTM_ID` as the primary loader and put your GA4 ID inside GTM. |
| `NEXT_PUBLIC_ANALYTICS_DEBUG` | Optional (local QA) | Local `.env` only (`true` / `false`) | Enables console logs (`[analytics:gtm|ga4|none]`) in development. Keep `false`/unset in production. |

> Never commit real `.env` values to Git. Existing app secrets (`DB_URI`, `JWT_SECRET`, `ADMIN_*`, `GROQ_API_KEY`, `GEMINI_API_KEY`, `CLOUDINARY_*`, `SANITY_API_TOKEN`) remain server-side only.

## 3. Event Measurement Specification

| Event | Trigger Condition | Key Event (GA4) | Parameters (No PII) |
| --- | --- | --- | --- |
| `page_view` | Initial page load (GTM/GA4) + Next.js `routeChangeComplete` (public routes only) | No | `page_path`, `page_location`, `page_title` |
| `whatsapp_click` | Click on `wa.me` / `api.whatsapp.com` (header, footer, floating dial, thank-you, delegated fallback) | Secondary | `contact_method`, `location`, `link_url` (redacted to `https://wa.me/`), `link_text`, `product_*` |
| `phone_click` | Click on `tel:` (product page, inquiry card, sticky bar, footer, contact, thank-you, service detail, floating dial) | Secondary | `contact_method`, `location`, `link_url` (`tel:redacted`), `link_text`, `product_*` |
| `email_click` | Click on `mailto:` (product page, inquiry card, footer, contact, floating dial) | Secondary | `contact_method`, `location`, `link_url` (`mailto:redacted`), `link_text`, `product_*` |
| `contact_page_view` | Visit `/contact` (once per mount) | No | `location`, `page_location`, `page_title` |
| `rfq_form_start` | First focus inside product, service, or contact form (once per form/route) | No | `form_id`, `form_source`, `lead_type`, `product_*` |
| `rfq_form_submit` | Validated form submit attempt (before network response) | No | `form_id`, `form_source`, `lead_type`, `quantity`, `product_*` |
| `generate_lead` | **Only after `res.ok` HTTP 2xx** (deduplicated by `submission_id`) | **Primary** | `submission_id`, `form_id`, `form_source`, `lead_type`, `quantity`, `product_*` |
| `view_item` | Product detail view (`/products/[slug]`, once per product/route) | No | `product_name`, `product_model`, `product_category`, `manufacturer` |
| `product_enquiry_click` | Click on "Request Quote" / "Book Engineer" CTA | Secondary | `location`, `link_text`, `product_*` |
| `datasheet_download` | Click on `.pdf`/`.doc`/`.xls`/`.zip` links not classified as catalogue | No | `file_name`, `file_type`, `link_url`, `link_text`, `product_*` |
| `catalogue_download` | Click on downloadable links matching `catalog`, `catalogue`, `brochure`, `linecard` | No | `file_name`, `file_type`, `link_url`, `link_text`, `product_*` |
| `ebay_click` | Click on eBay store links in header/footer | No | `location`, `page_location` |

**Privacy guardrails in `src/lib/analytics.ts`**:
- Blocks forbidden keys (`name`, `company`, `email`, `phone`, `contact`, `message`, `notes`, `address`, `imo`, `port`, etc.).
- Scrubs email/phone patterns from string values, strips query strings from `page_location`, and redacts `tel:` / `mailto:` / `wa.me` numbers & message text.
- Excludes `/admin/*`, `/studio/*`, and `/api/*` from loading scripts or emitting events.
- Honors Consent Mode v2 (`analytics_storage: 'denied'` by default until accepted via `ConsentBanner`, persisted in `localStorage` under `aarfa_analytics_consent`).

## 4. GTM Configuration Guide
1. In Google Tag Manager, create or open the Web container for `aarfamarine.com`.
2. Go to **Admin → Import Container**, select `docs/analytics/gtm-container-template.json`, choose **Existing Workspace → Merge** (review before applying).
3. Update variable **`Constant - GA4 Measurement ID`** from `G-REPLACE_ME` to your real GA4 Measurement ID (`G-XXXXXXXXXX`).
4. Disable **Enhanced Measurement → Form interactions** and **File downloads** in GA4 if you want zero duplicate events alongside `rfq_form_start`/`rfq_form_submit` and `datasheet_download`/`catalogue_download`.
5. In **Google Tag - GA4 Config**, confirm `Initialization - All Pages` trigger (`2147479573`) is attached. For SPA route changes, `CE - page_view (SPA)` fires `GA4 - SPA Page View` only after initial load.
6. Preview in **GTM Preview / Tag Assistant** before publishing. Do **not** publish until all checks in Section 7 pass.

## 5. GA4 Configuration Checklist
- **Key Events (Conversions)**:
  - Primary: `generate_lead`
  - Secondary: `whatsapp_click`, `phone_click`, `email_click`, `product_enquiry_click`
- **Custom Dimensions (Event-scoped)**: Register `contact_method`, `location`, `form_id`, `form_source`, `lead_type`, `product_name`, `product_model`, `product_category`, `manufacturer`, `file_name`, `file_type`.
- **Custom Metrics**: `quantity` (standard unit).
- **Enhanced Measurement**: Keep `Page views` (history events **OFF** since Next.js router sends explicit `page_view`), `Scrolls`, `Outbound clicks`; turn **OFF** `Form interactions` and `File downloads` to avoid duplicates.
- **Data Retention**: Set Event Data retention to **14 months**.
- **Internal Traffic Filter**: Define office IP rule if applicable and keep `/admin/*` excluded (already excluded in code).
- **Important Reporting Rule**: Never report `whatsapp_click` as a confirmed conversation or `phone_click` as a completed call.

## 6. Google Search Console Checklist
- Ownership verification file present: `public/googlecc41f5fb723cc252.html`.
- Sitemaps declared in `public/robots.txt`:
  - `https://aarfamarine.com/sitemap.xml`
  - `https://aarfamarine.com/image-sitemap.xml`
- Verify in Search Console (manual approval required before changing settings):
  - Domain property vs URL-prefix consistency (`https://aarfamarine.com`, non-www; 301 redirect from `www` configured in `next.config.js`).
  - Product indexing & canonical status (canonical slug URLs only; no 24-char ObjectId duplicates).
  - Core Web Vitals (LCP, INP, CLS) on mobile & desktop.
  - Brand vs non-brand query segmentation (`aarfa marine` vs model/part-number queries).

## 7. Looker Studio 5-Page Dashboard Spec & Offline RFQ Sheet
**Data sources to connect manually**:
1. GA4 property (`aarfamarine.com`)
2. Google Search Console (Site Impression + URL Impression)
3. Optional Google Sheet (`Aarfa Marine Offline RFQ Tracker`) exported/synced from `/admin/orders` and `/admin/inquiries` (columns: `Date`, `Submission ID`, `Lead Type`, `Product / Model`, `Source Channel`, `Status (pending/confirmed/completed/cancelled)`, `Qualified RFQ (Y/N)`, `Quotation Sent (Y/N)`, `Order Won (Y/N)`, `Revenue (USD)`, `Notes`).

**Pages** (all with date range presets: Last 7 / 28 / 90 days + previous period + YoY when available):
1. **Executive Overview**: Sessions, Organic Sessions, Organic Clicks, Impressions, `whatsapp_click`, `phone_click`, `email_click`, `generate_lead`.
2. **SEO Performance**: Organic trend, Impressions, CTR, Average Position, Top Queries (brand vs non-brand), Top Landing Pages, Country breakdown.
3. **Product Performance**: Top Product Pages (`view_item`), Organic traffic by product, `product_enquiry_click`, `whatsapp_click` by `product_name`, `generate_lead` by `product_name`, `datasheet_download` / `catalogue_download`.
4. **Conversion Performance**: Contact method split, `generate_lead` funnel (`rfq_form_start` → `rfq_form_submit` → `generate_lead`), conversion rate, traffic source/medium generating enquiries.
5. **Business Results** *(offline Sheet only — never fabricated)*: Qualified RFQs, Quotations Sent, Orders Won, Revenue, Lost Enquiries, Cost per Qualified RFQ.

## 8. QA & Validation Checklist (Status: Code Tested; Live GTM/GA4 Pending Account Setup)
Run in **GTM Preview + GA4 DebugView + Browser DevTools** once `NEXT_PUBLIC_GTM_ID` / `NEXT_PUBLIC_GA_ID` is configured:
- [ ] Consent banner defaults `analytics_storage` to `denied`; accepting switches to `granted` and persists across reload.
- [ ] `/admin/*` and `/studio/*` load **no** GTM/GA4 script and emit **no** events.
- [ ] `whatsapp_click`, `phone_click`, `email_click` fire once per click with redacted `link_url` and zero PII.
- [ ] `contact_page_view` fires once on `/contact`.
- [ ] `view_item` fires once per product view with real `product_name`, `product_model`, `product_category`, `manufacturer`.
- [ ] `product_enquiry_click` fires on desktop CTA, mobile sticky bar, and services booking buttons.
- [ ] Form validation failure does **not** fire `generate_lead`.
- [ ] API `500`/`400` error does **not** fire `generate_lead`.
- [ ] Valid `res.ok` submission fires `generate_lead` exactly **once** (no double submit, no `name`/`company`/`email`/`phone`).
- [ ] SPA navigation (`/` → `/products` → `/products/[slug]` → `/contact`) fires `page_view` once per route transition.
- [ ] Future `.pdf` links fire `datasheet_download` or `catalogue_download` cleanly once.

## 9. Deployment & Rollback Instructions
- **Deploy**: Set `NEXT_PUBLIC_GTM_ID` (recommended) in Vercel → Environment Variables → Production, then redeploy. Next.js bakes `NEXT_PUBLIC_*` at build time.
- **Rollback (code)**: Revert the analytics commit or redeploy the previous Vercel deployment.
- **Rollback (instant kill switch)**: Remove/blank `NEXT_PUBLIC_GTM_ID` and `NEXT_PUBLIC_GA_ID` in Vercel and redeploy (all tracking safely falls back to no-op), or pause the tags inside GTM.

## 10. Missing Access / Credentials Checklist
- [ ] Real **GTM Container ID** (`GTM-XXXXXXX`) & Editor/Publish access.
- [ ] Real **GA4 Measurement ID** (`G-XXXXXXXXXX`) & Editor/Admin access (plus confirmation whether `NEXT_PUBLIC_GA_ID` is currently set in Vercel Production).
- [ ] **Google Search Console** owner/full user confirmation for `https://aarfamarine.com`.
- [ ] **Looker Studio** account access + optional Google Sheet for offline RFQ qualification/revenue.

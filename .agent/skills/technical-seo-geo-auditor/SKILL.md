---
name: technical-seo-geo-auditor
description: >-
  Audits and fixes technical SEO, GEO (AI Overviews and LLM citability), AEO,
  canonical tags, bidirectional hreflang, sitemap.xml, JSON-LD structured data,
  and permanent 308 redirects for the Kutup Akademi Next.js site. Use this skill
  when auditing indexing issues, inspecting Google Search Console or Ubersuggest
  reports, checking canonicals/redirects/schema, or validating SEO hygiene
  before opening a pull request.
---

# Technical SEO & GEO Auditor (Kutup Akademi)

This skill defines the exact technical SEO, GEO (Generative Engine Optimization), and AEO (Answer Engine Optimization) audit and verification workflow for `www.kutupakademi.com`.

## Non-Negotiable Kutup Akademi Constraints

Never violate these project rules under any circumstance:

1. **Do not change existing live URLs or slugs.** Keep canonical URLs stable (e.g., `/spss-analizi-yaptirma` at root, `/blog/spss-analiz-ucretleri` under `/blog`, `/en/<slug>` for existing service pages).
2. **Do not touch Vercel settings or `vercel.json`.** Domain-level 308 (`kutupakademi.com` → `www.kutupakademi.com`) is already configured in Vercel.
3. **Do not edit conversion/corporate pages:** `/iletisim`, `/fiyat-talebi`, and `/hakkimizda` (and their `/en/...` counterparts) are off-limits unless the user explicitly overrides this rule.
4. **Never use Google's Indexing API.** The Indexing API is restricted to `JobPosting` and `BroadcastEvent` pages; for regular pages, rely on clean `sitemap.xml`, internal linking, and manual URL Inspection in Search Console.
5. **Never merge to `main` without explicit user approval** citing the PR number and summary.

## Core Technical Standards

### 1. Canonical & Bidirectional `hreflang`
- Canonical base URL is always `SITE_CONFIG.url` (`https://www.kutupakademi.com`, with `www`, no trailing slash except root).
- Every public page must emit self-referencing `<link rel="canonical">` and bidirectional `hreflang` tags (`tr`, `en`, `x-default` pointing to `tr`) via `src/constants/seo.ts` (`generateMeta`).
- Never allow non-www links (`https://kutupakademi.com/...`) in markdown, metadata, JSON-LD, or templates.
- Verify English pages link exclusively to `/en/...` internal URLs (handled at render time by `src/lib/utils/normalize-content-href.ts`, and kept clean in source markdown).

### 2. Sitemap (`src/app/sitemap.ts`) & Robots (`src/app/robots.ts`)
- `sitemap.ts` must only list live `200 OK` canonical URLs (no redirected URLs, no `/dashboard`, no 404s) with accurate `lastModified` dates (`src/constants/page-last-modified.ts`, `blog-content-revisions.ts`, `guidance-blog-revisions.ts`).
- `revalidate = 86400` keeps the sitemap fresh daily without breaking static generation.
- Never redirect legacy WordPress tag/category/author 404s to the homepage or `/blog` (causes soft 404s); keep them 404.

### 3. Permanent Redirects (`src/constants/redirect-map.ts`)
- All permanent redirects are managed exclusively in `src/constants/redirect-map.ts` (consumed by `next.config.ts` with `permanent: true` → HTTP 308).
- Every redirect must resolve in **1 hop** to a live `200 OK` destination; never create redirect chains, loops, or shadow an active sitemap URL.

### 4. JSON-LD Structured Data
- Root layout (`src/app/[locale]/layout.tsx`): `Organization` (`@id: .../#organization`) + `WebSite`.
- Service pages (`src/components/templates/service-content-template.tsx`): `Service` + `BreadcrumbList`.
- Blog posts (`src/app/[locale]/blog/[slug]/page.tsx`): `Article` / `BlogPosting` + `BreadcrumbList`.
- Ensure `url`, `inLanguage`, `dateModified`, and `image` match the localized canonical URL and active cover image.

### 5. GEO & AEO Readiness
- Ensure every target guide/service page opens with a concise, self-contained **40–60 word direct definition paragraph** answering "What is X?" cleanly for AI Overviews and LLM extraction.
- Structure key comparisons in clean Markdown tables (`PROCESS vs. SEM`, threshold guides, decision criteria) and include explicit FAQ (`SSS` / `FAQ`) headings answering real user queries.
- Cite verifiable primary academic literature with working Crossref-verified DOIs (`https://doi.org/...`).
- Keep `localeDetection: false` (`src/i18n/routing.ts`) so Turkish ads/crawlers are never unexpectedly redirected to `/en`.

## Audit Workflow & Mandatory 90+ Loop

1. **SERP & PAA Pre-Check + Live Signals** (using connected `google-search-console` MCP and `playwright` MCP):
   - Before drafting or revising a page, verify the target keyword's SERP intent and "People Also Ask" (PAA) questions to align `H2`/`H3` headings and `FAQPage` / `H3` FAQ structure.
   - Check Search Console indexing status, canonical selection (`userCanonical` vs `googleCanonical`), 7/28-day clicks/impressions, and AI performance (`get_ai_performance`).
   - Check Ubersuggest On-Page SEO Score, duplicate titles/descriptions, title/meta pixel budgets (`≤ 580px` / `≤ 920px`), and tracked keyword movement.
2. **Local 100-Point Audit Engine 90+ Loop:**
   - Verify `metadata.json`, `src/constants/blog-seo-overrides.ts`, `src/constants/redirect-map.ts`, and `src/app/sitemap.ts`, ensuring zero raw `http://` or non-www `kutupakademi.com` URLs remain in `src/`.
   - Run `npm run seo:audit -- --slug=<slug> --details` (powered by `src/lib/seo/audit-engine.ts`) and resolve findings until every target TR/EN page achieves **≥ 90/100** (focus keyword density `0.8%–1.5%`, E-E-A-T/DOI/SERP/schema checks green).
3. **Post-Deploy Live Rank Math & PageSpeed 90+ Loop:**
   - Probe every modified TR and EN URL to confirm HTTP `200`, exact `<link rel="canonical">`, bidirectional `hreflang`, and zero broken internal links or images.
   - Scan the live canonical URL via **Playwright MCP** on **both** `https://rankmath.com/tools/seo-analyzer/` and `https://pagespeed.web.dev/` (Mobile + Desktop). If any score drops **below 90**, remediate the reported title, meta, image weight, or INP/TBT warnings and re-verify at **90+**.
   - If Google still holds a stale non-www canonical while `non-www` returns `308` to `www`, do **not** alter working canonical code; refresh page quality signals (`lastModified`, alt text) and advise manual URL Inspection in Search Console.

## Merged Reference Guides

Load these references on demand for deeper checks:

- [AEO Considerations](./references/aeo-considerations.md) — Answer Engine Optimization patterns and direct-answer formatting.
- [E-E-A-T Principles](./references/eeat-principles.md) — Experience, Expertise, Authoritativeness, and Trustworthiness checklist.
- [Schema.org Status (Oct 2026)](./references/schema-status-2026.md) — Active vs. deprecated JSON-LD structured data types and validation rules.
- [Single-Page Audit Checklist](./references/single-page-audit.md) — Detailed URL-level on-page, metadata, schema, image, and CWV review rubric.

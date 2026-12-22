---
name: seo-content-conversion-writer
description: >-
  Writes and revises bilingual (TR/EN) academic SEO and GEO content for Kutup
  Akademi blog posts and service pages. Use this skill when drafting new guides
  (e.g., CFA/DFA, SPSS, G*Power, VOSviewer), refreshing existing articles,
  expanding thin service pages, or auditing tone, citations, internal links, and
  conversion CTAs.
---

# SEO Content & Conversion Writer (Kutup Akademi)

This skill governs editorial structure, search-intent alignment, academic rigor, internal linking, and ethical conversion copywriting across all Turkish and English content on `www.kutupakademi.com`.

## Core Editorial Principles

### 1. Search Intent, Target Audience Priority & "One Topic, One Page"
- **Mandatory Target Audience Priority Hierarchy (All Data Analysis & Academic Pages):**
  1. **#1 Academic Faculty & Journal Authors:** Researchers targeting SCI/SSCI/Scopus/TR Dizin journal publication, academic promotion (*doçentlik*), congress presentations, and peer-review revisions.
  2. **#2 Graduate & Medical Specialty Thesis Researchers:** PhD, medical specialty (*tıpta uzmanlık*), and master's thesis authors.
  3. **#3 Coursework & Assignments (Last):** Undergraduate or graduate course assignments—always positioned as a supporting tier rather than dominating H1/focus strategy even when legacy slugs contain `-odevi-`.
- Every topic has **one primary owner page** to prevent keyword cannibalization (e.g., SPSS PROCESS guide owns PROCESS menus/models; Mediation guide owns mediation theory/types; Moderation guide owns interaction/simple slopes; SEM page owns latent-variable SEM hub; DFA guide owns CFA).
- Before drafting, verify the target query intent (informational guide vs. commercial service) and check existing pages in `src/components/templates/data/` and `src/constants/blog-content-revisions.ts` / `guidance-blog-revisions.ts` to avoid overlap.
- Never alter existing URLs unless explicitly approved by the user.

### 2. Opening Structure (GEO + Hook)
- Start with a **40–60 word direct definition paragraph** that clearly defines the core concept in plain, citable language (essential for AI Overviews and featured snippets) — avoid empty filler intros like *"Bu yazımızda ... temel bilgileri bulabilirsiniz."*
- Follow with a short **"When is it used?"** bullet list or scope overview that motivates the reader to continue and subtly positions Kutup Akademi's doctoral-level experts as a reliable option for executing the analysis cleanly.

### 3. Keyword Placement & Terminology Discipline
- Integrate the page's **focus keyword** naturally in the opening paragraph, key `H2`/`H3` headings, comparison tables, image `alt` tags, and conclusion — zero keyword stuffing.
- **Mandatory draft metric table:** For every new article or content revision, always include a **Focus Keyword Density (%) & Placement Table** in the draft presented to the user, showing exact word count, focus keyword count, density percentage (target **0.8%–1.5%**, penalty **> 2.0%**), and placement checkmarks (`<title>` first half, `meta description`, `H1`, first 100 words, at least one `H2`, image `alt`, and 3-part distribution ≥ 2/3).
- Weave **LSI / semantic terms** naturally (e.g., for SEM: *gizil değişken*, *ölçüm modeli*, *yapısal model*, *uyum indeksleri*, *CFI*, *TLI*, *RMSEA*, *SRMR*, *doğrulayıcı faktör analizi*).
- **Terminology rules:**
  - Always write **"gizil değişken / gizil yapılar"** (never *"gizli yapılar"*).
  - Never misspell `PROCESS` (never *"procces"*).
  - Never present fit index cutoffs (CFI ≥ 0.90, RMSEA ≤ 0.08, etc.) as rigid rules ("olmalı"); frame them as literature-backed guidelines citing Hu & Bentler (1999) and Marsh, Hau, & Wen (2004).
  - Never list Hayes PROCESS macro as an SEM software; explain clearly that PROCESS is regression-based on observed scores.
  - Keep Limitations & Recommendations **method-specific** (avoid generic boilerplate like "cross-sectional data cannot prove causality" repeated identically on every page unless tied directly to the statistical claim).

### 4. Academic Citations & Crossref DOI Verification
- Every statistical claim, cutoff guideline, or methodological comparison must cite reputable primary literature in **APA 7 format**.
- **Verify every single DOI via Crossref API** (`https://api.crossref.org/works/<doi>`) before including it in a draft. Never invent DOIs, page numbers, or author lists, and replace unstable university PDF links with permanent `https://doi.org/...` links.
- Include a clean `## Kaynakça` (TR) / `## References` (EN) section at the bottom of guides and major service pages.

### 5. Internal Linking Discipline
- **Maximum 1 link per target URL per page.** Never link to the same internal page twice within one article.
- Use relative locale-aware paths: `/...` in Turkish content and `/en/...` in English content (never non-www full URLs).
- Never link to unpublished or planned pages; keep them plain text until the target page is live.
- Use clean Markdown tables (with JSX-safe `<br />` if line breaks are needed inside MDX table cells; never raw `<br>` or raw LaTeX `$...$`).

### 6. Ethical Zero-Guarantee Persuasive Conversion (CRO Copy)
- **Strictly forbidden claims** (also protects Google Ads compliance): *"hoca onay garantisi"*, *"sıfır hata"*, *"yayın garantisi"*, *"%100 kabul"*, *"Türkiye'de lider"*, *"en iyi firma"*, *"sizin adınıza eksiksiz tez yazarız"*.
- **Required persuasive conclusion & support section:** Do not end with a weak 2-sentence wrap-up. Clearly bridge from *"now you know how it works"* to *"execute your own dataset cleanly without avoidable defense/reviewer revisions"*:
  - Emphasize Kutup Akademi's all-doctoral team (psychometrics, statistics, biostatistics), fast turnaround (24-hour personalized quote), transparent step-by-step guidance, APA 7-ready reporting, and a smooth, reliable experience.
  - Always include **both** conversion paths at the end (once each):
    1. Free quote form: `[ücretsiz fiyat teklifi alın](/fiyat-talebi)` (EN: `[free price quote form](/en/fiyat-talebi)`)
    2. Direct WhatsApp link (Rule 2.5 — rendered automatically by `WhatsAppContentLink` to open WhatsApp Web on desktop and app on mobile): `[WhatsApp hattımızdan](https://wa.me/905078334417)` (EN: `[WhatsApp](https://wa.me/905078334417)`)

## Workflow & Mandatory 90+ Quality Loop

Every new guide or page revision MUST follow this 3-stage loop before completion:

1. **Ubersuggest Keyword/Volume & Outline Approval Gate (Before Full Text):**
   - Before writing or revising full copy, query **Ubersuggest** (`Research Topics → Keyword Ideas / AI Keyword Overview / AI Prompt Ideas`, Turkey/Turkish) and inspect Google SERP intent & **"People Also Ask" ("Kullanıcılar Bunları Da Sordu")** questions.
   - Filter out high-volume terms that fall outside our target researcher audience (e.g., association names, self-help lists, exam-question dumps, or piracy PDFs).
   - Present a **Keyword + Volume/SD + Excluded Terms + H1/H2/H3 Outline Brief** for user approval **before drafting the full text**.
2. **Local Audit Engine 90+ Loop (`audit-engine.ts`):**
   - Present the complete Turkish draft (with verified Crossref DOIs and link summary) for user approval, then produce the matching English version with localized `/en/...` links and English SEO alt texts.
   - Run `npm run seo:audit -- --slug=<slug> --details` (backed by `src/lib/seo/audit-engine.ts`) and verify the Dashboard live score panel.
   - Iterate until **both TR and EN score ≥ 90/100** with focus keyword density strictly in **0.8%–1.5%** (never `> 2.0%` keyword bombarding), balanced 3-part distribution, ≤ 320 words between headings, ≤ 130 words per paragraph, zero empty `alt` attributes, zero raw `<br>` / `$...$` LaTeX, and zero forbidden guarantee phrases.
   - Update `lastModified` in `metadata.json` or `src/constants/blog-content-revisions.ts` / `guidance-blog-revisions.ts`.
3. **Live Rank Math & PageSpeed 90+ Loop (Post-Deploy):**
   - Once the page is live (or when updating existing live URLs), inspect the canonical URL using **Playwright MCP** on both `https://rankmath.com/tools/seo-analyzer/` and `https://pagespeed.web.dev/` (Mobile and Desktop).
   - If either score is **below 90**, fix the surfaced issues (title/meta length, image size budget, INP/TBT interaction load) and re-test until the URL reaches **90+**.

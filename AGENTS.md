# AGENTS.md — Kutup Akademi Operational Guide

This file is the auto-loaded root instruction entry point for Antigravity and agentic workflows in `kutupakademi-site`. It complements [CLAUDE.md](./CLAUDE.md) (stack & architecture) and [SEO-GECMISI-VE-PLAN.md](./SEO-GECMISI-VE-PLAN.md) (SEO/GEO history and roadmap) without contradicting either.

## 1. Non-Negotiable Project Boundaries

- **Never merge directly to `main`** without explicit user approval stating the PR number and summary. Always work on a scoped feature/chore branch and open a PR.
- **Never alter existing live URLs/slugs** or touch `vercel.json` / Vercel dashboard settings.
- **Never edit protected static pages:** `/iletisim`, `/fiyat-talebi`, and `/hakkimizda`.
- **Never use Google Indexing API** for blog or service pages.
- **Never commit untracked local handoff folders** (e.g., `docs/`, `kutupakademi-dizin-kontrol/`).
- **Zero guarantee claims:** Never write forbidden promises (`hoca onay garantisi`, `sıfır hata`, `yayın garantisi`, `%100 kabul`, `Türkiye'de lider`, `en iyi firma`, `kesin onay`).

## 2. Active Customizations in This Repo

- **Always-on visual & page rules:** `.agent/rules/gorsel-ve-sayfa-standartlari.md`
- **Read-only verification subagent:** `.agent/agents/verifier.md` — invoke to independently verify file paths, line ranges, `seo:audit` scores, DOIs, and build/CI checks before finalizing non-trivial PRs.
- **Core Kutup Akademi skills (`.agent/skills/`):**
  - `seo-content-conversion-writer` — bilingual SEO/GEO copy, Focus Keyword Density (%) & Placement table, Crossref DOIs, CRO.
  - `technical-seo-geo-auditor` — canonical, hreflang, sitemap, JSON-LD, llms.txt, Search Console hygiene.
  - `visual-asset-webp-optimizer` — WebP conversion (≤ 220 KB), SEO filenames, bilingual alt text, `mdx-image.tsx` infographics, HTML/SVG diagrams.
  - `nextjs-web-architect` — App Router RSC, `React.cache()`, bilingual templates, MDX safety, PR workflow.
  - `web-performance-cwv` — LCP/INP/CLS budgets, `startTransition`/`useDeferredValue`, `content-visibility`, deferred scripts.
  - `ui-ux-cro-designer` — academic readability, responsive tables, ethical conversion paths (`/fiyat-talebi` + WhatsApp).

## 3. Ownership & "Done Means"

### Ownership
- **Content & SEO changes** own: bilingual parity (`tr` + `en`), `metadata.json` / revision `lastModified`, `DEFAULT_PAGE_KEYWORDS`, internal link uniqueness (max 1 link per target URL), and exact locale prefixes (`/slug` in TR, `/en/slug` in EN).
- **Visual changes** own: WebP conversion (`≤ 220 KB`), zero raw `.png`/`.jpg` under `public/blogs/`, pre-WebP spelling/number/arrow inspection, and `mdx-image.tsx` registration for in-article infographics.
- **Code & architecture changes** own: strict TypeScript types, Server-first RSC boundaries, MDX safety (`<br />` only, no raw `$...$`), and zero unintended diff outside the requested scope.

### Done Means (Minimum Bar Before Reporting Complete)
1. **Verified, never assumed:** Every file path, score, keyword density, DOI, and check status reported to the user was directly observed in tool output (or verified by `.agent/agents/verifier.md`).
2. **Content 90+ standard:** For any new or revised page, `npm run seo:audit` (or PR CI `SEO & GEO Audit`) scores **≥ 90/100** on both TR and EN, with focus keyword density in **0.8%–1.5%** (never `> 2.0%`), all required placements met, and every draft presenting the Focus Keyword Density (%) & Placement table before publication.
3. **Clean PR & green checks:** Scoped `git status` verified, PR opened via `gh pr create --base main`, and GitHub Actions + Vercel Preview checks confirmed green.
4. **Explicit merge gate:** Present PR number, URL, changed-file summary, and check results to the user and wait for explicit merge approval (unless the user explicitly authorized direct publication for that exact batch).

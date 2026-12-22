---
name: nextjs-web-architect
description: >-
  Guides Next.js 16 App Router architecture, Server Components (SSR/ISR),
  TypeScript strict typing, bilingual (tr/en) routing and templates, content
  revision patterns, and safe Git branch/PR workflows for the Kutup Akademi
  codebase. Use this skill when modifying routes, templates, metadata, i18n,
  MDX rendering, or preparing pull requests.
---

# Next.js Web Architect (Kutup Akademi)

This skill documents the architectural conventions, bilingual rendering model, and safe Git/PR workflow for `kutupakademi-site` (Next.js 16 App Router, React 19, TypeScript strict mode, Tailwind CSS v4, Drizzle ORM, `next-intl`).

## Architectural Conventions

### 1. App Router, SSR & ISR
- Default to **React Server Components (RSC)** for pages, templates, and data fetching (`async` components using `getTranslations` from `next-intl/server`).
- Only add `'use client'` to leaf interactive components (forms, theme toggle, language switcher, `WhatsAppContentLink`, drawers/dropdowns).
- **Per-request deduplication (`React.cache()`):** Wrap shared server-side DB or metadata lookups called by both `generateMetadata` and the page component (e.g., `getBlogBySlug`, service content loaders) in `React.cache()` so the server never fetches or parses the same record twice within a single request.
- **Minimal RSC → Client serialization:** Pass only the exact primitive/scalar fields a client component needs (e.g., `slug`, `title`, `locale`) rather than serializing full PostgreSQL rows, raw markdown bodies, or unused metadata objects across the Server-to-Client boundary.
- Keep static navigation/service links rendered in server HTML (e.g., footer service links) so Googlebot discovers all 14 service URLs without hover/JS interaction.
- Use explicit `revalidate` windows where appropriate (e.g., `sitemap.ts` uses `export const revalidate = 86400`).

### 2. Bilingual (`tr` / `en`) Architecture
- Locales: `tr` (default, no prefix) and `en` (`/en` prefix) via `next-intl` `as-needed` routing with `localeDetection: false` (`src/i18n/routing.ts`).
- UI strings live in `src/messages/tr.json` and `src/messages/en.json` — always update **both** files when adding UI labels.
- **Service pages** (`src/app/[locale]/(hizmetler)/[service]/page.tsx`):
  - Content files: `src/components/templates/data/<slug>/content.md`, `content.en.md`, and `metadata.json`.
  - Template: `src/components/templates/service-content-template.tsx` (supports `seoTitle`, `description`, `cover`, `tr.coverAlt`, `en.coverAlt`).
- **Blog posts** (`src/app/[locale]/blog/[slug]/page.tsx`):
  - Stored in PostgreSQL (`blogs` table), with code-level non-destructive overrides:
    - `src/constants/blog-content-revisions.ts`: body text (`tr`/`en`), `lastModified`, optional `coverImage`/`coverImageEn`/`coverAltTr`/`coverAltEn`.
    - `src/constants/guidance-blog-revisions.ts`: full bilingual guidance post overrides.
    - `src/constants/blog-seo-overrides.ts`: `seoTitle`, display `title`, `description`, summary/content patches.
    - `src/constants/blog-paths.ts`: root-level blog canonicals (e.g., `spss-analizi-yaptirma`) and localized EN slugs for new posts.
  - Prefer code-level revision files over mutating production PostgreSQL rows directly unless a database migration is explicitly requested.

### 3. TypeScript & MDX Safety
- Keep TypeScript strict mode clean; update shared interfaces (`src/components/templates/types.ts`, `BlogContentRevision`, etc.) whenever extending metadata fields.
- `next-mdx-remote` v6 parses strict MDX/JSX:
  - Always use self-closing `<br />` inside Markdown tables (never raw `<br>`).
  - Never put raw LaTeX `$...$` math inside `.md` or revision strings (use clean Unicode like `R²`, `ΔR²`, `M₁`, `M₂`, `×`, `→`).
  - Keep backticks and `${` safe inside TypeScript template literals in `blog-content-revisions.ts`.
- All content links pass through `createContentLink(locale)` in `src/components/mdx/mdx-components.tsx` (`normalizeContentHref` + `WhatsAppContentLink`).

### 4. Protected Files & Boundaries
- **Do not touch:** `vercel.json`, Vercel dashboard settings, `src/app/[locale]/iletisim/`, `src/app/[locale]/fiyat-talebi/`, `src/app/[locale]/hakkimizda/`, or existing live route slugs.
- **Never commit untracked local handoff directories** (such as `docs/`).

## Safe Git Branch & PR Workflow

1. **Never commit or push directly to `main`.** Always create a descriptive feature branch from an up-to-date `main` (e.g., `git checkout -b dalga-4-dfa-rehberi`).
2. Stage only scoped files (`git status -sb` check before committing).
3. Run pre-PR checks:
   - `npm run lint` and `npm run build` (or automated audit script verifying JSON validity, image paths, links, MDX syntax, and TypeScript types).
4. Push the branch and open a PR with `gh pr create --base main` including a clear summary and "Unchanged / Protected" checklist.
5. Wait for **Vercel build check to pass (green)** via `gh pr checks <PR#> --watch`.
6. **Always request explicit user approval** with PR number, link, and summary before running `gh pr merge <PR#> --merge --delete-branch`.
7. After merge and Vercel production deploy, verify every modified TR/EN page and new asset returns HTTP `200` on `https://www.kutupakademi.com`.

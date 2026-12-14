---
name: web-performance-cwv
description: >-
  Optimizes Core Web Vitals (LCP, INP, CLS), image delivery, font loading, icon
  and bundle budgets, and client-side JavaScript footprint on the Kutup Akademi
  Next.js site. Use this skill when adding media, components, animations, or
  third-party scripts, or when diagnosing PageSpeed Insights and Lighthouse
  performance regressions.
---

# Web Performance & Core Web Vitals (Kutup Akademi)

This skill defines strict performance engineering rules to keep `www.kutupakademi.com` fast on mobile and desktop across Core Web Vitals (**LCP ≤ 2.5s**, **INP ≤ 200ms**, **CLS ≤ 0.1**).

## 1. Largest Contentful Paint (LCP) & Media Delivery
- **Mandatory WebP format:** Convert every cover image, screenshot, and diagram to optimized `.webp` before adding it to `public/blogs/<slug>/` (target ≤ 200 KB per screenshot/infographic, ≤ 100 KB for cover images).
- **Hero cover priority:** Above-the-fold hero images in `ServiceContentTemplate` and `BlogContentTemplate` must keep `priority` and accurate `sizes="100vw"` so the browser preloads the LCP asset immediately.
- **No below-the-fold `priority`:** Never put `priority` on in-article images inside `MDXImage` or below-the-fold cards.
- **Long-lived asset caching:** Static assets (`svg|jpg|jpeg|png|gif|webp|ico|woff|woff2`) already carry `Cache-Control: public, max-age=31536000, immutable` in `next.config.ts` — always use descriptive new filenames when replacing an image so browsers and CDNs fetch the updated file immediately without stale cache issues.
- **Zero redirect latency on primary entry:** Internal links must always point directly to canonical `https://www.kutupakademi.com` paths (relative `/...`) to avoid extra 308 redirect round-trips.

## 2. Cumulative Layout Shift (CLS)
- Always supply explicit `width` and `height` (or `fill` inside a fixed-height container like `h-[50vh] md:h-[60vh]`) on every `next/image` element.
- **Self-hosted fonts only:** Keep using the self-hosted IBM Plex Sans & IBM Plex Mono `.woff2` fonts in `src/app/fonts/` (`next/font/local`) — never reintroduce external Google Fonts `<link>` requests that add DNS/TLS hops and FOUT/layout shifts.
- Avoid injecting banners, cookie bars, or dynamic alerts above the fold after hydration.

## 3. Interaction to Next Paint (INP) & Client JS Budget
- **Server-first rendering:** Keep content pages (`ServiceContentTemplate`, `BlogContentTemplate`, `MDXContent`) rendered on the server. Never convert whole templates or markdown renderers to `'use client'` just for one small interactive button.
- **Bundle & Icon Discipline:**
  - Import icons selectively (no wildcard `import * as Icons` that defeats tree-shaking). Reuse `src/components/icons/phosphor-icon-map.ts` for Phosphor icons.
  - Keep heavy animation libraries (`framer-motion`, `gsap`) confined strictly to the specific client components that need them, and never load particle effects (`snake-particles`) or heavy interactive widgets on blog/service reading pages.
  - Avoid adding new npm packages when native Web/Node/CSS capabilities suffice.
- **Third-Party Scripts:** Never add unapproved tracking scripts or render-blocking `<script>` tags. Any future analytics/GTM work must use non-blocking loading and avoid main-thread bloat.

## Verification Checklist

1. Inspect new `.webp` file sizes under `public/blogs/<slug>/` before committing (flag any single image > 250 KB for compression review).
2. Confirm no new `'use client'` boundaries were added unnecessarily to page/template files.
3. Verify `next/image` dimensions and `sizes` attributes prevent CLS on both mobile (375px) and desktop (1440px).
4. After major layout/asset changes, check mobile & desktop Lighthouse / PageSpeed Insights metrics (LCP, INP, CLS, total transfer size).

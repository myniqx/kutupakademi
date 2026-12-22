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
- **Non-blocking interactive updates (`startTransition` / `useDeferredValue`):** Wrap non-urgent client state recalculations (such as blog search/filtering, category tabs, or the Dashboard live `SeoScorePanel` 100-point calculation while typing) in `startTransition` or `useDeferredValue` so typing and clicks never stall the main thread (INP).
- **Off-screen rendering & passive listeners:**
  - When applying CSS `content-visibility: auto` to long below-the-fold card grids, FAQ lists, or reference sections to cut initial paint cost, always pair it with an explicit `contain-intrinsic-size` estimate to prevent CLS, and verify in-page anchor navigation (`#heading-id`) and crawler visibility remain intact.
  - Register all `scroll`, `touchstart`, and `touchmove` event listeners with `{ passive: true }` so browser scrolling never waits on JS.
- **Bundle & Icon Discipline:**
  - Import icons selectively (no wildcard `import * as Icons` that defeats tree-shaking). Reuse `src/components/icons/phosphor-icon-map.ts` for Phosphor icons.
  - Keep heavy animation libraries (`framer-motion`, `gsap`) confined strictly to the specific client components that need them, and never load particle effects (`snake-particles`) or heavy interactive widgets on blog/service reading pages.
  - Avoid adding new npm packages when native Web/Node/CSS capabilities suffice.
- **Third-Party Scripts:** Never add render-blocking `<script>` tags in `<head>`. Defer GTM, GA4, and analytics/chat widgets until first user interaction (`pointerdown`/`keydown`/`scroll`/`touchstart`/`mousemove`) or idle timeout (`DeferredAnalytics` pattern) so main-thread TBT and INP stay minimal.

## Mandatory 90+ Verification Loop

1. **Local Asset & Audit Check (`npm run seo:audit`):**
   - Inspect all `.webp` files under `public/blogs/<slug>/` before committing (enforce the **≤ 220 KB** budget per image and confirm `mdx-image.tsx` infographic registration).
   - Confirm no unnecessary `'use client'` boundaries, layout-thrashing animations (`left`/`top` or per-mousemove `getBoundingClientRect` + React `setState`), or eager third-party scripts were introduced.
   - Run `npm run seo:audit -- --slug=<slug>` and confirm **≥ 90/100** locally.
2. **Post-Deploy Live PageSpeed & Rank Math 90+ Loop (via Playwright MCP):**
   - After deploy (or when updating live URLs), test the canonical URL on **both** `https://pagespeed.web.dev/` (Mobile and Desktop) and `https://rankmath.com/tools/seo-analyzer/` using **Playwright MCP**.
   - If Mobile or Desktop Performance/SEO score is **below 90** (or TBT/INP exceeds 200ms), diagnose the long tasks, unused JS, image weight, or metadata warnings, fix them in code, and re-run until **90+** is reached.

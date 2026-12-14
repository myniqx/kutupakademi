---
name: ui-ux-cro-designer
description: >-
  Applies academic UI/UX design and Conversion Rate Optimization (CRO) standards
  with Tailwind CSS v4 for Kutup Akademi. Use this skill when designing layouts,
  comparison tables, typography, responsive components, infographic
  presentations, or persuasive quote/WhatsApp CTA flows that convert visitors
  without visual clutter.
---

# UI/UX & CRO Designer (Kutup Akademi)

This skill defines the visual clarity, responsive ergonomics, and conversion-focused UX principles for `www.kutupakademi.com` using Tailwind CSS v4, Shadcn/Radix primitives, and Phosphor icons.

## Academic UI & Readability Standards

1. **Clean Academic Hierarchy**
   - Preserve strong visual contrast in both light and dark modes using Tailwind CSS v4 theme variables (`text-foreground`, `text-muted-foreground`, `bg-background`, `bg-muted`, `border-border`, `text-primary`) defined in `src/styles/theme-variables.css` and `src/app/globals.css`.
   - Maintain a strict heading hierarchy: single `H1` in page hero, clear `H2` sections (automatically indexed into `TableOfContents` on the desktop left sidebar), and `H3` sub-steps.
   - Keep paragraphs scannable (2–4 sentences max); break dense statistical procedures into numbered steps, bold key labels, and bulleted output reading guides.

2. **Mobile-First Responsive Layouts**
   - Design mobile-first (`container mx-auto px-4`), ensuring zero horizontal page overflow at 360px–430px viewports.
   - Wrap all comparison tables (e.g., `PROCESS vs. YEM`, model reference matrices, effect tables) in responsive overflow containers (`overflow-x-auto`) with clean cell padding (`px-4 py-3`) — already enforced globally by `mdxComponents.table`.
   - Render infographics centered with `maxHeight: min(65vh, 560px)` and `objectFit: 'contain'` wrapped in a new-tab link so mobile and desktop readers can inspect dense SPSS/AMOS diagrams comfortably without losing scroll context.

3. **Icon & Visual Consistency**
   - Use **Phosphor Icons** (`@phosphor-icons/react`, mapped via `src/components/icons/phosphor-icon-map.ts`) consistently for UI iconography; avoid mixing incompatible icon styles or injecting heavy emoji clutter into academic copy.

## Non-Intrusive Academic CRO (Conversion Rate Optimization)

Kutup Akademi's audience consists of master's/PhD students, researchers, and academics facing real deadlines and methodological uncertainty. Aggressive pop-ups or pushy sales tactics erode academic trust; **clarity, competence, and low-friction next steps** convert best.

1. **Trust Signals That Convert**
   - Lead with demonstrated domain mastery (exact software menus, accurate statistical formulas/outputs, real Crossref-verified citations) before asking for action.
   - Highlight concrete, verifiable trust markers in the support/closing section:
     - All-doctoral specialist team (psychometrics, statistics, biostatistics).
     - Personalized quote within 24 hours; free initial assessment.
     - Transparent step-by-step explanations and APA 7-compliant tables/diagrams.
   - Never use fake urgency banners, pop-up spam, or unethical guarantee claims ("hoca onay garantisi", "%100 yayın").

2. **Dual Low-Friction Conversion Paths**
   - **Early Soft Intent Hook (Introduction):** 1–2 natural sentences signaling that readers who want to skip technical trial-and-error can get fast specialist support at the bottom of the page.
   - **High-Intent Closing Block (Conclusion / Support Section):**
     - Primary CTA: **Free Price Quote** (`/fiyat-talebi` / `/en/fiyat-talebi`) — clear 3-step expectation (what to select, what details to share, 24h response) for structured inquiries.
     - Secondary Instant CTA: **Direct WhatsApp** (`https://wa.me/905078334417`) — handled by `WhatsAppContentLink` so desktop users open WhatsApp Web in a new tab and mobile users open the app directly.
   - **Do not touch conversion page layouts** (`/fiyat-talebi`, `/iletisim`, `/hakkimizda`) unless explicitly instructed.

## Pre-Release UX Checklist

- [ ] Readable typography and contrast in both light and dark themes.
- [ ] Tables scroll cleanly on mobile (`<br />` formatted cleanly, no broken columns).
- [ ] Infographics capped at `min(65vh, 560px)`, centered, and clickable to full resolution.
- [ ] Both `/fiyat-talebi` and WhatsApp CTAs appear cleanly once in the closing section without overwhelming the editorial body.
- [ ] Desktop sidebar `TableOfContents` matches all `H2`/`H3` headings with no duplicate `H1`.

---
name: visual-asset-webp-optimizer
description: >-
  Optimizes and integrates visual assets for Kutup Akademi pages: converts raw
  PNG/JPG images to lossless-quality WebP, applies SEO-friendly filenames and
  bilingual focus/LSI alt text, organizes files under public/blogs/<slug>/, and
  wires infographics into mdx-image.tsx. Use this skill whenever adding cover
  images, screenshots, diagrams, or infographics to blog or service pages.
---

# Visual Asset & WebP Optimizer (Kutup Akademi)

This skill enforces the permanent visual and media standards documented in `CLAUDE.md` and `.agent/rules/gorsel-ve-sayfa-standartlari.md`.

## Permanent Rules

1. **Directory Structure & Locale Policy**
   - Save every blog and service page image under `public/blogs/<sayfa-slug>/`.
   - Use separate Turkish and English images whenever visuals contain language-specific labels, unless the user explicitly approves sharing an asset across both locales.
   - Manage locale-specific cover images via:
     - Service pages: `metadata.json` (`cover`, `tr.coverAlt`, `en.coverAlt`) + `ServiceContentTemplate`.
     - Blog posts: `src/constants/blog-content-revisions.ts` or `guidance-blog-revisions.ts` (`coverImage`, `coverImageEn`, `coverAltTr`, `coverAltEn`) + `BlogContentTemplate` + `getBlogCards`.
   - Never leave a duplicate inline `./featured-image.webp` at the top of markdown when the hero cover is already set in `metadata.json`.

2. **Automatic WebP Conversion & Cleanup**
   - Always convert incoming raw assets (`.png`, `.jpg`, `.jpeg`) to `.webp` locally using `sharp`, Python `Pillow` (`quality=90–92, method=6`), or `cwebp` without visible quality loss.
   - Never commit raw unoptimized `.png` or `.jpg` files into `public/blogs/`.
   - Visually inspect screenshots before finalizing; crop away unintended browser chrome, gray borders, or overlay icons (e.g., Google Lens icon) cleanly before saving `.webp`.

3. **SEO-Friendly Filenames**
   - Use lowercase ASCII-only characters (`a-z`, `0-9`, hyphens `-`; no Turkish characters like `ş, ğ, ü, ö, ç, ı` and no spaces).
   - Include the page's focus keyword and visual subject (e.g., `spss-process-makro-kurulum-menusu.webp`, `yapisal-esitlik-modellemesi-uyum-indeksleri-yorumlama.webp`).

4. **Focus & LSI Keyword Alt Text**
   - Never leave an `alt` attribute empty (`![]()` is forbidden).
   - Describe accurately what the image shows in a natural sentence while integrating the page's focus keyword or relevant LSI terms without keyword stuffing.
   - Always write separate, language-appropriate Turkish and English `alt` texts.

5. **Infographic Standard in `src/components/mdx/mdx-image.tsx`**
   - Register every in-article infographic, path diagram, and dense statistical output visual in `guideInfographics` inside `src/components/mdx/mdx-image.tsx` with `min(65vh, 560px)` (or explicit height when justified).
   - Registered infographics render centered (`display: 'block'`, `width: 'auto'`, `height: 'auto'`, `maxWidth: '100%'`, `maxHeight: 'min(65vh, 560px)'`, `marginInline: 'auto'`, `objectFit: 'contain'`) and wrapped in `<a href={imageUrl} target="_blank" rel="noopener noreferrer">` so clicking opens the full-resolution image in a new tab.
   - Leave regular non-infographic images untouched with their standard styling (`rounded-lg w-full h-auto`).

6. **HTML/SVG Priority for Quantitative & Statistical Diagrams**
   - **Where required:** For numeric charts, statistical threshold cards, and path diagrams (e.g., SEM/YEM, DFA/CFA, PROCESS models, EFA rotation plots), author verified **HTML/SVG** with `tabular-nums`, proper Unicode subscripts/superscripts, and exact geometry rendered at **2×** (making TR/EN label swaps clean and typo-free). Keep comparison/spec tables strictly native Markdown—never raster PNG/WebP tables.
   - **Exempt assets:** Authentic software UI screenshots (SPSS, AMOS, MAXQDA, VOSviewer, G*Power) and editorial service/blog cover graphics are exempt from this HTML/SVG requirement.

7. **Subtractive Craft & Mandatory Pre-WebP Visual Audit (In-Article Infographics Only)**
   - **Scope:** Apply clean subtractive styling strictly to **in-article educational infographics and diagrams**—preserve the existing corporate dark navy–gold/teal aesthetic on service and blog hero covers.
   - **Craft:** Use a clean flat ground (`#FFFFFF` or cool `#F5F5F7`, with crisp contrast and clean framing compatible with dark-mode pages), neutral grays for secondary structure, and one restrained accent color; avoid unnecessary decorative boxes, heavy shadows, gradients, or marketing buzzwords.
   - **Mandatory Pre-WebP Inspection:** Open and visually inspect every generated or edited graphic before converting to `.webp`, verifying spelling, Turkish diacritics (`ç, ğ, ı, İ, ö, ş, ü`), arrow directions, statistical units, and exact verbatim match with numbers in the article prose. If an AI raster fails text/arrow accuracy, rebuild cleanly in HTML/SVG.

## Step-by-Step Procedure

1. **Inspect raw assets** (dimensions, aspect ratio, unwanted artifacts/icons, embedded text language, spelling, Turkish diacritics, arrow directions, units, and exact number alignment with article text).
2. **Convert to `.webp`** into `public/blogs/<slug>/<seo-filename>.webp` using Pillow or `sharp`, and verify size reduction + visual sharpness by reading back any cropped asset.
3. **Present an approval table** to the user listing: placement, render type (cover / normal / infographic), `.webp` filename, KB size & dimensions, TR `alt`, and EN `alt`.
4. **Wire into code** after approval:
   - Add infographic paths to `guideInfographics` in `src/components/mdx/mdx-image.tsx`.
   - Reference images in markdown via relative `./filename.webp` syntax so `MDXImage` resolves `/blogs/<slug>/<filename>.webp`.
   - Update cover image metadata (`metadata.json` or `blog-content-revisions.ts`).
5. **Verify**:
   - Confirm every referenced `./*.webp` and every path in `mdx-image.tsx` exists under `public/blogs/`.
   - After deployment, verify every new image returns HTTP `200` with `Content-Type: image/webp`.

## Merged Reference Guide

- [Image SEO & Performance Checklist](./references/image-seo-checklist.md) — Comprehensive alt text, WebP/AVIF format negotiation, responsive sizing, LCP `fetchpriority`, CLS prevention, and metadata reference.

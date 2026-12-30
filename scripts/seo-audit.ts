import fs from 'node:fs';
import path from 'node:path';
import {
  auditPage,
  type AuditPageInput,
  type AuditPageResult,
  type ImageAssetInfo,
} from '../src/lib/seo/audit-engine';
import {
  DEFAULT_PAGE_KEYWORDS,
  SCORE_THRESHOLDS,
  type AuditLocale,
} from '../src/lib/seo/audit-rules';
import { getAllGuidanceBlogRevisions } from '../src/constants/guidance-blog-revisions';
import { getAllBlogContentRevisions } from '../src/constants/blog-content-revisions';
import {
  applyBlogContentOverrides,
  getBlogDescriptionOverride,
  getBlogDisplayTitleOverride,
  getBlogSeoTitleOverride,
} from '../src/constants/blog-seo-overrides';
import {
  ENGLISH_BLOG_SLUGS,
  getLocalizedBlogPostPath,
  ROOT_LEVEL_BLOG_SLUGS,
} from '../src/constants/blog-paths';
import { INTERNAL_REDIRECTS } from '../src/constants/redirect-map';
import { ROUTES, type RouteItem } from '../src/constants/routes';
import { extractFaqItems } from '../src/lib/markdown/extract-faq';

const ROOT_DIR = process.cwd();
const SERVICE_DATA_DIR = path.join(ROOT_DIR, 'src', 'components', 'templates', 'data');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const MDX_IMAGE_FILE = path.join(ROOT_DIR, 'src', 'components', 'mdx', 'mdx-image.tsx');

interface ServiceMetadataFile {
  date?: string;
  lastModified?: string;
  cover?: string;
  coverAlt?: string;
  slug: string;
  tr?: {
    title?: string;
    seoTitle?: string;
    description?: string;
    cover?: string;
    coverAlt?: string;
  };
  en?: {
    title?: string;
    seoTitle?: string;
    description?: string;
    cover?: string;
    coverAlt?: string;
  };
}

/** Read image pixel dimensions from PNG/JPEG/WebP headers with zero external packages. */
function readImageDimensions(filePath: string): { width?: number; height?: number } {
  try {
    const fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(64);
    const bytesRead = fs.readSync(fd, buf, 0, 64, 0);
    fs.closeSync(fd);
    if (bytesRead < 24) return {};

    // PNG: 89 50 4E 47 0D 0A 1A 0A
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }

    // WebP: RIFF....WEBP
    if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = buf.toString('ascii', 12, 16);
      if (chunk === 'VP8X' && bytesRead >= 30) {
        const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
        const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
        return { width: w, height: h };
      }
      if (chunk === 'VP8 ' && bytesRead >= 30) {
        const w = buf.readUInt16LE(26) & 0x3fff;
        const h = buf.readUInt16LE(28) & 0x3fff;
        return { width: w, height: h };
      }
      if (chunk === 'VP8L' && bytesRead >= 25) {
        const b0 = buf[21];
        const b1 = buf[22];
        const b2 = buf[23];
        const b3 = buf[24];
        const w = 1 + (((b1 & 0x3f) << 8) | b0);
        const h = 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6));
        return { width: w, height: h };
      }
    }

    // JPEG: scan SOF markers
    if (buf[0] === 0xff && buf[1] === 0xd8) {
      const full = fs.readFileSync(filePath);
      let offset = 2;
      while (offset + 9 < full.length) {
        if (full[offset] !== 0xff) {
          offset++;
          continue;
        }
        const marker = full[offset + 1];
        if (
          marker === 0xc0 ||
          marker === 0xc1 ||
          marker === 0xc2 ||
          marker === 0xc3
        ) {
          return {
            height: full.readUInt16BE(offset + 5),
            width: full.readUInt16BE(offset + 7),
          };
        }
        if (marker === 0xd9 || marker === 0xda) break;
        const len = full.readUInt16BE(offset + 2);
        if (len < 2) break;
        offset += 2 + len;
      }
    }
  } catch {
    return {};
  }
  return {};
}

/** Extract all infographic paths registered in src/components/mdx/mdx-image.tsx. */
function loadRegisteredInfographics(): Set<string> {
  const registered = new Set<string>();
  if (!fs.existsSync(MDX_IMAGE_FILE)) return registered;

  const src = fs.readFileSync(MDX_IMAGE_FILE, 'utf8');
  // Match '/blogs/...' keys in guideInfographics
  for (const m of src.matchAll(/['"](\/blogs\/[^'"]+)['"]\s*:/g)) {
    registered.add(m[1]);
  }
  // Match scale infographics in isScaleInfographic
  const scaleSlug = 'spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti';
  for (const m of src.matchAll(/`\/blogs\/\$\{slug\}\/([^`]+)`/g)) {
    registered.add(`/blogs/${scaleSlug}/${m[1]}`);
  }
  return registered;
}

function resolvePublicImagePath(slug: string, rawSrc: string): { publicUrl: string; diskPath: string } | null {
  if (!rawSrc || rawSrc.startsWith('http://') || rawSrc.startsWith('https://')) {
    return null;
  }
  const clean = rawSrc.replace(/^\.\//, '');
  const publicUrl = rawSrc.startsWith('/') ? rawSrc : `/blogs/${slug}/${clean}`;
  const diskPath = path.join(PUBLIC_DIR, publicUrl.replace(/^\//, ''));
  return { publicUrl, diskPath };
}

function collectImageAssets(
  slug: string,
  content: string,
  coverImage: string | undefined,
  coverAlt: string | undefined,
  registeredInfographics: Set<string>,
): ImageAssetInfo[] {
  const assets: ImageAssetInfo[] = [];
  const seen = new Set<string>();

  const inspect = (rawSrc: string, alt: string, isCover: boolean) => {
    const resolved = resolvePublicImagePath(slug, rawSrc);
    if (!resolved) {
      if (rawSrc && !seen.has(rawSrc)) {
        seen.add(rawSrc);
        assets.push({ src: rawSrc, alt, exists: true });
      }
      return;
    }
    if (seen.has(resolved.publicUrl)) return;
    seen.add(resolved.publicUrl);

    const exists = fs.existsSync(resolved.diskPath);
    let sizeKb: number | undefined;
    let width: number | undefined;
    let height: number | undefined;
    if (exists) {
      const stat = fs.statSync(resolved.diskPath);
      sizeKb = Number((stat.size / 1024).toFixed(1));
      const dims = readImageDimensions(resolved.diskPath);
      width = dims.width;
      height = dims.height;
    }

    assets.push({
      src: resolved.publicUrl,
      alt,
      exists,
      sizeKb,
      width,
      height,
      isInfographicRegistered: isCover ? true : registeredInfographics.has(resolved.publicUrl),
    });
  };

  if (coverImage) {
    inspect(coverImage, coverAlt || '', true);
  }

  for (const m of content.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    inspect(m[2].trim(), m[1].trim(), false);
  }

  return assets;
}

function collectRoutesFromNav(items: readonly RouteItem[], target: Set<string>) {
  for (const item of items) {
    if (item.href) {
      const norm = item.href.replace(/\/+$/, '') || '/';
      target.add(norm);
      target.add(norm === '/' ? '/en' : `/en${norm}`);
    }
    if (item.children) {
      collectRoutesFromNav(item.children, target);
    }
  }
}

function buildValidRoutes(serviceSlugs: string[], blogSlugs: string[]): Set<string> {
  const valid = new Set<string>(['/', '/en', '/blog', '/en/blog', '/fiyat-talebi', '/en/fiyat-talebi', '/iletisim', '/en/iletisim', '/hakkimizda', '/en/hakkimizda']);
  collectRoutesFromNav(ROUTES, valid);

  for (const slug of serviceSlugs) {
    valid.add(`/${slug}`);
    valid.add(`/en/${slug}`);
  }

  for (const slug of [...blogSlugs, ...ROOT_LEVEL_BLOG_SLUGS, ...ENGLISH_BLOG_SLUGS.keys()]) {
    valid.add(getLocalizedBlogPostPath(slug, 'tr'));
    valid.add(getLocalizedBlogPostPath(slug, 'en'));
  }

  // Known redirect destinations are live canonical targets (including DB-only blogs).
  for (const [, dest] of INTERNAL_REDIRECTS) {
    const cleanDest = dest.replace(/\/+$/, '') || '/';
    valid.add(cleanDest);
    if (!cleanDest.startsWith('/en')) {
      valid.add(cleanDest === '/' ? '/en' : `/en${cleanDest}`);
    }
  }

  // Redirect sources must NOT be treated as valid canonical targets.
  for (const [source] of INTERNAL_REDIRECTS) {
    valid.delete(source.replace(/\/+$/, '') || '/');
  }

  // Static downloadable resources under public/resources/
  const resourcesDir = path.join(PUBLIC_DIR, 'resources');
  if (fs.existsSync(resourcesDir)) {
    for (const file of fs.readdirSync(resourcesDir)) {
      if (fs.statSync(path.join(resourcesDir, file)).isFile()) {
        valid.add(`/resources/${file}`);
      }
    }
  }

  return valid;
}

function extractLeadingH1(markdown: string): string | undefined {
  const match = /^\s*#\s+(.+?)\s*$/m.exec(markdown);
  return match ? match[1].trim() : undefined;
}

function parseKeywordsFromString(raw: string | undefined, locale: AuditLocale): { focus?: string; secondary?: string[] } {
  if (!raw) return {};
  const parts = raw
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) return {};

  // Some guidance revisions store both TR and EN keywords in one string; keep heuristic split.
  if (locale === 'tr') {
    return { focus: parts[0], secondary: parts.slice(1, 7) };
  }
  const enCandidate = parts.find((p) => !/[çğıöşüÇĞİÖŞÜ]/.test(p) && /\b(analysis|alpha|factor|reliability|validity|guide|consulting|thesis|assignment|pricing|spss)\b/i.test(p));
  return {
    focus: enCandidate || parts[0],
    secondary: parts.filter((p) => p !== (enCandidate || parts[0])).slice(0, 6),
  };
}

function loadAllAuditInputs(): AuditPageInput[] {
  const registeredInfographics = loadRegisteredInfographics();
  const serviceSlugs = fs.existsSync(SERVICE_DATA_DIR)
    ? fs
        .readdirSync(SERVICE_DATA_DIR, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort()
    : [];

  const guidanceRevisions = getAllGuidanceBlogRevisions();
  const contentRevisions = getAllBlogContentRevisions();

  const allBlogSlugs = Array.from(
    new Set([
      ...guidanceRevisions.map((r) => r.slug),
      ...contentRevisions.map((r) => r.slug),
      ...Object.keys(DEFAULT_PAGE_KEYWORDS),
    ]),
  );

  const validRoutes = buildValidRoutes(serviceSlugs, allBlogSlugs);
  const inputs: AuditPageInput[] = [];

  // 1. Service Pages (TR + EN)
  for (const slug of serviceSlugs) {
    const dir = path.join(SERVICE_DATA_DIR, slug);
    const metaPath = path.join(dir, 'metadata.json');
    if (!fs.existsSync(metaPath)) continue;

    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as ServiceMetadataFile;

    for (const locale of ['tr', 'en'] as const) {
      const mdFile = path.join(dir, locale === 'tr' ? 'content.md' : 'content.en.md');
      if (!fs.existsSync(mdFile)) continue;

      const content = fs.readFileSync(mdFile, 'utf8');
      const locMeta = meta[locale] || {};
      const title = locMeta.title || extractLeadingH1(content) || slug;
      const seoTitle = locMeta.seoTitle || title;
      const description = locMeta.description || '';
      const coverImage =
        locMeta.cover ||
        (locale === 'en' && slug === 'spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti'
          ? 'scale-development-adaptation-cover-en.webp'
          : meta.cover);
      const coverAlt = locMeta.coverAlt || meta.coverAlt || title;

      const defaults = DEFAULT_PAGE_KEYWORDS[slug]?.[locale];
      const imageAssets = collectImageAssets(slug, content, coverImage, coverAlt, registeredInfographics);

      inputs.push({
        slug,
        urlPath: locale === 'en' ? `/en/${slug}` : `/${slug}`,
        locale,
        pageType: 'service',
        seoTitle,
        h1: title,
        description,
        content,
        focusKeyword: defaults?.focus,
        secondaryKeywords: defaults?.secondary,
        coverImage,
        coverAlt,
        lastModified: meta.lastModified || meta.date,
        author: 'Kutup Akademi Araştırma Ekibi',
        validRoutes,
        imageAssets,
        schemaTypes: extractFaqItems(content).length > 0
          ? ['Service', 'BreadcrumbList', 'FAQPage']
          : ['Service', 'BreadcrumbList'],
      });
    }
  }

  // 2. Guidance & Measurement Guide Blog Revisions (TR + EN)
  for (const rev of guidanceRevisions) {
    for (const locale of ['tr', 'en'] as const) {
      const loc = rev[locale];
      const content = applyBlogContentOverrides(rev.slug, locale, loc.content);
      const seoTitle = getBlogSeoTitleOverride(rev.slug, locale) || loc.title;
      const h1 = getBlogDisplayTitleOverride(rev.slug, locale) || loc.title;
      const description = getBlogDescriptionOverride(rev.slug, locale) || loc.description;
      const coverImage = locale === 'en' && rev.coverImageEn ? rev.coverImageEn : rev.coverImage;
      const coverAlt = loc.coverAlt || h1;

      const defaults = DEFAULT_PAGE_KEYWORDS[rev.slug]?.[locale];
      const parsedKw = parseKeywordsFromString(rev.keywords, locale);
      const imageAssets = collectImageAssets(rev.slug, content, coverImage, coverAlt, registeredInfographics);

      inputs.push({
        slug: rev.slug,
        urlPath: getLocalizedBlogPostPath(rev.slug, locale),
        locale,
        pageType: 'blog',
        seoTitle,
        h1,
        description,
        content,
        focusKeyword: defaults?.focus || parsedKw.focus,
        secondaryKeywords: defaults?.secondary || parsedKw.secondary,
        coverImage,
        coverAlt,
        lastModified: rev.lastModified,
        author: 'Kutup Akademi Araştırma Ekibi',
        validRoutes,
        imageAssets,
        schemaTypes: extractFaqItems(content).length > 0
          ? ['BlogPosting', 'BreadcrumbList', 'FAQPage']
          : ['BlogPosting', 'BreadcrumbList'],
      });
    }
  }

  // 3. Blog Content Revisions (TR + optional EN)
  const guidanceSlugSet = new Set(guidanceRevisions.map((r) => r.slug));
  for (const rev of contentRevisions) {
    if (guidanceSlugSet.has(rev.slug)) continue;

    for (const locale of ['tr', 'en'] as const) {
      const rawBody = locale === 'tr' ? rev.tr : rev.en;
      if (!rawBody) continue;

      const content = applyBlogContentOverrides(rev.slug, locale, rawBody);
      const defaults = DEFAULT_PAGE_KEYWORDS[rev.slug]?.[locale];
      const seoTitle =
        getBlogSeoTitleOverride(rev.slug, locale) ||
        extractLeadingH1(content) ||
        defaults?.focus ||
        rev.slug;
      const h1 =
        getBlogDisplayTitleOverride(rev.slug, locale) ||
        extractLeadingH1(content) ||
        seoTitle;
      const description = getBlogDescriptionOverride(rev.slug, locale) || '';
      const coverImage = locale === 'en' && rev.coverImageEn ? rev.coverImageEn : rev.coverImage;
      const coverAlt =
        (locale === 'tr' ? rev.coverAltTr : rev.coverAltEn || rev.coverAltTr) || h1;

      const imageAssets = collectImageAssets(rev.slug, content, coverImage, coverAlt, registeredInfographics);

      inputs.push({
        slug: rev.slug,
        urlPath: getLocalizedBlogPostPath(rev.slug, locale),
        locale,
        pageType: 'blog',
        seoTitle,
        h1,
        description,
        content,
        focusKeyword: defaults?.focus,
        secondaryKeywords: defaults?.secondary,
        coverImage,
        coverAlt,
        lastModified: rev.lastModified,
        author: 'Kutup Akademi Araştırma Ekibi',
        validRoutes,
        imageAssets,
        schemaTypes: extractFaqItems(content).length > 0
          ? ['BlogPosting', 'BreadcrumbList', 'FAQPage']
          : ['BlogPosting', 'BreadcrumbList'],
      });
    }
  }

  // Compute duplicate meta descriptions per locale across all audited pages
  const descCounts = new Map<string, number>();
  for (const item of inputs) {
    const norm = item.description.trim().toLowerCase();
    if (!norm) continue;
    const key = `${item.locale}::${norm}`;
    descCounts.set(key, (descCounts.get(key) || 0) + 1);
  }
  for (const item of inputs) {
    const norm = item.description.trim().toLowerCase();
    if (norm && (descCounts.get(`${item.locale}::${norm}`) || 0) > 1) {
      item.isDuplicateDescription = true;
    }
  }

  return inputs;
}

function gradeBadge(score: number): string {
  if (score >= SCORE_THRESHOLDS.green) return '🟢';
  if (score >= SCORE_THRESHOLDS.yellow) return '🟡';
  return '🔴';
}

function formatMarkdownReport(results: AuditPageResult[]): string {
  const lines: string[] = [];
  const total = results.length;
  const avg = total > 0 ? Math.round(results.reduce((s, r) => s + r.score, 0) / total) : 0;
  const greenCount = results.filter((r) => r.score >= SCORE_THRESHOLDS.green).length;
  const yellowCount = results.filter(
    (r) => r.score >= SCORE_THRESHOLDS.yellow && r.score < SCORE_THRESHOLDS.green,
  ).length;
  const redCount = results.filter((r) => r.score < SCORE_THRESHOLDS.yellow).length;

  lines.push('## Kutup Akademi Birleşik SEO / SERP / E-E-A-T / GEO Denetim Raporu');
  lines.push('');
  lines.push(
    `**Taranan Sayfa:** ${total} | **Ortalama Puan:** ${avg}/100 | 🟢 ≥90: ${greenCount} | 🟡 75–89: ${yellowCount} | 🔴 <75: ${redCount}`,
  );
  lines.push('');
  lines.push('| Durum | Puan | Dil | Tür | URL | Kelime | Odak Yoğunluk | Başlıca Eksikler |');
  lines.push('| :---: | :---: | :---: | :---: | :--- | ---: | ---: | :--- |');

  for (const r of results) {
    const fails = r.checks
      .filter((c) => c.status === 'fail' || c.status === 'warn')
      .sort((a, b) => (a.status === 'fail' ? -1 : 1) - (b.status === 'fail' ? -1 : 1))
      .slice(0, 3)
      .map((c) => `${c.status === 'fail' ? '✗' : '!'}${c.title.split('(')[0].trim()}`)
      .join('; ');
    lines.push(
      `| ${gradeBadge(r.score)} | **${r.score}** | ${r.locale.toUpperCase()} | ${r.pageType} | \`${r.urlPath}\` | ${r.wordCount} | %${r.keywordDensity} | ${fails || 'Sorun yok'} |`,
    );
  }

  const below90 = results.filter((r) => r.score < SCORE_THRESHOLDS.green);
  if (below90.length > 0) {
    lines.push('');
    lines.push(`> ⚠️ **${below90.length} sayfa 90 puan hedefinin altında.** Yayın/revizyon öncesi eksik maddeleri tamamlayın.`);
  }

  return lines.join('\n');
}

function formatTerminalReport(results: AuditPageResult[], showDetails: boolean): string {
  const lines: string[] = [];
  const total = results.length;
  const avg = total > 0 ? Math.round(results.reduce((s, r) => s + r.score, 0) / total) : 0;
  const greenCount = results.filter((r) => r.score >= SCORE_THRESHOLDS.green).length;
  const yellowCount = results.filter(
    (r) => r.score >= SCORE_THRESHOLDS.yellow && r.score < SCORE_THRESHOLDS.green,
  ).length;
  const redCount = results.filter((r) => r.score < SCORE_THRESHOLDS.yellow).length;

  lines.push('================================================================================');
  lines.push(`KUTUP AKADEMI SEO AUDIT  |  Pages: ${total}  |  Avg: ${avg}/100  |  G:${greenCount} Y:${yellowCount} R:${redCount}`);
  lines.push('================================================================================');

  for (const r of results) {
    const tag = r.score >= 90 ? '[PASS]' : r.score >= 75 ? '[WARN]' : '[FAIL]';
    const catShort = r.categories.map((c) => `${c.score}/${c.maxScore}`).join(' ');
    lines.push(
      `${tag} ${String(r.score).padStart(3)}/100 | ${r.locale.toUpperCase()} | ${r.pageType.padEnd(7)} | ${r.urlPath.padEnd(55)} | W:${String(r.wordCount).padStart(4)} | KD:%${String(r.keywordDensity).padEnd(4)} | [${catShort}]`,
    );

    if (showDetails || results.length <= 4) {
      for (const c of r.checks) {
        if (c.status === 'pass' && !showDetails) continue;
        const icon = c.status === 'pass' ? '  ✓' : c.status === 'warn' ? '  !' : '  ✗';
        lines.push(`${icon} [${c.score}/${c.maxScore}] ${c.title}: ${c.detail}`);
        if (c.fixHint) {
          lines.push(`      -> ${c.fixHint}`);
        }
      }
    }
  }

  return lines.join('\n');
}

function main() {
  const args = process.argv.slice(2);
  const slugArg = args.find((a) => a.startsWith('--slug='))?.split('=')[1]?.trim();
  const localeArg = args.find((a) => a.startsWith('--locale='))?.split('=')[1]?.trim() as AuditLocale | undefined;
  const failUnderRaw = args.find((a) => a.startsWith('--fail-under='))?.split('=')[1]?.trim();
  const asMarkdown = args.includes('--markdown');
  const asJson = args.includes('--json');
  const showDetails = args.includes('--details');

  let inputs = loadAllAuditInputs();

  if (slugArg) {
    const slugs = slugArg
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    inputs = inputs.filter((item) =>
      slugs.some((s) => item.slug.toLowerCase() === s || item.slug.toLowerCase().includes(s)),
    );
  }

  if (localeArg === 'tr' || localeArg === 'en') {
    inputs = inputs.filter((item) => item.locale === localeArg);
  }

  const results = inputs
    .map((input) => auditPage(input))
    .sort((a, b) => b.score - a.score || a.urlPath.localeCompare(b.urlPath));

  if (asJson) {
    console.log(JSON.stringify(results, null, 2));
  } else if (asMarkdown) {
    console.log(formatMarkdownReport(results));
  } else {
    console.log(formatTerminalReport(results, showDetails));
  }

  if (failUnderRaw) {
    const threshold = Number(failUnderRaw);
    if (!Number.isNaN(threshold) && results.some((r) => r.score < threshold)) {
      process.exitCode = 1;
    }
  }
}

main();

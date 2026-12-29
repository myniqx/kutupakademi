import {
  AUDIT_CATEGORIES,
  FORBIDDEN_GUARANTEE_PATTERNS,
  LENGTH_LIMITS,
  SCORE_THRESHOLDS,
  TERMINOLOGY_ERROR_PATTERNS,
  TR_POWER_WORDS,
  WHATSAPP_URL,
  type AuditLocale,
  type AuditPageType,
  type AuditRuleCategory,
  type CheckStatus,
} from './audit-rules';
import { EN_POWER_WORDS } from './power-words';

export interface ImageAssetInfo {
  src: string;
  alt: string;
  exists?: boolean;
  sizeKb?: number;
  width?: number;
  height?: number;
  isInfographicRegistered?: boolean;
}

export interface AuditPageInput {
  slug: string;
  urlPath: string;
  locale: AuditLocale;
  pageType: AuditPageType;
  seoTitle: string;
  h1: string;
  description: string;
  content: string;
  focusKeyword?: string;
  secondaryKeywords?: string[];
  coverImage?: string;
  coverAlt?: string;
  lastModified?: string;
  author?: string;
  /** Optional duplicate description flag computed across the site */
  isDuplicateDescription?: boolean;
  /** Optional known valid internal routes for broken-link checks */
  validRoutes?: Set<string>;
  /** Optional filesystem/image metadata supplied by CLI */
  imageAssets?: ImageAssetInfo[];
  /** Optional schema hints supplied by CLI or template inspector */
  schemaTypes?: string[];
}

export interface AuditCheckResult {
  id: string;
  category: AuditRuleCategory['id'];
  status: CheckStatus;
  score: number;
  maxScore: number;
  title: string;
  detail: string;
  fixHint?: string;
}

export interface CategoryScoreSummary {
  id: AuditRuleCategory['id'];
  label: string;
  score: number;
  maxScore: number;
}

export interface AuditPageResult {
  slug: string;
  urlPath: string;
  locale: AuditLocale;
  pageType: AuditPageType;
  score: number;
  grade: 'green' | 'yellow' | 'red';
  wordCount: number;
  focusKeyword: string;
  keywordDensity: number;
  titlePx: number;
  descriptionPx: number;
  categories: CategoryScoreSummary[];
  checks: AuditCheckResult[];
}

/** Approximate Google SERP pixel width for Arial/Roboto snippet fonts. */
export function estimateSerpPixelWidth(text: string, fontSizePx: 20 | 14): number {
  const scale = fontSizePx === 20 ? 1.0 : 0.7;
  let px = 0;
  for (const ch of text) {
    if ('ilIjtf1.,:;|! '.includes(ch)) {
      px += 5.2 * scale;
    } else if ('mwMW@%'.includes(ch)) {
      px += 14.5 * scale;
    } else if (ch >= 'A' && ch <= 'Z') {
      px += 11.8 * scale;
    } else if ('ÇĞİÖŞÜ'.includes(ch)) {
      px += 12.0 * scale;
    } else {
      px += 9.4 * scale;
    }
  }
  return Math.round(px);
}

function normalizeForMatch(text: string, locale: AuditLocale): string {
  return text
    .toLocaleLowerCase(locale === 'tr' ? 'tr-TR' : 'en-US')
    .replace(/[\u2018\u2019'`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/([A-Za-z])\\?\*([A-Za-z])/g, '$1\uE000$2')
    .replace(/[*_~`>|]/g, ' ')
    .replace(/\uE000/g, '*')
    .replace(/\s+/g, ' ')
    .trim();
}

function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function countOccurrences(haystack: string, needle: string): number {
  if (!needle.trim()) return 0;
  const re = new RegExp(escapeRegExp(needle), 'gi');
  return (haystack.match(re) || []).length;
}

function extractHeadings(md: string): Array<{ level: number; text: string; line: number }> {
  const lines = md.split(/\r?\n/);
  const result: Array<{ level: number; text: string; line: number }> = [];
  let inCode = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('```')) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const m = /^(#{1,6})\s+(.+)$/.exec(line);
    if (m) {
      result.push({ level: m[1].length, text: m[2].trim(), line: i + 1 });
    }
  }
  return result;
}

function extractMarkdownLinks(md: string): Array<{ text: string; href: string }> {
  const links: Array<{ text: string; href: string }> = [];
  const re = /(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(md)) !== null) {
    links.push({ text: m[1].trim(), href: m[2].trim() });
  }
  return links;
}

function extractMarkdownImages(md: string): Array<{ alt: string; src: string }> {
  const imgs: Array<{ alt: string; src: string }> = [];
  const re = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(md)) !== null) {
    imgs.push({ alt: m[1].trim(), src: m[2].trim() });
  }
  return imgs;
}

function extractParagraphs(md: string): string[] {
  const noCode = md.replace(/```[\s\S]*?```/g, '');
  const blocks = noCode.split(/\r?\n\s*\r?\n/);
  const paragraphs: string[] = [];
  for (const raw of blocks) {
    const t = raw.trim();
    if (!t) continue;
    if (t.startsWith('#') || t.startsWith('|') || t.startsWith('![') || /^[-*+]\s/.test(t) || /^\d+\.\s/.test(t)) {
      continue;
    }
    const plain = stripMarkdown(t);
    if (countWords(plain) >= 5) {
      paragraphs.push(plain);
    }
  }
  return paragraphs;
}

function maxWordsBetweenHeadings(md: string): number {
  const noCode = md.replace(/```[\s\S]*?```/g, '');
  const sections = noCode.split(/^#{2,3}\s+.+$/gm);
  let maxW = 0;
  for (const sec of sections) {
    const w = countWords(stripMarkdown(sec));
    if (w > maxW) maxW = w;
  }
  return maxW;
}

function hasConsecutiveSameStartSentences(plainText: string, locale: AuditLocale): boolean {
  const sentences = plainText
    .split(/[.!?]+/)
    .map((s) => normalizeForMatch(s, locale))
    .filter((s) => countWords(s) >= 4);
  let streak = 1;
  let prevFirst = '';
  for (const s of sentences) {
    const first = s.split(' ')[0] || '';
    if (first && first === prevFirst) {
      streak++;
      if (streak >= 3) return true;
    } else {
      streak = 1;
      prevFirst = first;
    }
  }
  return false;
}

export function auditPage(input: AuditPageInput): AuditPageResult {
  const checks: AuditCheckResult[] = [];
  const add = (c: AuditCheckResult) => checks.push(c);

  const locale = input.locale;
  const plain = stripMarkdown(input.content);
  const wordCount = countWords(plain);
  const headings = extractHeadings(input.content);
  const links = extractMarkdownLinks(input.content);
  const mdImages = extractMarkdownImages(input.content);
  const paragraphs = extractParagraphs(input.content);
  const focusRaw = (input.focusKeyword || '').trim();
  const focusNorm = normalizeForMatch(focusRaw, locale);
  const secondaryList = (input.secondaryKeywords || []).map((k) => k.trim()).filter(Boolean);

  const titleText = (input.seoTitle || input.h1 || '').trim();
  const descText = (input.description || '').trim();
  const titlePx = estimateSerpPixelWidth(titleText, 20);
  const descriptionPx = estimateSerpPixelWidth(descText, 14);

  // =========================================================================
  // 1. META, BAŞLIK & SERP SNIPPET HİJYENİ (15p)
  // =========================================================================
  {
    const charOk = titleText.length >= LENGTH_LIMITS.titleMinChars && titleText.length <= LENGTH_LIMITS.titleMaxChars;
    const pxOk = titlePx <= LENGTH_LIMITS.titleMaxPx;
    const score = charOk && pxOk ? 5 : charOk || (titleText.length >= 25 && titleText.length <= 68) ? 3 : 0;
    add({
      id: 'meta-title-length',
      category: 'meta-serp',
      status: score === 5 ? 'pass' : score > 0 ? 'warn' : 'fail',
      score,
      maxScore: 5,
      title: 'SEO Başlık Uzunluğu & SERP Piksel Sınırı',
      detail: `${titleText.length} karakter (~${titlePx}px; hedef 30–60 kr, ≤580px)`,
      fixHint: score < 5 ? 'seoTitle değerini 30–60 karakter ve ≤580px aralığına getirin.' : undefined,
    });
  }

  {
    const charOk = descText.length >= LENGTH_LIMITS.descMinChars && descText.length <= LENGTH_LIMITS.descMaxChars;
    const pxOk = descriptionPx <= LENGTH_LIMITS.descMaxPx;
    const score = charOk && pxOk ? 4 : descText.length >= 100 && descText.length <= 170 ? 2 : 0;
    add({
      id: 'meta-desc-length',
      category: 'meta-serp',
      status: score === 4 ? 'pass' : score > 0 ? 'warn' : 'fail',
      score,
      maxScore: 4,
      title: 'Meta Açıklama Uzunluğu & SERP Kırpılma Kontrolü',
      detail: `${descText.length} karakter (~${descriptionPx}px; hedef 120–160 kr, ≤920px)`,
      fixHint: score < 4 ? 'Meta açıklamayı 120–160 karakter aralığında odak kelimeyle yazın.' : undefined,
    });
  }

  {
    const unique = !input.isDuplicateDescription && descText.length > 0;
    add({
      id: 'meta-desc-unique',
      category: 'meta-serp',
      status: unique ? 'pass' : 'fail',
      score: unique ? 2 : 0,
      maxScore: 2,
      title: 'Benzersiz Meta Açıklama',
      detail: unique ? 'Site genelinde benzersiz' : 'Eksik veya başka sayfayla yineleniyor',
    });
  }

  {
    const bodyH1Count = headings.filter((h) => h.level === 1).length;
    const hasSingleH1 = Boolean(input.h1?.trim()) && bodyH1Count <= 1;
    add({
      id: 'single-h1',
      category: 'meta-serp',
      status: hasSingleH1 ? 'pass' : 'fail',
      score: hasSingleH1 ? 2 : 0,
      maxScore: 2,
      title: 'Tekil H1 Kontrolü',
      detail: hasSingleH1 ? 'Tek H1 mevcut' : `H1 eksik veya gövdede birden fazla H1 (${bodyH1Count})`,
    });
  }

  {
    const nonH1 = headings.filter((h) => h.level >= 2);
    let skipped = false;
    for (let i = 1; i < nonH1.length; i++) {
      if (nonH1[i].level - nonH1[i - 1].level > 1) {
        skipped = true;
        break;
      }
    }
    const hasH2 = nonH1.some((h) => h.level === 2);
    const ok = hasH2 && !skipped;
    add({
      id: 'heading-hierarchy',
      category: 'meta-serp',
      status: ok ? 'pass' : 'warn',
      score: ok ? 2 : hasH2 ? 1 : 0,
      maxScore: 2,
      title: 'H2 → H3 Başlık Hiyerarşisi',
      detail: ok ? `${nonH1.length} alt başlık düzenli hiyerarşide` : 'Eksik H2 veya atlanan başlık düzeyi (ör. H2→H4)',
    });
  }

  // =========================================================================
  // 2. TEKNİK SEO, DİL TUTARLILIĞI & SERP RICH SNIPPETS (15p)
  // =========================================================================
  const internalLinks = links.filter((l) => l.href.startsWith('/') && !l.href.startsWith('//'));
  const wrongLocaleLinks = internalLinks.filter((l) =>
    locale === 'en' ? !l.href.startsWith('/en/') && l.href !== '/en' : l.href.startsWith('/en/') || l.href === '/en'
  );
  add({
    id: 'locale-link-consistency',
    category: 'technical-schema',
    status: wrongLocaleLinks.length === 0 ? 'pass' : 'fail',
    score: wrongLocaleLinks.length === 0 ? 5 : 0,
    maxScore: 5,
    title: 'Dil Bazlı İç Link Tutarlılığı (TR / EN)',
    detail:
      wrongLocaleLinks.length === 0
        ? 'Tüm iç linkler doğru dil önekinde'
        : `Hatalı dil linki: ${wrongLocaleLinks.map((x) => x.href).join(', ')}`,
  });

  const legacyHostLinks = links.filter(
    (l) => /^https?:\/\/kutupakademi\.com/i.test(l.href) || /^http:\/\/www\.kutupakademi\.com/i.test(l.href)
  );
  add({
    id: 'no-legacy-host-links',
    category: 'technical-schema',
    status: legacyHostLinks.length === 0 ? 'pass' : 'fail',
    score: legacyHostLinks.length === 0 ? 3 : 0,
    maxScore: 3,
    title: 'HTTP / www-siz Eski Link Yok',
    detail:
      legacyHostLinks.length === 0
        ? 'Eski protokol veya www-siz iç link yok'
        : `Düzeltilecek linkler: ${legacyHostLinks.map((x) => x.href).join(', ')}`,
  });

  {
    const hasMod = Boolean(input.lastModified && !Number.isNaN(Date.parse(input.lastModified)));
    add({
      id: 'last-modified-fresh',
      category: 'technical-schema',
      status: hasMod ? 'pass' : 'warn',
      score: hasMod ? 2 : 0,
      maxScore: 2,
      title: 'Güncel lastModified Tarihi',
      detail: hasMod ? `lastModified: ${input.lastModified}` : 'Geçerli lastModified tarihi tanımlı değil',
    });
  }

  {
    const hasFaqSection = headings.some((h) => /sık.*sorulan|sss|frequently asked|faq/i.test(h.text));
    const faqH3Count = headings.filter((h) => h.level === 3 && h.text.trim().endsWith('?')).length;
    const expectedCore = input.pageType === 'service' ? 'Service' : 'Article';
    const schemas = input.schemaTypes || [expectedCore, 'BreadcrumbList'];
    const hasCoreType =
      input.pageType === 'service'
        ? schemas.includes('Service')
        : schemas.includes('Article') || schemas.includes('BlogPosting');
    const hasCore = hasCoreType && schemas.includes('BreadcrumbList');
    const faqStructureOk = !hasFaqSection || faqH3Count >= 2;
    const score = (hasCore ? 3 : 0) + (faqStructureOk ? 2 : 0);
    add({
      id: 'schema-rich-snippets',
      category: 'technical-schema',
      status: score === 5 ? 'pass' : score >= 3 ? 'warn' : 'fail',
      score,
      maxScore: 5,
      title: 'JSON-LD Yapısal Veri & SSS H3 Rich Snippet Uyumu',
      detail: `${schemas.join(', ')} | SSS H3 soru sayısı: ${faqH3Count}`,
      fixHint: !faqStructureOk ? 'SSS sorularını düz paragraf/H2 yerine ### (H3) soru başlığı yapın.' : undefined,
    });
  }

  // =========================================================================
  // 3. E-E-A-T, İÇERİK DERİNLİĞİ & GEO/AEO (25p)
  // =========================================================================
  {
    const minW = input.pageType === 'service' ? LENGTH_LIMITS.minWordsService : LENGTH_LIMITS.minWordsBlog;
    const score = wordCount >= minW ? 4 : wordCount >= minW * 0.75 ? 2 : 0;
    add({
      id: 'content-word-count',
      category: 'eeat-geo',
      status: score === 4 ? 'pass' : score > 0 ? 'warn' : 'fail',
      score,
      maxScore: 4,
      title: 'İçerik Derinliği (Kelime Sayısı)',
      detail: `${wordCount} kelime (hedef ≥ ${minW})`,
    });
  }

  {
    const maxSecWords = maxWordsBetweenHeadings(input.content);
    const score =
      maxSecWords <= LENGTH_LIMITS.maxWordsBetweenHeadings
        ? 4
        : maxSecWords <= 450
          ? 2
          : 0;
    add({
      id: 'heading-spacing-geo',
      category: 'eeat-geo',
      status: score === 4 ? 'pass' : score > 0 ? 'warn' : 'fail',
      score,
      maxScore: 4,
      title: 'Başlık Aralığı Okunabilirliği (≤ 320 kelime)',
      detail: `En uzun başlık arası blok: ${maxSecWords} kelime (hedef ≤ 320)`,
      fixHint: score < 4 ? '320 kelimeyi aşan uzun bölümleri H3 alt başlıklarla bölün.' : undefined,
    });
  }

  {
    const firstPara = paragraphs[0] || '';
    const firstWords = countWords(firstPara);
    const inRange = firstWords >= LENGTH_LIMITS.geoIntroMinWords && firstWords <= LENGTH_LIMITS.geoIntroMaxWords;
    const hasFocus = !focusNorm || normalizeForMatch(firstPara, locale).includes(focusNorm);
    const score = (inRange ? 3 : firstWords >= 25 && firstWords <= 95 ? 2 : 0) + (hasFocus ? 2 : 0);
    add({
      id: 'geo-definition-capsule',
      category: 'eeat-geo',
      status: score >= 4 ? 'pass' : score >= 2 ? 'warn' : 'fail',
      score,
      maxScore: 5,
      title: 'İlk Paragraf GEO Tanım Kapsülü (40–60 kelime)',
      detail: `İlk paragraf ${firstWords} kelime | Odak kavram: ${hasFocus ? 'Var' : 'Yok'}`,
    });
  }

  {
    const hasTable = /\r?\n\|.+\|\r?\n\|[\s:|-]+\|/m.test(input.content);
    add({
      id: 'geo-comparison-table',
      category: 'eeat-geo',
      status: hasTable ? 'pass' : 'fail',
      score: hasTable ? 3 : 0,
      maxScore: 3,
      title: 'Markdown Karşılaştırma / Özet Tablosu',
      detail: hasTable ? 'En az 1 yapılandırılmış tablo mevcut' : 'Tablo bulunamadı (GEO/AEO için en az 1 tablo önerilir)',
    });
  }

  {
    const hasFaqHeading = headings.some((h) => /sık.*sorulan|sss|frequently asked|faq/i.test(h.text));
    const h3Questions = headings.filter((h) => h.level === 3 && h.text.trim().endsWith('?')).length;
    const score = hasFaqHeading && h3Questions >= 3 ? 3 : hasFaqHeading ? 1 : 0;
    add({
      id: 'aeo-paa-faq',
      category: 'eeat-geo',
      status: score === 3 ? 'pass' : score > 0 ? 'warn' : 'fail',
      score,
      maxScore: 3,
      title: 'PAA / AEO Yapılandırılmış H3 SSS Bloğu',
      detail: hasFaqHeading ? `SSS mevcut (${h3Questions} adet H3 soru)` : 'SSS bölümü bulunamadı',
    });
  }

  {
    const doiCount = (input.content.match(/https?:\/\/doi\.org\/10\.\d{4,9}\/[^\s)\]]+/gi) || []).length;
    const externalLinks = links.filter((l) => /^https?:\/\//i.test(l.href) && !/kutupakademi\.com|wa\.me/i.test(l.href));
    const hasExpertiseSignal = /doktora|psikometri|biyoistatistik|doctoral|psychometric|biostatistic|uzman/i.test(plain);
    const hasWorkflow = /Analyze\s*>|SPSS|AMOS|MAXQDA|VOSviewer|lavaan|Mplus|G\*Power/i.test(plain);
    let score = 0;
    if (doiCount >= 2) score += 3;
    else if (doiCount === 1) score += 1;
    if (externalLinks.length >= 1) score += 1;
    if (hasExpertiseSignal) score += 1;
    if (hasWorkflow) score += 1;
    add({
      id: 'eeat-citations-authority',
      category: 'eeat-geo',
      status: score >= 5 ? 'pass' : score >= 3 ? 'warn' : 'fail',
      score,
      maxScore: 6,
      title: 'E-E-A-T: Crossref DOI Kaynakça, Uzmanlık & Yazılım İş Akışı',
      detail: `DOI: ${doiCount} | Dış otorite link: ${externalLinks.length} | Uzmanlık sinyali: ${hasExpertiseSignal ? 'Var' : 'Yok'}`,
      fixHint: doiCount < 2 ? 'Crossref doğrulamalı en az 2 APA 7 DOI kaynağı ekleyin.' : undefined,
    });
  }

  // =========================================================================
  // 4. ODAK KELİME, RANK MATH & YOAST DAĞILIM KURALLARI (15p)
  // =========================================================================
  let keywordDensity = 0;
  {
    const normTitle = normalizeForMatch(titleText, locale);
    const normDesc = normalizeForMatch(descText, locale);
    const normH1 = normalizeForMatch(input.h1 || '', locale);
    const first100 = normalizeForMatch(plain.split(/\s+/).slice(0, 100).join(' '), locale);
    const subHeadingsText = normalizeForMatch(
      headings.filter((h) => h.level >= 2).map((h) => h.text).join(' '),
      locale
    );
    const allAlts = normalizeForMatch(
      [input.coverAlt || '', ...mdImages.map((i) => i.alt)].join(' '),
      locale
    );

    if (focusNorm) {
      const inTitle = normTitle.includes(focusNorm);
      const inDesc = normDesc.includes(focusNorm);
      const inH1 = normH1.includes(focusNorm);
      const inFirst100 = first100.includes(focusNorm);
      const inSub = subHeadingsText.includes(focusNorm);
      const inAlt = allAlts.includes(focusNorm);

      // Rank Math Power Word / CTR signal
      const pwList = locale === 'en' ? EN_POWER_WORDS : TR_POWER_WORDS;
      const hasPowerWord = pwList.some((w) => normTitle.includes(w));

      const placementHits = [inTitle, inDesc, inH1, inFirst100, inSub, inAlt].filter(Boolean).length;
      const score = Math.min(6, placementHits + (hasPowerWord && placementHits < 6 ? 1 : 0));
      add({
        id: 'focus-keyword-placements',
        category: 'keyword-yoast',
        status: placementHits >= 5 ? 'pass' : placementHits >= 3 ? 'warn' : 'fail',
        score,
        maxScore: 6,
        title: 'Odak Kelime Yerleşimi & Başlık CTR (Rank Math)',
        detail: `Başlık:${inTitle ? '✓' : '✗'} Meta:${inDesc ? '✓' : '✗'} H1:${inH1 ? '✓' : '✗'} İlk100:${inFirst100 ? '✓' : '✗'} H2/H3:${inSub ? '✓' : '✗'} Alt:${inAlt ? '✓' : '✗'} PowerWord:${hasPowerWord ? '✓' : '✗'}`,
      });

      // Keyword density (0.8% - 1.5% ideal, >2.0% penalty)
      const normBody = normalizeForMatch(plain, locale);
      const fkWords = Math.max(1, countWords(focusNorm));
      const occurrences = countOccurrences(normBody, focusNorm);
      keywordDensity = wordCount > 0 ? Number(((occurrences * fkWords) / wordCount * 100).toFixed(2)) : 0;

      let densScore = 0;
      let densStatus: CheckStatus = 'fail';
      if (keywordDensity > LENGTH_LIMITS.keywordDensityPenaltyAbove) {
        densScore = 0;
        densStatus = 'fail';
      } else if (
        keywordDensity >= LENGTH_LIMITS.keywordDensityMin &&
        keywordDensity <= LENGTH_LIMITS.keywordDensityMax
      ) {
        densScore = 4;
        densStatus = 'pass';
      } else if (keywordDensity >= 0.4 && keywordDensity <= LENGTH_LIMITS.keywordDensityPenaltyAbove) {
        densScore = 2;
        densStatus = 'warn';
      }
      add({
        id: 'keyword-density-bombarding',
        category: 'keyword-yoast',
        status: densStatus,
        score: densScore,
        maxScore: 4,
        title: 'Odak Kelime Yoğunluğu & Yığma Koruması',
        detail: `%${keywordDensity} (${occurrences} kez; ideal %0,8–%1,5, >%2,0 ceza)`,
        fixHint:
          keywordDensity > 2.0
            ? 'Anahtar kelime yığma uyarısı: odak kelime tekrarını %1,5 altına indirin.'
            : keywordDensity < 0.8
              ? 'Odak kelimeyi metne doğal biçimde birkaç kez daha yedirin.'
              : undefined,
      });

      // LSI / Secondary keywords
      const lsiHits = secondaryList.filter((kw) => normBody.includes(normalizeForMatch(kw, locale))).length;
      const lsiScore = secondaryList.length === 0 ? 2 : lsiHits >= Math.min(3, secondaryList.length) ? 2 : lsiHits >= 1 ? 1 : 0;
      add({
        id: 'lsi-secondary-keywords',
        category: 'keyword-yoast',
        status: lsiScore === 2 ? 'pass' : 'warn',
        score: lsiScore,
        maxScore: 2,
        title: 'Yardımcı (LSI) Anahtar Kelime Kapsamı',
        detail: `${lsiHits}/${secondaryList.length} yardımcı kelime kullanılmış`,
      });

      // Yoast 3-part distribution
      const bodyWords = normBody.split(' ');
      const third = Math.max(1, Math.floor(bodyWords.length / 3));
      const partsWithFk = [0, 1, 2].filter((idx) =>
        bodyWords.slice(idx * third, (idx + 1) * third).join(' ').includes(focusNorm)
      ).length;
      add({
        id: 'yoast-distribution',
        category: 'keyword-yoast',
        status: partsWithFk >= 2 ? 'pass' : 'warn',
        score: partsWithFk >= 2 ? 1 : 0,
        maxScore: 1,
        title: 'Yoast 3-Bölüm Dengeli Dağılım',
        detail: `Metnin ${partsWithFk}/3 bölümünde odak kelime mevcut (hedef ≥ 2/3)`,
      });
    } else {
      add({
        id: 'focus-keyword-missing',
        category: 'keyword-yoast',
        status: 'warn',
        score: 6,
        maxScore: 13,
        title: 'Odak Kelime Tanımlanmadı',
        detail: 'Odak anahtar kelime verilmediği için kısmi değerlendirme yapıldı',
      });
    }

    // Yoast long paragraphs (>130 words)
    const longParas = paragraphs.filter((p) => countWords(p) > LENGTH_LIMITS.maxParagraphWords).length;
    add({
      id: 'yoast-paragraph-length',
      category: 'keyword-yoast',
      status: longParas === 0 ? 'pass' : 'warn',
      score: longParas === 0 ? 1 : 0,
      maxScore: 1,
      title: 'Uzun Paragraf Kontrolü (≤ 130 kelime)',
      detail: longParas === 0 ? '130 kelimeyi aşan paragraf yok' : `${longParas} adet 130+ kelimelik uzun paragraf var`,
    });

    // Yoast 3 consecutive sentences with same opening word
    const sameStart = hasConsecutiveSameStartSentences(plain, locale);
    add({
      id: 'yoast-consecutive-sentences',
      category: 'keyword-yoast',
      status: !sameStart ? 'pass' : 'warn',
      score: !sameStart ? 1 : 0,
      maxScore: 1,
      title: 'Ardışık Cümle Başlangıcı Çeşitliliği',
      detail: !sameStart ? 'Arka arkaya 3 aynı kelimeyle başlayan cümle yok' : 'Arka arkaya 3 cümle aynı kelimeyle başlıyor',
    });
  }

  // =========================================================================
  // 5. İÇ BAĞLANTI & KONU KÜMESİ DİSİPLİNİ (10p)
  // =========================================================================
  {
    const clusterLinks = internalLinks.filter(
      (l) => !/\/(fiyat-talebi|iletisim|hakkimizda)\/?$/i.test(l.href)
    );
    const score = clusterLinks.length >= 2 ? 4 : clusterLinks.length === 1 ? 2 : 0;
    add({
      id: 'internal-link-count',
      category: 'internal-links',
      status: score === 4 ? 'pass' : score > 0 ? 'warn' : 'fail',
      score,
      maxScore: 4,
      title: 'Konu Kümesi İç Bağlantı Sayısı (≥ 2)',
      detail: `${clusterLinks.length} konu kümesi iç bağlantısı bulundu`,
    });
  }

  {
    const counts = new Map<string, number>();
    for (const l of internalLinks) {
      const norm = l.href.replace(/\/+$/, '') || '/';
      counts.set(norm, (counts.get(norm) || 0) + 1);
    }
    const dups = [...counts.entries()].filter(([, c]) => c > 1).map(([h]) => h);
    add({
      id: 'internal-link-unique',
      category: 'internal-links',
      status: dups.length === 0 ? 'pass' : 'fail',
      score: dups.length === 0 ? 3 : 0,
      maxScore: 3,
      title: 'Hedef Sayfaya En Fazla 1 İç Bağlantı Kuralı',
      detail: dups.length === 0 ? 'Yinelenen iç link yok' : `Tekrarlanan hedefler: ${dups.join(', ')}`,
    });
  }

  {
    const trailingSlashLinks = internalLinks.filter((l) => l.href.length > 1 && l.href.endsWith('/'));
    const brokenLinks = input.validRoutes
      ? internalLinks.filter((l) => !input.validRoutes!.has(l.href.replace(/\/+$/, '') || '/'))
      : [];
    const ok = trailingSlashLinks.length === 0 && brokenLinks.length === 0;
    add({
      id: 'internal-link-validity',
      category: 'internal-links',
      status: ok ? 'pass' : 'fail',
      score: ok ? 3 : 0,
      maxScore: 3,
      title: 'Geçerli, Kırık ve Yönlendirmesiz İç Linkler',
      detail: ok
        ? 'Tüm iç linkler geçerli ve doğrudan hedefe gidiyor'
        : `Sorunlu linkler: ${[...trailingSlashLinks, ...brokenLinks].map((x) => x.href).join(', ')}`,
    });
  }

  // =========================================================================
  // 6. GÖRSEL & WEBP STANDARTLARI (10p)
  // =========================================================================
  {
    const hasCover = Boolean(input.coverImage && input.coverImage.trim());
    const hasDuplicateCoverInBody = mdImages.some((i) => /featured-image/i.test(i.src));
    const score = (hasCover ? 2 : 0) + (!hasDuplicateCoverInBody ? 1 : 0);
    add({
      id: 'visual-cover-clean',
      category: 'visual-webp',
      status: score === 3 ? 'pass' : score > 0 ? 'warn' : 'fail',
      score,
      maxScore: 3,
      title: 'Özel Kapak Görseli & Çifte Kapak Kontrolü',
      detail: `${hasCover ? `Kapak: ${input.coverImage}` : 'Özel kapak yok'}${hasDuplicateCoverInBody ? ' | Gövdede çifte featured-image var!' : ''}`,
    });
  }

  {
    const assets: ImageAssetInfo[] = input.imageAssets || mdImages.map((i) => ({ src: i.src, alt: i.alt }));
    const nonWebp = assets.filter((a) => !a.src.toLowerCase().endsWith('.webp') && !a.src.startsWith('http'));
    const missing = assets.filter((a) => a.exists === false);
    const oversized = assets.filter((a) => typeof a.sizeKb === 'number' && a.sizeKb > LENGTH_LIMITS.maxImageKb);
    const ok = nonWebp.length === 0 && missing.length === 0 && oversized.length === 0;
    add({
      id: 'visual-webp-budget',
      category: 'visual-webp',
      status: ok ? 'pass' : missing.length > 0 ? 'fail' : 'warn',
      score: ok ? 4 : missing.length === 0 && nonWebp.length === 0 ? 2 : 0,
      maxScore: 4,
      title: 'WebP Formatı, Dosya Varlığı & ≤ 220 KB Bütçesi',
      detail: ok
        ? `${assets.length} görsel WebP ve boyut bütçesinde`
        : `Non-WebP:${nonWebp.length} Eksik:${missing.length} >220KB:${oversized.length}`,
    });
  }

  {
    const emptyAlts = mdImages.filter((i) => !i.alt.trim());
    const assets = input.imageAssets || [];
    const unregisteredLarge = assets.filter(
      (a) =>
        !a.src.includes('kapak') &&
        !a.src.includes('featured-image') &&
        typeof a.height === 'number' &&
        a.height >= 550 &&
        a.isInfographicRegistered === false
    );
    const ok = emptyAlts.length === 0 && unregisteredLarge.length === 0;
    add({
      id: 'visual-alt-and-infographics',
      category: 'visual-webp',
      status: ok ? 'pass' : 'fail',
      score: ok ? 3 : emptyAlts.length === 0 ? 1 : 0,
      maxScore: 3,
      title: 'Alt Etiketi & mdx-image.tsx İnfografik Kaydı',
      detail: ok
        ? 'Boş alt yok; büyük görseller infografik standardında'
        : `Boş alt: ${emptyAlts.length} | mdx-image kayıtsız büyük görsel: ${unregisteredLarge.length}`,
    });
  }

  // =========================================================================
  // 7. CRO & AKADEMİK ETİK DENETİMİ (10p)
  // =========================================================================
  {
    const tail = input.content.slice(Math.max(0, Math.floor(input.content.length * 0.65)));
    const expectedQuote = locale === 'en' ? '/en/fiyat-talebi' : '/fiyat-talebi';
    const hasQuote = tail.includes(`(${expectedQuote})`);
    const hasWa = tail.includes(WHATSAPP_URL);
    const closingWords = countWords(stripMarkdown(tail.split(/^##\s+/m).slice(-2).join(' ')));
    const hasStrongClosing = closingWords >= LENGTH_LIMITS.minClosingWords;
    const score = (hasQuote ? 2 : 0) + (hasWa ? 2 : 0) + (hasStrongClosing ? 2 : 0);
    add({
      id: 'cro-dual-cta',
      category: 'cro-ethics',
      status: score === 6 ? 'pass' : score >= 2 ? 'warn' : 'fail',
      score,
      maxScore: 6,
      title: 'İkna Edici Kapanış & Çift CTA (Fiyat Teklifi + WhatsApp)',
      detail: `Fiyat Teklifi:${hasQuote ? '✓' : '✗'} | WhatsApp:${hasWa ? '✓' : '✗'} | Kapanış derinliği:${hasStrongClosing ? '✓' : '✗'}`,
    });
  }

  {
    const guaranteeHits = FORBIDDEN_GUARANTEE_PATTERNS.filter((r) => r.pattern.test(input.content)).map((r) => r.label);
    add({
      id: 'ethics-zero-guarantees',
      category: 'cro-ethics',
      status: guaranteeHits.length === 0 ? 'pass' : 'fail',
      score: guaranteeHits.length === 0 ? 2 : 0,
      maxScore: 2,
      title: 'Yasak Garanti / Abartılı Vaat Kontrolü',
      detail: guaranteeHits.length === 0 ? 'Yasak ifade yok' : `Bulunan: ${guaranteeHits.join(', ')}`,
    });
  }

  {
    const termHits = TERMINOLOGY_ERROR_PATTERNS.filter((r) => r.pattern.test(input.content)).map((r) => r.label);
    const hasYemProcessListError =
      input.slug === 'yapisal-esitlik-modellemesi-analizi' &&
      /[-*]\s+\*{0,2}PROCESS\b/i.test(input.content);
    if (hasYemProcessListError) {
      termHits.push('YEM yazılım listesinde PROCESS yer almamalıdır (regresyon eklentisidir)');
    }
    const hasRawBr = /<br>/i.test(input.content);
    const hasRawLatex = /\$[A-Za-z][^$\n]{0,20}\$/.test(input.content);
    const issues = [...termHits, ...(hasRawBr ? ['Raw <br> (<br /> olmalı)'] : []), ...(hasRawLatex ? ['Raw LaTeX $...$'] : [])];
    add({
      id: 'terminology-mdx-safety',
      category: 'cro-ethics',
      status: issues.length === 0 ? 'pass' : 'fail',
      score: issues.length === 0 ? 2 : 0,
      maxScore: 2,
      title: 'Terminoloji & MDX Güvenlik Kontrolü',
      detail: issues.length === 0 ? 'Terminoloji ve MDX sözdizimi temiz' : issues.join(' | '),
    });
  }

  // Aggregate category scores
  const categories: CategoryScoreSummary[] = AUDIT_CATEGORIES.map((cat) => {
    const catChecks = checks.filter((c) => c.category === cat.id);
    const score = catChecks.reduce((sum, c) => sum + c.score, 0);
    return {
      id: cat.id,
      label: cat.label[locale],
      score: Math.min(cat.maxScore, score),
      maxScore: cat.maxScore,
    };
  });

  const totalScore = Math.max(0, Math.min(100, categories.reduce((sum, c) => sum + c.score, 0)));
  const grade: 'green' | 'yellow' | 'red' =
    totalScore >= SCORE_THRESHOLDS.green ? 'green' : totalScore >= SCORE_THRESHOLDS.yellow ? 'yellow' : 'red';

  return {
    slug: input.slug,
    urlPath: input.urlPath,
    locale,
    pageType: input.pageType,
    score: totalScore,
    grade,
    wordCount,
    focusKeyword: focusRaw,
    keywordDensity,
    titlePx,
    descriptionPx,
    categories,
    checks,
  };
}

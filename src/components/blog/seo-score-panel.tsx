'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Monitor,
  Smartphone,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { auditPage, type AuditPageResult } from '@/lib/seo/audit-engine';
import {
  DEFAULT_PAGE_KEYWORDS,
  LENGTH_LIMITS,
  SCORE_THRESHOLDS,
  type AuditLocale,
} from '@/lib/seo/audit-rules';

export interface SeoScorePanelProps {
  slug: string;
  author: string;
  keywords: string;
  coverImage: string;
  titleTr: string;
  titleEn: string;
  descriptionTr: string;
  descriptionEn: string;
  contentTr: string;
  contentEn: string;
}

function getGradeColors(score: number) {
  if (score >= SCORE_THRESHOLDS.green) {
    return {
      ring: '#10b981',
      text: 'text-emerald-600 dark:text-emerald-400',
      badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
      bar: 'bg-emerald-500',
      labelTr: 'Yayına Hazır (90+)',
      labelEn: 'Ready to Publish (90+)',
    };
  }
  if (score >= SCORE_THRESHOLDS.yellow) {
    return {
      ring: '#f59e0b',
      text: 'text-amber-600 dark:text-amber-400',
      badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
      bar: 'bg-amber-500',
      labelTr: 'İyileştirme Gerekli (75–89)',
      labelEn: 'Needs Polish (75–89)',
    };
  }
  return {
    ring: '#ef4444',
    text: 'text-red-600 dark:text-red-400',
    badge: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30',
    bar: 'bg-red-500',
    labelTr: 'Kritik Eksikler (<75)',
    labelEn: 'Critical Issues (<75)',
  };
}

function truncateAt(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  return `${text.slice(0, Math.max(0, maxChars - 1)).trimEnd()}…`;
}

export function SeoScorePanel({
  slug,
  author,
  keywords,
  coverImage,
  titleTr,
  titleEn,
  descriptionTr,
  descriptionEn,
  contentTr,
  contentEn,
}: SeoScorePanelProps) {
  const [locale, setLocale] = useState<AuditLocale>('tr');
  const [serpDevice, setSerpDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [showAllChecks, setShowAllChecks] = useState(false);

  const [focusKeywordTr, setFocusKeywordTr] = useState<string>(
    () => DEFAULT_PAGE_KEYWORDS[slug]?.tr.focus || keywords.split(',')[0]?.trim() || '',
  );
  const [focusKeywordEn, setFocusKeywordEn] = useState<string>(
    () => DEFAULT_PAGE_KEYWORDS[slug]?.en.focus || '',
  );
  const [secondaryTr, setSecondaryTr] = useState<string>(
    () =>
      DEFAULT_PAGE_KEYWORDS[slug]?.tr.secondary.join(', ') ||
      keywords
        .split(',')
        .slice(1, 6)
        .map((k) => k.trim())
        .filter(Boolean)
        .join(', '),
  );
  const [secondaryEn, setSecondaryEn] = useState<string>(
    () => DEFAULT_PAGE_KEYWORDS[slug]?.en.secondary.join(', ') || '',
  );

  const activeFocus = locale === 'tr' ? focusKeywordTr : focusKeywordEn;
  const activeSecondaryRaw = locale === 'tr' ? secondaryTr : secondaryEn;

  const secondaryList = useMemo(
    () =>
      activeSecondaryRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    [activeSecondaryRaw],
  );

  const activeTitle = locale === 'tr' ? titleTr : titleEn || titleTr;
  const activeDescription = locale === 'tr' ? descriptionTr : descriptionEn || descriptionTr;
  const activeContent = locale === 'tr' ? contentTr : contentEn;
  const urlPath = locale === 'en' ? `/en/blog/${slug || 'yeni-yazi'}` : `/blog/${slug || 'yeni-yazi'}`;

  const result: AuditPageResult = useMemo(
    () =>
      auditPage({
        slug: slug || 'yeni-yazi',
        urlPath,
        locale,
        pageType: 'blog',
        seoTitle: activeTitle,
        h1: activeTitle,
        description: activeDescription,
        content: activeContent,
        focusKeyword: activeFocus,
        secondaryKeywords: secondaryList,
        coverImage: coverImage || undefined,
        coverAlt: activeTitle,
        lastModified: new Date().toISOString(),
        author: author || 'Kutup Akademi Araştırma Ekibi',
        schemaTypes: ['BlogPosting', 'BreadcrumbList'],
      }),
    [
      slug,
      urlPath,
      locale,
      activeTitle,
      activeDescription,
      activeContent,
      activeFocus,
      secondaryList,
      coverImage,
      author,
    ],
  );

  const colors = getGradeColors(result.score);
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (result.score / 100) * circumference;

  const titleMaxDisplay = serpDevice === 'mobile' ? 55 : 60;
  const descMaxDisplay = serpDevice === 'mobile' ? 120 : 158;
  const serpTitleText = activeTitle
    ? truncateAt(activeTitle, titleMaxDisplay)
    : locale === 'tr'
      ? 'SEO Başlığı Önizlemesi'
      : 'SEO Title Preview';
  const serpDescText = activeDescription
    ? truncateAt(activeDescription, descMaxDisplay)
    : locale === 'tr'
      ? 'Meta açıklama burada görünür. 120–160 karakter aralığında ve odak anahtar kelimeyi içerecek şekilde yazın.'
      : 'Your meta description appears here. Aim for 120–160 characters with the focus keyword included naturally.';

  const breadcrumbText =
    locale === 'en'
      ? `www.kutupakademi.com › en › blog › ${slug || 'new-post'}`
      : `www.kutupakademi.com › blog › ${slug || 'yeni-yazi'}`;

  const densityColor =
    result.keywordDensity > LENGTH_LIMITS.keywordDensityPenaltyAbove
      ? 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30'
      : result.keywordDensity >= LENGTH_LIMITS.keywordDensityMin &&
          result.keywordDensity <= LENGTH_LIMITS.keywordDensityMax
        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
        : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';

  const visibleChecks = showAllChecks
    ? result.checks
    : result.checks.filter((c) => c.status !== 'pass');

  return (
    <aside className="space-y-4 lg:sticky lg:top-6">
      {/* Header + Locale Switcher + Live 0-100 Score Ring */}
      <Card className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-semibold">Canlı SEO &amp; GEO Denetimi</h2>
          </div>
          <div className="inline-flex rounded-md border bg-muted/40 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setLocale('tr')}
              className={`px-2.5 py-1 rounded-sm font-medium transition-colors ${
                locale === 'tr'
                  ? 'bg-background text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`px-2.5 py-1 rounded-sm font-medium transition-colors ${
                locale === 'en'
                  ? 'bg-background text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Score Ring + Key Metrics */}
        <div className="flex items-center gap-4">
          <div className="relative h-24 w-24 shrink-0">
            <svg className="h-24 w-24 -rotate-90" viewBox="0 0 92 92" aria-label={`SEO Skoru ${result.score}/100`}>
              <circle
                cx="46"
                cy="46"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="7"
                className="text-muted/30"
              />
              <circle
                cx="46"
                cy="46"
                r={radius}
                fill="none"
                stroke={colors.ring}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-2xl font-bold leading-none ${colors.text}`}>{result.score}</span>
              <span className="text-[10px] text-muted-foreground mt-0.5">/ 100</span>
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${colors.badge}`}>
              {locale === 'tr' ? colors.labelTr : colors.labelEn}
            </span>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <span className="rounded border bg-muted/40 px-2 py-0.5 text-muted-foreground">
                {result.wordCount} kelime
              </span>
              <span className={`rounded border px-2 py-0.5 font-medium ${densityColor}`}>
                Yoğunluk: %{result.keywordDensity}
              </span>
            </div>
            {result.keywordDensity > LENGTH_LIMITS.keywordDensityPenaltyAbove && (
              <p className="text-[11px] text-red-600 dark:text-red-400 font-medium">
                Anahtar kelime yığma uyarısı (&gt;%2,0). Yoğunluğu %0,8–%1,5 aralığına indirin.
              </p>
            )}
          </div>
        </div>

        {/* Focus & Secondary Keyword Inputs */}
        <div className="space-y-2.5 pt-2 border-t">
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">
              Odak Anahtar Kelime ({locale.toUpperCase()})
            </label>
            <input
              type="text"
              value={activeFocus}
              onChange={(e) =>
                locale === 'tr'
                  ? setFocusKeywordTr(e.target.value)
                  : setFocusKeywordEn(e.target.value)
              }
              placeholder={
                locale === 'tr'
                  ? 'Örn. doğrulayıcı faktör analizi'
                  : 'e.g. confirmatory factor analysis'
              }
              className="w-full px-3 py-1.5 text-xs border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">
              Yardımcı / LSI Anahtar Kelimeler (virgülle)
            </label>
            <input
              type="text"
              value={activeSecondaryRaw}
              onChange={(e) =>
                locale === 'tr'
                  ? setSecondaryTr(e.target.value)
                  : setSecondaryEn(e.target.value)
              }
              placeholder={
                locale === 'tr'
                  ? 'AMOS, uyum indeksleri, CFI, RMSEA, AVE, CR'
                  : 'AMOS, fit indices, CFI, RMSEA, AVE, CR'
              }
              className="w-full px-3 py-1.5 text-xs border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </Card>

      {/* Live Google SERP Preview Card */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Google SERP Önizleme
          </h3>
          <div className="inline-flex rounded-md border bg-muted/40 p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setSerpDevice('desktop')}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm transition-colors ${
                serpDevice === 'desktop'
                  ? 'bg-background text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Monitor className="w-3 h-3" />
              Masaüstü
            </button>
            <button
              type="button"
              onClick={() => setSerpDevice('mobile')}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm transition-colors ${
                serpDevice === 'mobile'
                  ? 'bg-background text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Smartphone className="w-3 h-3" />
              Mobil
            </button>
          </div>
        </div>

        <div
          className={`rounded-lg border bg-white dark:bg-zinc-950 p-3.5 shadow-xs ${
            serpDevice === 'mobile' ? 'max-w-[340px] mx-auto' : 'w-full'
          }`}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">
              K
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-zinc-900 dark:text-zinc-100 leading-tight">
                Kutup Akademi
              </div>
              <div className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
                {breadcrumbText}
              </div>
            </div>
          </div>
          <div className="text-[15px] leading-snug font-medium text-[#1a0dab] dark:text-[#8ab4f8] break-words">
            {serpTitleText}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#4d5156] dark:text-zinc-300 break-words">
            {serpDescText}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="rounded border px-2.5 py-1.5">
            <div className="text-muted-foreground">Başlık</div>
            <div
              className={`font-medium ${
                result.titlePx > LENGTH_LIMITS.titleMaxPx ||
                activeTitle.length < LENGTH_LIMITS.titleMinChars ||
                activeTitle.length > LENGTH_LIMITS.titleMaxChars
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {activeTitle.length} kr · {result.titlePx}px
            </div>
          </div>
          <div className="rounded border px-2.5 py-1.5">
            <div className="text-muted-foreground">Meta Açıklama</div>
            <div
              className={`font-medium ${
                result.descriptionPx > LENGTH_LIMITS.descMaxPx ||
                activeDescription.length < LENGTH_LIMITS.descMinChars ||
                activeDescription.length > LENGTH_LIMITS.descMaxChars
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {activeDescription.length} kr · {result.descriptionPx}px
            </div>
          </div>
        </div>
      </Card>

      {/* 7-Category Score Breakdown */}
      <Card className="p-4 space-y-2.5">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Kategori Dağılımı
        </h3>
        <div className="space-y-2">
          {result.categories.map((cat) => {
            const pct = cat.maxScore > 0 ? Math.round((cat.score / cat.maxScore) * 100) : 0;
            const barColor =
              pct >= 85 ? 'bg-emerald-500' : pct >= 60 ? 'bg-amber-500' : 'bg-red-500';
            return (
              <div key={cat.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-foreground/90 truncate pr-2">{cat.label}</span>
                  <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                    {cat.score}/{cat.maxScore}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Item-by-Item E-E-A-T + SERP + SEO + GEO Checklist */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Kontrol Listesi ({result.checks.filter((c) => c.status === 'pass').length}/
            {result.checks.length})
          </h3>
          <button
            type="button"
            onClick={() => setShowAllChecks((prev) => !prev)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
          >
            {showAllChecks ? (
              <>
                Yalnızca Eksikler <ChevronUp className="w-3 h-3" />
              </>
            ) : (
              <>
                Tümünü Göster <ChevronDown className="w-3 h-3" />
              </>
            )}
          </button>
        </div>

        {visibleChecks.length === 0 ? (
          <div className="flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Tüm SEO, SERP, E-E-A-T, GEO ve CRO maddeleri tam puan aldı!</span>
          </div>
        ) : (
          <ul className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {visibleChecks.map((check) => (
              <li
                key={check.id}
                className="rounded-md border p-2.5 text-xs space-y-1 bg-background/60"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-1.5 min-w-0">
                    {check.status === 'pass' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-500" />
                    ) : check.status === 'warn' ? (
                      <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-500" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-red-500" />
                    )}
                    <span className="font-medium leading-snug">{check.title}</span>
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground shrink-0">
                    {check.score}/{check.maxScore}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground pl-5 leading-snug">
                  {check.detail}
                </p>
                {check.fixHint && (
                  <p className="text-[11px] text-amber-700 dark:text-amber-300 pl-5 leading-snug">
                    Öneri: {check.fixHint}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </aside>
  );
}

/**
 * Blog yazıları için arama sonucu başlığı (title) düzeltmeleri.
 *
 * - seoTitle: Yalnızca <title>, og:title ve twitter:title için kullanılır.
 *   Sayfadaki H1 ve kart başlıkları değişmez.
 * - title: Görünen başlığı da düzeltir (H1, blog kartları, JSON-LD).
 *   Yalnızca veritabanındaki başlık hatalıysa kullanılmalıdır.
 *
 * Bu dosya veritabanındaki kayıtları değiştirmez; yalnızca üstüne yazar.
 */

export type BlogSeoLocale = 'tr' | 'en'

type LocalizedBlogSeoOverride = {
  seoTitle?: string
  title?: string
}

type BlogSeoOverride = Partial<Record<BlogSeoLocale, LocalizedBlogSeoOverride>>

const BLOG_SEO_OVERRIDES: Record<string, BlogSeoOverride> = {
  'spss-analizi-yaptirma': {
    tr: { seoTitle: 'SPSS Analizi Yaptırma: Doğru Desteği Seçme Rehberi' },
    en: { seoTitle: 'Getting SPSS Analysis Done: Choosing the Right Support' },
  },
  'spss-analiz-ucretleri': {
    tr: { seoTitle: 'SPSS Analiz Ücretleri: Fiyatı Belirleyen Etkenler' },
    en: { seoTitle: 'SPSS Analysis Pricing: Factors That Shape the Cost' },
  },
  'duzenleyici-degisken-analizi': {
    tr: { seoTitle: 'Düzenleyici Değişken Analizi: SPSS ile Moderasyon Rehberi' },
    en: { seoTitle: 'Moderator Variable Analysis: A Guide to Moderation in SPSS' },
  },
  'spss-anket-verisi-analizi': {
    tr: { seoTitle: 'SPSS Anket Verisi Analizi: Veri Girişi, Analiz ve Yorum' },
    en: { seoTitle: 'SPSS Survey Data Analysis: Entry, Testing and Interpretation' },
  },
  'spss-ile-duygularin-analizi': {
    tr: { seoTitle: 'SPSS ile Duyguların Analizi: Ölçek ve Test Seçimi' },
    en: { seoTitle: 'Emotion Analysis with SPSS: Scales and Test Selection' },
  },
  'spss-ile-kaygi-duzeyi-analizi': {
    tr: { seoTitle: 'SPSS ile Kaygı Düzeyi Analizi: Ölçekler ve Testler' },
  },
  'spss-odevi-yapanlar': {
    tr: { seoTitle: 'SPSS Ödevi Yapanlar: Doğru Destek Nasıl Seçilir?' },
    en: { seoTitle: 'SPSS Assignment Help: How to Choose the Right Support' },
  },
  'spss-process-makro-odev': {
    tr: { seoTitle: 'SPSS PROCESS Makro: Aracılık ve Düzenleyicilik Rehberi' },
    en: { seoTitle: 'SPSS PROCESS Macro: Mediation and Moderation Guide' },
  },
  'spss-ile-rakip-firma-analizleri': {
    en: { seoTitle: 'Competitor Analysis with SPSS: A Data-Driven Guide' },
  },
  'spss-ile-zeka-ve-yetenek-testleri-arastirmalarinda-veri-analizi-nasil-yapilir': {
    tr: { seoTitle: 'SPSS ile Zeka ve Yetenek Testi Verisi Nasıl Analiz Edilir?' },
    en: { seoTitle: 'How to Analyze Intelligence and Aptitude Test Data in SPSS' },
  },
  // Veritabanındaki İngilizce başlık bu yazıya ait değil ("Order to Cash ...").
  'aracilik-etkisi-analizi-yaptirma': {
    en: { title: 'Mediation Analysis in SPSS and AMOS: A Practical Guide' },
  },
}

function getLocalizedOverride(slug: string, locale: string): LocalizedBlogSeoOverride | undefined {
  const key: BlogSeoLocale = locale === 'en' ? 'en' : 'tr'
  return BLOG_SEO_OVERRIDES[slug]?.[key]
}

/** Görünen başlık düzeltmesi (H1, kartlar, JSON-LD). Yoksa undefined. */
export function getBlogDisplayTitleOverride(slug: string, locale: string): string | undefined {
  return getLocalizedOverride(slug, locale)?.title
}

/** Arama sonucu başlığı (<title>). Yoksa görünen başlık düzeltmesine düşer. */
export function getBlogSeoTitleOverride(slug: string, locale: string): string | undefined {
  const override = getLocalizedOverride(slug, locale)
  return override?.seoTitle || override?.title
}

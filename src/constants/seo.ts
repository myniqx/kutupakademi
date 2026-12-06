import { Metadata } from 'next';
import { SITE_CONFIG } from './site';

type MetadataParams = {
  title?: string | null;
  description?: string | null;
  keywords?: string[];
  locale?: 'tr' | 'en';
  path?: string;
  /**
   * Full paths of the Turkish and English versions (with `/en` for English),
   * for pages whose English address is not `/en` + the Turkish address
   * (blog posts with an English slug). Used for the canonical URL and hreflang.
   */
  alternatePaths?: { tr: string; en: string };
  image?: string;
  type?: 'website' | 'article';
  // Article-specific fields
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
};

export const DEFAULT_SEO: {
  title: { tr: string; en: string };
  description: { tr: string; en: string };
  keywords: { tr: string[]; en: string[] };
} = {
  title: {
    tr: 'Kutup Akademi - Araştırma Danışmanlığı ve Veri Analizi',
    en: 'Kutup Akademi - Research Consulting and Data Analysis',
  },
  description: {
    tr: 'Araştırma planlama, yöntem danışmanlığı, veri analizi, akademik metin incelemesi ve sunum geliştirme alanlarında bilimsel rehberlik.',
    en: 'Scientific guidance in research planning, methodology, data analysis, academic text review, and presentation development.',
  },
  keywords: {
    tr: [
      'SPSS analizi',
      'tez danışmanlığı',
      'akademik danışmanlık',
      'veri analizi',
      'yapısal eşitlik modellemesi',
      'meta analiz',
      'akademik İngilizce',
      'MAXQDA',
      'bibliyometrik analiz',
    ],
    en: [
      'SPSS analysis',
      'thesis consulting',
      'academic consulting',
      'data analysis',
      'structural equation modeling',
      'meta analysis',
      'academic English',
      'MAXQDA',
      'bibliometric analysis',
    ],
  },
};

export function generateMeta({
  title = null,
  description = null,
  keywords = [],
  locale = 'tr',
  path = '',
  alternatePaths,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
}: MetadataParams = {}): Metadata {
  // Ensure locale is valid
  const validLocale: 'tr' | 'en' = locale === 'en' ? 'en' : 'tr';

  const siteTitle = title || DEFAULT_SEO.title[validLocale];
  const siteDescription = description || DEFAULT_SEO.description[validLocale];
  const defaultKeywords = DEFAULT_SEO.keywords[validLocale];
  const siteKeywords = keywords.length > 0 ? keywords : [...defaultKeywords];
  const localeNeutralPath = path === '/en' ? '' : path.replace(/^\/en(?=\/)/, '');
  const trPath = alternatePaths?.tr ?? localeNeutralPath;
  const enPath = alternatePaths?.en ?? `/en${localeNeutralPath}`;
  const localizedPath = validLocale === 'en' ? enPath : trPath;
  const url = `${SITE_CONFIG.url}${localizedPath}`;
  const ogImage = image || `${SITE_CONFIG.url}/og-image.png`;

  const openGraphBase = {
    title: siteTitle,
    description: siteDescription,
    url,
    siteName: SITE_CONFIG.name[validLocale],
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
    locale: validLocale === 'tr' ? 'tr_TR' : 'en_US',
    type,
  };

  // Article-specific Open Graph fields ekle
  const openGraph = type === 'article' && (publishedTime || modifiedTime || authors)
    ? {
      ...openGraphBase,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(authors && { authors }),
    }
    : openGraphBase;

  return {
    title: siteTitle,
    description: siteDescription,
    keywords: siteKeywords,
    authors: authors?.map(name => ({ name })) || [{ name: SITE_CONFIG.name[validLocale] }],
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: siteTitle,
      description: siteDescription,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: url,
      languages: {
        'tr': `${SITE_CONFIG.url}${trPath}`,
        'en': `${SITE_CONFIG.url}${enPath}`,
        'x-default': `${SITE_CONFIG.url}${trPath}`,
      },
    },
  };
}

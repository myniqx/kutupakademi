import { BlogGridPaginated } from '@/components/blog/blog-grid-paginated'
import { HeroMiddle } from '@/components/sections/hero-middle'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getBlogCards } from '@/lib/query/blog'
import { generateMeta } from '@/constants/seo'
import { JsonLd } from '@/components/seo/json-ld'
import { SITE_CONFIG } from '@/constants/site'
import { getBlogUrlSlug } from '@/constants/blog-paths'
import type { Metadata } from 'next'

export const revalidate = 86400

const ITEMS_PER_PAGE = 9

type BlogPageProps = {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ page?: string }>
}

function resolvePage(pageParam: string | undefined) {
  const parsed = Number.parseInt(pageParam || '1', 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1
}

const MAX_DESCRIPTION_LENGTH = 155

// Sayfalama sayfalarına (2, 3, 4...) kendine özgü açıklama üretir:
// sayfa numarası + o sayfada listelenen ilk yazıların başlıkları.
async function getPaginatedBlogDescription(locale: string, currentPage: number) {
  const isTurkish = locale === 'tr'
  const publishedBlogs = await getBlogCards({ locale })
  const totalPages = Math.max(1, Math.ceil(publishedBlogs.length / ITEMS_PER_PAGE))
  const pageOffset = (currentPage - 1) * ITEMS_PER_PAGE
  const pageTitles = publishedBlogs
    .slice(pageOffset, pageOffset + ITEMS_PER_PAGE)
    .map((blog) => blog.title)
    .filter(Boolean)

  const prefix = isTurkish
    ? `Blog sayfa ${currentPage}/${totalPages}: `
    : `Blog page ${currentPage}/${totalPages}: `
  const suffix = isTurkish
    ? ' ve diğer SPSS, veri analizi ve tez rehberleri.'
    : ' and more guides on SPSS, data analysis and theses.'

  for (const count of [2, 1]) {
    const titles = pageTitles.slice(0, count)
    if (titles.length === 0) break
    const candidate = `${prefix}${titles.join(', ')}${suffix}`
    if (candidate.length <= MAX_DESCRIPTION_LENGTH) return candidate
  }

  return isTurkish
    ? `${prefix}SPSS, veri analizi, ölçek geliştirme ve tez sürecine dair rehber yazılar.`
    : `${prefix}guides on SPSS, data analysis, scale development and the thesis process.`
}

export async function generateMetadata({
  params,
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { page: pageParam } = await searchParams;
  const currentPage = resolvePage(pageParam);

  const basePath = locale === 'en' ? '/en/blog' : '/blog';
  const isTurkish = locale === 'tr';
  const title = currentPage > 1
    ? (isTurkish
      ? `Blog: SPSS ve Veri Analizi Rehberleri - Sayfa ${currentPage}`
      : `Blog: SPSS and Data Analysis Guides - Page ${currentPage}`)
    : (isTurkish
      ? 'Blog: SPSS, Veri Analizi ve Tez Rehberleri | Kutup Akademi'
      : 'Blog: SPSS, Data Analysis and Thesis Guides | Kutup Akademi');

  const description = currentPage > 1
    ? await getPaginatedBlogDescription(locale, currentPage)
    : (isTurkish
      ? 'SPSS, veri analizi, ölçek geliştirme ve tez sürecine dair uygulamalı rehberler. Test seçimi, varsayımlar ve raporlama için yazılarımızı inceleyin.'
      : 'Practical guides on SPSS, data analysis, scale development and the thesis process. Explore test selection, assumptions and reporting in our articles.');

  const meta = generateMeta({
    title,
    description,
    locale: locale as 'tr' | 'en',
    path: basePath,
  });

  // Paginated pages are distinct URLs: point each one at itself, not at page 1,
  // and keep hreflang pointing at the matching page in the other locale.
  if (currentPage > 1) {
    const suffix = `?page=${currentPage}`;
    const pagedUrl = `${SITE_CONFIG.url}${basePath}${suffix}`;
    meta.alternates = {
      ...meta.alternates,
      canonical: pagedUrl,
      languages: {
        tr: `${SITE_CONFIG.url}/blog${suffix}`,
        en: `${SITE_CONFIG.url}/en/blog${suffix}`,
        'x-default': `${SITE_CONFIG.url}/blog${suffix}`,
      },
    };
    if (meta.openGraph) {
      meta.openGraph = { ...meta.openGraph, url: pagedUrl };
    }
  }

  return meta;
}

export default async function BlogPage({ params, searchParams }: BlogPageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const { page: pageParam } = await searchParams
  const t = await getTranslations('blog')

  const publishedBlogs = await getBlogCards({ locale })
  const currentPage = resolvePage(pageParam)

  const basePath = locale === 'en' ? '/en/blog' : '/blog'
  const listingUrl = currentPage > 1
    ? `${SITE_CONFIG.url}${basePath}?page=${currentPage}`
    : `${SITE_CONFIG.url}${basePath}`

  // Describe only the posts actually rendered on this page.
  const pageOffset = (currentPage - 1) * ITEMS_PER_PAGE
  const visibleBlogs = publishedBlogs.slice(pageOffset, pageOffset + ITEMS_PER_PAGE)

  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': `${listingUrl}#collection`,
            url: listingUrl,
            name: locale === 'tr' ? 'Blog' : 'Blog',
            inLanguage: locale,
            isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: visibleBlogs.length,
              itemListElement: visibleBlogs.map((blog, index) => ({
                '@type': 'ListItem',
                position: pageOffset + index + 1,
                url: `${SITE_CONFIG.url}${basePath}/${getBlogUrlSlug(blog.slug, locale === 'en' ? 'en' : 'tr')}`,
                name: blog.title,
              })),
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: locale === 'tr' ? 'Ana Sayfa' : 'Home',
                item: locale === 'en' ? `${SITE_CONFIG.url}/en` : SITE_CONFIG.url,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Blog',
                item: `${SITE_CONFIG.url}${basePath}`,
              },
            ],
          },
        ]}
      />

      {/* Hero Section */}
      <HeroMiddle
        imageAlt={t('heroTitle')}
        title={t('heroTitle')}
        subtitle={t('heroSubtitle')}
      />

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-foreground">
            {locale === 'tr' ? 'Son Yazılar' : 'Latest Articles'}
          </h2>
          {/* Blog Grid with Pagination */}
          <BlogGridPaginated
            blogs={publishedBlogs}
            locale={locale as 'tr' | 'en'}
            currentPage={currentPage}
            itemsPerPage={ITEMS_PER_PAGE}
          />

        </div>
      </div>
    </div>
  )
}

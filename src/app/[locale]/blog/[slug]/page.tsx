import { cache } from 'react'
import { setRequestLocale } from 'next-intl/server'
import { db } from '@/db'
import { blogs } from '@/db/schema'
import { eq, and } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { BlogContentTemplate } from '@/components/templates/blog-content-template'
import type { Metadata } from 'next'
import { extractHeadings } from '@/lib/markdown/extract-headings'
import { extractFaqItems, buildFaqPageJsonLd } from '@/lib/markdown/extract-faq'
import { getBlogCards } from '@/lib/query/blog'
import { generateMeta, DEFAULT_SEO } from '@/constants/seo'
import {
  applyBlogContentOverrides,
  applyBlogSummaryOverrides,
  getBlogDescriptionOverride,
  getBlogDisplayTitleOverride,
  getBlogSeoTitleOverride,
} from '@/constants/blog-seo-overrides'
import { getGuidanceBlogRevision } from '@/constants/guidance-blog-revisions'
import { measurementGuideRevisions } from '@/constants/measurement-guide-revisions'
import type { Blog } from '@/db/schema'
import { getBlogContentRevision, getBlogContentRevisionContent } from '@/constants/blog-content-revisions'
import { stripLeadingH1 } from '@/lib/markdown/strip-leading-h1'
import { JsonLd } from '@/components/seo/json-ld'
import { SITE_CONFIG } from '@/constants/site'
import { getBlogUrlSlug, getLocalizedBlogPostPath, resolveBlogUrlSlug } from '@/constants/blog-paths'
import { getBlogAuthorName } from '@/constants/blog-author'

export const revalidate = 86400

type BlogPostPageProps = {
  params: Promise<{ locale: "tr" | "en"; slug: string }>
}

const getPublishedBlog = cache(async (slug: string): Promise<Blog | null> => {
  const [dbBlog] = await db
    .select()
    .from(blogs)
    .where(and(eq(blogs.slug, slug), eq(blogs.published, true)))
    .limit(1)

  return dbBlog ?? buildFallbackBlogFromRevision(slug)
})

function buildFallbackBlogFromRevision(slug: string): Blog | null {
  const revision = getGuidanceBlogRevision(slug)
  if (!revision) return null
  const isMeasurementGuide = measurementGuideRevisions.some((item) => item.slug === slug)
  if (!isMeasurementGuide) return null
  const modifiedDate = new Date(revision.lastModified)
  return {
    id: slug,
    slug: revision.slug,
    author: 'Kutup Akademi',
    keywords: revision.keywords,
    title_tr: revision.tr.title,
    title_en: revision.en.title,
    description_tr: revision.tr.description,
    description_en: revision.en.description,
    summary_tr: revision.tr.summary,
    summary_en: revision.en.summary,
    content_tr: revision.tr.content,
    content_en: revision.en.content,
    coverImage: revision.coverImage ? `/blogs/${slug}/${revision.coverImage}` : null,
    published: true,
    createdAt: modifiedDate,
    updatedAt: modifiedDate,
  }
}

export async function generateStaticParams() {
  const allBlogs = await db.select().from(blogs).where(eq(blogs.published, true))
  const allSlugs = Array.from(
    new Set([
      ...allBlogs.map((blog) => blog.slug),
      ...measurementGuideRevisions.map((item) => item.slug),
    ]),
  )
  const locales = ['tr', 'en'] as const

  return allSlugs.flatMap((slug) =>
    locales.map((locale) => ({
      locale,
      slug: getBlogUrlSlug(slug, locale),
    }))
  )
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug: urlSlug } = await params
  // Database slug (Turkish). Null when this address must return 404.
  const slug = resolveBlogUrlSlug(urlSlug, locale === 'en' ? 'en' : 'tr')
  if (!slug) {
    return {}
  }
  const blog = await getPublishedBlog(slug)
  if (!blog) {
    return {}
  }

  const isTurkish = locale === 'tr'
  const revision = getGuidanceBlogRevision(slug)
  const contentRevision = getBlogContentRevision(slug)
  const localizedRevision = revision ? (isTurkish ? revision.tr : revision.en) : null
  const title = getBlogSeoTitleOverride(slug, locale)
    || localizedRevision?.title
    || (isTurkish ? blog.title_tr : blog.title_en || blog.title_tr)
  const description = getBlogDescriptionOverride(slug, locale)
    || localizedRevision?.description || (isTurkish
    ? blog.description_tr
    : blog.description_en || blog.description_tr)

  // Parse blog-specific keywords
  const keywords = revision?.keywords || blog.keywords
  const blogKeywords = keywords
    ? keywords.split(',').map(k => k.trim()).filter(Boolean)
    : []

  // Combine default keywords with blog keywords
  const allKeywords = [
    ...DEFAULT_SEO.keywords[locale as 'tr' | 'en'],
    ...blogKeywords,
  ]

  // Use generateMeta with article support
  return generateMeta({
    title,
    description: description || undefined,
    keywords: allKeywords,
    locale: locale as 'tr' | 'en',
    path: getLocalizedBlogPostPath(slug, locale === 'en' ? 'en' : 'tr'),
    alternatePaths: {
      tr: getLocalizedBlogPostPath(slug, 'tr'),
      en: getLocalizedBlogPostPath(slug, 'en'),
    },
    image: revision?.coverImage
      ? `/blogs/${slug}/${(locale === 'en' && revision.coverImageEn) || revision.coverImage}`
      : contentRevision?.coverImage
        ? `/blogs/${slug}/${(locale === 'en' && contentRevision.coverImageEn) || contentRevision.coverImage}`
        : blog.coverImage || undefined,
    type: 'article',
    publishedTime: blog.createdAt.toISOString(),
    modifiedTime: revision?.lastModified || contentRevision?.lastModified || blog.updatedAt.toISOString(),
    authors: [getBlogAuthorName(blog.author, locale)],
  })
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { locale, slug: urlSlug } = await params
  setRequestLocale(locale)
  // Database slug (Turkish). Null when this address must return 404.
  const slug = resolveBlogUrlSlug(urlSlug, locale === 'en' ? 'en' : 'tr')
  if (!slug) {
    notFound()
  }
  const blog = await getPublishedBlog(slug)
  if (!blog) {
    notFound()
  }

  const relatedBlogs = await getBlogCards({
    locale,
    max: 3,
    exceptId: blog.id,
    orderBy: 'latest'
  })


  const isTurkish = locale === 'tr'
  const revision = getGuidanceBlogRevision(slug)
  const contentRevision = getBlogContentRevision(slug)
  const localizedRevision = revision ? (isTurkish ? revision.tr : revision.en) : null
  const rawContent = applyBlogContentOverrides(
    slug,
    locale,
    localizedRevision?.content
      || getBlogContentRevisionContent(slug, locale)
      || (isTurkish ? blog.content_tr : blog.content_en || blog.content_tr),
  )
  const content = stripLeadingH1(rawContent)
  const summary = applyBlogSummaryOverrides(
    slug,
    locale,
    localizedRevision?.summary || (isTurkish ? blog.summary_tr : blog.summary_en),
  )

  // Calculate reading time from raw content
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  const readingTime = isTurkish ? `${minutes} dk okuma` : `${minutes} min read`

  // Extract headings from raw content
  const headings = extractHeadings(content)

  const metadata = {
    slug: blog.slug,
    date: blog.createdAt.toISOString(),
    lastModified: revision?.lastModified || contentRevision?.lastModified || blog.updatedAt.toISOString(),
    cover:
      (!isTurkish && revision?.coverImageEn)
      || revision?.coverImage
      || (!isTurkish && contentRevision?.coverImageEn)
      || contentRevision?.coverImage
      || blog.coverImage
      || undefined,
    coverAlt:
      localizedRevision?.coverAlt
      || (isTurkish ? contentRevision?.coverAltTr : contentRevision?.coverAltEn || contentRevision?.coverAltTr),
    readingTime,
    headings,
    tr: {
      title: getBlogDisplayTitleOverride(slug, 'tr') || revision?.tr.title || blog.title_tr,
      description: getBlogDescriptionOverride(slug, 'tr') || revision?.tr.description || blog.description_tr || '',
    },
    en: {
      title: getBlogDisplayTitleOverride(slug, 'en') || revision?.en.title || blog.title_en || blog.title_tr,
      description: getBlogDescriptionOverride(slug, 'en') || revision?.en.description || blog.description_en || blog.description_tr || '',
    },
  }

  const pageTitle = metadata[locale].title
  const articlePath = getLocalizedBlogPostPath(slug, locale === 'en' ? 'en' : 'tr')
  const articleUrl = `${SITE_CONFIG.url}${articlePath}`
  const imageUrl = metadata.cover
    ? (metadata.cover.startsWith('http') ? metadata.cover : `${SITE_CONFIG.url}/blogs/${slug}/${metadata.cover}`)
    : `${SITE_CONFIG.url}/blogs/blog-cover.webp`
  const blogLabel = locale === 'tr' ? 'Blog' : 'Blog'
  const homeLabel = locale === 'tr' ? 'Ana Sayfa' : 'Home'
  const faqJsonLd = buildFaqPageJsonLd(extractFaqItems(content))
  const reviewBoardName =
    locale === 'tr'
      ? 'Kutup Akademi Araştırma ve Yöntem Kurulu'
      : 'Kutup Akademi Research and Methodology Board'

  const jsonLdData: Array<Record<string, unknown>> = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${articleUrl}#article`,
      headline: pageTitle,
      description: metadata[locale].description || undefined,
      image: imageUrl,
      datePublished: blog.createdAt.toISOString(),
      dateModified: metadata.lastModified,
      inLanguage: locale,
      mainEntityOfPage: articleUrl,
      author: { '@type': 'Organization', name: getBlogAuthorName(blog.author, locale), url: SITE_CONFIG.url },
      reviewedBy: { '@type': 'Organization', name: reviewBoardName, url: SITE_CONFIG.url },
      publisher: { '@id': `${SITE_CONFIG.url}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: homeLabel, item: locale === 'en' ? `${SITE_CONFIG.url}/en` : SITE_CONFIG.url },
        { '@type': 'ListItem', position: 2, name: blogLabel, item: `${SITE_CONFIG.url}${locale === 'en' ? '/en/blog' : '/blog'}` },
        { '@type': 'ListItem', position: 3, name: pageTitle, item: articleUrl },
      ],
    },
  ]
  if (faqJsonLd) {
    jsonLdData.push(faqJsonLd)
  }

  return (
    <>
      <JsonLd data={jsonLdData} />
      <BlogContentTemplate
        metadata={metadata}
        content={content}
        summary={summary}
        locale={locale as 'tr' | 'en'}
        author={getBlogAuthorName(blog.author, locale)}
        relatedBlogs={relatedBlogs}
      />
    </>
  )
}

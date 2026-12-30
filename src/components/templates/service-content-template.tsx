import { BlogPreviewTemplate } from '@/components/blog/blog-preview-template';
import { CTASection } from '@/components/sections/cta-section';
import Image from 'next/image';
import { Clock, Calendar, RefreshCw } from 'lucide-react';
import { ContentMetaData } from './types';
import { extractHeadings } from '@/lib/markdown/extract-headings';
import { extractFaqItems, buildFaqPageJsonLd } from '@/lib/markdown/extract-faq';
import { stripLeadingH1 } from '@/lib/markdown/strip-leading-h1';
import { JsonLd } from '@/components/seo/json-ld';
import { EditorialTrustStrip } from '@/components/seo/editorial-trust-strip';
import { SITE_CONFIG } from '@/constants/site';

type ServiceContentTemplateProps = {
  metadata: ContentMetaData;
  content: string;
  locale: 'tr' | 'en';
};

function calculateReadingTime(content: string, locale: 'tr' | 'en'): string {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return locale === 'tr' ? `${minutes} dk okuma` : `${minutes} min read`;
}

function getCoverImagePath(metadata: ContentMetaData, locale: 'tr' | 'en'): string {
  const rawCover = metadata[locale]?.cover || metadata.cover;
  // If cover is a full URL (starts with http/https), use it directly
  if (rawCover && (rawCover.startsWith('http://') || rawCover.startsWith('https://'))) {
    return rawCover;
  }

  // If cover is a relative path, prepend with /blogs/{slug}/
  const slug = metadata?.slug;
  if (rawCover && slug) {
    return `/blogs/${slug}/${rawCover}`;
  }

  return '/blogs/blog-cover.webp';
}

export async function ServiceContentTemplate({
  metadata,
  content,
  locale,
}: ServiceContentTemplateProps) {
  const articleContent = stripLeadingH1(content);
  const coverImage =
    locale === 'en' &&
    metadata.slug === 'spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti' &&
    !metadata.en?.cover
      ? `/blogs/${metadata.slug}/scale-development-adaptation-cover-en.webp`
      : getCoverImagePath(metadata, locale);
  const readingTime = calculateReadingTime(articleContent, locale);
  const headings = extractHeadings(articleContent);
  const title = metadata[locale]?.title || (locale === 'tr' ? 'Blog' : 'Blog');
  const coverAlt = metadata[locale]?.coverAlt || metadata.coverAlt || title;
  const description = metadata[locale]?.description || '';
  const servicePath = locale === 'en' ? `/en/${metadata.slug}` : `/${metadata.slug}`;
  const serviceUrl = `${SITE_CONFIG.url}${servicePath}`;

  const formattedDate = metadata.date
    ? new Date(metadata.date).toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    : null;

  const formattedUpdated = metadata.lastModified
    ? new Date(metadata.lastModified).toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    : null;
  const showUpdated = Boolean(formattedUpdated && formattedUpdated !== formattedDate);

  const faqJsonLd = buildFaqPageJsonLd(extractFaqItems(articleContent));
  const jsonLdData: Array<Record<string, unknown>> = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${serviceUrl}#service`,
      name: title,
      description,
      url: serviceUrl,
      inLanguage: locale,
      provider: { '@id': `${SITE_CONFIG.url}/#organization` },
      areaServed: { '@type': 'Country', name: 'Türkiye' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: locale === 'tr' ? 'Ana Sayfa' : 'Home', item: locale === 'en' ? `${SITE_CONFIG.url}/en` : SITE_CONFIG.url },
        { '@type': 'ListItem', position: 2, name: title, item: serviceUrl },
      ],
    },
  ];
  if (faqJsonLd) {
    jsonLdData.push(faqJsonLd);
  }

  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={jsonLdData} />
      {/* Cover Image Section */}
      <section className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={coverImage}
          alt={coverAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/50 to-transparent" />
      </section>

      {/* Title and Meta Information */}
      <section className="relative -mt-32 md:-mt-40">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-foreground leading-tight">
              {title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-muted-foreground mb-8">
              {formattedDate && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={metadata.date} className="text-sm">{formattedDate}</time>
                </div>
              )}
              {showUpdated && formattedUpdated && (
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4" />
                  <span className="text-sm">
                    {locale === 'tr' ? 'Güncelleme:' : 'Updated:'}{' '}
                    <time dateTime={metadata.lastModified}>{formattedUpdated}</time>
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{readingTime}</span>
              </div>
            </div>

            {/* Description */}
            {description && (
              <p className="text-lg md:text-xl text-muted-foreground/90 leading-relaxed mb-12">
                {description}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <BlogPreviewTemplate content={articleContent} headings={headings} slug={metadata.slug} locale={locale} />

      {/* Academic & Methodological E-E-A-T Strip */}
      <EditorialTrustStrip locale={locale} lastModified={metadata.lastModified || metadata.date} />

      {/* Premium CTA Section */}
      <CTASection locale={locale} />
    </div>
  );
}

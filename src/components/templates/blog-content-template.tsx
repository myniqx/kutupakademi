import { BlogPreviewTemplate } from '@/components/blog/blog-preview-template';
import { BlogGrid } from '@/components/blog/blog-grid';
import { CTASection } from '@/components/sections/cta-section';
import { BlogSummary } from '@/components/blog/blog-summary';
import Image from 'next/image';
import { Clock, Calendar, User, RefreshCw } from 'lucide-react';
import { EditorialTrustStrip } from '@/components/seo/editorial-trust-strip';
import { ContentMetaData } from './types';
import type { BlogCardData } from '@/components/blog/blog-card';
import { getTranslations } from 'next-intl/server';
import { SummaryButton } from './provider/summary-button';
import { SummaryProvider } from './provider/summary-provider';

type BlogContentTemplateProps = {
  metadata: ContentMetaData;
  content: string;
  summary: string | null;
  locale: 'tr' | 'en';
  author?: string | null;
  relatedBlogs?: BlogCardData[];
  preview?: boolean;
};


function getCoverImagePath(metadata: ContentMetaData): string {
  // If cover is a full URL (starts with http/https), use it directly
  if (metadata.cover && (metadata.cover.startsWith('http://') || metadata.cover.startsWith('https://'))) {
    return metadata.cover;
  }

  // If cover is a relative path, prepend with /blogs/{slug}/
  const slug = metadata?.slug;
  if (metadata.cover && slug) {
    return `/blogs/${slug}/${metadata.cover}`;
  }

  return '/blogs/blog-cover.webp';
}

export async function BlogContentTemplate({
  metadata,
  content,
  locale,
  author,
  preview = false,
  summary,
  relatedBlogs = [],
}: BlogContentTemplateProps) {
  const t = await getTranslations('blog');
  const coverImage = getCoverImagePath(metadata);
  const readingTime = metadata.readingTime;
  const title = metadata[locale]?.title || (locale === 'tr' ? 'Blog' : 'Blog');
  const description = metadata[locale]?.description || '';
  const authorName = author || 'KutupAkademi';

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

  const relatedPostsTitle = locale === 'tr' ? 'İlgili Blog Yazıları' : 'Related Posts';
  const authorLabel = locale === 'tr' ? 'Yazar:' : 'Author:';

  return (
    <div className="min-h-screen bg-background">
      {/* Cover Image Section */}
      <section className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={coverImage}
          alt={metadata.coverAlt || title}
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
          <SummaryProvider>
            <div className="max-w-4xl mx-auto">
              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-foreground leading-tight">
                {title}
              </h1>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center justify-between gap-4 md:gap-6 text-muted-foreground mb-8">
                <div className="flex flex-wrap items-center gap-4 md:gap-6">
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
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span className="text-sm">{authorLabel} {authorName}</span>
                  </div>
                </div>

                {summary && <SummaryButton label={t('summarize')} />}
              </div>

              {/* Description */}
              {description && (
                <p className="text-lg md:text-xl text-muted-foreground/90 leading-relaxed mb-12">
                  {description}
                </p>
              )}

              {/* Summary Button */}
              {summary && (
                <div className="ml-auto">
                  <BlogSummary summary={summary} />
                </div>
              )}
            </div>
          </SummaryProvider>
        </div>
      </section>

      {/* Content Section */}
      <BlogPreviewTemplate content={content} headings={metadata.headings} slug={metadata.slug} locale={locale} />

      {/* Academic & Methodological E-E-A-T Strip */}
      <EditorialTrustStrip locale={locale} lastModified={metadata.lastModified || metadata.date} />

      {/* Premium CTA Section */}
      {!preview && <>
        <CTASection locale={locale} />

        {/* Related Blog Posts */}
        {relatedBlogs.length > 0 && (
          <section className="py-16 md:py-24 bg-muted/30">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                {relatedPostsTitle}
              </h2>
              <BlogGrid blogs={relatedBlogs} locale={locale} max={3} />
            </div>
          </section>
        )}
      </>
      }
    </div>
  );
}

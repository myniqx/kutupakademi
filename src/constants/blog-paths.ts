/**
 * Blog posts whose primary (canonical) address is the top-level path
 * `/<slug>` instead of `/blog/<slug>`.
 *
 * Google indexes the top-level address of these posts, so canonical tags,
 * the sitemap and internal links use it, and `/blog/<slug>` redirects there
 * (see redirect-map.ts). The page itself is served by the
 * `(hizmetler)/[service]` route.
 */
export const ROOT_LEVEL_BLOG_SLUGS: readonly string[] = ['spss-analizi-yaptirma'];

/**
 * Locale-neutral path of a blog post, e.g. `/blog/my-post` or `/spss-analizi-yaptirma`.
 * Pass it to the next-intl `Link`, which adds the `/en` prefix itself.
 */
export function getBlogPostPath(slug: string): string {
  return ROOT_LEVEL_BLOG_SLUGS.includes(slug) ? `/${slug}` : `/blog/${slug}`;
}

/** Path of a blog post including the `/en` prefix for English. */
export function getLocalizedBlogPostPath(slug: string, locale: 'tr' | 'en'): string {
  const path = getBlogPostPath(slug);
  return locale === 'en' ? `/en${path}` : path;
}

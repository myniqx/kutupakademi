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
 * Blog posts whose English version uses an English slug.
 *
 * Key: the Turkish slug (the `slug` column in the database).
 * Value: the English slug used in `/en/blog/<english-slug>`.
 *
 * Posts not listed here keep the Turkish slug in their English address
 * (`/en/blog/<turkish-slug>`), as before.
 *
 * For a listed post the English version is served only at
 * `/en/blog/<english-slug>`; `/en/blog/<turkish-slug>` returns 404, and so
 * does `/blog/<english-slug>`.
 *
 * Only add posts that have never been published. Adding a live post here
 * would change its English address and would need a 301 redirect from the
 * old address (redirect-map.ts).
 */
export const ENGLISH_BLOG_SLUGS: ReadonlyMap<string, string> = new Map([
  ['gecerlik-ve-guvenirlik-analizi', 'validity-and-reliability-analysis'],
  ['cronbach-alfa', 'cronbachs-alpha'],
  ['acimlayici-faktor-analizi', 'exploratory-factor-analysis'],
  ['dogrulayici-faktor-analizi', 'confirmatory-factor-analysis'],
]);

/** English slug → Turkish slug, the reverse of ENGLISH_BLOG_SLUGS. */
const TURKISH_SLUG_BY_ENGLISH_SLUG: ReadonlyMap<string, string> = new Map(
  [...ENGLISH_BLOG_SLUGS].map(([turkishSlug, englishSlug]) => [englishSlug, turkishSlug]),
);

/** Slug used in the address of a post for the given locale. */
export function getBlogUrlSlug(slug: string, locale: 'tr' | 'en'): string {
  return locale === 'en' ? ENGLISH_BLOG_SLUGS.get(slug) ?? slug : slug;
}

/**
 * Turns the slug in a `/blog/<slug>` or `/en/blog/<slug>` address into the
 * database slug. Returns `null` when the address must return 404: the Turkish
 * slug of a post with an English slug under `/en/blog`, or an English slug
 * under `/blog`.
 */
export function resolveBlogUrlSlug(urlSlug: string, locale: 'tr' | 'en'): string | null {
  if (locale === 'en') {
    const turkishSlug = TURKISH_SLUG_BY_ENGLISH_SLUG.get(urlSlug);
    if (turkishSlug) return turkishSlug;
    return ENGLISH_BLOG_SLUGS.has(urlSlug) ? null : urlSlug;
  }
  return TURKISH_SLUG_BY_ENGLISH_SLUG.has(urlSlug) ? null : urlSlug;
}

/**
 * Locale-neutral path of a blog post, e.g. `/blog/my-post` or `/spss-analizi-yaptirma`.
 * Pass it to the next-intl `Link`, which adds the `/en` prefix itself.
 * For English, posts listed in ENGLISH_BLOG_SLUGS get their English slug.
 */
export function getBlogPostPath(slug: string, locale: 'tr' | 'en' = 'tr'): string {
  return ROOT_LEVEL_BLOG_SLUGS.includes(slug)
    ? `/${slug}`
    : `/blog/${getBlogUrlSlug(slug, locale)}`;
}

/** Path of a blog post including the `/en` prefix for English. */
export function getLocalizedBlogPostPath(slug: string, locale: 'tr' | 'en'): string {
  const path = getBlogPostPath(slug, locale);
  return locale === 'en' ? `/en${path}` : path;
}

/**
 * For the language switcher: turns a locale-neutral blog post path
 * (`/blog/<slug>`, as returned by the next-intl `usePathname`) into the path
 * of the same post in the target locale. Other paths are returned unchanged.
 */
export function getBlogPathInLocale(pathname: string, targetLocale: 'tr' | 'en'): string {
  const match = /^\/blog\/([^/]+)$/.exec(pathname);
  if (!match) return pathname;
  const urlSlug = match[1];
  const slug = TURKISH_SLUG_BY_ENGLISH_SLUG.get(urlSlug) ?? urlSlug;
  return `/blog/${getBlogUrlSlug(slug, targetLocale)}`;
}

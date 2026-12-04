/**
 * Display name for blog post authors.
 *
 * Blog rows in the database store technical placeholder values in the
 * `author` column (for example "seo" or "kutupakademi"). These values are
 * shown to visitors and written to structured data, so they are replaced
 * with the team name here. The database itself is not changed. A real
 * author name stored in the database is shown as is.
 */
const PLACEHOLDER_AUTHORS = new Set(['', 'seo', 'admin', 'kutupakademi', 'kutup akademi'])

export const BLOG_TEAM_AUTHOR = {
  tr: 'Kutup Akademi Uzman Ekibi',
  en: 'Kutup Akademi Expert Team',
} as const

export function getBlogAuthorName(author: string | null | undefined, locale: string): string {
  const normalized = (author ?? '').trim()
  if (PLACEHOLDER_AUTHORS.has(normalized.toLocaleLowerCase('en-US'))) {
    return locale === 'en' ? BLOG_TEAM_AUTHOR.en : BLOG_TEAM_AUTHOR.tr
  }
  return normalized
}

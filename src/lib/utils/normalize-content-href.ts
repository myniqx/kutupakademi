import { EXTERNAL_REDIRECTS, INTERNAL_REDIRECTS } from '@/constants/redirect-map'
import { ROUTES, type RouteItem } from '@/constants/routes'
import { ENGLISH_BLOG_SLUGS, ROOT_LEVEL_BLOG_SLUGS, getBlogUrlSlug } from '@/constants/blog-paths'

/**
 * Normalizes links inside blog and service content (rendered through the MDX
 * `a` component) so they point straight at the final page instead of passing
 * through one or more redirects.
 *
 * Content lives in the database, so this runs at render time and the stored
 * markdown is left untouched.
 */

const SITE_HOSTS = new Set(['kutupakademi.com', 'www.kutupakademi.com'])

/** Links written without a scheme, e.g. `instagram.com/kutupakademi`. */
const SCHEMELESS_EXTERNAL = /^(?:www\.)?(instagram\.com|linkedin\.com|x\.com|twitter\.com|youtube\.com)\//i

/**
 * Old pages with no equivalent on the current site. Links to them are shown as
 * plain text instead of a link to a 404 page.
 */
const UNLINKED_PATHS = new Set(['/high-school-assignment-help'])

const REDIRECTS = new Map<string, string>([...INTERNAL_REDIRECTS, ...EXTERNAL_REDIRECTS])

export type ContentLocale = 'tr' | 'en'

function collectRoutes(items: RouteItem[]): string[] {
  return items.flatMap((item) => [
    ...(item.href ? [item.href] : []),
    ...(item.children ? collectRoutes(item.children) : []),
  ])
}

/**
 * Turkish paths that have an English version at `/en<path>`: every page in the
 * menu, posts served at the top level, the blog list and the legal pages.
 * Blog posts (`/blog/<slug>`) are handled separately; every published post has
 * an English version.
 */
const PATHS_WITH_ENGLISH_VERSION = new Set([
  ...collectRoutes(ROUTES),
  ...ROOT_LEVEL_BLOG_SLUGS.map((slug) => `/${slug}`),
  '/blog',
  '/gizlilik-politikasi',
  '/kullanim-kosullari',
])

/**
 * On English pages, points a link to a Turkish page at its English version.
 * English content in the database often links to the Turkish address, which
 * sends English readers to a Turkish page. Unknown paths are left unchanged.
 */
function toEnglishPath(path: string): string {
  if (path === '/en' || path.startsWith('/en/')) return toEnglishBlogSlug(path)
  if (path === '/') return '/en'
  if (/^\/blog\/[^/]+$/.test(path)) {
    return resolveRedirects(toEnglishBlogSlug(`/en${path}`))
  }
  if (PATHS_WITH_ENGLISH_VERSION.has(path)) {
    return resolveRedirects(`/en${path}`)
  }
  return path
}

/**
 * `/en/blog/<turkish-slug>` → `/en/blog/<english-slug>` for posts listed in
 * ENGLISH_BLOG_SLUGS. Other paths are returned unchanged.
 */
function toEnglishBlogSlug(path: string): string {
  const match = /^\/en\/blog\/([^/]+)$/.exec(path)
  if (!match || !ENGLISH_BLOG_SLUGS.has(match[1])) return path
  return `/en/blog/${getBlogUrlSlug(match[1], 'en')}`
}

export type NormalizedHref =
  | { kind: 'link'; href: string | undefined }
  | { kind: 'text' }

function stripTrailingSlash(path: string): string {
  return path.length > 1 && path.endsWith('/') ? path.replace(/\/+$/, '') : path
}

function splitPath(value: string): { path: string; suffix: string } {
  const index = value.search(/[?#]/)
  return index === -1
    ? { path: value, suffix: '' }
    : { path: value.slice(0, index), suffix: value.slice(index) }
}

/** Follows the redirect list to the final destination (the list has no chains, but stay safe). */
function resolveRedirects(path: string): string {
  let current = path
  for (let i = 0; i < 3; i++) {
    const next = REDIRECTS.get(current)
    if (!next) break
    current = next
    if (!current.startsWith('/')) break
  }
  return current
}

export function normalizeContentHref(
  href: string | undefined,
  locale: ContentLocale = 'tr',
): NormalizedHref {
  if (!href) return { kind: 'link', href }

  const raw = href.trim()

  // Anchors, e-mail, phone and other schemes are left alone.
  if (raw.startsWith('#') || /^(mailto|tel|sms|javascript):/i.test(raw)) {
    return { kind: 'link', href }
  }

  let value = raw
  if (SCHEMELESS_EXTERNAL.test(value)) {
    value = `https://${value.replace(/^www\./i, '').replace(/^instagram\.com/i, 'www.instagram.com')}`
    return { kind: 'link', href: value }
  }

  if (/^(https?:)?\/\//i.test(value)) {
    let url: URL
    try {
      url = new URL(value.startsWith('//') ? `https:${value}` : value)
    } catch {
      return { kind: 'link', href }
    }
    if (!SITE_HOSTS.has(url.hostname.toLowerCase())) {
      return { kind: 'link', href }
    }
    value = `${url.pathname || '/'}${url.search}${url.hash}`
  }

  // Only site-relative paths are normalized from here on.
  if (!value.startsWith('/')) return { kind: 'link', href }

  const { path, suffix } = splitPath(value)
  const cleanPath = stripTrailingSlash(path)

  if (UNLINKED_PATHS.has(cleanPath)) return { kind: 'text' }

  const destination = resolveRedirects(cleanPath)
  if (!destination.startsWith('/')) {
    // External destination (e.g. Instagram): keep only the query string.
    const query = suffix.startsWith('?') ? suffix.split('#')[0] : ''
    return { kind: 'link', href: `${destination}${query}` }
  }

  const finalPath = locale === 'en' ? toEnglishPath(destination) : destination
  return { kind: 'link', href: `${finalPath}${suffix}` }
}

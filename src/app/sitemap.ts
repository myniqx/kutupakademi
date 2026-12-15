import { MetadataRoute } from 'next';
import { ROUTES, RouteItem } from '@/constants/routes';
import { db } from '@/db';
import { blogs } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getGuidanceBlogRevision } from '@/constants/guidance-blog-revisions';
import { measurementGuideRevisions } from '@/constants/measurement-guide-revisions';
import { getBlogContentRevision } from '@/constants/blog-content-revisions';
import { SITE_CONFIG } from '@/constants/site';
import { getLocalizedBlogPostPath } from '@/constants/blog-paths';
import { getRouteLastModified } from '@/constants/page-last-modified';

function getAllRoutes(items: RouteItem[]): string[] {
  const routes: string[] = [];

  for (const item of items) {
    // Grouping-only entries have no page of their own; skip them.
    if (item.href) {
      routes.push(item.href);
    }

    if (item.children) {
      routes.push(...getAllRoutes(item.children));
    }
  }

  return routes;
}

// The English home page lives at /en (no trailing slash); /en/ redirects.
function englishPath(route: string): string {
  return route === '/' ? '/en' : `/en${route}`;
}

export const revalidate = 86400

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url;

  const routes = getAllRoutes(ROUTES);
  const dbPublishedBlogs = await db
    .select({ slug: blogs.slug, createdAt: blogs.createdAt, updatedAt: blogs.updatedAt })
    .from(blogs)
    .where(eq(blogs.published, true));

  const dbSlugSet = new Set(dbPublishedBlogs.map((post) => post.slug));
  const codeOnlyGuides = measurementGuideRevisions
    .filter((rev) => !dbSlugSet.has(rev.slug))
    .map((rev) => {
      const dt = new Date(rev.lastModified);
      return { slug: rev.slug, createdAt: dt, updatedAt: dt };
    });
  const publishedBlogs = [...dbPublishedBlogs, ...codeOnlyGuides];

  const blogDates = {
    created: publishedBlogs.reduce<Date | undefined>(
      (max, post) => (!max || post.createdAt > max ? post.createdAt : max),
      undefined,
    ),
    updated: publishedBlogs.reduce<Date | undefined>(
      (max, post) => (!max || post.updatedAt > max ? post.updatedAt : max),
      undefined,
    ),
  };

    const excludedServiceRoutes = new Set([
    '/spss-danismanlik',
    '/nitel-veri-analizi',
  ]);

  const turkishUrls = routes
    .filter((route) => !excludedServiceRoutes.has(route))
    .map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: getRouteLastModified(route, blogDates),
    changeFrequency: 'weekly' as const,
    priority: route === '/' ? 1 : 0.8,
    alternates: {
      languages: {
        tr: `${baseUrl}${route}`,
        en: `${baseUrl}${englishPath(route)}`,
      },
    },
  }));

  const englishUrls = routes
  .filter((route) => !excludedServiceRoutes.has(route))
  .map((route) => ({
    url: `${baseUrl}${englishPath(route)}`,
    lastModified: getRouteLastModified(route, blogDates),
    changeFrequency: 'weekly' as const,
    priority: route === '/' ? 1 : 0.8,
    alternates: {
      languages: {
        tr: `${baseUrl}${route}`,
        en: `${baseUrl}${englishPath(route)}`,
      },
    },
  }));

  const blogUrls = publishedBlogs
    .flatMap((post) => {
      const revision = getGuidanceBlogRevision(post.slug);
      const contentRevision = getBlogContentRevision(post.slug);
      const lastModified = revision
        ? new Date(revision.lastModified)
        : contentRevision
          ? new Date(contentRevision.lastModified)
          : post.updatedAt;
      const trUrl = `${baseUrl}${getLocalizedBlogPostPath(post.slug, 'tr')}`;
      const enUrl = `${baseUrl}${getLocalizedBlogPostPath(post.slug, 'en')}`;

      return [
        {
          url: trUrl,
          lastModified,
          changeFrequency: 'monthly' as const,
          priority: 0.6,
          alternates: {
            languages: {
              tr: trUrl,
              en: enUrl,
            },
          },
        },
        {
          url: enUrl,
          lastModified,
          changeFrequency: 'monthly' as const,
          priority: 0.6,
          alternates: {
            languages: {
              tr: trUrl,
              en: enUrl,
            },
          },
        },
      ];
    });

  return [...turkishUrls, ...englishUrls, ...blogUrls];
}

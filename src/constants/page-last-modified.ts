import akademikDanismanlik from '@/components/templates/data/akademik-danismanlik/metadata.json';
import gPowerIleOrneklemBuyukluguHesaplamaAnalizi from '@/components/templates/data/g-power-ile-orneklem-buyuklugu-hesaplama-analizi/metadata.json';
import maxqdaIleTematikAnalizHizmeti from '@/components/templates/data/maxqda-ile-tematik-analiz-hizmeti/metadata.json';
import metaAnalizYaptirma from '@/components/templates/data/meta-analiz-yaptirma/metadata.json';
import nitelVeriAnaliziYaptirma from '@/components/templates/data/nitel-veri-analizi-yaptirma/metadata.json';
import spssDanismanlikHizmeti from '@/components/templates/data/spss-danismanlik-hizmeti/metadata.json';
import spssEgitimiIleVeriAnalizi from '@/components/templates/data/spss-egitimi-ile-veri-analizi/metadata.json';
import spssIleOlcekGelistirmeVeUyarlamaHizmeti from '@/components/templates/data/spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti/metadata.json';
import spssOdeviYaptirma from '@/components/templates/data/spss-odevi-yaptirma/metadata.json';
import spssVeriAnaliziYaptirma2 from '@/components/templates/data/spss-veri-analizi-yaptirma-2/metadata.json';
import tezDanismanligi from '@/components/templates/data/tez-danismanligi/metadata.json';
import tezDuzenlemeHizmetleri from '@/components/templates/data/tez-duzenleme-hizmetleri/metadata.json';
import vosviewerIleBibliyometrikAnalizYaptirma from '@/components/templates/data/vosviewer-ile-bibliyometrik-analiz-yaptirma/metadata.json';
import yapisalEsitlikModellemesiAnalizi from '@/components/templates/data/yapisal-esitlik-modellemesi-analizi/metadata.json';

/**
 * Real last-modified dates for sitemap entries.
 *
 * The sitemap used `new Date()` for every non-blog route, so each deploy
 * stamped all of them with the build time. Google only trusts `lastmod`
 * when it is consistently accurate, so each route now reports the date its
 * main content last changed.
 */

/** Service pages: `lastModified` from each page's metadata.json. */
const SERVICE_PAGE_METADATA: ReadonlyArray<{ slug: string; lastModified: string }> = [
  akademikDanismanlik,
  gPowerIleOrneklemBuyukluguHesaplamaAnalizi,
  maxqdaIleTematikAnalizHizmeti,
  metaAnalizYaptirma,
  nitelVeriAnaliziYaptirma,
  spssDanismanlikHizmeti,
  spssEgitimiIleVeriAnalizi,
  spssIleOlcekGelistirmeVeUyarlamaHizmeti,
  spssOdeviYaptirma,
  spssVeriAnaliziYaptirma2,
  tezDanismanligi,
  tezDuzenlemeHizmetleri,
  vosviewerIleBibliyometrikAnalizYaptirma,
  yapisalEsitlikModellemesiAnalizi,
];

const SERVICE_LAST_MODIFIED: Record<string, string> = Object.fromEntries(
  SERVICE_PAGE_METADATA.map((page) => [`/${page.slug}`, page.lastModified]),
);

/**
 * Other pages: date of the last change to the page's main content, taken
 * from the git history. Update the date here when the page content changes.
 */
const STATIC_PAGE_LAST_MODIFIED: Record<string, string> = {
  '/': '2026-08-03T00:00:00+03:00', // f5b59d4: home page texts and sections
  '/hakkimizda': '2026-12-04T00:00:00+03:00', // d4b6b4d: team section
  '/fiyat-talebi': '2026-08-06T00:00:00+03:00', // a8d94c2: price request page
  '/iletisim': '2026-01-19T00:00:00+03:00', // 4449f1b: phone number
  '/blog': '2026-12-03T00:00:00+03:00', // 80bd09a, f805552: blog card titles and descriptions
};

export type LatestBlogDates = {
  /** Newest `createdAt` among published posts (a new post changes the lists). */
  created?: Date;
  /** Newest `updatedAt` among published posts (an edit can change a card). */
  updated?: Date;
};

function latest(...dates: Array<Date | undefined>): Date | undefined {
  const valid = dates.filter((date): date is Date => !!date && !Number.isNaN(date.getTime()));
  if (valid.length === 0) return undefined;
  return new Date(Math.max(...valid.map((date) => date.getTime())));
}

/**
 * Last-modified date for a non-blog route. Returns undefined when the date is
 * not known; the sitemap then omits `lastmod` instead of guessing.
 */
export function getRouteLastModified(route: string, blogDates: LatestBlogDates): Date | undefined {
  const service = SERVICE_LAST_MODIFIED[route];
  if (service) return new Date(service);

  const fixed = STATIC_PAGE_LAST_MODIFIED[route];
  const fixedDate = fixed ? new Date(fixed) : undefined;

  // The home page shows the newest posts; the blog page lists every post.
  if (route === '/') return latest(fixedDate, blogDates.created);
  if (route === '/blog') return latest(fixedDate, blogDates.updated);

  return fixedDate;
}

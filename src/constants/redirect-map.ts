/**
 * Single source of truth for permanent (308) redirects.
 *
 * Used by `next.config.ts` and kept free of imports and path aliases so the
 * Next.js config loader can read it directly.
 *
 * Rules for adding entries:
 * - The source must not be a live page (check the sitemap and the page routes).
 * - The destination must return 200 directly; never point at another source.
 * - Only redirect to a page with the same or a very close topic. Pages without
 *   an equivalent (old WordPress tags, categories, author pages) stay 404,
 *   because redirecting them to the home page or the blog index is treated as
 *   a soft 404 by Google.
 */
export const INTERNAL_REDIRECTS: ReadonlyArray<readonly [source: string, destination: string]> = [
  // Old WordPress URLs mapped before the November 2026 audit.
  ['/araci-degisken-analizi', '/blog/aracilik-etkisi-analizi-yaptirma'],
  ['/duzenleyici-degisken-analizi', '/blog/duzenleyici-degisken-analizi'],
  ['/hizmetlerimiz-spss-danismanlik-hizmeti', '/spss-danismanlik-hizmeti'],
  ['/spss-danismanlik-hizmetleri', '/spss-danismanlik-hizmeti'],
  ['/spss-egitimi', '/spss-egitimi-ile-veri-analizi'],
  ['/spss-veri-analizi-yaptirma-hizmeti', '/spss-veri-analizi-yaptirma-2'],
  ['/spss-ile-psikolojide-benlik-algisi-testi-veri-analizi', '/blog/spss-ile-psikolojide-benlik-algisi-testi-veri-analizi'],
  ['/spss-ile-saglik-psikolojisi-testleri-analizleri', '/blog/spss-ile-saglik-psikolojisi-testleri-analizleri'],
  ['/piyasa-arastirmasi-icin-spss-analizi', '/blog/piyasa-arastirmasi-icin-spss-analizi'],
  ['/spss-ile-duygularin-analizi', '/blog/spss-ile-duygularin-analizi'],
  ['/spss-ile-egitimde-ogrenme-duzeylerini-analiz-etme', '/blog/spss-ile-egitimde-ogrenme-duzeylerini-analiz-etme'],
  ['/spss-ile-firmanizin-verimlilik-analizleri', '/blog/spss-ile-firmanizin-verimlilik-analizleri'],
  ['/spss-ile-isletmeniz-uzerine-analizler', '/blog/spss-ile-isletmeniz-uzerine-analizler'],
  ['/spss-ile-rakip-firma-analizleri', '/blog/spss-ile-rakip-firma-analizleri'],
  ['/spss-ile-stres-ve-basa-cikma-stratejileri-analizi', '/blog/spss-ile-stres-ve-basa-cikma-stratejileri-analizi'],
  ['/spss-odevi-yapanlar', '/blog/spss-odevi-yapanlar'],
  ['/tuketici-arastirmalari-icin-spss-analizi', '/blog/tuketici-arastirmalari-icin-spss-analizi'],
  ['/yapisal-esitlik-modellemesi', '/yapisal-esitlik-modellemesi-analizi'],
  ['/yuksek-lisans-odev-yaptirma', '/blog/yuksek-lisans-odev-yaptirma'],

  // SPSS pages: keep the address Google already uses as the primary one.
  // "SPSS Analizi Yaptırma" lives at the top level (see ROOT_LEVEL_BLOG_SLUGS
  // in blog-paths.ts); "SPSS Analiz Ücretleri" lives under /blog.
  ['/blog/spss-analizi-yaptirma', '/spss-analizi-yaptirma'],
  ['/en/blog/spss-analizi-yaptirma', '/en/spss-analizi-yaptirma'],
  ['/spss-analiz-ucretleri', '/blog/spss-analiz-ucretleri'],
  ['/en/spss-analiz-ucretleri', '/en/blog/spss-analiz-ucretleri'],

  // Old WordPress URLs (404 since the migration) whose post now lives under /blog.
  ['/yapay-zeka-ile-odev-yaptirma', '/blog/yapay-zeka-ile-odev-yaptirma'],
  ['/ingilizce-odev-yaptirma', '/blog/ingilizce-odev-yaptirma'],
  ['/aracilik-etkisi-analizi-yaptirma', '/blog/aracilik-etkisi-analizi-yaptirma'],
  ['/ingilizce-tez-yazma', '/blog/ingilizce-tez-yazma'],
  ['/spss-process-makro-odev', '/blog/spss-process-makro-odev'],
  ['/intihal-dusurme', '/blog/intihal-dusurme'],
  ['/seminer-odevi-yaptirma', '/blog/seminer-odevi-yaptirma'],
  ['/biyoistatistik-odevi-yapma', '/blog/biyoistatistik-odevi-yapma'],
  ['/spss-anket-verisi-analizi', '/blog/spss-anket-verisi-analizi'],
  ['/tez-sunumu-hazirlama', '/blog/tez-sunumu-hazirlama'],
  ['/yapay-zeka-bypass', '/blog/yapay-zeka-bypass'],
  ['/ortopedi-arastirmalarinda-spss-analizi-yaptirmak', '/blog/ortopedi-arastirmalarinda-spss-analizi-yaptirmak'],
  ['/spss-ile-sosyal-beceriler-ve-etkilesim-analizi', '/blog/spss-ile-sosyal-beceriler-ve-etkilesim-analizi'],
  ['/spss-ile-zeka-ve-yetenek-testleri-arastirmalarinda-veri-analizi-nasil-yapilir', '/blog/spss-ile-zeka-ve-yetenek-testleri-arastirmalarinda-veri-analizi-nasil-yapilir'],
  ['/spss-ile-kaygi-duzeyi-analizi', '/blog/spss-ile-kaygi-duzeyi-analizi'],
  ['/spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir', '/blog/spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir'],

  // Old WordPress URLs with a close current equivalent.
  ['/g-power-ile-orneklem-buyuklugu-hesaplama', '/g-power-ile-orneklem-buyuklugu-hesaplama-analizi'],
  ['/nitel-veri-analizi', '/nitel-veri-analizi-yaptirma'],
  ['/olcek-gelistirme-ve-uyarlama', '/spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti'],
  ['/spss-ile-kaygi-analizi', '/blog/spss-ile-kaygi-duzeyi-analizi'],

  // Targets of broken links found inside blog content.
  ['/contact', '/en/iletisim'],
  ['/en/spss-consulting-service', '/en/spss-danismanlik-hizmeti'],
  ['/spss-assignment-experts', '/en/spss-odevi-yaptirma'],
  ['/spss-with-health-psychology-test-data-analysis', '/en/blog/spss-ile-saglik-psikolojisi-testleri-analizleri'],

  // Targets of broken links on external sites (backlinks).
  // bolgegazetesi.com links "SPSS tez analizi" and "SPSS analizi yapan yerler" here.
  ['/spss-analizi-yaptirma-hizmeti', '/spss-analizi-yaptirma'],
];

/** Relative Instagram links in blog content resolve under /blog; send them to Instagram. */
export const EXTERNAL_REDIRECTS: ReadonlyArray<readonly [source: string, destination: string]> = [
  ['/blog/instagram.com/kutupakademi', 'https://www.instagram.com/kutupakademi'],
  ['/en/blog/instagram.com/kutupakademi', 'https://www.instagram.com/kutupakademi'],
];

export const PERMANENT_REDIRECTS = [...INTERNAL_REDIRECTS, ...EXTERNAL_REDIRECTS];

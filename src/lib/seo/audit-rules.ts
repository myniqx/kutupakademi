/**
 * Kutup Akademi 100-point unified SEO, SERP, E-E-A-T, GEO/AEO, Visual & CRO rules.
 * Calibrated against Rank Math (analyzer.js, class-get-seo-scores, class-fix-hint-map),
 * Yoast distribution/readability rules, and Kutup Akademi permanent editorial standards.
 */

export type AuditLocale = 'tr' | 'en';
export type AuditPageType = 'service' | 'blog';
export type CheckStatus = 'pass' | 'warn' | 'fail';

export interface AuditRuleCategory {
  id:
    | 'meta-serp'
    | 'technical-schema'
    | 'eeat-geo'
    | 'keyword-yoast'
    | 'internal-links'
    | 'visual-webp'
    | 'cro-ethics';
  label: { tr: string; en: string };
  maxScore: number;
}

export const AUDIT_CATEGORIES: readonly AuditRuleCategory[] = [
  {
    id: 'meta-serp',
    label: { tr: 'Meta, Başlık & SERP Snippet', en: 'Meta, Title & SERP Snippet' },
    maxScore: 15,
  },
  {
    id: 'technical-schema',
    label: { tr: 'Teknik SEO, Dil & Rich Snippets', en: 'Technical SEO, Locale & Schema' },
    maxScore: 15,
  },
  {
    id: 'eeat-geo',
    label: { tr: 'E-E-A-T, İçerik & GEO/AEO', en: 'E-E-A-T, Content & GEO/AEO' },
    maxScore: 25,
  },
  {
    id: 'keyword-yoast',
    label: { tr: 'Odak Kelime, Rank Math & Yoast', en: 'Focus Keyword, Rank Math & Yoast' },
    maxScore: 15,
  },
  {
    id: 'internal-links',
    label: { tr: 'İç Bağlantı & Konu Kümesi', en: 'Internal Links & Topical Cluster' },
    maxScore: 10,
  },
  {
    id: 'visual-webp',
    label: { tr: 'Görsel & WebP Standartları', en: 'Visual & WebP Standards' },
    maxScore: 10,
  },
  {
    id: 'cro-ethics',
    label: { tr: 'CRO & Akademik Etik', en: 'CRO & Academic Ethics' },
    maxScore: 10,
  },
] as const;

export const SCORE_THRESHOLDS = {
  green: 90,
  yellow: 75,
} as const;

export const LENGTH_LIMITS = {
  titleMinChars: 30,
  titleMaxChars: 60,
  titleMaxPx: 580,
  descMinChars: 120,
  descMaxChars: 160,
  descMaxPx: 920,
  minWordsService: 700,
  minWordsBlog: 900,
  maxWordsBetweenHeadings: 320,
  geoIntroMinWords: 35,
  geoIntroMaxWords: 75,
  maxParagraphWords: 130,
  keywordDensityMin: 0.8,
  keywordDensityMax: 1.5,
  keywordDensityPenaltyAbove: 2.0,
  maxImageKb: 220,
  minClosingWords: 60,
} as const;

export const WHATSAPP_URL = 'https://wa.me/905078334417';

export const FORBIDDEN_GUARANTEE_PATTERNS: ReadonlyArray<{ pattern: RegExp; label: string }> = [
  { pattern: /hoca\s+onay\s+garantisi/i, label: 'hoca onay garantisi' },
  { pattern: /sıfır\s+hata/i, label: 'sıfır hata' },
  { pattern: /yayın\s+garantisi|publication\s+guarantee/i, label: 'yayın garantisi' },
  { pattern: /%\s*100\s+kabul|100%\s+acceptance|100%\s+guarantee/i, label: '%100 kabul/garanti' },
  { pattern: /türkiye['’]?de\s+lider|en\s+iyi\s+firma/i, label: "Türkiye'de lider / en iyi firma" },
  { pattern: /kesin\s+onay|guaranteed\s+approval/i, label: 'kesin onay garantisi' },
];

export const TERMINOLOGY_ERROR_PATTERNS: ReadonlyArray<{ pattern: RegExp; label: string }> = [
  { pattern: /gizli\s+yapı/i, label: '"gizli yapı" yerine "gizil yapı" kullanılmalı' },
  { pattern: /\bprocces\b/i, label: '"procces" yazım hatası ("PROCESS" olmalı)' },
  { pattern: /≥\s*0[.,]90\s+olmalı|≤\s*0[.,]08\s+olmalı/i, label: 'Uyum indekslerinde kesin "olmalı" yerine yol gösterici dil kullanılmalı' },
];

export const TR_POWER_WORDS: readonly string[] = [
  'rehber',
  'adım adım',
  'kapsamlı',
  'ücretsiz',
  'uzman',
  'doğru',
  'pratik',
  'hızlı',
  'güvenilir',
  'güncel',
  'eksiksiz',
  'örnek',
  'nedir',
  'nasıl',
  'karşılaştırma',
  'profesyonel',
] as const;

/** Default focus + secondary (LSI) keywords for existing Kutup Akademi slugs. */
export const DEFAULT_PAGE_KEYWORDS: Record<
  string,
  { tr: { focus: string; secondary: string[] }; en: { focus: string; secondary: string[] } }
> = {
  'yapisal-esitlik-modellemesi-analizi': {
    tr: {
      focus: 'yapısal eşitlik modellemesi',
      secondary: ['SEM', 'gizil değişken', 'ölçüm modeli', 'yapısal model', 'uyum indeksleri', 'AMOS', 'DFA'],
    },
    en: {
      focus: 'structural equation modeling',
      secondary: ['SEM', 'latent variables', 'measurement model', 'structural model', 'fit indices', 'AMOS', 'CFA'],
    },
  },
  'spss-process-makro-odev': {
    tr: {
      focus: 'PROCESS makro',
      secondary: ['aracılık', 'düzenleyici', 'Model 4', 'Model 1', 'bootstrap', 'YEM', 'SPSS'],
    },
    en: {
      focus: 'PROCESS macro',
      secondary: ['mediation', 'moderation', 'Model 4', 'Model 1', 'bootstrap', 'SEM', 'SPSS'],
    },
  },
  'aracilik-etkisi-analizi-yaptirma': {
    tr: {
      focus: 'aracılık etkisi analizi',
      secondary: ['aracı değişken', 'dolaylı etki', 'bootstrap', 'PROCESS', 'YEM', 'AMOS'],
    },
    en: {
      focus: 'mediation analysis',
      secondary: ['mediator', 'indirect effect', 'bootstrap', 'PROCESS', 'SEM', 'AMOS'],
    },
  },
  'duzenleyici-degisken-analizi': {
    tr: {
      focus: 'düzenleyici değişken analizi',
      secondary: ['moderasyon', 'etkileşim', 'Johnson-Neyman', 'basit eğimler', 'PROCESS', 'merkezleme'],
    },
    en: {
      focus: 'moderator variable analysis',
      secondary: ['moderation', 'interaction', 'Johnson-Neyman', 'simple slopes', 'PROCESS', 'centering'],
    },
  },
  'vosviewer-ile-bibliyometrik-analiz-yaptirma': {
    tr: {
      focus: 'bibliyometrik analiz',
      secondary: ['VOSviewer', 'atıf analizi', 'ortak atıf', 'anahtar kelime', 'ortak yazarlık'],
    },
    en: {
      focus: 'bibliometric analysis',
      secondary: ['VOSviewer', 'citation analysis', 'co-citation', 'co-occurrence', 'co-authorship'],
    },
  },
  'maxqda-ile-tematik-analiz-hizmeti': {
    tr: {
      focus: 'tematik analiz',
      secondary: ['MAXQDA', 'nitel veri', 'kodlama', 'Braun ve Clarke', 'Attride-Stirling'],
    },
    en: {
      focus: 'thematic analysis',
      secondary: ['MAXQDA', 'qualitative data', 'coding', 'Braun and Clarke', 'Attride-Stirling'],
    },
  },
  'nitel-veri-analizi-yaptirma': {
    tr: {
      focus: 'nitel veri analizi',
      secondary: ['tematik analiz', 'içerik analizi', 'kodlama', 'MAXQDA', 'COREQ', 'SRQR'],
    },
    en: {
      focus: 'qualitative data analysis',
      secondary: ['thematic analysis', 'content analysis', 'coding', 'MAXQDA', 'COREQ', 'SRQR'],
    },
  },
  'gecerlik-ve-guvenirlik-analizi': {
    tr: {
      focus: 'geçerlik ve güvenirlik analizi',
      secondary: ['Cronbach alfa', 'McDonald omega', 'kapsam geçerliği', 'yapı geçerliği', 'SPSS'],
    },
    en: {
      focus: 'validity and reliability analysis',
      secondary: ["Cronbach's alpha", "McDonald's omega", 'content validity', 'construct validity', 'SPSS'],
    },
  },
  'cronbach-alfa': {
    tr: {
      focus: 'Cronbach alfa',
      secondary: ['güvenirlik', 'iç tutarlılık', 'SPSS', 'madde-toplam', 'McDonald omega'],
    },
    en: {
      focus: "Cronbach's alpha",
      secondary: ['reliability', 'internal consistency', 'SPSS', 'item-total', "McDonald's omega"],
    },
  },
  'acimlayici-faktor-analizi': {
    tr: {
      focus: 'açımlayıcı faktör analizi',
      secondary: ['AFA', 'KMO', 'Bartlett', 'faktör yükü', 'döndürme', 'SPSS'],
    },
    en: {
      focus: 'exploratory factor analysis',
      secondary: ['EFA', 'KMO', 'Bartlett', 'factor loading', 'rotation', 'SPSS'],
    },
  },
  'g-power-ile-orneklem-buyuklugu-hesaplama-analizi': {
    tr: {
      focus: 'G*Power örneklem büyüklüğü hesaplama',
      secondary: ['güç analizi', 'a priori', 'etki büyüklüğü', 'Cohen d', 'kayıp payı', 'etik kurul', 'APA 7'],
    },
    en: {
      focus: 'G*Power sample size calculation',
      secondary: ['power analysis', 'a priori', 'effect size', 'Cohen d', 'attrition', 'IRB', 'APA 7'],
    },
  },
  'meta-analiz-yaptirma': {
    tr: {
      focus: 'meta-analiz',
      secondary: ['etki büyüklüğü', 'forest plot', 'funnel plot', 'heterojenlik', 'PRISMA', 'rastgele etkiler'],
    },
    en: {
      focus: 'meta-analysis',
      secondary: ['effect size', 'forest plot', 'funnel plot', 'heterogeneity', 'PRISMA', 'random-effects'],
    },
  },
  'spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti': {
    tr: {
      focus: 'ölçek geliştirme ve uyarlama',
      secondary: ['kapsam geçerliği', 'AFA', 'DFA', 'Cronbach alfa', 'SPSS', 'geri çeviri'],
    },
    en: {
      focus: 'scale development and adaptation',
      secondary: ['content validity', 'EFA', 'CFA', "Cronbach's alpha", 'SPSS', 'back translation'],
    },
  },
  'spss-veri-analizi-yaptirma-2': {
    tr: {
      focus: 'SPSS veri analizi',
      secondary: ['veri temizleme', 'varsayım kontrolü', 'parametrik', 'hipotez testi', 'APA 7', 'tez'],
    },
    en: {
      focus: 'SPSS data analysis',
      secondary: ['data cleaning', 'assumption checks', 'parametric', 'hypothesis testing', 'APA 7', 'thesis'],
    },
  },
  'spss-analiz-ucretleri': {
    tr: {
      focus: 'SPSS analiz ücretleri',
      secondary: ['SPSS fiyat', 'SPSS danışmanlık fiyatları', 'teslim süresi', 'APA 7', 'tez analizi', 'makale analizi'],
    },
    en: {
      focus: 'SPSS analysis pricing',
      secondary: ['SPSS consulting fees', 'turnaround time', 'APA 7', 'thesis analysis', 'multivariate', 'quote'],
    },
  },
  'spss-analizi-yaptirma': {
    tr: {
      focus: 'SPSS analizi yaptırma',
      secondary: ['SPSS danışmanlık', 'tez veri analizi', 'varsayım kontrolü', 'raporlama', 'SPSS ücretleri'],
    },
    en: {
      focus: 'SPSS analysis',
      secondary: ['SPSS consulting', 'thesis data analysis', 'assumption checks', 'APA 7 reporting', 'pricing'],
    },
  },
  'tez-danismanligi': {
    tr: {
      focus: 'tez danışmanlığı',
      secondary: ['araştırma yöntemi', 'literatür taraması', 'analiz planı', 'savunma hazırlığı', 'akademik yazım', 'APA 7'],
    },
    en: {
      focus: 'thesis consulting',
      secondary: ['research method', 'literature review', 'analysis plan', 'defense preparation', 'academic writing', 'APA 7'],
    },
  },
  'spss-odevi-yaptirma': {
    tr: {
      focus: 'SPSS ödevi',
      secondary: ['veri analizi', 'varsayım kontrolü', 'test seçimi', 'çıktı yorumlama', 'APA 7 raporlama'],
    },
    en: {
      focus: 'SPSS assignment',
      secondary: ['data analysis', 'assumption checks', 'test selection', 'output interpretation', 'APA 7 reporting'],
    },
  },
  'spss-danismanlik-hizmeti': {
    tr: {
      focus: 'SPSS danışmanlık',
      secondary: ['test seçimi', 'varsayım kontrolü', 'çıktı yorumlama', 'APA 7', 'tez', 'makale'],
    },
    en: {
      focus: 'SPSS consulting',
      secondary: ['test selection', 'assumption checks', 'output interpretation', 'APA 7', 'thesis', 'article'],
    },
  },
  'akademik-danismanlik': {
    tr: {
      focus: 'akademik danışmanlık',
      secondary: ['araştırma yöntemi', 'literatür taraması', 'veri analizi planı', 'hakem yorumları', 'savunma hazırlığı', 'APA 7'],
    },
    en: {
      focus: 'academic consulting',
      secondary: ['research design', 'literature review', 'data analysis plan', 'reviewer comments', 'defense preparation', 'APA 7'],
    },
  },
  'spss-egitimi-ile-veri-analizi': {
    tr: {
      focus: 'SPSS eğitimi',
      secondary: ['veri analizi', 'hipotez testleri', 'varsayım kontrolü', 'APA 7 raporlama', 'regresyon', 'faktör analizi'],
    },
    en: {
      focus: 'SPSS training',
      secondary: ['data analysis', 'hypothesis testing', 'assumption checks', 'APA 7 reporting', 'regression', 'factor analysis'],
    },
  },
  'tez-duzenleme-hizmetleri': {
    tr: {
      focus: 'tez düzenleme hizmetleri',
      secondary: ['redaksiyon', 'yazım kılavuzu', 'biçimlendirme', 'APA 7 kaynakça', 'atıf kontrolü', 'dil ve anlatım', 'benzerlik raporu'],
    },
    en: {
      focus: 'thesis editing services',
      secondary: ['polishing', 'proofreading', 'university guidelines', 'formatting', 'APA 7 citations', 'similarity report', 'reference list'],
    },
  },
  'biyoistatistik-odevi-yapma': {
    tr: {
      focus: 'biyoistatistik veri analizi',
      secondary: ['biyoistatistik', 'biyoistatistik nedir', 'biyoistatistik kongresi', 'biyoistatistik yüksek lisans', 'biyoistatistik analiz yöntemleri', 'biyoistatistik regresyon analizi', 'biyoistatistik ders notları', 'SAMPL', 'APA 7'],
    },
    en: {
      focus: 'biostatistics data analysis',
      secondary: ['biostatistics', 'clinical research', 'logistic regression', 'survival analysis', 'sample size', 'SAMPL', 'APA 7'],
    },
  },
  'intihal-dusurme': {
    tr: {
      focus: 'benzerlik raporu',
      secondary: ['intihal düşürme', 'iThenticate benzerlik raporu', 'Turnitin benzerlik oranı', 'benzerlik raporu DergiPark', 'tez benzerlik raporu', 'APA 7', 'COPE', 'özgün sentez'],
    },
    en: {
      focus: 'similarity report',
      secondary: ['iThenticate', 'Turnitin', 'ethical paraphrasing', 'APA 7', 'COPE', 'self-plagiarism'],
    },
  },
  'dogrulayici-faktor-analizi': {
    tr: {
      focus: 'doğrulayıcı faktör analizi',
      secondary: ['DFA', 'AMOS', 'uyum indeksleri', 'CFI', 'RMSEA', 'AVE', 'CR', 'modifikasyon indeksleri'],
    },
    en: {
      focus: 'confirmatory factor analysis',
      secondary: ['CFA', 'AMOS', 'fit indices', 'CFI', 'RMSEA', 'AVE', 'CR', 'modification indices'],
    },
  },
  'spss-ile-stres-ve-basa-cikma-stratejileri-analizi': {
    tr: {
      focus: 'algılanan stres ölçeği',
      secondary: ['stresle başa çıkma tarzları ölçeği', 'PSS-10', 'Brief COPE', 'ters madde kodlama', 'hiyerarşik regresyon', 'SPSS', 'APA 7'],
    },
    en: {
      focus: 'perceived stress scale SPSS',
      secondary: ['PSS-10', 'Brief COPE', 'coping strategies', 'reverse coding', 'hierarchical regression', 'Cronbach alpha', 'APA 7'],
    },
  },
  'spss-ile-kaygi-duzeyi-analizi': {
    tr: {
      focus: 'beck anksiyete ölçeği puanlama',
      secondary: ['durumluk ve sürekli kaygı ölçeği', 'STAI', 'kesme puanı', 'ön-test son-test', 'karma ANOVA', 'SPSS', 'APA 7'],
    },
    en: {
      focus: 'anxiety scale SPSS analysis',
      secondary: ['Beck Anxiety Inventory', 'STAI', 'clinical cutoffs', 'pre-post test', 'mixed ANOVA', 'SPSS', 'APA 7'],
    },
  },
  'spss-ile-duygularin-analizi': {
    tr: {
      focus: 'duygu düzenleme güçlüğü ölçeği',
      secondary: ['duygu düzenleme ölçeği', 'duygu düzenleme', 'PANAS ölçeği', 'DERS', 'PROCESS makro', 'aracılık', 'SPSS', 'APA 7'],
    },
    en: {
      focus: 'emotion regulation scale SPSS',
      secondary: ['DERS', 'PANAS', 'positive negative affect', 'PROCESS macro', 'mediation', 'bootstrap', 'APA 7'],
    },
  },
  'spss-ile-psikolojide-benlik-algisi-testi-veri-analizi': {
    tr: {
      focus: 'rosenberg benlik saygısı ölçeği',
      secondary: ['benlik saygısı ölçeği', 'benlik algısı ölçeği', 'genel öz yeterlik ölçeği', 'Welch ANOVA', 'Games-Howell', 'SPSS', 'APA 7'],
    },
    en: {
      focus: 'Rosenberg self-esteem scale SPSS',
      secondary: ['RSES', 'general self-efficacy', 'reverse coding', 'Welch ANOVA', 'Games-Howell', 'effect size', 'APA 7'],
    },
  },
  'spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir': {
    tr: {
      focus: 'akademik motivasyon ölçeği',
      secondary: ['öz belirleme kuramı', 'içsel motivasyon', 'motivasyon ölçeği', 'AMS', 'AFA', 'DFA', 'SPSS', 'APA 7'],
    },
    en: {
      focus: 'academic motivation scale SPSS',
      secondary: ['self-determination theory', 'intrinsic motivation', 'AMS-28', 'Promax EFA', 'CFA', 'AMOS', 'APA 7'],
    },
  },
  'spss-ile-saglik-psikolojisi-testleri-analizleri': {
    tr: {
      focus: 'sf 36 yaşam kalitesi ölçeği',
      secondary: ['sağlık psikolojisi', 'yaşam kalitesi ölçeği', 'hastane anksiyete ve depresyon ölçeği', 'HADS ölçeği', 'WHOQOL-BREF', 'odds ratio nedir', 'lojistik regresyon', 'APA 7'],
    },
    en: {
      focus: 'health psychology SPSS analysis',
      secondary: ['SF-36', 'WHOQOL-BREF', 'HADS', 'binary logistic regression', 'odds ratio', 'quality of life', 'APA 7'],
    },
  },
  'spss-ile-sosyal-beceriler-ve-etkilesim-analizi': {
    tr: {
      focus: 'sosyal beceri ölçeği',
      secondary: ['iletişim becerileri ölçeği', 'empati ölçeği', 'manova nedir', 'manova analizi', 'box m testi', 'Pillai', 'SPSS', 'APA 7'],
    },
    en: {
      focus: 'social skills scale SPSS',
      secondary: ['Social Skills Inventory', 'Empathy Quotient', 'MANOVA', 'Box M test', 'Pillai trace', 'Bonferroni', 'APA 7'],
    },
  },
  'spss-ile-zeka-ve-yetenek-testleri-arastirmalarinda-veri-analizi-nasil-yapilir': {
    tr: {
      focus: 'madde güçlük indeksi',
      secondary: ['madde ayırt edicilik indeksi', 'z puanı hesaplama', 't puanı hesaplama', 'z ve t puanı', 'KR-20', 'Kuder Richardson', 'madde analizi', 'APA 7'],
    },
    en: {
      focus: 'item analysis SPSS',
      secondary: ['item difficulty', 'item discrimination', 'KR-20', 'point-biserial', 'Z score', 'T score', 'aptitude test', 'APA 7'],
    },
  },
  'norolojik-rehabilitasyon-arastirmalarinda-spss-analizi-yaptirmak': {
    tr: {
      focus: 'barthel indeksi',
      secondary: ['berg denge ölçeği', 'modifiye ashworth skalası', 'friedman testi', 'wilcoxon testi', 'ICC', 'nörolojik rehabilitasyon', 'SPSS', 'APA 7'],
    },
    en: {
      focus: 'neurological rehabilitation SPSS analysis',
      secondary: ['Barthel Index', 'Berg Balance Scale', 'Modified Ashworth', 'Friedman test', 'Wilcoxon', 'ICC reliability', 'APA 7'],
    },
  },
  'ortopedi-arastirmalarinda-spss-analizi-yaptirmak': {
    tr: {
      focus: 'vas ağrı skalası',
      secondary: ['vas skalası', 'görsel analog skala', 'Oswestry', 'ODI', 'WOMAC', 'roc analizi', 'auc nedir', 'MCID', 'SPSS', 'APA 7'],
    },
    en: {
      focus: 'orthopedic research SPSS analysis',
      secondary: ['VAS pain scale', 'Oswestry Disability Index', 'WOMAC', 'ROC curve', 'AUC', 'MCID', 'pre-post test', 'APA 7'],
    },
  },
  'spss-anket-verisi-analizi': {
    tr: {
      focus: 'likert ölçeği',
      secondary: ['likert ölçeği nedir', 'spss veri girişi', 'ki kare testi', 'ki kare testi nedir', 'çapraz tablo nedir', 'excelden spss veri aktarma', 'kayıp veri analizi spss', 'spss anket analizi', 'APA 7'],
    },
    en: {
      focus: 'SPSS survey data analysis',
      secondary: ['Likert scale', 'SPSS data entry', 'Little MCAR', 'missing data', 'Multiple Response', 'Chi-Square test', 'Cramer V', 'APA 7'],
    },
  },
  'spss-ile-egitimde-ogrenme-duzeylerini-analiz-etme': {
    tr: {
      focus: 'ön test son test',
      secondary: ['kovaryans nedir', 'kovaryans analizi', 'ancova', 'ancova nedir', 'bağımlı örneklem t testi', 'yarı deneysel desen', 'eta kare', 'etki büyüklüğü', 'APA 7'],
    },
    en: {
      focus: 'ANCOVA SPSS analysis',
      secondary: ['pretest posttest', 'quasi-experimental design', 'homogeneity of regression slopes', 'adjusted means', 'partial eta squared', 'covariate', 'APA 7'],
    },
  },
  'spss-ile-isletmeniz-uzerine-analizler': {
    tr: {
      focus: 'korelasyon analizi',
      secondary: ['korelasyon nedir', 'korelasyon analizi nedir', 'pearson korelasyon', 'spearman korelasyon', 'iki yönlü anova', 'faktöriyel anova', 'örgütsel performans', 'APA 7'],
    },
    en: {
      focus: 'correlation analysis SPSS',
      secondary: ['Pearson correlation', 'Spearman rho', 'Two-Way Factorial ANOVA', 'interaction effect', 'partial eta squared', 'organizational performance', 'APA 7'],
    },
  },
  'spss-ile-firmanizin-verimlilik-analizleri': {
    tr: {
      focus: 'zaman serisi analizi',
      secondary: ['kpi nedir', 'trend analizi nedir', 'zaman serisi nedir', 'arima nedir', 'arima modeli', 'verimlilik analizi', 'Ljung-Box Q', 'MAPE', 'APA 7'],
    },
    en: {
      focus: 'time series analysis SPSS',
      secondary: ['ARIMA model', 'Expert Modeler', 'KPI productivity', 'exponential smoothing', 'Ljung-Box Q', 'MAPE forecast accuracy', 'stationarity', 'APA 7'],
    },
  },
  'spss-ile-rakip-firma-analizleri': {
    tr: {
      focus: 'marka konumlandırma',
      secondary: ['benchmarking nedir', 'rakip analizi nedir', 'çok boyutlu ölçekleme', 'uygunluk analizi', 'algı haritası nedir', 'PROXSCAL', 'Kruskal Stress', 'APA 7'],
    },
    en: {
      focus: 'competitor analysis SPSS',
      secondary: ['benchmarking', 'brand positioning', 'Multidimensional Scaling', 'PROXSCAL', 'Correspondence Analysis', 'perceptual map', 'Kruskal Stress', 'APA 7'],
    },
  },
  'piyasa-arastirmasi-icin-spss-analizi': {
    tr: {
      focus: 'kümeleme analizi',
      secondary: ['kümeleme analizi nedir', 'k means nedir', 'k means algoritması', 'hiyerarşik kümeleme', 'dendrogram nedir', 'müşteri segmentasyonu', 'piyasa araştırması', 'diskriminant analizi', 'APA 7'],
    },
    en: {
      focus: 'cluster analysis SPSS',
      secondary: ['K-Means clustering', 'hierarchical cluster', 'Ward method', 'dendrogram', 'market segmentation', 'Z-score standardization', 'discriminant analysis', 'APA 7'],
    },
  },
  'tuketici-arastirmalari-icin-spss-analizi': {
    tr: {
      focus: 'çoklu regresyon analizi',
      secondary: ['regresyon analizi nedir', 'çoklu doğrusal regresyon', 'servqual nedir', 'servqual ölçeği', 'hizmet kalitesi ölçeği', 'müşteri memnuniyeti analizi', 'tüketici araştırmaları', 'VIF', 'APA 7'],
    },
    en: {
      focus: 'multiple regression SPSS analysis',
      secondary: ['SERVQUAL', 'SERVPERF', 'service quality', 'VIF multicollinearity', 'Durbin-Watson', 'Importance-Performance Analysis', 'consumer research', 'APA 7'],
    },
  },
  'ingilizce-tez-yazma': {
    tr: {
      focus: 'akademik ingilizce',
      secondary: ['ingilizce tez yazma', 'ingilizce makale yazma', 'akademik yazım', 'redaksiyon', 'APA 7', 'tez danışmanlığı'],
    },
    en: {
      focus: 'English thesis writing',
      secondary: ['academic English', 'literature review', 'editing', 'hedging language', 'APA 7', 'thesis consulting'],
    },
  },
  'ingilizce-odev-yaptirma': {
    tr: {
      focus: 'essay nasıl yazılır',
      secondary: ['ingilizce ödev', 'ingilizce essay yazma', 'akademik yazım', 'paraphrase', 'APA 7', 'danışmanlık'],
    },
    en: {
      focus: 'English academic assignment',
      secondary: ['essay structure', 'thesis statement', 'academic writing', 'paraphrasing', 'APA 7', 'consulting'],
    },
  },
  'seminer-odevi-yaptirma': {
    tr: {
      focus: 'literatür taraması',
      secondary: ['literatür taraması nasıl yapılır', 'seminer nasıl hazırlanır', 'seminer ödevi', 'eleştirel sentez', 'APA 7', 'danışmanlık'],
    },
    en: {
      focus: 'graduate seminar paper',
      secondary: ['literature review', 'integrative synthesis', 'academic presentation', 'research matrix', 'APA 7', 'consulting'],
    },
  },
  'tez-sunumu-hazirlama': {
    tr: {
      focus: 'tez savunması',
      secondary: ['tez savunması nasıl yapılır', 'tez sunumu nasıl hazırlanır', 'jüri soruları', 'savunma provası', 'slayt yapısı', 'danışmanlık'],
    },
    en: {
      focus: 'thesis defense presentation',
      secondary: ['defense slides', 'committee questions', 'viva voce', 'findings visuals', 'academic speaking', 'consulting'],
    },
  },
  'yuksek-lisans-odev-yaptirma': {
    tr: {
      focus: 'akademik makale',
      secondary: ['akademik makale nasıl yazılır', 'yüksek lisans ödev', 'IMRaD yapısı', 'literatür taraması', 'APA 7', 'danışmanlık'],
    },
    en: {
      focus: 'graduate research assignment',
      secondary: ['IMRaD structure', 'literature review', 'academic paper', 'peer review', 'APA 7', 'consulting'],
    },
  },
  'spss-odevi-yapanlar': {
    tr: {
      focus: 'SPSS ödevi yapanlar',
      secondary: ['SPSS destek', 'varsayım kontrolü', 'çıktı yorumlama', 'APA 7', 'danışmanlık'],
    },
    en: {
      focus: 'SPSS assignment help',
      secondary: ['SPSS support', 'assumption checks', 'output interpretation', 'APA 7', 'consulting'],
    },
  },
  'yapay-zeka-ile-odev-yaptirma': {
    tr: {
      focus: 'yapay zeka etik',
      secondary: ['yök yapay zeka rehberi', 'yapay zeka ile ödev', 'kaynak doğrulama', 'APA 7', 'akademik dürüstlük', 'danışmanlık'],
    },
    en: {
      focus: 'AI academic integrity',
      secondary: ['ethical AI use', 'generative AI policy', 'citation verification', 'APA 7', 'transparent disclosure', 'consulting'],
    },
  },
  'yapay-zeka-bypass': {
    tr: {
      focus: 'yapay zeka tespit',
      secondary: ['turnitin yapay zeka', 'yapay zeka beyanı', 'akademik etik', 'özgün yazım', 'benzerlik raporu', 'APA 7'],
    },
    en: {
      focus: 'AI detection report',
      secondary: ['Turnitin AI', 'false positives', 'transparent AI disclosure', 'academic integrity', 'original writing', 'APA 7'],
    },
  },
};

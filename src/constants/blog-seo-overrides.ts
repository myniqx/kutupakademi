/**
 * Blog yazıları için arama sonucu başlığı (title) düzeltmeleri.
 *
 * - seoTitle: Yalnızca <title>, og:title ve twitter:title için kullanılır.
 *   Sayfadaki H1 ve kart başlıkları değişmez.
 * - title: Görünen başlığı da düzeltir (H1, blog kartları, JSON-LD).
 *   Yalnızca veritabanındaki başlık hatalıysa kullanılmalıdır.
 *
 * Bu dosya veritabanındaki kayıtları değiştirmez; yalnızca üstüne yazar.
 */

export type BlogSeoLocale = 'tr' | 'en'

type LocalizedBlogSeoOverride = {
  seoTitle?: string
  title?: string
  /** Hatalı açıklamayı düzeltir: meta açıklama, sayfadaki giriş metni ve blog kartı. */
  description?: string
  /** Özet kutusu ve blog kartı özetini tamamen değiştirir. */
  summary?: string
  /** Yazı metninde birebir metin değişimi (yalnızca hatalı terimler için). */
  contentReplacements?: Array<[string, string]>
  /** Yazı özetinde (özet kutusu ve blog kartları) birebir metin değişimi. */
  summaryReplacements?: Array<[string, string]>
}

type BlogSeoOverride = Partial<Record<BlogSeoLocale, LocalizedBlogSeoOverride>>

const BLOG_SEO_OVERRIDES: Record<string, BlogSeoOverride> = {
  'gecerlik-ve-guvenirlik-analizi': {
    tr: { seoTitle: 'Geçerlik ve Güvenirlik Analizi: Yöntemler ve Raporlama' },
    en: { seoTitle: 'Validity and Reliability Analysis: Methods and Reporting' },
  },
  'cronbach-alfa': {
    tr: { seoTitle: "Cronbach Alfa Nedir, Kaç Olmalı? SPSS'te Hesaplama" },
    en: { seoTitle: "Cronbach's Alpha: What Is a Good Value? SPSS Guide" },
  },
  'acimlayici-faktor-analizi': {
    tr: { seoTitle: 'SPSS ile Açımlayıcı Faktör Analizi (AFA) Nasıl Yapılır?' },
    en: { seoTitle: 'Exploratory Factor Analysis (EFA) in SPSS: Step by Step' },
  },
  'dogrulayici-faktor-analizi': {
    tr: {
      seoTitle: 'Doğrulayıcı Faktör Analizi (DFA) Nedir, Nasıl Yapılır?',
      description: 'Doğrulayıcı Faktör Analizi (DFA) nedir, AMOS ile nasıl yapılır? Hemen öğrenin veya tez ve makaleleriniz için uzman analiz hizmetimizden hemen yararlanın!',
    },
    en: {
      seoTitle: 'Confirmatory Factor Analysis (CFA): AMOS Guide & Indices',
      description: 'What is Confirmatory Factor Analysis (CFA) and how to run it in AMOS? Learn step by step or get expert analysis support for your thesis and articles!',
    },
  },
  'spss-analizi-yaptirma': {
    tr: {
      seoTitle: 'SPSS Analizi Yaptırma: Tez & Makale İstatistik Hizmeti',
      description: 'SPSS analizi yaptırma hizmeti ile tez ve makale verilerinizi doktora düzeyinde uzman ekiple analiz ettirin. .sav, .spv ve APA 7 teslimatı için teklif alın.',
    },
    en: {
      seoTitle: 'SPSS Analysis Service: Expert Thesis & Journal Support',
      description: 'Get expert SPSS analysis service for your thesis or journal article. Receive cleaned .sav, .spv outputs, and APA 7 tables from our doctoral team. Get a quote!',
    },
  },
  'spss-analiz-ucretleri': {
    tr: {
      seoTitle: 'SPSS Analiz Ücretleri 2026: Tez ve Makale Fiyat Aralıkları',
      description: 'SPSS analiz ücretleri 2026: Lisans, YL, doktora ve YEM/PROCESS için tahmini fiyat aralıkları, teslim süresi ve APA 7 dosya kapsamını hemen inceleyin.',
    },
    en: {
      seoTitle: 'SPSS Analysis Pricing 2026: Practical Cost & Scope Guide',
      description: "Explore 2026 SPSS analysis pricing ranges for coursework, master's theses, dissertations, and SEM/PROCESS models, including turnaround times and APA 7 files.",
    },
  },
  'duzenleyici-degisken-analizi': {
    tr: {
      seoTitle: 'Düzenleyici Değişken Analizi: SPSS ile Moderasyon Rehberi',
      description: 'Düzenleyici değişken analizi (moderasyon) nedir, SPSS PROCESS Model 1 ile nasıl yapılır? Basit eğimler, Johnson-Neyman ve APA 7 raporlama rehberi.',
    },
    en: {
      seoTitle: 'Moderator Variable Analysis: A Guide to Moderation in SPSS',
      // Çeviri hatası: "düzenleyici değişken" = moderator variable (regulatory değil).
      title: 'Moderator Variable Analysis',
      description: 'Explore the interactions between variables in your research model with moderator variable analysis. Contact us for professional support.',
      contentReplacements: [['regulatory variable', 'moderator variable']],
      summaryReplacements: [
        ['Variable analysis of the regulator, tests', 'Moderator variable analysis tests'],
        ['Regulator variables', 'Moderator variables'],
        ['regulator variable', 'moderator variable'],
        ['Regulatory analysis', 'Moderation analysis'],
        ['regulatory analysis', 'moderation analysis'],
      ],
    },
  },
  'spss-anket-verisi-analizi': {
    tr: {
      seoTitle: 'Likert Ölçeği, SPSS Veri Girişi ve Ki-Kare Anket Analizi',
      description: 'Likert ölçeği puanlama, Excelden SPSS veri girişi, Little MCAR kayıp veri, Çoklu Yanıt, Çapraz Tablo, Ki-Kare (Cramér V) ve APA 7 rehberi.',
    },
    en: {
      seoTitle: 'SPSS Survey Data Analysis: Likert, Missing Data & Chi-Sq',
      description: 'Master SPSS survey data analysis: Excel import, Likert scale scoring, Little MCAR missing data, Multiple Response sets, Chi-Square & APA 7.',
    },
  },
  'spss-ile-egitimde-ogrenme-duzeylerini-analiz-etme': {
    tr: {
      seoTitle: 'Ön Test Son Test, ANCOVA (Kovaryans Analizi) ve SPSS',
      description: 'Ön test son test kontrol gruplu yarı deneysel desenlerde SPSS ANCOVA (kovaryans analizi), eğim homojenliği, kısmi eta kare ve APA 7 rehberi.',
    },
    en: {
      seoTitle: 'ANCOVA SPSS Analysis: Pretest-Posttest & Education Guide',
      description: 'Run ANCOVA SPSS analysis for pretest-posttest quasi-experimental education studies: slope homogeneity, adjusted means, partial eta squared.',
    },
  },
  'spss-ile-duygularin-analizi': {
    tr: {
      seoTitle: 'Duygu Düzenleme Güçlüğü Ölçeği (DERS), PANAS ve SPSS',
      description: 'Duygu düzenleme güçlüğü ölçeği (DERS) ve PANAS puanlama, ters kodlama, SPSS PROCESS aracılık ve APA 7 raporlama rehberini inceleyin.',
    },
    en: {
      seoTitle: 'Emotion Regulation Scale SPSS: DERS & PANAS Guide',
      description: 'Master emotion regulation scale SPSS workflows for DERS and PANAS: reverse coding, subscales, PROCESS Model 4 mediation, and APA 7 tables.',
      summaryReplacements: [['Kutup Academy', 'Kutup Akademi']],
    },
  },
  'spss-ile-psikolojide-benlik-algisi-testi-veri-analizi': {
    tr: {
      seoTitle: 'Rosenberg Benlik Saygısı Ölçeği, Öz-Yeterlik ve SPSS',
      description: 'Rosenberg benlik saygısı ölçeği puanlama, Genel Öz-Yeterlik, SPSS Tek Yönlü/Welch ANOVA, Games-Howell ve APA 7 raporlama rehberini okuyun.',
    },
    en: {
      seoTitle: 'Rosenberg Self-Esteem Scale SPSS: Scoring & ANOVA Guide',
      description: 'Learn Rosenberg self-esteem scale SPSS scoring, General Self-Efficacy, one-way and Welch ANOVA, Games-Howell post-hoc tests, and APA 7 tables.',
    },
  },
  'spss-ile-stres-ve-basa-cikma-stratejileri-analizi': {
    tr: {
      seoTitle: 'Algılanan Stres Ölçeği (PSS) ve Başa Çıkma SPSS Analizi',
      description: 'Algılanan stres ölçeği (PSS-10) puanlama, ters madde kodlama, SBTÖ/Brief COPE ve hiyerarşik regresyon SPSS analizi ile APA 7 raporlama rehberini inceleyin.',
    },
    en: {
      seoTitle: 'Perceived Stress Scale SPSS: Scoring & Regression Guide',
      description: 'Master perceived stress scale SPSS workflows: PSS-10 reverse coding, Brief COPE subscales, reliability checks, hierarchical regression, and APA 7 tables.',
    },
  },
  'spss-ile-kaygi-duzeyi-analizi': {
    tr: {
      seoTitle: 'Beck Anksiyete Ölçeği Puanlama, STAI ve SPSS Analizi',
      description: 'Beck anksiyete ölçeği puanlama (0–63 kesme değerleri), STAI ters kodlama, ön-test son-test ve karma ANOVA SPSS analizi ile APA 7 raporlama rehberini okuyun.',
    },
    en: {
      seoTitle: 'Anxiety Scale SPSS Analysis: BAI, STAI & Pre-Post Guide',
      description: 'Learn anxiety scale SPSS analysis for BAI and STAI: clinical cutoffs, reverse scoring, paired t-tests, mixed ANOVA interaction, and APA 7 reporting guide.',
    },
  },
  'spss-odevi-yapanlar': {
    tr: { seoTitle: 'SPSS Ödevi Yapanlar: Doğru Destek Nasıl Seçilir?' },
    en: {
      seoTitle: 'SPSS Assignment Help: How to Choose the Right Support',
      description: 'Students working on SPSS assignments can get professional support from specialists in statistical data analysis.',
    },
  },
  'spss-process-makro-odev': {
    tr: {
      seoTitle: 'SPSS PROCESS Makro: Aracılık ve Düzenleyicilik Rehberi',
      title: 'SPSS PROCESS Makro: Aracılık ve Düzenleyici Etki Analizi Rehberi',
      description: 'SPSS PROCESS makro kurulumu, Model 4 aracılık ve Model 1 düzenleyici etki analizi adımları, çıktı yorumlama, YEM farkı ve APA 7 raporlama rehberi.',
      summary: 'SPSS PROCESS makro kurulumu, Model 1, 4, 6, 7, 14 seçimi, adım adım aracılık ve düzenleyici etki analizi, çıktı yorumlama, YEM karşılaştırması ve APA 7 raporlama rehberi.',
    },
    en: {
      seoTitle: 'SPSS PROCESS Macro: Mediation and Moderation Guide',
      title: 'SPSS PROCESS Macro: Mediation and Moderation Analysis Guide',
      description: 'Learn SPSS PROCESS macro installation, Model 4 mediation and Model 1 moderation steps, output interpretation, SEM comparison, and APA 7 reporting.',
      summary: 'Step-by-step guide to installing the SPSS PROCESS macro, choosing Models 1, 4, 6, 7, and 14, running mediation and moderation analyses, comparing PROCESS vs. SEM, and reporting in APA 7.',
    },
  },
  'spss-ile-rakip-firma-analizleri': {
    tr: {
      seoTitle: 'Marka Konumlandırma, Benchmarking ve Rakip SPSS Analizi',
      description: 'Rakip firma analizi ve marka konumlandırma için SPSS Çok Boyutlu Ölçekleme (PROXSCAL), Uygunluk Analizi, algı haritası, benchmarking ve APA 7.',
    },
    en: {
      seoTitle: 'Competitor Analysis SPSS: MDS, Correspondence & Mapping',
      description: 'Master competitor analysis SPSS workflows: benchmarking, Multidimensional Scaling (PROXSCAL), Correspondence Analysis perceptual maps & APA 7.',
    },
  },
  'spss-ile-firmanizin-verimlilik-analizleri': {
    tr: {
      seoTitle: 'Zaman Serisi Analizi (ARIMA), KPI ve Verimlilik SPSS',
      description: 'İşletme verimlilik ve zaman serisi analizi için SPSS Expert Modeler, ARIMA, üstel düzeltme, KPI trend analizi, Ljung-Box Q, MAPE ve APA 7.',
    },
    en: {
      seoTitle: 'Time Series Analysis SPSS: ARIMA, KPI & Forecasting',
      description: 'Run time series analysis SPSS workflows for productivity and KPIs: Expert Modeler, ARIMA(p,d,q), Exponential Smoothing, Ljung-Box Q, and MAPE.',
    },
  },
  'spss-ile-isletmeniz-uzerine-analizler': {
    tr: {
      seoTitle: 'Korelasyon Analizi (Pearson, Spearman) & İki Yönlü ANOVA',
      description: 'İşletme araştırmalarında korelasyon analizi (Pearson r, Spearman rho), katsayı yorumu, SPSS İki Yönlü Faktöriyel ANOVA etkileşimi ve APA 7.',
    },
    en: {
      seoTitle: 'Correlation Analysis SPSS: Pearson, Spearman & 2-Way ANOVA',
      description: 'Master correlation analysis SPSS workflows for business studies: Pearson r vs. Spearman rho cutoffs, Two-Way Factorial ANOVA interactions, APA 7.',
    },
  },
  'spss-ile-sosyal-beceriler-ve-etkilesim-analizi': {
    tr: {
      seoTitle: 'Sosyal Beceri Ölçeği, Empati ve SPSS MANOVA Analizi',
      description: "Sosyal beceri ölçeği (SSI), İBDÖ, Empati Ölçeği (EQ), SPSS MANOVA, Box's M, Pillai's Trace ve APA 7 raporlama rehberini hemen inceleyin.",
    },
    en: {
      seoTitle: 'Social Skills Scale SPSS: Empathy & MANOVA Guide',
      description: "Master social skills scale SPSS analysis for SSI and Empathy Quotient: Box's M, Pillai's Trace MANOVA, Bonferroni follow-ups, and APA 7 tables.",
    },
  },
  'spss-ile-zeka-ve-yetenek-testleri-arastirmalarinda-veri-analizi-nasil-yapilir': {
    tr: {
      seoTitle: 'Madde Güçlük İndeksi, KR-20, Z/T Puanı ve SPSS Analizi',
      description: 'Madde güçlük indeksi (p), madde ayırt edicilik (r), KR-20 güvenirlik, SPSS Z/T puanı hesaplama ve zeka-yetenek testi APA 7 analiz rehberi.',
    },
    en: {
      seoTitle: 'Item Analysis SPSS: Difficulty, KR-20 & Z/T Score Guide',
      title: 'Item Analysis SPSS: Cognitive & Aptitude Test Difficulty, KR-20 and Z/T Guide',
      description: 'Learn item analysis SPSS workflows for aptitude and cognitive tests: difficulty (p), point-biserial r, KR-20 reliability, Z/T norms, and APA 7.',
      contentReplacements: [
        ['intelligence and talent', 'intelligence and aptitude'],
        ['Intelligence and Talent', 'Intelligence and Aptitude'],
      ],
    },
  },
  // Veritabanındaki İngilizce başlık bu yazıya ait değil ("Order to Cash ...").
  'aracilik-etkisi-analizi-yaptirma': {
    tr: {
      seoTitle: 'Aracılık Etkisi Analizi: SPSS PROCESS ve AMOS Rehberi',
      description: 'Aracılık etkisi analizi nedir, SPSS PROCESS Model 4 ve AMOS ile nasıl yapılır? Dolaylı etki, bootstrap güven aralığı, örnek çıktı okuma ve APA 7 raporlama.',
    },
    en: {
      title: 'Mediation Analysis in SPSS and AMOS: A Practical Guide',
      description: 'Learn mediation analysis in SPSS PROCESS Model 4 and AMOS: indirect effects, bootstrap confidence intervals, output interpretation, and APA 7 reporting.',
      // Çeviri hatası: "düzenleyici" = moderator / moderation.
      contentReplacements: [['mediation, regulator, and interaction models', 'mediation, moderation, and interaction models']],
      summaryReplacements: [['regulatory variable analysis', 'moderator variable analysis']],
    },
  },
  'norolojik-rehabilitasyon-arastirmalarinda-spss-analizi-yaptirmak': {
    tr: {
      seoTitle: 'Barthel İndeksi, Berg Denge Ölçeği ve SPSS FTR Analizi',
      description: 'Barthel indeksi, Berg Denge Ölçeği (BBS), Modifiye Ashworth (1+ kodlama), SPSS Friedman/Wilcoxon, ICC güvenirlik ve APA 7 raporlama rehberi.',
    },
    en: {
      seoTitle: 'Neurological Rehabilitation SPSS Analysis: BBS & ICC Guide',
      description: 'Master neurological rehabilitation SPSS analysis for Barthel Index, Berg Balance Scale, Modified Ashworth, Friedman/Wilcoxon, and ICC reliability.',
      summaryReplacements: [['Kutup Academy', 'Kutup Akademi']],
    },
  },
  'ortopedi-arastirmalarinda-spss-analizi-yaptirmak': {
    tr: {
      seoTitle: 'VAS Ağrı Skalası, ODI, WOMAC ve Ortopedi SPSS Analizi',
      description: 'VAS ağrı skalası, Oswestry (ODI), WOMAC, SPSS ROC analizi (AUC ve Youden J kesme), MCID klinik anlamlı fark ve APA 7 raporlama rehberi.',
    },
    en: {
      seoTitle: 'Orthopedic Research SPSS Analysis: VAS, ODI & ROC Guide',
      description: 'Learn orthopedic research SPSS analysis for VAS pain scores, Oswestry (ODI), WOMAC, ROC curve AUC cutoffs, MCID interpretation, and APA 7 tables.',
    },
  },
  'spss-ile-saglik-psikolojisi-testleri-analizleri': {
    tr: {
      seoTitle: 'SF 36 Yaşam Kalitesi Ölçeği, HADS ve SPSS Analizi',
      description: 'SF 36 yaşam kalitesi ölçeği (0–100 puanlama), WHOQOL-BREF, HADS kesme puanları, SPSS ikili lojistik regresyon (Odds Ratio) ve APA 7 rehberi.',
    },
    en: {
      seoTitle: 'Health Psychology SPSS Analysis: SF-36 & HADS Guide',
      description: 'Learn health psychology SPSS analysis for SF-36 (0–100), WHOQOL-BREF, HADS clinical cutoffs, binary logistic regression (OR), and APA 7 tables.',
      contentReplacements: [
        ['Mediation / Regulatory Effect Analysis', 'Mediation / Moderation Effect Analysis'],
        ['mediation and regulatory effect analyses', 'mediation and moderation effect analyses'],
      ],
    },
  },
  'spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir': {
    tr: {
      seoTitle: 'Akademik Motivasyon Ölçeği (AMS), AFA/DFA ve SPSS',
      description: 'Akademik motivasyon ölçeği (AMS-C 28) puanlama, Öz-Belirleme İndeksi (SDI), SPSS AFA (Promax), AMOS 7 faktörlü DFA ve APA 7 rehberini okuyun.',
    },
    en: {
      seoTitle: 'Academic Motivation Scale SPSS: Scoring & Factor Guide',
      description: 'Master academic motivation scale SPSS workflows: AMS-28 scoring, Self-Determination Index, Promax EFA, 7-factor AMOS CFA, and APA 7 tables.',
    },
  },
  'biyoistatistik-odevi-yapma': {
    tr: {
      seoTitle: 'Biyoistatistik Veri Analizi: Makale ve Tez Rehberi',
    },
    en: {
      seoTitle: 'Biostatistics Data Analysis: Practical Journal Guide',
    },
  },
  'intihal-dusurme': {
    tr: {
      seoTitle: 'Benzerlik Raporu, iThenticate ve Turnitin Etik Rehberi',
    },
    en: {
      seoTitle: 'Similarity Report Guide: iThenticate & Turnitin Ethics',
    },
  },
  'tuketici-arastirmalari-icin-spss-analizi': {
    tr: {
      seoTitle: 'Çoklu Regresyon Analizi, SERVQUAL ve Tüketici SPSS',
      description: 'Çoklu regresyon analizi (VIF, Durbin-Watson, R²), SERVQUAL hizmet kalitesi ölçeği, Önem-Performans (IPA) matrisi ve tüketici SPSS rehberi.',
    },
    en: {
      seoTitle: 'Multiple Regression SPSS Analysis: SERVQUAL & IPA Guide',
      description: 'Master multiple regression SPSS analysis for consumer research: SERVQUAL & SERVPERF scoring, VIF & Durbin-Watson checks, IPA, and APA 7.',
    },
  },
  'piyasa-arastirmasi-icin-spss-analizi': {
    tr: {
      seoTitle: 'Kümeleme Analizi (K-Means, Ward) ve Piyasa SPSS Rehberi',
      description: 'Piyasa araştırması ve müşteri segmentasyonunda SPSS kümeleme analizi: Z-skoru, Ward hiyerarşik dendrogram, K-Means, diskriminant ve APA 7.',
    },
    en: {
      seoTitle: 'Cluster Analysis SPSS: K-Means, Ward & Market Research',
      description: 'Run cluster analysis SPSS workflows for market segmentation: Z-score standardization, Ward dendrogram, K-Means centroids, discriminant check.',
    },
  },
  'ingilizce-tez-yazma': {
    tr: {
      seoTitle: 'Akademik İngilizce Tez ve Makale Yazım Rehberi (APA 7)',
      description: 'Akademik İngilizce tez ve SCI makale yazımı: IMRaD yapısı, temkinli dil (hedging), zaman uyumu, redaksiyon ve APA 7 kaynaklandırma rehberi.',
    },
    en: {
      seoTitle: 'English Thesis Writing Guide: Academic Style & APA 7',
      description: 'Master English thesis writing for peer-reviewed articles and dissertations: IMRaD alignment, hedging verbs, verb tenses, and APA 7 editing.',
    },
  },
  'ingilizce-odev-yaptirma': {
    tr: {
      seoTitle: 'Essay Nasıl Yazılır? İngilizce Ödev ve Akademik Yazım',
      description: 'Essay nasıl yazılır? İngilizce ödev türleri, tez cümlesi, görev fiilleri, PEEL paragraf yapısı, etik parafraz ve APA 7 yazım rehberi.',
    },
    en: {
      seoTitle: 'English Academic Assignment & Essay Writing Guide (APA 7)',
      description: 'Learn how to structure an English academic assignment: task verbs, thesis statements, PEEL paragraphs, ethical paraphrasing, and APA 7.',
    },
  },
  'seminer-odevi-yaptirma': {
    tr: {
      seoTitle: 'Literatür Taraması Nasıl Yapılır? Seminer Ödevi Rehberi',
      description: 'Literatür taraması nasıl yapılır? Yüksek lisans seminer ödevi planlama, Web of Science/Scopus tarama, sentez matrisi ve APA 7 rehberi.',
    },
    en: {
      seoTitle: 'Graduate Seminar Paper & Literature Review Guide (APA 7)',
      description: 'Plan and write a rigorous graduate seminar paper: Scopus/WoS search strings, integrative literature review matrix, synthesis, and APA 7.',
    },
  },
  'tez-sunumu-hazirlama': {
    tr: {
      seoTitle: 'Tez Savunması Nasıl Yapılır? Slayt & Jüri Provası',
      description: 'Tez savunması nasıl yapılır? 15–20 dakikalık tez sunumu slayt akışı, bulgular görselleştirme, zorlu jüri soruları ve savunma provası.',
    },
    en: {
      seoTitle: 'Thesis Defense Presentation Guide: Slides & Viva Voce',
      description: 'Prepare a confident thesis defense presentation: 15-minute slide structure, visual results storytelling, committee questions, and viva practice.',
    },
  },
  'yuksek-lisans-odev-yaptirma': {
    tr: {
      seoTitle: 'Akademik Makale ve Yüksek Lisans Ödev Yazım Rehberi',
      description: 'Akademik makale ve yüksek lisans ödev nasıl yazılır? IMRaD bölümü, eleştirel argüman, veri tabanı tarama, hakem rubriği ve APA 7 rehberi.',
    },
    en: {
      seoTitle: 'Graduate Research Assignment & Academic Paper Guide',
      description: 'Master every graduate research assignment: narrowing research questions, IMRaD structure, critical synthesis, grading rubrics, and APA 7.',
    },
  },
  'yapay-zeka-ile-odev-yaptirma': {
    tr: {
      seoTitle: 'Yapay Zeka Etik Kullanımı ve YÖK Rehberi (Ödev & Tez)',
      description: 'Akademide yapay zeka etik kullanımı: 2024 YÖK üretken yapay zekâ rehberi, izinli kullanım sınırları, kaynak doğrulama ve APA 7 atıf şablonu.',
    },
    en: {
      seoTitle: 'AI Academic Integrity Guide: Ethical Use & APA 7 Citation',
      description: 'Apply AI academic integrity in coursework and theses: institutional boundaries, source verification, privacy rules, and APA 7 AI disclosures.',
    },
  },
  'yapay-zeka-bypass': {
    tr: {
      seoTitle: 'Yapay Zeka Tespit (Turnitin AI) ve Şeffaf Beyan Rehberi',
      description: 'Yapay zeka tespit sistemleri (Turnitin AI) nasıl çalışır? Yanlış pozitif riski, bypass neden zararlıdır ve etik şeffaf beyan nasıl yazılır?',
    },
    en: {
      seoTitle: 'AI Detection Report (Turnitin AI) & Transparent Disclosure',
      description: 'Understand your AI detection report: how Turnitin AI flags text, false-positive limits, why bypass tricks backfire, and transparent disclosure.',
    },
  },
}

function getLocalizedOverride(slug: string, locale: string): LocalizedBlogSeoOverride | undefined {
  const key: BlogSeoLocale = locale === 'en' ? 'en' : 'tr'
  return BLOG_SEO_OVERRIDES[slug]?.[key]
}

/** Görünen başlık düzeltmesi (H1, kartlar, JSON-LD). Yoksa undefined. */
export function getBlogDisplayTitleOverride(slug: string, locale: string): string | undefined {
  return getLocalizedOverride(slug, locale)?.title
}

/** Açıklama düzeltmesi (meta açıklama, giriş metni, blog kartı). Yoksa undefined. */
export function getBlogDescriptionOverride(slug: string, locale: string): string | undefined {
  return getLocalizedOverride(slug, locale)?.description
}

/** Yazı metnindeki hatalı terimleri düzeltir. Düzeltme yoksa metni aynen döndürür. */
export function applyBlogContentOverrides(slug: string, locale: string, content: string): string {
  const replacements = getLocalizedOverride(slug, locale)?.contentReplacements
  if (!content || !replacements?.length) return content
  return replacements.reduce((text, [from, to]) => text.split(from).join(to), content)
}

/** Yazı özetindeki hatalı terimleri düzeltir veya tam özet geçersiz kılmasını uygular. */
export function applyBlogSummaryOverrides<T extends string | null | undefined>(slug: string, locale: string, summary: T): T {
  const override = getLocalizedOverride(slug, locale)
  if (override?.summary) return override.summary as T
  const replacements = override?.summaryReplacements
  if (!summary || !replacements?.length) return summary
  return replacements.reduce((text, [from, to]) => text.split(from).join(to), summary as string) as T
}

/** Arama sonucu başlığı (<title>). Yoksa görünen başlık düzeltmesine düşer. */
export function getBlogSeoTitleOverride(slug: string, locale: string): string | undefined {
  const override = getLocalizedOverride(slug, locale)
  return override?.seoTitle || override?.title
}

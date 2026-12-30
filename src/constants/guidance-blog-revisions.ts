import { measurementGuideRevisions } from './measurement-guide-revisions'

export type LocalizedGuidanceArticle = {
  title: string
  description: string
  summary: string
  introduction: string
  goal: string
  steps: string[]
  checks: string[]
  mistakes: string[]
  faq: Array<{ question: string; answer: string }>
  /** Amaç bölümünden sonra eklenen yazıya özgü bölümler (Markdown). */
  extraSections?: string
  customContent?: string
  /** Kapak görseli alt metni; yoksa başlık kullanılır. */
  coverAlt?: string
}

export type GuidanceBlogRevision = {
  slug: string
  keywords: string
  lastModified: string
  coverImage?: string
  /** İngilizce sayfa ve kartlar için kapak; yalnızca ayrı İngilizce kapağı olan yazılarda. */
  coverImageEn?: string
  tr: LocalizedGuidanceArticle
  en: LocalizedGuidanceArticle
}

const LAST_MODIFIED = '2026-08-06T00:00:00.000Z'

const baseRevisions: GuidanceBlogRevision[] = [
  {
    slug: 'spss-analizi-yaptirma',
    keywords: 'SPSS analizi yaptırma, tez istatistik analizi, makale veri analizi, APA 7 raporlama, SPSS analysis service',
    lastModified: '2026-12-29T10:30:00.000Z',
    coverImage: 'featured-image.webp',
    tr: {
      title: 'SPSS Analizi Yaptırma: Tez ve Makale İstatistik Analizi Hizmeti',
      description: 'SPSS analizi yaptırma hizmeti ile tez ve makale verilerinizi doktora düzeyinde uzman ekiple analiz ettirin. .sav, .spv ve APA 7 teslimatı için teklif alın.',
      summary: '- Akademik makaleler, doçentlik çalışmaları ile yüksek lisans ve doktora tezleri için uçtan uca SPSS istatistik analizi hizmeti.\n- Temizlenmiş .sav, tam .spv çıktısı, syntax ve APA 7 Word bulgular tabloları genellikle 3–7 iş gününde teslim edilir.\n- Doktora düzeyindeki uzman kadro, varsayım kontrolü, etki büyüklüğü ve veri gizliliği standartlarıyla çalışır.',
      coverAlt: 'Tez ve makale çalışmalarında SPSS analizi yaptırma ve uzman istatistik analizi hizmeti kapak görseli',
      introduction: '', goal: '', steps: [], checks: [], mistakes: [], faq: [],
      customContent: `# SPSS Analizi Yaptırma: Tez ve Makale İstatistik Analizi Hizmeti

**SPSS analizi yaptırma**, hakemli dergi makaleleri, doçentlik dosyaları ile yüksek lisans ve doktora tezleri için toplanan nicel verilerin doktora düzeyindeki istatistikçiler tarafından [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ortamında temizlenmesi, varsayımların sınanması ve bulguların APA 7 formatında eksiksiz teslim edilmesi hizmetidir. Doğru uzman ekiple çalışmak hem bilimsel savunulabilirliği hem teslim takviminizi güvenceye alır.

### Hizmet Kapsamı, Teslim Dosyaları ve Süre Özeti

- **Teslim Edilen Dosyalar:** Temizlenmiş ve etiketlenmiş .sav veri dosyası, tüm analizlerin eksiksiz .spv çıktı dosyası, tekrar üretilebilir SPSS syntax kaydı ve APA 7 formatında düzenlenmiş Word bulgular tabloları + akademik yorum metni.
- **Ortalama Teslim Süresi:** Kapsam ve model karmaşıklığına göre standart tez/makale analizleri **3–5 iş günü**, çok değişkenli ileri modeller (PROCESS, AMOS DFA/YEM, MANOVA) **5–8 iş günü** içinde teslim edilir.
- **Gizlilik ve Revizyon:** Katılımcı verileri anonim olarak işlenir; teslim sonrası jüri veya dergi hakemi sorularında tablo açıklaması ve ek kontrol desteği sağlanır.

## 1. Hangi Araştırmalarda Profesyonel İstatistik Hizmeti Tercih Edilir?

Akademisyenler ve lisansüstü araştırmacılar analiz hizmetini özellikle şu üç gereksinimde tercih eder:

- **Hakemli yayın ve doçentlik standartları:** SCI/SSCI ve TR Dizin dergilerinde normallik, varyans homojenliği, ters kodlama, güven aralığı ve etki büyüklüğünün ([Büyüköztürk, 2018](https://doi.org/10.14527/9789756802748); [Lakens, 2013](https://doi.org/10.3389/fpsyg.2013.00863)) eksiksiz raporlanması gerekir.
- **Doktora ve yüksek lisans tez takvimi:** Literatür taraması, yazım ve enstitü teslim tarihleri sıkışırken çok değişkenli testleri sıfırdan kurmak süreyi uzatabilir.
- **İleri model gereksinimi:** Çoklu regresyon, açımlayıcı/doğrulayıcı faktör analizi veya [SPSS PROCESS makro](/blog/spss-process-makro-odev) ile aracılık–düzenleyici etki modelleri titiz varsayım denetimi ister.

*(Not: Bu hizmet sayfası öncelikle makale ve tez araştırmacıları içindir; ders ödevi kapsamındaki çalışmalar için [SPSS Ödevi Yaptırma](/spss-odevi-yaptirma) sayfamızı inceleyebilirsiniz.)*

## 2. Destek Seçeneklerinin Karşılaştırılması

Araştırmacılar genellikle üç farklı yol arasında karar verir. Karşılaştırma tablosu, çalışmanızın kapsamına en uygun modeli seçmenize yardımcı olur:

| Ölçüt | Kendiniz Uygulama (Eğitim Odaklı) | Bireysel / Rastgele Freelancer | Doktora Düzeyinde Uzman Ekip (Kutup Akademi) |
| :--- | :--- | :--- | :--- |
| **Zaman ihtiyacı** | Yüksek (öğrenme + uygulama süresi) | Orta, ancak revizyon gecikmesi riski var | Planlı 3–8 iş günü teslim takvimi |
| **Varsayım ve veri kontrolü** | Araştırmacının yöntem deneyimine bağlı | Çoğunlukla yalnızca hızlı test çıktısı | Eksik veri, ters madde, uç değer ve varsayım kontrolü dahil |
| **Raporlama kalitesi** | Kılavuzla zaman içinde geliştirilir | Ham ekran görüntüsü veya yalın p değeri riski | Etki büyüklüğü (d, η², R²) ve APA 7 Word tabloları |
| **Savunma / hakem desteği** | Araştırmacı tek başına yürütür | Teslim sonrası ulaşılabilirlik belirsiz | Jüri ve hakem sorularında şeffaf teknik açıklama |

Uzun vadede tüm testleri bağımsız uygulamak istiyorsanız [SPSS Eğitimi ile Veri Analizi](/spss-egitimi-ile-veri-analizi), 7 aşamalı teknik uygulama akışını adım adım incelemek için ise [7 Adımda SPSS Veri Analizi Rehberi](/spss-veri-analizi-yaptirma-2) sayfamıza göz atabilirsiniz.

## 3. SPSS Analizi Yaptırma Süreci Nasıl İlerler?

Sorunsuz ve tekrar üretilebilir bir analiz hizmeti dört net adımda tamamlanır:

1. **Araştırma soruları ve hipotezleri paylaşın:** Grup karşılaştırması, ilişki veya yordama hedeflerinizi ve ölçek alt boyutlarını yazılı olarak iletin.
2. **Veri dosyasını gönderin:** Excel veya .sav dosyanızdaki değişken adlarını, değer etiketlerini ve ters kodlanacak maddeleri belirtin.
3. **Kapsamı, ücreti ve teslim tarihini onaylayın:** Uygulanacak tüm testler ve raporlama dili (Türkçe/İngilizce) işe başlamadan yazılı olarak netleştirilir.
4. **Teslim paketini inceleyin ve savunmaya hazırlanın:** Teslim edilen .sav, .spv, syntax ve APA 7 Word tablolarındaki her testin gerekçesini savunma veya hakem yanıtı öncesinde birlikte gözden geçirin.

## 4. Kaliteli Hizmet Seçiminde 5 Kritik Ölçüt ve Ücretlendirme

Doğru ekibi seçerken yalnızca en düşük fiyata bakmak, yanlış test seçimi nedeniyle tezinizin veya makalenizin aylarca uzamasına yol açabilir. Karar verirken şu beş ölçütü mutlaka sorgulayın:

- **Alan ve derece uzmanlığı:** Ekibin biyoistatistik, psikometri veya nicel araştırma yöntemleri alanında doktora düzeyinde yetkinliğe sahip olması.
- **Varsayım ve etki büyüklüğü disiplini:** Yalnızca *p* < .05 yerine normallik, varyans homojenliği ve etki büyüklüğünün ([Cohen, 1992](https://doi.org/10.1037/0033-2909.112.1.155)) raporlanması.
- **Sıfır abartılı vaat, tam şeffaflık:** Gerçek dışı vaatler yerine denetlenebilir syntax ve tam .spv çıktı paylaşımı.
- **Veri gizliliği:** Katılımcı verilerinin anonimleştirilerek güvenli biçimde işlenmesi.
- **Şeffaf kapsam ve fiyat aralığı:** Ücretler çalışmanın düzeyine ve test karmaşıklığına göre belirlenir. Güncel 2026 fiyat aralıkları için [SPSS Analiz Ücretleri](/blog/spss-analiz-ucretleri) sayfamızı, analizi kendiniz yürütürken yalnızca karar desteği almak için [SPSS Danışmanlık Hizmeti](/spss-danismanlik-hizmeti) sayfamızı inceleyebilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### İstatistik hizmeti kapsamında hangi dosyalar teslim edilir?

Temizlenmiş ve düzenlenmiş .sav veri dosyası, tüm analizlerin eksiksiz .spv çıktı dosyası, tekrar üretilebilir syntax kayıtları ve APA 7 standartlarında hazırlanmış Word bulgular tabloları ile gerekçeli yorum metni birlikte teslim edilir.

### Veri setim henüz ham Excel hâlindeyse analiz yapılabilir mi?

Evet. Anket platformlarından (Google Forms, Qualtrics vb.) indirilen ham Excel tabloları kodlanarak, ters maddeleri düzenlenerek ve eksik/uç değerleri taranarak SPSS formatına dönüştürülür.

### Hangi istatistik testlerinin gerektiğini bilmiyorsam ne yapmalıyım?

Araştırma sorularınızı, hipotezlerinizi ve kullandığınız ölçekleri paylaşmanız yeterlidir. Uzman ekibimiz veri yapınızı inceleyip her hipotez için uygun parametrik veya non-parametrik test planını gerekçesiyle önerir.

### Analiz teslim süresi ortalama kaç gündür?

Çalışmanın kapsamına, değişken sayısına ve test karmaşıklığına göre temel ve orta düzey tez/makale analizleri genellikle 3–5 iş günü, ileri çok değişkenli modeller 5–8 iş günü içinde tamamlanır; net teslim tarihi teklif aşamasında yazılı olarak paylaşılır.

### Verilerimin gizliliği ve akademik etik nasıl korunur?

Paylaşılan veri setlerinde kişisel tanımlayıcıların çıkarılması önerilir ve dosyalar yalnızca ilgili analiz uzmanıyla sınırlı kalır; hiçbir veri üçüncü kişilerle paylaşılmaz.

## 6. Bilinçli Karar Verin ve Uzman Ekiple İlerleyin

İstatistik bölümünü ertelemek zaman baskısını ve revizyon riskini büyütür; oysa doğru uzman ekiple yürütülen bir SPSS analizi yaptırma süreci makalenizin ve tezinizin bilimsel temelini güçlendirir. Kutup Akademi'de tamamı doktora derecesine sahip istatistik, biyoistatistik ve psikometri uzmanlarımızla veri hazırlığından varsayım kontrollerine, etki büyüklüğü hesaplarından APA 7 raporlamasına kadar her adımı hızlı, şeffaf ve pürüzsüz biçimde tamamlıyoruz.

Veri dosyanız, araştırma sorularınız ve hedef tarihiniz hazırsa 24 saat içinde size özel analiz planı ve şeffaf teklif almak için hemen [ücretsiz fiyat teklifi alın](/fiyat-talebi). Kapsam belirleme, dosya hazırlığı veya teslim takvimi hakkında hızlı ön bilgi almak isterseniz [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize doğrudan ulaşabilirsiniz.

## Kaynakça

- Büyüköztürk, Ş. (2018). *Sosyal bilimler için veri analizi el kitabı: İstatistik, araştırma deseni, SPSS uygulamaları ve yorum* (24. baskı). Pegem Akademi. https://doi.org/10.14527/9789756802748
- Cohen, J. (1992). A power primer. *Psychological Bulletin*, 112(1), 155–159. https://doi.org/10.1037/0033-2909.112.1.155
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863`,
    },
    en: {
      title: 'SPSS Analysis Service: Expert Statistical Support for Theses and Journal Articles',
      description: 'Get expert SPSS analysis service for your thesis or journal article. Receive cleaned .sav, .spv outputs, and APA 7 tables from our doctoral team. Get a quote!',
      summary: '- End-to-end SPSS statistical analysis service for journal manuscripts, promotion dossiers, and master’s or doctoral theses.\n- Deliverables include cleaned .sav files, full .spv outputs, syntax logs, and APA 7 Word tables within 3–8 business days.\n- Executed by doctoral specialists following rigorous assumption checks, effect-size reporting, and strict confidentiality.',
      coverAlt: 'Expert SPSS analysis service for academic theses and peer-reviewed journal articles cover image',
      introduction: '', goal: '', steps: [], checks: [], mistakes: [], faq: [],
      customContent: `# SPSS Analysis Service: Expert Statistical Support for Theses and Journal Articles

**SPSS analysis** support for peer-reviewed manuscripts, doctoral dissertations, and master's theses covers full dataset cleaning in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics), assumption verification, hypothesis testing, and publication-ready APA 7 reporting delivered by doctoral statisticians. Working with a qualified academic team protects both methodological rigor and your submission schedule.

### Deliverables and Turnaround Snapshot

- **Files Included:** Cleaned and labeled .sav dataset, complete .spv output file, reproducible syntax log, and publication-ready APA 7 Word tables paired with narrative interpretation.
- **Typical Turnaround:** Standard thesis and manuscript packages are delivered within **3–5 business days**; advanced multivariate models (PROCESS, AMOS CFA/SEM, MANOVA) typically take **5–8 business days**.
- **Privacy and Follow-Up:** Anonymized datasets are handled confidentially, with clear technical explanations to help you answer committee or reviewer questions.

## 1. When Do Researchers Choose Full Statistical Analysis Support?

Academics and graduate candidates typically commission specialist execution for three practical reasons:

- **Journal and peer-review expectations:** International journals expect full normality, variance homogeneity, reverse-coding, confidence intervals, and effect sizes ([Büyüköztürk, 2018](https://doi.org/10.14527/9789756802748); [Lakens, 2013](https://doi.org/10.3389/fpsyg.2013.00863)).
- **Thesis submission deadlines:** Learning complex multivariate techniques from scratch while drafting literature reviews can delay defense timelines.
- **Advanced modeling needs:** Multiple regression, factor analysis, or mediation and moderation via the [SPSS PROCESS macro](/en/blog/spss-process-makro-odev) require careful diagnostic verification.

*(Note: This service page focuses on journal articles and theses; for coursework needs, see our [SPSS Assignment Service](/en/spss-odevi-yaptirma) page.)*

## 2. Comparing Your Support Options

Researchers generally weigh three pathways. The comparison matrix below helps match your timeline and goals to the right model:

| Criterion | Self-Execution (Training Path) | Individual Freelancer | Doctoral Specialist Team (Kutup Akademi) |
| :--- | :--- | :--- | :--- |
| **Time required** | High (learning + execution) | Moderate, with revision bottleneck risk | Structured 3–8 business day turnaround |
| **Data & assumption checks** | Depends on researcher's background | Often skips deep screening for quick output | Full cleaning, reverse-coding, outlier & assumption checks |
| **Reporting quality** | Built gradually with manuals | Risk of raw tables or p-values alone | Effect sizes (d, η², R²) and clean APA 7 Word tables |
| **Defense / reviewer support** | Handled independently | Post-delivery availability uncertain | Transparent technical explanations for reviewer queries |

If your goal is mastering the software for future independent studies, explore [Data Analysis with SPSS Training](/en/spss-egitimi-ile-veri-analizi); to review every technical stage step by step, see our [7-Step SPSS Data Analysis Guide](/en/spss-veri-analizi-yaptirma-2).

## 3. How Our SPSS Analysis Workflow Operates

A reproducible, stress-free workflow rests on four preparation steps:

1. **Share research questions and hypotheses:** Specify group comparisons, correlations, regressions, and subscale scoring rules clearly.
2. **Send your raw file:** Provide Excel or .sav columns with value labels and reverse-scored item notes.
3. **Approve scope, quote, and deadline:** Every required test and reporting language (English/Turkish) is confirmed in writing before work starts.
4. **Review deliverables thoroughly:** Examine the returned .sav, .spv output, syntax, and APA 7 narrative so you can explain every methodological choice confidently.

## 4. Five Quality Criteria and Transparent Pricing

Selecting support purely on the lowest quote often backfires when flawed tests force months of rework. Evaluate every provider on five benchmarks:

- **Doctoral-level expertise:** Look for verified competence in biostatistics, psychometrics, or quantitative research methods.
- **Assumption and effect-size discipline:** Demand assumption screening and effect sizes ([Cohen, 1992](https://doi.org/10.1037/0033-2909.112.1.155)) alongside exact p-values.
- **Transparent ethics without false promises:** Avoid unrealistic claims and insist on auditable outputs and syntax.
- **Data confidentiality:** Ensure personal identifiers are anonymized and files remain strictly protected.
- **Scope-based pricing:** Fees reflect study tier and analytical complexity. Review 2026 cost ranges in our [SPSS Analysis Pricing](/en/blog/spss-analiz-ucretleri) guide, or choose collaborative decision coaching via our [SPSS Consulting Service](/en/spss-danismanlik-hizmeti).

## 5. Frequently Asked Questions (FAQ)

### What files are delivered after completing the analysis?

Deliverables include the cleaned .sav dataset, complete .spv output file, reproducible syntax logs, publication-ready APA 7 Word tables, and clear narrative interpretation for every hypothesis.

### Can you work with a raw Excel export from Google Forms or Qualtrics?

Yes. Raw survey exports are coded, reverse-scored, screened for duplicates, missing data, and outliers, and converted into a properly labeled .sav file before testing.

### What if I am unsure which statistical tests fit my hypotheses?

Simply share your research questions, scales, and dataset. Our specialists evaluate your measurement levels and distributions to recommend the exact parametric or non-parametric test plan.

### How long does a typical thesis or article analysis take?

Standard thesis and manuscript packages typically take 3–5 business days, while advanced multivariate models take 5–8 business days, with exact dates confirmed upfront.

### How are participant privacy and academic ethics safeguarded?

We advise stripping direct identifiers before sharing files; datasets are handled confidentially solely by the assigned analyst and never shared with third parties.

## 6. Move Forward Confidently with Expert Support

Postponing your quantitative section increases time pressure and revision risk, whereas structured SPSS analysis support strengthens the scientific core of your manuscript or thesis. At Kutup Akademi, our all-doctoral team of statistics, biostatistics, and psychometrics specialists guides every step—from data cleaning and assumption checks to effect sizes and APA 7 tables—quickly, transparently, and seamlessly.

If your dataset, research questions, and deadline are ready, share your scope to receive a tailored plan and quote within 24 hours via our [free price quote form](/en/fiyat-talebi). For quick guidance on scope, file readiness, or turnaround times, reach our team directly on [WhatsApp](https://wa.me/905078334417).

## References

- Büyüköztürk, Ş. (2018). *Sosyal bilimler için veri analizi el kitabı: İstatistik, araştırma deseni, SPSS uygulamaları ve yorum* (24th ed.). Pegem Akademi. https://doi.org/10.14527/9789756802748
- Cohen, J. (1992). A power primer. *Psychological Bulletin*, 112(1), 155–159. https://doi.org/10.1037/0033-2909.112.1.155
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863`,
    },
  },
  {
    slug: 'spss-analiz-ucretleri',
    keywords: 'SPSS analiz ücretleri, SPSS danışmanlık fiyatları, istatistik danışmanlığı, veri analizi fiyat teklifi, SPSS analysis pricing',
    lastModified: '2026-12-29T10:30:00.000Z',
    tr: {
      title: 'SPSS Analiz Ücretleri 2026: Kapsam ve Fiyat Aralıkları',
      description: 'SPSS analiz ücretleri 2026: Lisans, YL, doktora ve YEM/PROCESS için tahmini fiyat aralıkları, teslim süresi ve APA 7 dosya kapsamını hemen inceleyin.',
      summary: '- 2026 yılında SPSS istatistik desteği kapsamı; temel ödev analizinden doktora/YEM modellerine kadar kademeli fiyat aralıklarıyla planlanır.\n- Teklif yalnızca katılımcı sayısına değil; değişken yoğunluğu, çok değişkenli test düzeyi ve APA 7 raporlama kapsamına göre belirlenir.\n- Her teslim paketi temiz .sav dosyası, .spv çıktısı ve APA 7 Word tablolarını şeffaf takvimle içerir.',
      introduction: '', goal: '', steps: [], checks: [], mistakes: [], faq: [],
      customContent: `# SPSS Analiz Ücretleri 2026: Kapsam ve Fiyat Aralıkları

**SPSS analiz ücretleri**, 2026 akademik döneminde çalışmanın düzeyine, veri yapısına, hipotez sayısına ve kullanılacak istatistiksel modellerin karmaşıklığına göre kademeli olarak belirlenir. Temel betimsel testler ile çok değişkenli tez veya makale modelleri aynı metodolojik emeği gerektirmediğinden, fiyatlandırma sabit tek tarife yerine şeffaf kapsam aralıklarına dayanır.

Akademisyenler ve lisansüstü öğrenciler için gerçekçi bir bütçe planı oluşturmanın en pratik yolu, hem 2026 tahmini fiyat bantlarını hem de teslim edilen dosya kapsamını bir arada görmektir. Aşağıdaki tabloda çalışma düzeylerine göre öngörülen aralıkları ve teklifi şekillendiren teknik ölçütleri inceleyebilirsiniz.

## 2026 Çalışma Düzeyine Göre Tahmini Fiyat Aralıkları ve Teslimat Kapsamı

Aşağıdaki tablo, 2026 yılı için **tahmini referans aralıklarını** ve teslim paketlerini özetler; net tutar, veri dosyanız ve hipotezleriniz incelendikten sonra yazılı olarak paylaşılır:

| Çalışma Düzeyi & Kapsam | Tipik İstatistiksel Yöntemler | Ortalama Teslim Süresi | Teslim Edilen Dosyalar | 2026 Tahmini Fiyat Bandı |
| :--- | :--- | :---: | :--- | :---: |
| **Ders / Ödev & Temel Analiz** | Betimsel istatistikler, normallik, t-testi, Mann-Whitney U, tek yönlü ANOVA, ki-kare | 1 – 3 iş günü | Temiz .sav, .spv çıktı, kısa Word APA 7 tablo | **3.000 TL – 6.000 TL** |
| **Yüksek Lisans Tezi / Hakemli Makale (Orta)** | Ölçek puanlama & ters maddeler, Cronbach alfa / McDonald omega, korelasyon, çoklu regresyon, AFA | 3 – 5 iş günü | Temiz .sav, .spv, tekrar üretilebilir syntax, tam APA 7 Word tabloları + yorum | **6.000 TL – 12.000 TL** |
| **Doktora Tezi / İleri Çok Değişkenli Model** | SPSS PROCESS (Model 1/4/6/7/14 aracılık-düzenleyicilik), AMOS DFA/YEM, MANOVA, karma ANOVA, lojistik regresyon | 5 – 8 iş günü | Tüm analiz dosyaları (.sav, .spv, .amw), uyum indeksleri, etki büyüklükleri, kapsamlı APA 7 bulgular raporu | **12.000 TL – 22.000 TL+** |

## SPSS Programı Kaç TL? Yazılım Lisansı ile Danışmanlık Farkı

“SPSS ne kadar?” sorusu iki farklı konuyu ifade edebilir: IBM SPSS Statistics yazılımının kendi lisans bedeli ya da profesyonel istatistik danışmanlığı maliyeti. Bu sayfa akademik analiz desteğinin fiyatlandırma mantığını açıklar; yazılım lisans ücretini doğrudan IBM belirler.

- IBM güncel abonelik ve kalıcı lisans seçeneklerini [IBM SPSS Statistics fiyatlandırma sayfasında](https://www.ibm.com/products/spss-statistics/pricing) yayımlar.
- Öğrenci, kampüs ve ticari planlar ülkeye göre değişir ve vergiler ayrıca hesaplanır.
- Satın almadan önce ücretsiz deneme sürümü değerlendirilebilir; ayrıca üniversitenizin kampüs lisansı olup olmadığını bilgi işlem biriminden öğrenebilirsiniz.

## SPSS Analiz Ücretleri Neden Sabit Değildir?

Her veri seti, her hipotez yapısı ve her araştırma deseni aynı miktarda metodolojik uzmanlık, zaman ve raporlama emeği gerektirmez. Aynı yazılım kullanılsa bile bir çalışma yalnızca temel grup karşılaştırmalarıyla tamamlanabilirken, hakemli bir dergi makalesi veya doktora tezi faktör analizi, aracılık modeli veya ileri düzey çok değişkenli testler gerektirir.

### Birinci Parametre: Analiz Yoğunluğu

Fiyatlandırmayı etkileyen ilk temel unsur, analizin yoğunluğudur. Buradaki yoğunluk yalnızca katılımcı sayısının (N) fazlalığı değildir; değişken adedi, ölçek ve alt boyut sayısı, hipotez listesi ve raporlanacak APA 7 tablo miktarı bu yoğunluğu oluşturur.

- Daha fazla değişken, daha ayrıntılı veri temizliği, ters madde kontrolü ve kodlama denetimi gerektirir.
- Daha fazla hipotez, uygulanacak test ve varsayım denetimi sayısını artırır.
- Çok sayıda alt boyut ve tablo, bulguların akademik dilde yorumlama süresini uzatır.

### İkinci Parametre: Tek Değişkenli ve Çok Değişkenli Analiz Seviyesi

İkinci belirleyici unsur, analizin teknik seviyesidir. Tek değişkenli (univariate) işlemler daha sınırlı adımlar içerirken; çok değişkenli (multivariate) analizler çok daha sıkı varsayım denetimi ve şeffaf istatistiksel raporlama gerektirir ([Wilkinson & Task Force on Statistical Inference, 1999](https://doi.org/10.1037/0003-066X.54.8.594); [Appelbaum vd., 2018](https://doi.org/10.1037/amp0000191)).

- **Tek Değişkenli (Univariate) Analizler:** Frekans dağılımları, betimsel istatistikler ve temel iki/çok grup karşılaştırmaları bu grupta yer alır; işlem adımları sınırlı olduğundan bütçe görece daha ekonomiktir.
- **Çok Değişkenli (Multivariate) Analizler:** Çoklu regresyon, karma desenli ANOVA, faktör analizi, aracılık-düzenleyicilik (PROCESS) ve yapısal eşitlik modellemesi (AMOS/SmartPLS) bu seviyededir; veri hazırlığı, uyum indeksleri ve APA 7 raporlaması çok daha titiz yürütülür.

## Hakemli Makale ve Tez Çalışmalarında Ek Maliyet Etkenleri

Akademik çalışmalarda teklif aralığının alt veya üst banda yaklaşmasına yol açan başlıca ek etkenler şunlardır:

- Ham veride yüksek oranda eksik değer, tutarsız kodlama veya çok sayıda ters madde bulunması,
- Tek veri setinde hem geçerlik-güvenirlik (AFA/DFA) hem çoklu hipotez testlerinin birlikte istenmesi,
- Acil teslim takvimi gereksinimi,
- Raporlamanın İngilizce hakemli dergi (SCI/SSCI) formatına göre hazırlanması.

## Veri Analizi Fiyat Teklifi Alırken Hangi Bilgileri Paylaşmalısınız?

Doğru ve hızlı bir **veri analizi fiyat teklifi** alabilmek için şu beş bilgiyi iletmeniz yeterlidir:

- Çalışmanın türü (hakemli makale, doçentlik çalışması, doktora/yüksek lisans tezi veya ders ödevi),
- Veri setinin formatı (.sav, Excel veya ham anket çıktısı),
- Değişken, ölçek ve alt boyut sayısı,
- Araştırma soruları veya hipotez listesi,
- Hedef teslim tarihi ve raporlama dili (Türkçe / İngilizce).

Uçtan uca uzman ekip desteği için [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamıza, 7 aşamalı teknik süreci görmek için [7 Adımda SPSS Veri Analizi Rehberi](/spss-veri-analizi-yaptirma-2) sayfamıza ve analizi kendiniz yürütürken karar desteği almak için [SPSS Danışmanlık Hizmeti](/spss-danismanlik-hizmeti) sayfamıza göz atabilirsiniz.

## Sık Sorulan Sorular

### Katılımcı sayısı (N) tek başına fiyatı belirler mi?

Hayır. 150 kişilik ancak 12 hipotezli ve çok değişkenli bir model, 600 kişilik yalnızca betimsel analiz içeren bir çalışmadan daha fazla uzmanlık ve zaman gerektirir.

### Analiz sonrası jüriden veya hakemden revizyon gelirse süreç nasıl işler?

Kapsam içinde yapılan analizlerle ilgili tablo açıklamaları, ek varsayım kontrolleri veya metodolojik sorular için destek süreci teklif aşamasında şeffaf biçimde netleştirilir.

### Net fiyat teklifi ne kadar sürede iletilir?

Veri dosyanızı (veya değişken özetinizi) ve hipotezlerinizi paylaştığınızda çalışmanızın yoğunluğu ve analiz seviyesi incelenerek genellikle aynı gün içinde size özel net teklif sunulur.

### Ders ödevi ile tez/makale paketleri arasındaki temel fark nedir?

Ders ödevlerinde kapsam genellikle 2–4 temel hipotez ve kısa özet tablolarla sınırlıdır. Makale ve tez çalışmalarında ise veri temizliği, ters madde doğrulaması, etki büyüklükleri, eksiksiz varsayım testleri ve savunulabilir APA 7 bulgular bölümü birlikte teslim edilir.

## Çalışmanız İçin Net ve Şeffaf Teklif Alın

Genel tahminlerle vakit kaybetmek yerine çalışmanızın gerçek kapsamına göre net bir plan oluşturmak en sağlıklı adımdır. Kutup Akademi ekibi olarak veri setinizi, hipotez yapınızı ve hedef raporlama standardınızı inceleyip size şeffaf bir yol haritası sunuyoruz.

Makaleniz veya teziniz için **SPSS analiz ücretleri** konusunda aynı gün içinde net bilgi almak üzere [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya hızlı ön değerlendirme için doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) bizimle iletişime geçebilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Wilkinson, L., & Task Force on Statistical Inference. (1999). Statistical methods in psychology journals: Guidelines and explanations. *American Psychologist*, 54(8), 594–604. https://doi.org/10.1037/0003-066X.54.8.594`,
    },
    en: {
      title: 'SPSS Analysis Pricing 2026: Scope, Turnaround & Cost Ranges',
      description: "Explore 2026 SPSS analysis pricing ranges for coursework, master's theses, dissertations, and SEM/PROCESS models, including turnaround times and APA 7 files.",
      summary: '- 2026 SPSS analysis consulting tiers scale transparently from basic coursework tests to doctoral multivariate and SEM/PROCESS models.\n- Quotes depend on variable intensity, analytical complexity, and APA 7 reporting depth rather than sample size alone.\n- Every delivery package includes cleaned .sav files, full .spv outputs, syntax logs, and clear turnaround schedules.',
      introduction: '', goal: '', steps: [], checks: [], mistakes: [], faq: [],
      customContent: `# SPSS Analysis Pricing 2026: Scope, Turnaround & Cost Ranges

**SPSS analysis pricing** in 2026 scales according to study level, dataset structure, hypothesis count, and statistical complexity rather than a single flat fee. Because basic descriptive comparisons and advanced multivariate models demand very different levels of methodological work, transparent consulting quotes are grouped into clear scope tiers.

Understanding estimated 2026 cost brackets alongside included deliverables helps academics and graduate researchers budget realistically. Below is our transparent breakdown of turnaround times, deliverables, and technical cost drivers.

## 2026 Estimated Pricing Tiers, Turnaround, and Deliverables

The table below outlines **estimated 2026 reference ranges** (denominated in TRY for our Turkey-based academic consulting team, with equivalent international quotes provided upon review); final pricing is confirmed in writing once your dataset and hypotheses are evaluated:

| Study Tier & Scope | Typical Statistical Procedures | Typical Turnaround | Included Deliverables | 2026 Estimated Range |
| :--- | :--- | :---: | :--- | :---: |
| **Coursework & Basic Analysis** | Descriptives, normality checks, t-tests, Mann-Whitney U, one-way ANOVA, chi-square | 1 – 3 business days | Cleaned .sav, .spv output, concise APA 7 Word tables | **3,000 – 6,000 TRY** |
| **Master's Thesis / Journal Article (Intermediate)** | Scale scoring & reverse items, Cronbach's alpha / McDonald's omega, correlation, multiple regression, EFA | 3 – 5 business days | Cleaned .sav, .spv, reproducible syntax, full APA 7 Word tables + interpretation | **6,000 – 12,000 TRY** |
| **Doctoral Dissertation / Advanced Multivariate** | SPSS PROCESS (Models 1/4/6/7/14 mediation-moderation), AMOS CFA/SEM, MANOVA, mixed ANOVA, logistic regression | 5 – 8 business days | All analysis files (.sav, .spv, .amw), fit indices, effect sizes, full APA 7 findings report | **12,000 – 22,000+ TRY** |

## How Much Does SPSS Cost? License Fee vs. Consulting Fee

The question “How much does SPSS cost?” can refer either to the IBM SPSS Statistics software license or to professional statistical consulting. This guide explains consulting cost structure; software licensing is set directly by IBM.

- IBM publishes current subscription and perpetual options on the [IBM SPSS Statistics pricing page](https://www.ibm.com/products/spss-statistics/pricing).
- Campus, student, and commercial plans vary by region and exclude local taxes.
- A free trial is available, and many universities provide campus licenses through their IT departments.

## Why Is SPSS Analysis Pricing Not Fixed?

Every dataset and research design demands a different level of methodological care, assumption testing, and reporting time. Even when the same software is used, one study may need only basic group comparisons while a journal manuscript or dissertation requires factor validation, mediation testing, or structural modeling.

### First Parameter: Analysis Intensity

The first core factor is analysis intensity. Intensity does not mean sample size (N) alone; it reflects the number of variables, scales, subdimensions, hypotheses, and APA 7 tables to be verified and interpreted.

- More variables require deeper data cleaning, reverse-item verification, and coding audits.
- More hypotheses require additional statistical tests and assumption verification.
- More subdimensions and outputs increase academic interpretation and reporting time.

### Second Parameter: Univariate vs. Multivariate Complexity

The second key driver is technical complexity. Moving from univariate summaries to multivariate modeling requires stricter assumption checks and transparent statistical reporting ([Wilkinson & Task Force on Statistical Inference, 1999](https://doi.org/10.1037/0003-066X.54.8.594); [Appelbaum et al., 2018](https://doi.org/10.1037/amp0000191)).

- **Univariate Analyses:** Frequencies, descriptive statistics, and straightforward group comparisons involve fewer steps and therefore remain in the most economical range.
- **Multivariate Analyses:** Multiple regression, mixed-design ANOVA, factor analysis, moderation-mediation (PROCESS), and structural equation modeling (AMOS/SmartPLS) require deeper diagnostic verification and comprehensive APA 7 reporting.

## Additional Cost Drivers in Theses and Peer-Reviewed Articles

Several practical factors determine whether a quote sits near the lower or upper end of a tier:

- Extensive missing data, inconsistent coding, or large sets of reverse-scored items in raw exports,
- Combining psychometric scale validation (EFA/CFA) with multi-hypothesis testing in one dataset,
- Urgent turnaround deadlines,
- Bilingual or target-journal (SCI/SSCI) APA 7 reporting requirements.

## What Information Should You Prepare for a Quote?

To receive an accurate, transparent **statistical consulting quote**, keep these five details ready:

- Study type (journal manuscript, doctoral dissertation, master's thesis, or coursework),
- Dataset format (.sav, Excel, or raw survey export),
- Number of variables, scales, and subdimensions,
- List of research questions or hypotheses,
- Target deadline and preferred reporting language (English / Turkish).

For full-service doctoral execution see our [SPSS analysis service](/en/spss-analizi-yaptirma) page, to follow every technical step see our [7-Step SPSS Data Analysis Guide](/en/spss-veri-analizi-yaptirma-2), and for collaborative advisory sessions visit our [SPSS Consulting Service](/en/spss-danismanlik-hizmeti).

## Frequently Asked Questions

### Does sample size (N) alone determine the consulting fee?

No. A dataset of 150 participants tested with 12 multivariate hypotheses requires significantly more analytical work and expertise than a 600-participant dataset requiring only descriptive statistics.

### What happens if a thesis committee or journal reviewer requests clarifications?

Support terms for table explanations, assumption checks, and follow-up methodological questions are clarified transparently before work begins.

### How quickly can I receive a clear project quote?

Once you share your variable summary and hypotheses, our team reviews the analytical scope and typically delivers a tailored quote the same day.

### How do coursework quotes differ from thesis or manuscript packages?

Coursework usually involves 2–4 foundational tests and concise summary tables, whereas theses and journal articles require comprehensive data cleaning, assumption diagnostics, effect sizes, reproducible syntax, and full APA 7 findings prose.

## Request a Clear Quote for Your Study

Rather than relying on rough estimates, the most reliable step is having your actual research scope reviewed by our specialists. At Kutup Akademi, we evaluate your dataset structure, hypotheses, and APA 7 reporting goals to provide a clear, transparent plan.

To receive exact **SPSS analysis pricing** for your manuscript or thesis the same day, submit your details through our [price quote form](/en/fiyat-talebi) or message us directly on [WhatsApp](https://wa.me/905078334417) for a quick preliminary assessment.

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Wilkinson, L., & Task Force on Statistical Inference. (1999). Statistical methods in psychology journals: Guidelines and explanations. *American Psychologist*, 54(8), 594–604. https://doi.org/10.1037/0003-066X.54.8.594`,
    },
  },
  {
    slug: 'spss-ile-stres-ve-basa-cikma-stratejileri-analizi',
    keywords: 'algılanan stres ölçeği, stresle başa çıkma tarzları ölçeği, PSS-10, Brief COPE, ters madde kodlama, hiyerarşik regresyon, SPSS, APA 7, perceived stress scale SPSS',
    lastModified: '2026-12-29T15:00:00.000Z',
    coverImage: 'algilanan-stres-olcegi-spss-analizi-kapak-tr.webp',
    coverImageEn: 'perceived-stress-scale-spss-analysis-cover-en.webp',
    tr: {
      title: 'Algılanan Stres Ölçeği (PSS) ve Stresle Başa Çıkma SPSS Analizi Rehberi',
      description: 'Algılanan stres ölçeği (PSS-10) puanlama, ters madde kodlama, SBTÖ/Brief COPE ve hiyerarşik regresyon SPSS analizi ile APA 7 raporlama rehberini inceleyin.',
      summary: '- Akademik makaleler, doçentlik dosyaları ve psikoloji tezlerinde PSS-10, PSS-14, SBTÖ ve Brief COPE ölçeklerinin SPSS puanlama kurallarını açıklar.\n- Ters madde dönüştürme (4, 5, 7, 8), alt boyut Compute Variable formülleri ve Cronbach alfa / McDonald omega güvenirlik adımlarını sunar.\n- Hiyerarşik çoklu regresyon (ΔR², β, VIF) uygulama sırası ve kopyala-yapıştır APA 7 raporlama tablosunu içerir.',
      coverAlt: 'Algılanan stres ölçeği (PSS-10), stresle başa çıkma tarzları ölçeği, ters madde kodlama ve hiyerarşik regresyon SPSS analizi kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Algılanan Stres Ölçeği (PSS) ve Stresle Başa Çıkma SPSS Analizi Rehberi

**Algılanan stres ölçeği** ve başa çıkma stratejileri verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; ters maddelerin doğru dönüştürülmesi, alt boyut toplam puanlarının hesaplanması, örneklem içi güvenirlik doğrulaması ve araştırma hipotezine uygun hiyerarşik çoklu regresyon modellerinin kurulması sürecidir. Hakemli dergi makaleleri, doçentlik yayınları ve psikoloji tezlerinde her aşamanın denetlenebilir raporlanması gerekir.

## 1. Akademik Çalışmalarda Kullanılan Stres ve Başa Çıkma Ölçekleri

Psikoloji, sağlık bilimleri, eğitim ve örgütsel davranış araştırmalarında stres algısını ve başa çıkma tepkilerini ölçmek için standart psikometrik araçlar kullanılır. Doğru istatistiksel stratejiyi seçmeden önce kullanılan ölçeğin puan aralığı, alt boyut yapısı ve Türkçe uyarlama kanıtı netleştirilmelidir.

| Ölçek | Özgün Kaynak | Türkçe Uyarlama | Madde ve Puanlama | Temel Alt Boyutlar / Çıktı |
| :--- | :--- | :--- | :--- | :--- |
| **PSS-14 (Algılanan Stres Ölçeği)** | Cohen vd. (1983) | Eskin vd. (2013) | 14 madde, 0–4 Likert (0–56) | Yetersiz öz-yeterlik algısı + Stres/rahatsızlık algısı |
| **PSS-10 (Kısa Form)** | Cohen & Williamson (1988) | Eskin vd. (2013) | 10 madde, 0–4 Likert (0–40) | Tek toplam puan veya 2 alt boyut (4 ters madde) |
| **SBTÖ (Stresle Başa Çıkma Tarzları Ölçeği)** | Folkman & Lazarus (1980) | Şahin & Durak (1995) | 30 madde, 0–3 Likert | Kendine güvenli, iyimser, çaresiz, boyun eğici, sosyal destek arama |
| **Brief COPE** | Carver (1997) | Bacanlı vd. (2013) | 28 madde, 1–4 Likert | 14 ikişer maddelik strateji (problem ve duygu odaklı kümeler) |

Hakemli dergilerde ölçek seçimi kadar, ölçeğin orijinal ve Türkçe uyarlama makalelerinin eksiksiz atıflanması da değerlendirme ölçütüdür. Örneğin Eskin ve arkadaşları (2013), PSS-14 ve PSS-10 formlarının Türk örneklemlerinde yüksek iç tutarlılık gösterdiğini raporlarken, Şahin ve Durak (1995) SBTÖ alt boyutlarının etkili (problem odaklı) ve etkisiz (duygu/çaresizlik odaklı) başa çıkma tarzlarını ayırdığını ortaya koymuştur.

## 2. SPSS'te Algılanan Stres Ölçeği Puanlama ve Ters Madde Kodlama

Stres ölçeklerinde yapılan en sık metodolojik hata, olumlu ifadeli maddeleri ters çevirmeden doğrudan toplam puan almaktır. PSS-10 formunda **4, 5, 7 ve 8. maddeler** (PSS-14'te 4, 5, 6, 7, 9, 10 ve 13. maddeler) olumlu başa çıkma algısını ölçer ve ters puanlanmalıdır.

### Adım 1: Ters Maddeleri Yeni Değişkene Dönüştürme (Recode)

1. Ham veriyi korumak için **Transform > Recode into Different Variables** yolunu izleyin (asla Recode into Same Variables kullanarak orijinal sütunların üzerine yazmayın).
2. PSS-10 için pss4, pss5, pss7 ve pss8 değişkenlerini sağ panele aktarın ve yeni adlar verin (ör. pss4_r, pss5_r, pss7_r, pss8_r).
3. **Old and New Values** penceresinde 0–4 Likert kodlaması için 0 → 4, 1 → 3, 2 → 2, 3 → 1 ve 4 → 0 eşleşmelerini tanımlayıp **Continue > OK** adımıyla uygulayın.

### Adım 2: Toplam ve Alt Boyut Puanlarını Hesaplama (Compute Variable)

1. **Transform > Compute Variable** penceresini açın ve Target Variable kutusuna PSS10_Toplam yazın.
2. Eksik yanıtı olmayan katılımcılarda doğrudan SUM(pss1, pss2, pss3, pss4_r, pss5_r, pss6, pss7_r, pss8_r, pss9, pss10) formülünü kullanın.
3. SBTÖ için beş alt boyutun her birini ayrı ayrı tanımlayın; örneğin kendine güvenli yaklaşım ile çaresiz yaklaşım puanlarını ayrı değişkenler hâlinde hesaplayıp genel tek bir toplam puan almaktan kaçının. Çünkü **stresle başa çıkma tarzları ölçeği** zıt yönlü stratejileri barındırır ve tüm maddelerin tek toplamda toplanması kuramsal olarak hatalıdır.

## 3. Örnekleminizde Güvenirlik ve Yapı Geçerliği Kontrolü

Bir ölçeğin uyarlama makalesinde yüksek güvenirlik raporlanmış olması, sizin örnekleminizde de aynı iç tutarlılığın sağlandığını kanıtlamaz. Hem SCI/SSCI dergileri hem de tez jürileri, mevcut çalışma verisi üzerinden hesaplanan Cronbach alfa ve madde-toplam korelasyonlarını görmek ister.

- **Analyze > Scale > Reliability Analysis** menüsüne ters çevrilmiş maddelerle birlikte ölçek maddelerini ekleyin.
- **Statistics** penceresinde Item, Scale, Scale if item deleted ve Correlations seçeneklerini işaretleyin; iç tutarlılık eşiği genellikle .70 ve üzeri olarak değerlendirilir.
- Çok boyutlu Brief COPE veya SBTÖ verilerinde Cronbach alfa değerini tüm ölçek için değil, her bir alt boyut için ayrı ayrı raporlayın. Tau-eşdeğerlik varsayımı zedeleniyorsa McDonald omega katsayısını ekleyin; ayrıntılı psikometrik eşikler için [geçerlik ve güvenirlik analizi](/blog/gecerlik-ve-guvenirlik-analizi) rehberimizi inceleyebilirsiniz.

## 4. Hiyerarşik Çoklu Regresyon Analizi (SPSS Uygulama Adımları)

Stres ve başa çıkma araştırmalarında temel soru genellikle şudur: Demografik faktörler kontrol edildiğinde, algılanan stres ve başa çıkma stratejileri psikolojik iyi oluşu, tükenmişliği veya akademik performansı ne düzeyde yordar? Bu soruyu sınamanın en güçlü yolu **hiyerarşik çoklu regresyon** modelidir.

1. **Varsayım Ön Kontrolü:** Sürekli bağımlı değişkenin artık dağılımını (P-P plot), eşvaryanslılığı (ZRESID × ZPRED saçılım grafiği), otokorelasyonu (Durbin–Watson ≈ 1.50–2.50) ve çoklu doğrusal bağlantıyı (VIF < 5, Tolerans > .20) kontrol edin.
2. **Blok Yapısını Kurma:** **Analyze > Regression > Linear** penceresinde bağımlı değişkeni Dependent kutusuna yerleştirin.
3. **Blok 1 (Kontrol Değişkenleri):** Yaş, cinsiyet (kukla kodlu) veya çalışma süresi gibi kontrol değişkenlerini Independent(s) alanına koyun ve **Next** düğmesine basın.
4. **Blok 2 (Algılanan Stres):** PSS10_Toplam değişkenini ekleyin ve tekrar **Next** düğmesine basın.
5. **Blok 3 (Başa Çıkma Stratejileri):** Problem odaklı (kendine güvenli, iyimser) ve duygu odaklı (çaresiz, boyun eğici) başa çıkma alt boyutlarını ekleyin.
6. **İstatistik Seçenekleri:** **Statistics** düğmesinden R squared change, Descriptives, Part and partial correlations, Collinearity diagnostics ve Confidence intervals (95%) kutularını işaretleyerek çalıştırın.

Eğer hipoteziniz başa çıkma stratejisinin stres ile sonuç değişkeni arasındaki ilişkide aracı (M) veya düzenleyici (W) rol üstlendiğini öne sürüyorsa, standart hiyerarşik regresyon yerine [SPSS PROCESS makro rehberi](/blog/spss-process-makro-odev) sayfasındaki Model 4 veya Model 1 adımlarını izlemelisiniz.

## 5. Örnek Senaryo ve Kopyala-Yapıştır APA 7 Raporlama Tablosu

Aşağıdaki gösterim amaçlı senaryo, sağlık çalışanlarında (N = 240) algılanan stres ve başa çıkma tarzlarının mesleki tükenmişliği yordamasını hiyerarşik çoklu regresyonla inceleyen bir makale veya tez bulgusunu özetler.

| Model ve Yordayıcı Değişken | B | SH | β | t | p | VIF | ΔR² |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Adım 1 (Kontrol)** | | | | | | | .04* |
| Yaş | −0.18 | 0.08 | −.14 | −2.25 | .025 | 1.04 | |
| Çalışma yılı | 0.24 | 0.11 | .13 | 2.18 | .030 | 1.04 | |
| **Adım 2 (+ Stres)** | | | | | | | .29*** |
| Algılanan stres (PSS-10) | 0.72 | 0.07 | .54 | 10.29 | < .001 | 1.18 | |
| **Adım 3 (+ Başa Çıkma)** | | | | | | | .11*** |
| Kendine güvenli yaklaşım | −0.41 | 0.09 | −.24 | −4.56 | < .001 | 1.42 | |
| Çaresiz yaklaşım | 0.36 | 0.10 | .21 | 3.60 | < .001 | 1.49 | |

*Not.* Toplam açıklanan varyans R² = .44, Düzeltilmiş R² = .43, F(5, 234) = 36.74, p < .001. * p < .05, *** p < .001.

**APA 7 Örnek Raporlama Cümlesi:** Mesleki tükenmişliği yordayan değişkenleri belirlemek amacıyla üç aşamalı hiyerarşik çoklu regresyon analizi yürütülmüştür (Appelbaum vd., 2018). İlk adımda kontrol değişkenleri varyansın %4'ünü açıklamıştır (F(2, 237) = 4.94, p = .008). İkinci adımda **algılanan stres ölçeği** toplam puanı eklendiğinde açıklanan varyans anlamlı biçimde %29 artmıştır (ΔR² = .29, β = .54, p < .001). Üçüncü adımda başa çıkma tarzlarının eklenmesi modele %11 ek katkı sağlamıştır (ΔR² = .11, F(5, 234) = 36.74, p < .001); kendine güvenli yaklaşım tükenmişliği negatif (β = −.24, p < .001), çaresiz yaklaşım ise pozitif (β = .21, p < .001) yordamıştır.

Stres bulgularını klinik kaygı ölçekleriyle birlikte ele alıyorsanız [kaygı düzeyi SPSS analizi](/blog/spss-ile-kaygi-duzeyi-analizi) yazımızı, pozitif–negatif duygu ve duygu düzenleme modellerini ekliyorsanız [duyguların SPSS analizi](/blog/spss-ile-duygularin-analizi) rehberimizi inceleyebilirsiniz.

## 6. Sık Sorulan Sorular (SSS)

### PSS-10 mu yoksa PSS-14 mü kullanmalıyım?

Çoğu güncel hakemli dergi ve tez çalışması, psikometrik tutarlılığı daha yüksek ve katılımcı yükü daha düşük olduğu için 10 maddelik kısa formu (PSS-10) tercih eder. Önemli olan seçilen formun Türkçe uyarlama puanlama anahtarına sadık kalmak ve 4, 5, 7, 8. maddeleri eksiksiz ters kodlamaktır.

### Stresle Başa Çıkma Tarzları Ölçeği'nden tek bir toplam puan hesaplanır mı?

Hayır. SBTÖ ve Brief COPE birbirine zıt işlevli stratejileri (örneğin kendine güvenli yaklaşım ile çaresiz/boyun eğici yaklaşımı) birlikte içerir. Tüm maddeleri toplamak anlamlı farkları birbirini sıfırlayarak gizler; analizler mutlaka her alt boyut ayrı değişken olarak yürütülmelidir.

### Algılanan stres puanları normal dağılmıyorsa regresyon yapılabilir mi?

Çoklu regresyonda aranan temel koşul ham bağımsız değişkenin değil, regresyon artıklarının yaklaşık normal dağılması ve aşırı uç değerlerin modeli bozmamasıdır. Şiddetli çarpıklık veya eşvaryanslılık ihlali varsa SPSS'te 5.000 örneklemli bootstrap güven aralığı veya dayanıklı (robust) standart hatalar raporlanmalıdır.

### Kesitsel anket verisinde "stres tükenmişliğe neden olur" yazabilir miyim?

Hayır. Tek zamanlı kesitsel ölçümlerde regresyon katsayıları nedensel kanıt değil, istatistiksel yordama ve eşzamanlı ilişki gösterir. Bulgular "anlamlı yordayıcıdır" veya "pozitif ilişkilidir" diliyle raporlanmalı, nedensellik sınırlılığı tartışma bölümünde açıkça belirtilmelidir.

## 7. Akademik Çalışmanız İçin Uzman SPSS Analiz Desteği

Hakemli dergi makaleleri, doçentlik dosyaları, psikoloji tezleri ve uygulamalı ders araştırmaları için veri temizliği, ters kodlama doğrulaması, varsayım kontrolleri ve APA 7 bulgular tablolarının eksiksiz hazırlanması zaman ve metodolojik titizlik ister. Kutup Akademi doktora düzeyindeki uzman kadrosuyla temizlenmiş .sav dosyası, tam .spv çıktısı, tekrar üretilebilir syntax ve yayıma hazır APA 7 tablolarını şeffaf takvimle teslim eder.

Hizmet kapsamını ve teslim standartlarını incelemek için [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamızı ziyaret edebilir, projenize özel net süre ve ücret bilgisi için [fiyat teklifi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize yazabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Carver, C. S. (1997). You want to measure coping but your protocol's too long: Consider the brief COPE. *International Journal of Behavioral Medicine*, 4(1), 92–100. https://doi.org/10.1207/s15327558ijbm0401_6
- Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress. *Journal of Health and Social Behavior*, 24(4), 385–396. https://doi.org/10.2307/2136404
- Eskin, M., Harlak, H., Demirkıran, F., & Dereboy, Ç. (2013). Algılanan Stres Ölçeğinin Türkçeye uyarlanması: Güvenirlik ve geçerlik analizi. *Yeni Symposium*, 51(3), 132–140.
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863
- Şahin, N. H., & Durak, A. (1995). Stresle Başa Çıkma Tarzları Ölçeği: Üniversite öğrencileri için uyarlanması. *Türk Psikoloji Dergisi*, 10(34), 56–73.`,
    },
    en: {
      title: 'Perceived Stress Scale SPSS: Scoring & Hierarchical Regression Guide',
      description: 'Master perceived stress scale SPSS workflows: PSS-10 reverse coding, Brief COPE subscales, reliability checks, hierarchical regression, and APA 7 tables.',
      summary: '- Covers PSS-10, PSS-14, Ways of Coping, and Brief COPE scoring rules in IBM SPSS for journal articles and psychology theses.\n- Provides step-by-step Recode into Different Variables, Compute Variable syntax, and Cronbach alpha / McDonald omega reliability checks.\n- Includes a three-block hierarchical multiple regression workflow and a copy-paste APA 7 reporting table.',
      coverAlt: 'Perceived stress scale SPSS workflow cover showing PSS-10 reverse coding, Brief COPE subscales, and hierarchical regression output',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Perceived Stress Scale SPSS: Scoring & Hierarchical Regression Guide

Running a **perceived stress scale SPSS** analysis in peer-reviewed articles, clinical dissertations, and graduate theses requires accurate reverse coding of positively worded items, separate subscale computation for coping inventories, sample-specific reliability verification, and assumption-checked hierarchical multiple regression in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics). Clear documentation ensures every decision survives peer review.

## 1. Standard Stress and Coping Scales in Empirical Research

Before selecting an inferential test, researchers must verify item scaling, reverse-scored item numbers, and the psychometric dimensionality of each instrument. Combining opposite coping dimensions into one total score is a frequent source of reviewer rejection.

| Instrument | Original Citation | Items & Scale | Reverse Items | Recommended Scoring Output |
| :--- | :--- | :--- | :--- | :--- |
| **PSS-14** | Cohen et al. (1983) | 14 items, 0–4 Likert (0–56) | 4, 5, 6, 7, 9, 10, 13 | Total perceived stress score or two subscales |
| **PSS-10 (Short Form)** | Cohen & Williamson (1988) | 10 items, 0–4 Likert (0–40) | 4, 5, 7, 8 | Single total score (preferred in journal studies) |
| **Brief COPE** | Carver (1997) | 28 items, 1–4 Likert | None | 14 two-item strategies (problem vs. emotion clusters) |
| **Ways of Coping (SBTÖ)** | Folkman & Lazarus (1980) | 30 items, 0–3 Likert | Subscale-specific | 5 distinct adaptive and maladaptive subscales |

In international journals, reviewers expect both the original validation source (Cohen et al., 1983; Carver, 1997) and the local language adaptation reference when non-English forms are administered. Documenting exact item ranges (0–4 vs. 1–5) also prevents misinterpretation of descriptive means.

## 2. Perceived Stress Scale SPSS Scoring and Reverse Coding

The single most common scoring error on the PSS-10 is summing all ten items before inverting the four positively stated items (**items 4, 5, 7, and 8**). Always preserve raw responses by creating newly named reverse-coded variables rather than overwriting original columns.

### Step 1: Reverse Code Positive Items

1. Navigate to **Transform > Recode into Different Variables** in IBM SPSS.
2. Move pss4, pss5, pss7, and pss8 into the input box and assign clear output names (for example, pss4_r, pss5_r, pss7_r, pss8_r).
3. Click **Old and New Values** and map 0 → 4, 1 → 3, 2 → 2, 3 → 1, and 4 → 0 (or 1–5 to 5–1 if your survey platform exported 1-based integers), then click **Continue > OK**.

### Step 2: Compute Total and Coping Subscale Scores

1. Open **Transform > Compute Variable** and enter PSS10_Total as the target variable.
2. Apply SUM(pss1, pss2, pss3, pss4_r, pss5_r, pss6, pss7_r, pss8_r, pss9, pss10) after screening missing responses; if a participant skipped one item, use a rule-based prorated mean only when pre-specified in your protocol.
3. Compute each Brief COPE or Ways of Coping dimension as its own variable. Never sum problem-focused coping and avoidant coping into a single composite score, as opposing mechanisms cancel each other out.

## 3. Sample-Specific Reliability and Psychometric Verification

High reliability published in a prior validation study does not guarantee acceptable internal consistency in your own dataset. APA Journal Article Reporting Standards (Appelbaum et al., 2018) require reporting reliability estimates computed directly from your study sample.

- Go to **Analyze > Scale > Reliability Analysis**, enter the six standard PSS items plus the four reverse-coded items, and select **Alpha** (and **Omega** in SPSS 27+ when tau-equivalence is doubtful).
- Open **Statistics** and request Item, Scale, Scale if item deleted, and Inter-Item Correlations to spot coding mistakes immediately—any negative item-total correlation usually signals a missed reverse item.
- Compute internal consistency separately for every coping subscale. For full psychometric thresholds and construct validation workflows, consult our [validity and reliability analysis guide](/en/blog/validity-and-reliability-analysis).

## 4. Hierarchical Multiple Regression Steps in SPSS

When testing whether perceived stress and coping styles predict burnout, psychological distress, or academic performance beyond demographic covariates, **hierarchical multiple regression** isolates each theoretical block's incremental variance (ΔR²).

1. **Check Regression Assumptions:** Inspect residual normality (P-P plot), homoscedasticity (ZRESID vs. ZPRED plot), independence of residuals (Durbin–Watson near 2.0), and multicollinearity (VIF < 5, Tolerance > .20).
2. **Configure Model Blocks:** Open **Analyze > Regression > Linear** and place your continuous outcome in the Dependent box.
3. **Block 1 (Covariates):** Add age, sex (dummy coded), or tenure in Independent(s), then click **Next**.
4. **Block 2 (Perceived Stress):** Add PSS10_Total and click **Next**.
5. **Block 3 (Coping Subscales):** Enter problem-focused and avoidant coping subscales into the third block.
6. **Request Diagnostics:** Under **Statistics**, enable R squared change, Descriptives, Part and partial correlations, Collinearity diagnostics, and 95% Confidence intervals before clicking **OK**.

If your theoretical framework posits that coping mediates (M) or moderates (W) the relationship between stress and an outcome, use bootstrap indirect-effect or interaction testing instead of standard hierarchical blocks—see our [SPSS PROCESS macro guide](/en/blog/spss-process-makro-odev) for Model 4 and Model 1 instructions.

## 5. Worked Example and APA 7 Reporting Table

The illustrative output below models occupational burnout among healthcare professionals (N = 240) across three hierarchical blocks, matching standard journal formatting.

| Step and Predictor | B | SE | β | t | p | VIF | ΔR² |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Step 1 (Covariates)** | | | | | | | .04* |
| Age | −0.18 | 0.08 | −.14 | −2.25 | .025 | 1.04 | |
| Years of experience | 0.24 | 0.11 | .13 | 2.18 | .030 | 1.04 | |
| **Step 2 (+ Stress)** | | | | | | | .29*** |
| Perceived stress (PSS-10) | 0.72 | 0.07 | .54 | 10.29 | < .001 | 1.18 | |
| **Step 3 (+ Coping)** | | | | | | | .11*** |
| Problem-focused coping | −0.41 | 0.09 | −.24 | −4.56 | < .001 | 1.42 | |
| Avoidant coping | 0.36 | 0.10 | .21 | 3.60 | < .001 | 1.49 | |

*Note.* Final model R² = .44, Adjusted R² = .43, F(5, 234) = 36.74, p < .001. * p < .05, *** p < .001.

**Sample APA 7 Results Paragraph:** A three-step hierarchical multiple regression evaluated predictors of occupational burnout (Appelbaum et al., 2018). In Step 1, demographic covariates explained 4% of variance, F(2, 237) = 4.94, p = .008. Adding perceived stress in Step 2 accounted for an additional 29% of variance, ΔR² = .29, β = .54, p < .001. In Step 3, coping subscales contributed a further 11% incremental variance, ΔR² = .11, F(5, 234) = 36.74, p < .001, with problem-focused coping predicting lower burnout (β = −.24, p < .001) and avoidant coping predicting higher burnout (β = .21, p < .001).

When extending stress models to clinical anxiety endpoints, review our [anxiety scale SPSS analysis guide](/en/blog/spss-ile-kaygi-duzeyi-analizi); for affect and emotion-regulation constructs, explore our [emotion scale SPSS guide](/en/blog/spss-ile-duygularin-analizi).

## 6. Frequently Asked Questions (FAQ)

### Should I choose PSS-10 or PSS-14 for a journal manuscript?

PSS-10 is recommended for most contemporary journal articles and dissertations because it demonstrates superior psychometric stability and lower respondent burden. Ensure your scoring script matches the exact 0–4 coding and reverse codes items 4, 5, 7, and 8.

### Can I calculate a single total score for Brief COPE?

No. Brief COPE captures conceptually distinct and often opposing strategies such as active coping versus behavioral disengagement. Summing all 28 items obscures meaningful relationships; always analyze individual subscales or theoretically justified problem-focused and avoidant clusters.

### What if my perceived stress scores are skewed?

Linear regression assumes approximately normal residuals rather than normally distributed raw predictors. When residuals show notable skewness or heteroscedasticity, request 5,000-sample bias-corrected bootstrap confidence intervals in SPSS and report them alongside standard OLS estimates.

### Does a significant regression beta prove that stress causes burnout?

No. Cross-sectional survey data demonstrate statistical prediction and association rather than causal sequence. Phrase conclusions using predictive terminology and acknowledge temporal limitations explicitly in your discussion section.

## 7. Expert Support for Your Psychology and Health Research

Preparing publication-ready datasets, verifying every reverse-coded item, diagnosing regression assumptions, and building clean APA 7 tables requires rigorous methodological oversight. At Kutup Akademi, our doctoral statisticians deliver cleaned .sav files, complete .spv outputs, reproducible SPSS syntax, and transparent APA 7 reporting packages for journal articles, dissertations, and graduate studies.

If you need hands-on execution for a **perceived stress scale SPSS** project, review our [SPSS analysis service](/en/spss-analizi-yaptirma), request a tailored timeline via our [price quote form](/en/fiyat-talebi), or message our methodology specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Carver, C. S. (1997). You want to measure coping but your protocol's too long: Consider the brief COPE. *International Journal of Behavioral Medicine*, 4(1), 92–100. https://doi.org/10.1207/s15327558ijbm0401_6
- Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress. *Journal of Health and Social Behavior*, 24(4), 385–396. https://doi.org/10.2307/2136404
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863`,
    },
  },
  {
    slug: 'spss-ile-kaygi-duzeyi-analizi',
    keywords: 'beck anksiyete ölçeği puanlama, durumluk ve sürekli kaygı ölçeği, STAI, kesme puanı, ön-test son-test, karma ANOVA, SPSS, APA 7, anxiety scale SPSS analysis',
    lastModified: '2026-12-29T15:00:00.000Z',
    coverImage: 'beck-anksiyete-olcegi-puanlama-stai-spss-kapak-tr.webp',
    coverImageEn: 'anxiety-scale-bai-stai-spss-analysis-cover-en.webp',
    tr: {
      title: 'Beck Anksiyete Ölçeği Puanlama, STAI ve Kaygı Düzeyi SPSS Analizi Rehberi',
      description: 'Beck anksiyete ölçeği puanlama (0–63 kesme değerleri), STAI ters kodlama, ön-test son-test ve karma ANOVA SPSS analizi ile APA 7 raporlama rehberini okuyun.',
      summary: '- Klinik psikoloji, tıp, hemşirelik ve eğitim çalışmalarında Beck Anksiyete Ölçeği (BAI) ve STAI ölçeklerinin SPSS puanlama adımlarını açıklar.\n- 0–63 BAI şiddet kesme puanları ile STAI-I (+50) ve STAI-II (+35) sabit değer ve ters madde formüllerini sunar.\n- Ön-test/son-test (eşleştirilmiş t, Wilcoxon) ile Grup × Zaman Karma ANOVA (η²p) uygulaması ve APA 7 raporlama şablonunu içerir.',
      coverAlt: 'Beck anksiyete ölçeği puanlama, durumluk ve sürekli kaygı ölçeği (STAI), ön-test son-test ve karma ANOVA SPSS analizi kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Beck Anksiyete Ölçeği Puanlama, STAI ve Kaygı Düzeyi SPSS Analizi Rehberi

**Beck anksiyete ölçeği puanlama** ve Durumluk–Sürekli Kaygı Ölçeği (STAI) verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; 0–63 şiddet kesme puanlarının doğru sınıflandırılması, STAI ters maddeleriyle sabit değerlerin hesaplanması ve deney–kontrol ön-test/son-test modellerinin Karma ANOVA veya eşleştirilmiş testlerle sınanması sürecidir. Hakemli tıp, klinik psikoloji ve tez çalışmalarında puanlama hatası tüm bulguları geçersiz kılar.

## 1. Beck Anksiyete Ölçeği (BAI) ve STAI Karşılaştırması

Kaygı araştırmalarında en sık kullanılan iki standart araç, klinik somatik belirtilere odaklanan Beck Anksiyete Ölçeği (BAI) ile durumsal ve yapısal kaygıyı ayıran Durumluk–Sürekli Kaygı Ölçeği (STAI) envanteridir. Araştırma desenine göre doğru ölçeğin seçilmesi, sonraki SPSS analizlerinin geçerliğini belirler.

| Ölçüt | Beck Anksiyete Ölçeği (BAI) | Durumluk Kaygı (STAI-I / TX-1) | Sürekli Kaygı (STAI-II / TX-2) |
| :--- | :--- | :--- | :--- |
| **Özgün Kaynak** | Beck vd. (1988) | Spielberger vd. (1970) | Spielberger vd. (1970) |
| **Türkçe Uyarlama** | Ulusoy, Şahin & Erkmen (1998) | Öner & Le Compte (1983) | Öner & Le Compte (1983) |
| **Madde ve Puanlama** | 21 madde, 0–3 Likert (0–63) | 20 madde, 1–4 Likert (20–80) | 20 madde, 1–4 Likert (20–80) |
| **Ters Madde Sayısı** | Yok (tüm maddeler düz) | 10 ters madde (1, 2, 5, 8, 10, 11, 15, 16, 19, 20) | 7 ters madde (21, 26, 27, 30, 33, 36, 39) |
| **Ölçtüğü Yapı** | Son 1 haftadaki somatik ve bilişsel anksiyete | O anki geçici gerginlik / endişe | Kalıcı bireysel kaygı eğilimi |

Klinik müdahale, cerrahi öncesi kaygı veya psikoterapi etkililiği makalelerinde genellikle hem BAI hem de STAI-I birlikte uygulanır; çünkü BAI bedensel belirtileri yakalarken **durumluk ve sürekli kaygı ölçeği** kısa süreli değişimi yapısal eğilimden ayırır.

## 2. SPSS'te Beck Anksiyete Ölçeği Puanlama, Kesme Puanları ve STAI Formülü

Anket platformları (Google Forms, Qualtrics) sıklıkla 0–3 ölçeğini 1–4 olarak dışa aktarır. Bu nedenle analizden önce mutlaka frekans tablosu kontrol edilmeli ve minimum/maksimum değerler doğrulanmalıdır.

### BAI 0–63 Şiddet Kesme Puanları ve SPSS Sınıflaması

BAI maddeleri 0 (Hiç) ile 3 (Ciddi düzeyde) arasında kodlandıktan sonra **Transform > Compute Variable** ile 21 maddenin toplamı alınır (BAI_Toplam = SUM(bai1 to bai21)). Kategorik klinik dağılım raporlamak için **Transform > Recode into Different Variables** ile şiddet grubu oluşturulur:

| BAI Toplam Puan Aralığı | Klinik Şiddet Düzeyi | İstatistiksel Kullanım Notu |
| :--- | :--- | :--- |
| **0 – 7** | Minimal düzeyde anksiyete | Tanımlayıcı frekans ve yüzde (%) tablosunda sunulur |
| **8 – 15** | Hafif düzeyde anksiyete | Grup karşılaştırmasında sürekli ham puan korunur |
| **16 – 25** | Orta düzeyde anksiyete | Klinik kesme üstü oranlar Ki-Kare ile karşılaştırılabilir |
| **26 – 63** | Şiddetli düzeyde anksiyete | Uç değer değil, klinik şiddet göstergesi olarak korunur |

*Önemli Metodolojik Uyarı:* **Beck anksiyete ölçeği puanlama** kategorileri tanımlayıcı tablolarda çok değerlidir; ancak ana hipotez testlerinde (t-testi, ANOVA, regresyon) sürekli 0–63 toplam puanı kategorilere bölmek istatistiksel gücü ciddi biçimde düşürür. Sürekli puanla test yapın, şiddet sınıflarını ek klinik bilgi olarak raporlayın.

### STAI-I ve STAI-II Sabit Değer ve Ters Kodlama Hesabı

Öner ve Le Compte (1983) Türkçe el kitabına göre **durumluk ve sürekli kaygı ölçeği** iki eşdeğer yolla hesaplanabilir:

1. **Klasik El Kitabı Yöntemi:** Doğrudan ifadelerin toplamından ters ifadelerin toplamı çıkarılır; elde edilen farka **Durumluk Kaygı (STAI-I) için +50**, **Sürekli Kaygı (STAI-II) için +35** sabit değeri eklenir.
2. **SPSS Recode Yöntemi (Önerilen):** Ters maddeler (1 → 4, 2 → 3, 3 → 2, 4 → 1) yeni değişkenlere dönüştürülür ve 20 maddenin tamamı toplanır. İki yöntem matematiksel olarak birebir aynı 20–80 puanını üretir; ancak Recode yöntemi sonrasında **Analyze > Scale > Reliability Analysis** ile Cronbach alfa hesaplamasını doğrudan mümkün kılar. Örneklem içi güvenirlik eşikleri için [geçerlik ve güvenirlik analizi](/blog/gecerlik-ve-guvenirlik-analizi) rehberimize bakabilirsiniz.

## 3. Ön-Test / Son-Test ve Karma ANOVA Analiz Stratejisi

Klinik psikoloji, hemşirelik ve tıp tezlerinde kaygı çoğunlukla bir müdahale (BDT oturumu, nefes egzersizi, ameliyat öncesi eğitim) öncesinde ve sonrasında ölçülür. Araştırma desenine göre doğru SPSS testi aşağıdaki matristen seçilmelidir:

| Araştırma Deseni | Varsayım Sağlanıyorsa (Parametrik) | Varsayım İhlali / Küçük N (Non-Parametrik) | Zorunlu Etki Büyüklüğü |
| :--- | :--- | :--- | :--- |
| **Tek grup ön-test / son-test** | Eşleştirilmiş Örneklem t-Testi | Wilcoxon İşaretli Sıralar Testi | Cohen d (veya r = Z / √N) |
| **Deney–Kontrol (2 zaman noktası)** | 2 × 2 Karma Desen ANOVA (Grup × Zaman) | Fark puanlarında Mann–Whitney U | Kısmi Eta-Kare (η²p) |
| **Deney–Kontrol (3+ ölçüm: izlem dâhil)** | Tekrarlı Ölçümler Karma ANOVA | Friedman + Bonferroni Wilcoxon | Kısmi Eta-Kare (η²p) + Greenhouse–Geisser |
| **Ön-test farklarını kontrol etme** | ANCOVA (Ön-test ortak değişken) | Sıralı / Bootstrap ANCOVA | Düzeltilmiş ortalama + η²p |

### SPSS'te 2 × 2 Karma Desen ANOVA Adımları

1. Veri dosyasını geniş (wide) formatta düzenleyin: Her katılımcı tek satırda, Grup (1 = Deney, 2 = Kontrol), BAI_OnTest ve BAI_SonTest ayrı sütunlarda yer alsın.
2. **Analyze > General Linear Model > Repeated Measures** menüsünü açın; Within-Subject Factor Name alanına Zaman, Number of Levels kutusuna 2 yazıp **Add > Define** tıklayın.
3. BAI_OnTest ve BAI_SonTest sütunlarını Within-Subjects Variables alanına, Grup değişkenini Between-Subjects Factor(s) kutusuna yerleştirin.
4. **Options** penceresinde Descriptive statistics, Estimates of effect size (η²p) ve Homogeneity tests seçeneklerini işaretleyin; **EM Means** altından Grup*Zaman etkileşimi için Bonferroni basit etki karşılaştırmasını etkinleştirip çalıştırın.

## 4. Örnek Müdahale Senaryosu ve Kopyala-Yapıştır APA 7 Raporlama

Aşağıdaki gösterim amaçlı klinik çalışma (N = 120; 60 deney, 60 kontrol), sekiz haftalık yapılandırılmış kaygı yönetimi programının BAI puanları üzerindeki etkisini 2 × 2 Karma Desen ANOVA ile değerlendirmektedir.

| Grup | Ön-Test Ort. (SS) | Son-Test Ort. (SS) | Grup İçi Değişim | Grup × Zaman Etkileşimi | Kısmi η²p |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **Deney Grubu (n = 60)** | 24.80 (5.42) | 11.40 (4.18) | −13.40 (p < .001) | F(1, 118) = 19.40, p < .001 | .14 |
| **Kontrol Grubu (n = 60)** | 24.20 (5.15) | 23.10 (5.08) | −1.10 (p = .240) | | |

**APA 7 Örnek Raporlama Cümlesi:** Sekiz haftalık müdahale programının kaygı düzeyine etkisini incelemek amacıyla 2 (Grup: Deney, Kontrol) × 2 (Zaman: Ön-Test, Son-Test) Karma Desen ANOVA uygulanmıştır (Appelbaum vd., 2018). Ön-test ölçümlerinde deney (Ort. = 24.80, SS = 5.42) ve kontrol (Ort. = 24.20, SS = 5.15) grupları arasında anlamlı başlangıç farkı bulunmamıştır (p = .534). Grup × Zaman etkileşimi istatistiksel olarak anlamlı ve büyük etki büyüklüğüne sahiptir, F(1, 118) = 19.40, p < .001, η²p = .14 (Lakens, 2013). Bonferroni düzeltmeli basit etki analizleri, deney grubunun son-test puanında anlamlı düşüş olduğunu (Ort. = 11.40, SS = 4.18, p < .001), kontrol grubunda ise anlamlı değişim görülmediğini (Ort. = 23.10, SS = 5.08, p = .240) göstermiştir.

Kaygıyı algılanan stres ve başa çıkma mekanizmalarıyla birlikte modellemek için [algılanan stres ölçeği SPSS analizi](/blog/spss-ile-stres-ve-basa-cikma-stratejileri-analizi) rehberimizi, klinik sağlık davranışlarıyla ilişkilendirmek için ise [sağlık psikolojisi testleri SPSS analizi](/blog/spss-ile-saglik-psikolojisi-testleri-analizleri) yazımızı inceleyebilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### Beck Anksiyete Ölçeği'nde ters kodlanan madde var mıdır?

Hayır. Beck Anksiyete Ölçeği'ndeki 21 maddenin tamamı aynı yönde (0 = Hiç, 3 = Ciddi düzeyde) puanlanır; ters kodlama gerekmez. Buna karşın STAI-I'de 10 madde, STAI-II'de ise 7 madde ters kodlanmalıdır.

### Beck Anksiyete Ölçeği 1–4 kodlandıysa ne yapmalıyım?

Çevrim içi anket formlarında 0–3 yerine 1–4 kodlama yapıldığında toplam puan 21 puan yüksek çıkar ve 0–63 şiddet kesme tablosu bozulur. Analiz öncesinde tüm maddelerden 1 çıkararak (veya Recode ile 1→0, 2→1, 3→2, 4→3 dönüştürerek) ölçeği 0–3 aralığına çekmelisiniz.

### Deney ve kontrol grubunda sadece son-testleri karşılaştırmak yeterli mi?

Hayır. Yalnızca son-test bağımsız örneklem t-testi yapmak, ön-test başlangıç düzeylerini ve grup içi değişim eğimini göz ardı eder. Hakemli tıp ve psikoloji dergileri 2 × 2 Karma ANOVA veya ön-testin kontrol edildiği ANCOVA raporlamasını bekler.

### BAI puanları sağa çarpık çıkarsa parametrik test kullanabilir miyim?

Toplum örneklemlerinde BAI puanlarının sağa çarpık olması sık görülür. Büyük örneklemlerde (n ≥ 30/grup) çarpıklık ve basıklık ±1.5–±2.0 sınırındaysa Karma ANOVA ve ANCOVA oldukça dayanıklıdır; şiddetli çarpıklık ve küçük örneklemde ise Wilcoxon, Mann–Whitney U veya bootstrap güven aralıklarıyla bulguyu doğrulamak en güvenli yoldur.

## 6. Klinik ve Akademik Araştırmalarınız İçin Uzman SPSS Desteği

Tıp uzmanlık tezleri, klinik psikoloji ve hemşirelik araştırmaları ile hakemli makalelerde ölçek puanlama, ters madde doğrulaması, Karma ANOVA / ANCOVA varsayım denetimi ve APA 7 raporlaması yüksek metodolojik özen gerektirir. Kutup Akademi doktora düzeyindeki analiz ekibi; temizlenmiş .sav veri dosyası, tam .spv çıktısı, tekrar üretilebilir syntax ve yayıma hazır APA 7 tablolarını zamanında ve şeffaf biçimde teslim eder.

Çalışmanızda **beck anksiyete ölçeği puanlama**, STAI ve ön-test/son-test analizleri için profesyonel destek almak üzere [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamızı inceleyebilir, [fiyat teklifi formundan](/fiyat-talebi) kapsamınızı iletebilir veya [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize doğrudan ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Beck, A. T., Epstein, N., Brown, G., & Steer, R. A. (1988). An inventory for measuring clinical anxiety: Psychometric properties. *Journal of Consulting and Clinical Psychology*, 56(6), 893–897. https://doi.org/10.1037/0022-006X.56.6.893
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863
- Öner, N., & Le Compte, A. (1983). *Durumluk-Sürekli Kaygı Envanteri El Kitabı*. Boğaziçi Üniversitesi Yayınları.
- Ulusoy, M., Şahin, N. H., & Erkmen, H. (1998). Turkish version of the Beck Anxiety Inventory: Psychometric properties. *Journal of Cognitive Psychotherapy*, 12(2), 163–172.`,
    },
    en: {
      title: 'Anxiety Scale SPSS Analysis: BAI, STAI & Pre–Post Mixed ANOVA Guide',
      description: 'Learn anxiety scale SPSS analysis for BAI and STAI: clinical cutoffs, reverse scoring, paired t-tests, mixed ANOVA interaction, and APA 7 reporting guide.',
      summary: '- Covers Beck Anxiety Inventory (BAI) and State-Trait Anxiety Inventory (STAI) scoring rules in IBM SPSS for clinical articles and theses.\n- Details BAI 0–63 severity cutoffs, STAI reverse-scored items, and sample-level reliability checks.\n- Walks through Pre–Post paired t-tests, Wilcoxon, 2 × 2 Mixed ANOVA (Group × Time, η²p), and APA 7 reporting templates.',
      coverAlt: 'Anxiety scale SPSS analysis guide cover showing BAI clinical cutoffs, STAI reverse scoring, and 2x2 Mixed ANOVA results',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Anxiety Scale SPSS Analysis: BAI, STAI & Pre–Post Mixed ANOVA Guide

Conducting an **anxiety scale SPSS analysis** for clinical trials, medical theses, and psychology manuscripts involves verifying 0–3 versus 1–4 response coding, applying Beck Anxiety Inventory (BAI) clinical severity cutoffs, reverse coding State-Trait Anxiety Inventory (STAI) items, and running pre–post paired tests or Group × Time Mixed ANOVA in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics). Accurate scoring protects every downstream inference.

## 1. Comparing BAI and STAI in Clinical and Academic Research

Researchers typically select between the Beck Anxiety Inventory (BAI) and the State-Trait Anxiety Inventory (STAI) depending on whether their study targets somatic clinical anxiety symptoms or distinguishes transient state tension from enduring trait disposition.

| Feature | Beck Anxiety Inventory (BAI) | State Anxiety (STAI-S / Form Y-1) | Trait Anxiety (STAI-T / Form Y-2) |
| :--- | :--- | :--- | :--- |
| **Original Source** | Beck et al. (1988) | Spielberger et al. (1970) | Spielberger et al. (1970) |
| **Items & Scale** | 21 items, 0–3 Likert (0–63) | 20 items, 1–4 Likert (20–80) | 20 items, 1–4 Likert (20–80) |
| **Reverse-Scored Items** | None (all positively keyed) | 10 items (1, 2, 5, 8, 10, 11, 15, 16, 19, 20) | 7–9 items depending on language form |
| **Primary Construct** | Past-week somatic and cognitive anxiety | Momentary situational anxiety | Stable baseline anxiety proneness |

Clinical intervention manuscripts frequently administer both instruments together: BAI documents clinically meaningful symptom reduction across severity bands, whereas STAI separates situational intervention effects from baseline personality differences.

## 2. BAI Clinical Cutoffs and STAI Reverse Coding in SPSS

Online survey tools often export 0–3 scales as 1–4 integers by default. Always inspect item minimum and maximum values via **Analyze > Descriptive Statistics > Frequencies** before computing total scores.

### BAI 0–63 Severity Cutoffs

Once all 21 items are verified on the 0–3 metric, open **Transform > Compute Variable** and calculate BAI_Total = SUM(bai1 to bai21). To report clinical severity distributions, use **Transform > Recode into Different Variables**:

| BAI Total Score | Clinical Severity Category | Analytical Guidance |
| :--- | :--- | :--- |
| **0 – 7** | Minimal anxiety | Report as descriptive counts and percentages |
| **8 – 15** | Mild anxiety | Keep continuous 0–63 score for primary hypothesis tests |
| **16 – 25** | Moderate anxiety | Compare clinical threshold rates via Chi-square if pre-specified |
| **26 – 63** | Severe anxiety | Retain as valid clinical scores rather than trimming as outliers |

*Methodological Note:* Severity categories enhance clinical interpretability in descriptive tables, but dichotomizing continuous BAI scores for primary t-tests or ANOVA discards statistical power. Test primary hypotheses on the continuous 0–63 total score and present severity shifts alongside it.

### STAI Reverse Scoring and Reliability Checks

1. Use **Transform > Recode into Different Variables** to invert anxiety-absent items (1 → 4, 2 → 3, 3 → 2, 4 → 1) into newly named columns so raw data stay untouched.
2. Compute State_Total and Trait_Total separately via **Transform > Compute Variable** (valid range: 20–80 per subscale).
3. Run **Analyze > Scale > Reliability Analysis** on the scored items to verify Cronbach alpha (typically ≥ .80 in clinical cohorts) and check item-total correlations for coding errors. For comprehensive psychometric reporting standards, review our [validity and reliability analysis guide](/en/blog/validity-and-reliability-analysis).

## 3. Anxiety Scale SPSS Analysis: Pre–Post and Mixed ANOVA

Intervention and longitudinal anxiety studies require matching the statistical model to both study design and distributional assumptions:

| Study Design | Parametric Test | Non-Parametric Alternative | Required Effect Size |
| :--- | :--- | :--- | :--- |
| **Single-group pre–post** | Paired-Samples t-Test | Wilcoxon Signed-Rank Test | Cohen d (or r = Z / √N) |
| **Intervention vs. Control (2 waves)** | 2 × 2 Mixed ANOVA (Group × Time) | Mann–Whitney U on change scores | Partial Eta Squared (η²p) |
| **Intervention vs. Control (3+ waves)** | Repeated-Measures Mixed ANOVA | Friedman + Bonferroni Wilcoxon | η²p + Greenhouse–Geisser ε |
| **Adjusting for baseline scores** | ANCOVA (Pre-test as covariate) | Rank / Bootstrap ANCOVA | Adjusted means + η²p |

### Step-by-Step 2 × 2 Mixed ANOVA in IBM SPSS

1. Structure your file in wide format with one participant per row and separate columns for Group (1 = Intervention, 2 = Control), BAI_Pre, and BAI_Post.
2. Open **Analyze > General Linear Model > Repeated Measures**, type Time as the Within-Subject Factor Name with 2 levels, and click **Add > Define**.
3. Move BAI_Pre and BAI_Post into Within-Subjects Variables and place Group in Between-Subjects Factor(s).
4. Under **Options**, check Descriptive statistics, Estimates of effect size, and Homogeneity tests. Under **EM Means**, move Group*Time to request Bonferroni simple-effect comparisons and click **OK**.

## 4. Worked Intervention Example and APA 7 Reporting Template

The illustrative clinical dataset below (N = 120; 60 intervention, 60 control) evaluates an eight-week structured anxiety reduction program using a 2 × 2 Mixed ANOVA.

| Group | Pre-Test M (SD) | Post-Test M (SD) | Within-Group Change | Group × Time Interaction | Partial η²p |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **Intervention (n = 60)** | 24.80 (5.42) | 11.40 (4.18) | −13.40 (p < .001) | F(1, 118) = 19.40, p < .001 | .14 |
| **Control (n = 60)** | 24.20 (5.15) | 23.10 (5.08) | −1.10 (p = .240) | | |

**Sample APA 7 Results Paragraph:** A 2 (Group: Intervention, Control) × 2 (Time: Pre-Test, Post-Test) mixed-design ANOVA tested the efficacy of the anxiety reduction program (Appelbaum et al., 2018). Baseline BAI scores did not differ significantly between the intervention (M = 24.80, SD = 5.42) and control (M = 24.20, SD = 5.15) groups, p = .534. A significant Group × Time interaction emerged with a large effect size, F(1, 118) = 19.40, p < .001, η²p = .14 (Lakens, 2013). Bonferroni-adjusted simple effects confirmed a substantial post-test reduction in the intervention group (M = 11.40, SD = 4.18, p < .001) and no significant change in controls (M = 23.10, SD = 5.08, p = .240).

To combine anxiety endpoints with stress and coping predictors, see our [perceived stress scale SPSS guide](/en/blog/spss-ile-stres-ve-basa-cikma-stratejileri-analizi); for broader medical and behavioral outcomes, explore our [health psychology SPSS analysis guide](/en/blog/spss-ile-saglik-psikolojisi-testleri-analizleri).

## 5. Frequently Asked Questions (FAQ)

### Does the Beck Anxiety Inventory have reverse-scored items?

No. All 21 items on the Beck Anxiety Inventory are scored in the same direction from 0 (Not at all) to 3 (Severely). Reverse coding is required for STAI subscales, not for BAI.

### What if my BAI items were accidentally exported as 1–4 instead of 0–3?

Exporting 0–3 responses as 1–4 inflates every total score by 21 points and invalidates the 0–63 severity thresholds. Subtract 1 from each item (or recode 1→0 through 4→3) in SPSS before running any descriptive or inferential procedures.

### Why is a post-test independent t-test insufficient for pre–post trials?

Comparing post-test scores alone ignores baseline variability and within-person change trajectories. Peer-reviewed clinical journals expect either a 2 × 2 Mixed ANOVA testing the Group × Time interaction or an ANCOVA adjusting post-test outcomes for baseline severity.

### How should I handle right-skewed BAI scores in community samples?

Mild-to-moderate right skewness is expected in non-clinical cohorts. With balanced groups (n ≥ 30 per arm), Mixed ANOVA and ANCOVA remain robust; when severe skewness coincides with small samples, corroborate parametric findings using Wilcoxon, Mann–Whitney U, or 5,000-sample bootstrap confidence intervals.

## 6. Expert SPSS Analysis Support for Clinical and Academic Studies

Executing an **anxiety scale SPSS analysis** to publication standards demands verified scoring scripts, assumption diagnostics, effect sizes, and clean APA 7 reporting. At Kutup Akademi, our doctoral statisticians provide cleaned .sav datasets, complete .spv outputs, reproducible SPSS syntax, and journal-ready APA 7 tables for medical theses, clinical psychology dissertations, and peer-reviewed manuscripts.

To review deliverables and turnaround times, visit our [SPSS analysis service](/en/spss-analizi-yaptirma), submit your study scope via our [price quote form](/en/fiyat-talebi), or contact our methodology team directly on [WhatsApp](https://wa.me/905078334417) for a prompt assessment.

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Beck, A. T., Epstein, N., Brown, G., & Steer, R. A. (1988). An inventory for measuring clinical anxiety: Psychometric properties. *Journal of Consulting and Clinical Psychology*, 56(6), 893–897. https://doi.org/10.1037/0022-006X.56.6.893
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863
- Ulusoy, M., Şahin, N. H., & Erkmen, H. (1998). Turkish version of the Beck Anxiety Inventory: Psychometric properties. *Journal of Cognitive Psychotherapy*, 12(2), 163–172.`,
    },
  },
  {
    slug: 'spss-ile-duygularin-analizi',
    keywords: 'duygu düzenleme güçlüğü ölçeği, duygu düzenleme ölçeği, duygu düzenleme, PANAS ölçeği, DERS, PROCESS makro, aracılık, SPSS, APA 7, emotion regulation scale SPSS',
    lastModified: '2026-12-29T17:30:00.000Z',
    coverImage: 'duygu-duzenleme-guclugu-olcegi-ders-panas-spss-kapak-tr.webp',
    coverImageEn: 'emotion-regulation-scale-ders-panas-spss-cover-en.webp',
    tr: {
      title: 'Duygu Düzenleme Güçlüğü Ölçeği (DERS), PANAS ve Duyguların SPSS Analizi',
      description: 'Duygu düzenleme güçlüğü ölçeği (DERS) ve PANAS puanlama, ters kodlama, SPSS PROCESS aracılık ve APA 7 raporlama rehberini inceleyin.',
      summary: '- Hakemli klinik psikoloji makaleleri ve tezlerde DERS (36 madde, 11 ters madde) ile PANAS (Pozitif–Negatif Duygu) ölçeklerinin SPSS puanlama adımlarını açıklar.\n- Altı DERS alt boyutunun ve ayrı PANAS toplamlarının Compute Variable ile doğru hesaplanmasını ve örneklem içi güvenirlik kontrolünü sunar.\n- Duygu düzenlemenin aracı (PROCESS Model 4) ve düzenleyici (Model 1) rolünü 5.000 bootstrap %95 GA ve APA 7 tablosuyla gösterir.',
      coverAlt: 'Duygu düzenleme güçlüğü ölçeği (DERS), PANAS ölçeği, ters madde kodlama ve SPSS PROCESS Model 4 aracılık analizi kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Duygu Düzenleme Güçlüğü Ölçeği (DERS), PANAS ve Duyguların SPSS Analizi

**Duygu düzenleme güçlüğü ölçeği** (DERS) ve Pozitif–Negatif Duygu Ölçeği (PANAS) verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; 11 ters maddenin doğru çevrilmesi, altı alt boyut ile ayrı duygu toplamlarının hesaplanması ve PROCESS makro aracılık–düzenleyicilik modellerinin bootstrap güven aralıklarıyla sınanması sürecidir. Klinik psikoloji makaleleri, doçentlik dosyaları ve tezlerde puanlama doğruluğu hakem değerlendirmesinin ilk adımıdır.

## 1. DERS ve PANAS Ölçeklerinin Psikometrik Karşılaştırması

Duygu araştırmalarında araştırmacılar iki farklı ama birbirini tamamlayan yapıyı ölçer: bireyin yaşadığı pozitif veya negatif duygulanım yoğunluğu (PANAS) ve zorlayıcı duyguları tanıma, kabul etme ile yönetme becerisi (DERS). İki ölçeğin puanlama kuralları ve ters madde yapısı birbirinden tamamen farklıdır.

| Ölçüt | Duygu Düzenleme Güçlüğü Ölçeği (DERS) | Pozitif ve Negatif Duygu Ölçeği (PANAS) |
| :--- | :--- | :--- |
| **Özgün Kaynak** | Gratz & Roemer (2004) | Watson, Clark & Tellegen (1988) |
| **Türkçe Uyarlama** | Rugancı & Gençöz (2010) | Gençöz (2000) |
| **Madde ve Puanlama** | 36 madde, 1–5 Likert (36–180) | 20 madde, 1–5 Likert (her boyut 10–50) |
| **Ters Kodlu Maddeler** | 11 madde: 1, 2, 6, 7, 8, 10, 17, 20, 22, 24, 34 | Yok (10 pozitif ve 10 negatif ayrı toplanır) |
| **Ölçtüğü Alt Boyutlar** | Farkındalık, Açıklık, Kabul Etmeme, Stratejiler, Dürtü, Amaçlar | Pozitif Duygu (PA) + Negatif Duygu (NA) |

Rugancı ve Gençöz (2010) Türkçe DERS uyarlamasında orijinal altı faktörlü yapının korunduğunu, 10. maddenin düşük faktör yükü nedeniyle bazı araştırmalarda ayrıca kontrol edildiğini raporlamıştır. Gençöz (2000) ise PANAS'ın pozitif ve negatif duygulanım boyutlarının ortogonal (birbirinin tam zıddı olmayan) iki ayrı faktör olduğunu ortaya koymuştur.

## 2. SPSS'te Duygu Düzenleme Güçlüğü Ölçeği ve PANAS Puanlama

Ham anket verisinde tek bir ters maddenin atlanması Cronbach alfa değerini düşürür ve kuramsal korelasyonların yönünü bozar. Puanlama sürecini iki ayrı ve tekrar üretilebilir SPSS syntax adımıyla yürütmek en güvenli yöntemdir.

### DERS 11 Ters Madde Dönüştürme ve 6 Alt Boyut Hesabı

1. Ham sütunları korumak için **Transform > Recode into Different Variables** penceresini açın ve 1, 2, 6, 7, 8, 10, 17, 20, 22, 24 ile 34. maddeleri seçin.
2. Her madde için yeni çıktı adı tanımlayın (ör. ders1_r, ders2_r, ders6_r) ve **Old and New Values** bölümünde 1 → 5, 2 → 4, 3 → 3, 4 → 2, 5 → 1 dönüşümünü uygulayın.
3. **Transform > Compute Variable** menüsünde altı alt boyutu (Farkındalık, Açıklık, Kabul Etmeme, Stratejiler, Dürtü, Amaçlar) ve ardından DERS_Toplam değişkenini tanımlayın; yüksek puan daha yüksek duygu düzenleme güçlüğünü gösterir.
4. İç tutarlılığı doğrulamak için **Analyze > Scale > Reliability Analysis** üzerinden hem toplam ölçeğin hem altı alt boyutun Cronbach alfa değerlerini hesaplayın; psikometrik kontrol eşikleri için [geçerlik ve güvenirlik analizi](/blog/gecerlik-ve-guvenirlik-analizi) rehberimize bakabilirsiniz.

### PANAS Pozitif ve Negatif Duygu Toplamlarını Hesaplama

1. Pozitif Duygu (PA) alt boyutu için 1, 3, 5, 9, 10, 12, 14, 16, 17 ve 19. maddeleri **Transform > Compute Variable** ile PANAS_Pozitif = SUM(...) biçiminde toplayın.
2. Negatif Duygu (NA) alt boyutu için 2, 4, 6, 7, 8, 11, 13, 15, 18 ve 20. maddeleri PANAS_Negatif değişkeninde toplayın.
3. İki boyutu asla tek bir genel PANAS toplamında birleştirmeyin; çünkü bir katılımcı aynı hafta içinde hem yüksek heyecan (pozitif duygu) hem de yüksek gerginlik (negatif duygu) bildirebilir.

## 3. Duygu Düzenlemenin Aracı (M) ve Düzenleyici (W) Rolü: SPSS PROCESS

Klinik psikoloji, psikiyatri ve sağlık bilimleri makalelerinde **duygu düzenleme ölçeği** puanları çoğunlukla ara mekanizma olarak modellenir: örneğin algılanan stres (X) ile negatif duygulanım (Y) arasındaki ilişkide duygu düzenleme güçlüğünün (M) aracı rolü veya uyumlu duygu düzenlemenin (W) koruyucu düzenleyici etkisi sınanır.

1. Değişken adlarınızı 8 karakteri aşmayacak biçimde sadeleştirin (ör. Stres, DERS_Top, NegDuygu) ve **Analyze > Regression > PROCESS v4.x** penceresini açın.
2. Basit aracılık için **Model number: 4** (düzenleyicilik için Model 1) seçin; Y kutusuna PANAS_Negatif, X kutusuna Stres, Mediator(s) M kutusuna DERS_Top yerleştirin.
3. Bootstrap güven aralığını %95, **Number of bootstrap samples** değerini **5000** bırakın; Options penceresinde Show total effect model, Standardized effects ve tekrar üretilebilirlik için sabit bir Seed değeri belirleyin.
4. Çıktıdaki Indirect effect(s) of X on Y tablosunda **BootLLCI** ve **BootULCI** sınırlarının sıfırı içerip içermediğini kontrol edin (Zhao vd., 2010); ayrıntılı Model 4 ve Model 1 karar kuralları için [SPSS PROCESS makro rehberi](/blog/spss-process-makro-odev) yazımızı inceleyebilirsiniz.

## 4. Örnek Klinik Araştırma Senaryosu ve APA 7 Raporlama Tablosu

Aşağıdaki gösterim amaçlı klinik veri setinde (N = 280 yetişkin katılımcı), algılanan stresin (X) PANAS negatif duygulanım (Y) üzerindeki etkisinde DERS duygu düzenleme güçlüğünün (M) aracılık rolü PROCESS Model 4 ile 5.000 bootstrap örneklemi üzerinden sınanmıştır.

| Etki Türü ve Yol | B | SH | β (Std.) | t / BootSH | %95 Güven Aralığı [Alt, Üst] | Karar |
| :--- | ---: | ---: | ---: | ---: | :--- | :--- |
| **a yolu** (Stres → DERS) | 0.62 | 0.08 | .48 | t = 7.75, p < .001 | [0.46, 0.78] | Anlamlı |
| **b yolu** (DERS → Negatif Duygu) | 0.39 | 0.06 | .37 | t = 6.50, p < .001 | [0.27, 0.51] | Anlamlı |
| **c' yolu** (Doğrudan Etki: Stres → Y) | 0.21 | 0.07 | .16 | t = 3.00, p = .003 | [0.07, 0.35] | Anlamlı |
| **c yolu** (Toplam Etki) | 0.45 | 0.07 | .34 | t = 6.43, p < .001 | [0.31, 0.59] | Anlamlı |
| **Dolaylı Etki (a × b)** | **0.24** | **0.05** | **.18** | BootSH = 0.05 | **[0.15, 0.34]** | **Anlamlı Aracılık** |

**APA 7 Örnek Raporlama Cümlesi:** Algılanan stres ile negatif duygulanım arasındaki ilişkide duygu düzenleme güçlüğünün aracı rolünü sınamak amacıyla 5.000 örneklemli bootstrap PROCESS Model 4 analizi uygulanmıştır (Appelbaum vd., 2018; Zhao vd., 2010). Sonuçlara göre algılanan stres duygu düzenleme güçlüğünü pozitif yordamış (a = 0.62, SH = 0.08, p < .001), duygu düzenleme güçlüğü de negatif duygulanımı anlamlı biçimde artırmıştır (b = 0.39, SH = 0.06, p < .001). Dolaylı etki istatistiksel olarak anlamlı bulunmuştur (a × b = 0.24, BootSH = 0.05, %95 Boot GA [0.15, 0.34], tam standartlaştırılmış dolaylı etki β = .18). Doğrudan etkinin de anlamlı kalması (c' = 0.21, p = .003), tamamlayıcı (kısmi) aracılık yapısına işaret etmektedir.

Stres ölçeklerinin ters kodlama ve hiyerarşik regresyon aşamalarını [algılanan stres ölçeği SPSS analizi](/blog/spss-ile-stres-ve-basa-cikma-stratejileri-analizi) rehberimizde, benlik saygısı ve grup karşılaştırmalarını ise [benlik algısı ve benlik saygısı SPSS analizi](/blog/spss-ile-psikolojide-benlik-algisi-testi-veri-analizi) yazımızda inceleyebilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### PANAS ölçeğinde pozitif ve negatif duygular toplanıp tek puan alınır mı?

Hayır. Watson, Clark ve Tellegen (1988) ile Gençöz (2000) pozitif ve negatif duygulanımın bağımsız iki boyut olduğunu göstermiştir; her iki boyutun puanı ayrı hesaplanıp ayrı değişkenler olarak analiz edilmelidir.

### DERS-36 yerine kısa form olan DERS-16 kullanılabilir mi?

Evet. Katılımcı yorgunluğunu azaltmak isteyen hakemli makalelerde ve klinik anket bataryalarında 16 maddelik kısa form sıkça tercih edilir; ancak seçilen formun kendi geçerlik çalışmasına atıf verilmeli ve 36 maddelik formun ters madde numaraları kısa forma uygulanmamalıdır.

### DERS ters maddeleri çevrilmeden güvenirlik analizi yapılırsa ne olur?

Ters maddeler dönüştürülmediğinde madde-toplam korelasyonları negatif çıkar ve Cronbach alfa katsayısı yapay biçimde .50'nin altına düşer. Bu durum yalnızca ölçeğin değil, sonraki regresyon ve aracılık analizlerinin de hatalı sonuç vermesine yol açar.

### Kesitsel veride aracılık analizi nedensellik kanıtı sayılır mı?

Hayır. Aynı zaman diliminde toplanan anket verileriyle kurulan PROCESS Model 4 çıktıları kuramsal mekanizmayla tutarlı dolaylı ilişkiyi gösterir; kesin nedensel sıralama için boylamsal veya deneysel tasarım gerektiği tartışma bölümünde belirtilmelidir.

## 6. Duygu ve Psikometri Araştırmalarınız İçin Uzman SPSS Desteği

Klinik psikoloji, psikiyatri ve sosyal bilimler makalelerinde **duygu düzenleme güçlüğü ölçeği** ters madde denetimi, PANAS alt boyut doğrulaması, PROCESS bootstrap aracılık–moderasyon modelleri ve APA 7 raporlaması titiz metodolojik kontrol ister. Kutup Akademi doktora düzeyindeki araştırma ekibi; temizlenmiş .sav dosyası, eksiksiz .spv çıktısı, tekrar üretilebilir syntax ve hakem standartlarına uygun APA 7 bulgular tablolarını şeffaf takvimle sunar.

Analiz sürecinizde yöntem ve yorumlama desteği almak için [SPSS danışmanlık hizmeti](/spss-danismanlik-hizmeti) sayfamızı ziyaret edebilir, projenize özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Gençöz, T. (2000). Pozitif ve Negatif Duygu Ölçeği: Geçerlik ve güvenirlik çalışması. *Türk Psikoloji Dergisi*, 15(46), 19–26.
- Gratz, K. L., & Roemer, L. (2004). Multidimensional assessment of emotion regulation and dysregulation: Development, factor structure, and initial validation of the Difficulties in Emotion Regulation Scale. *Journal of Psychopathology and Behavioral Assessment*, 26(1), 41–54. https://doi.org/10.1023/B:JOBA.0000007455.08539.94
- Rugancı, R. N., & Gençöz, T. (2010). Psychometric properties of a Turkish version of the Difficulties in Emotion Regulation Scale. *Journal of Clinical Psychology*, 66(4), 442–455. https://doi.org/10.1002/jclp.20665
- Watson, D., Clark, L. A., & Tellegen, A. (1988). Development and validation of brief measures of positive and negative affect: The PANAS scales. *Journal of Personality and Social Psychology*, 54(6), 1063–1070. https://doi.org/10.1037/0022-3514.54.6.1063
- Zhao, X., Lynch, J. G., & Chen, Q. (2010). Reconsidering Baron and Kenny: Myths and truths about mediation analysis. *Journal of Consumer Research*, 37(2), 197–206. https://doi.org/10.1086/651257`,
    },
    en: {
      title: 'Emotion Regulation Scale SPSS: DERS, PANAS & Mediation Guide',
      description: 'Master emotion regulation scale SPSS workflows for DERS and PANAS: reverse coding, subscales, PROCESS Model 4 mediation, and APA 7 tables.',
      summary: '- Walks through Difficulties in Emotion Regulation Scale (DERS, 11 reverse items) and PANAS scoring in IBM SPSS for journal manuscripts and theses.\n- Explains Recode into Different Variables, six DERS subscale formulas, separate PA/NA computation, and sample-level reliability.\n- Demonstrates PROCESS Model 4 mediation with 5,000 bootstrap samples and an APA 7 indirect-effect reporting table.',
      coverAlt: 'Emotion regulation scale SPSS guide cover featuring DERS reverse coding, PANAS subscales, and PROCESS Model 4 mediation output',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Emotion Regulation Scale SPSS: DERS, PANAS & Mediation Guide

Conducting an **emotion regulation scale SPSS** workflow for clinical psychology manuscripts, psychiatry papers, and graduate theses requires accurate reverse coding of 11 DERS items, separate computation of Positive and Negative Affect (PANAS) dimensions, sample-specific reliability checks, and bootstrap mediation modeling in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics). Transparent syntax ensures every estimate holds up under peer review.

## 1. Psychometric Comparison of DERS and PANAS

Affective science studies often administer the Difficulties in Emotion Regulation Scale (DERS) alongside the Positive and Negative Affect Schedule (PANAS) because the two instruments measure complementary mechanisms: emotional intensity versus regulatory competence.

| Feature | Difficulties in Emotion Regulation Scale (DERS) | Positive and Negative Affect Schedule (PANAS) |
| :--- | :--- | :--- |
| **Original Source** | Gratz & Roemer (2004) | Watson, Clark, & Tellegen (1988) |
| **Items & Metric** | 36 items, 1–5 Likert (range 36–180) | 20 items, 1–5 Likert (10–50 per scale) |
| **Reverse-Scored Items** | 11 items: 1, 2, 6, 7, 8, 10, 17, 20, 22, 24, 34 | None (10 PA and 10 NA scored separately) |
| **Core Subscales** | Awareness, Clarity, Nonacceptance, Strategies, Impulse, Goals | Positive Affect (PA) and Negative Affect (NA) |

Because Gratz and Roemer (2004) framed higher DERS scores as greater emotion dysregulation, inverting the 11 positively worded items is mandatory before calculating subscale or total scores. Meanwhile, Watson et al. (1988) established PA and NA as largely orthogonal dimensions rather than opposite ends of a single continuum.

## 2. Emotion Regulation Scale SPSS Scoring and Reverse Coding

Missing even one reverse-coded item silently corrupts Cronbach alpha and attenuates indirect effects. Always run scoring through documented syntax and create newly named output variables so raw data remain intact.

### Step 1: Reverse Code 11 DERS Items and Compute Six Subscales

1. Navigate to **Transform > Recode into Different Variables** and select items 1, 2, 6, 7, 8, 10, 17, 20, 22, 24, and 34.
2. Assign transparent target names (such as ders1_r, ders2_r, ders6_r) and map 1 → 5, 2 → 4, 3 → 3, 4 → 2, and 5 → 1 under **Old and New Values**.
3. Open **Transform > Compute Variable** to construct each of the six subscales (Awareness, Clarity, Nonacceptance, Strategies, Impulse, Goals) plus DERS_Total.
4. Run **Analyze > Scale > Reliability Analysis** on both DERS_Total and each subscale to confirm acceptable sample reliability and verify zero negative item-total correlations; see our [validity and reliability analysis guide](/en/blog/validity-and-reliability-analysis) for full psychometric benchmarks.

### Step 2: Score PANAS Positive and Negative Affect Separately

1. Use **Transform > Compute Variable** to sum items 1, 3, 5, 9, 10, 12, 14, 16, 17, and 19 into PANAS_PA.
2. Sum items 2, 4, 6, 7, 8, 11, 13, 15, 18, and 20 into PANAS_NA.
3. Never collapse PA and NA into a single total score; participants routinely experience elevated positive engagement and elevated negative tension simultaneously during demanding periods.

## 3. Testing Emotion Regulation Mediation and Moderation in PROCESS

Clinical and behavioral researchers frequently test whether emotion dysregulation mediates (M) the pathway from perceived stress (X) to negative affect (Y), or whether adaptive regulation moderates (W) emotional reactivity.

1. Keep SPSS variable names concise (up to 8 characters such as Stress, DERS_Tot, NegAff) and open **Analyze > Regression > PROCESS v4.x**.
2. Select **Model number: 4** for mediation (or Model 1 for moderation), assign PANAS_NA to Y, Stress to X, and DERS_Tot to Mediator(s) M.
3. Retain 95% confidence intervals with **5,000 bootstrap samples**, enable Show total effect model and Standardized effects under **Options**, and record a fixed Seed value for reproducibility.
4. Evaluate significance by confirming whether the bootstrap interval (BootLLCI to BootULCI) excludes zero (Zhao et al., 2010). For complete setup walkthroughs, visit our [SPSS PROCESS macro guide](/en/blog/spss-process-makro-odev).

## 4. Worked Clinical Example and APA 7 Reporting Table

The illustrative clinical dataset below (N = 280 adults) examines whether DERS emotion dysregulation mediates the association between perceived stress and PANAS Negative Affect via PROCESS Model 4 (5,000 bootstrap resamples).

| Path / Effect | B | SE | β (Std.) | t / BootSE | 95% CI [LL, UL] | Interpretation |
| :--- | ---: | ---: | ---: | ---: | :--- | :--- |
| **Path a** (Stress → DERS) | 0.62 | 0.08 | .48 | t = 7.75, p < .001 | [0.46, 0.78] | Significant |
| **Path b** (DERS → Negative Affect) | 0.39 | 0.06 | .37 | t = 6.50, p < .001 | [0.27, 0.51] | Significant |
| **Path c'** (Direct Effect: Stress → Y) | 0.21 | 0.07 | .16 | t = 3.00, p = .003 | [0.07, 0.35] | Significant |
| **Path c** (Total Effect) | 0.45 | 0.07 | .34 | t = 6.43, p < .001 | [0.31, 0.59] | Significant |
| **Indirect Effect (a × b)** | **0.24** | **0.05** | **.18** | BootSE = 0.05 | **[0.15, 0.34]** | **Significant Mediation** |

**Sample APA 7 Results Paragraph:** A bootstrap mediation analysis using PROCESS Model 4 (5,000 resamples) tested whether emotion dysregulation mediated the relationship between perceived stress and negative affect (Appelbaum et al., 2018; Zhao et al., 2010). Perceived stress significantly predicted greater DERS scores (a = 0.62, SE = 0.08, p < .001), which in turn predicted elevated negative affect (b = 0.39, SE = 0.06, p < .001). Bootstrap testing confirmed a significant indirect effect, a × b = 0.24, BootSE = 0.05, 95% Boot CI [0.15, 0.34], completely standardized indirect effect β = .18. Because the direct path remained significant (c' = 0.21, p = .003), results support complementary (partial) mediation.

For full perceived stress scoring and hierarchical regression instructions, see our [perceived stress scale SPSS guide](/en/blog/spss-ile-stres-ve-basa-cikma-stratejileri-analizi); for self-esteem group comparisons, review our [Rosenberg self-esteem scale SPSS guide](/en/blog/spss-ile-psikolojide-benlik-algisi-testi-veri-analizi).

## 5. Frequently Asked Questions (FAQ)

### Should Positive and Negative Affect scores from PANAS be combined?

No. Empirical factor analyses confirm that PA and NA represent distinct affective dimensions (Watson et al., 1988). Always compute and report them as two separate variables.

### Can researchers use the brief DERS-16 instead of the 36-item DERS?

Yes. The 16-item brief form is widely accepted in clinical surveys to minimize participant fatigue, provided you cite the brief-form validation study and note that DERS-16 does not require the same 11 reverse-coded item keys as DERS-36.

### What happens if DERS reverse items are left unrecoded in SPSS?

Leaving reverse items unrecoded produces negative item-total correlations, collapses Cronbach alpha, and distorts subscale means and regression slopes. Checking the Item-Total Statistics table catches coding mistakes before inferential modeling.

### Does a significant bootstrap indirect effect prove causality?

No. In cross-sectional designs, mediation estimates reflect statistical consistency with a hypothesized pathway rather than temporal causation. Acknowledge this boundary explicitly and recommend longitudinal or experimental replication.

## 6. Expert Support for Emotion and Psychometric Research

Executing an **emotion regulation scale SPSS** analysis to peer-review standards demands verified reverse-coding syntax, subscale diagnostics, bootstrap mediation testing, and clean APA 7 tables. At Kutup Akademi, our doctoral methodologists guide researchers and deliver reproducible .sav, .spv, syntax, and publication-ready Word tables for manuscripts, dissertations, and graduate projects.

To explore tailored methodological support, visit our [SPSS consulting service](/en/spss-danismanlik-hizmeti), submit your study scope through our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Gratz, K. L., & Roemer, L. (2004). Multidimensional assessment of emotion regulation and dysregulation: Development, factor structure, and initial validation of the Difficulties in Emotion Regulation Scale. *Journal of Psychopathology and Behavioral Assessment*, 26(1), 41–54. https://doi.org/10.1023/B:JOBA.0000007455.08539.94
- Rugancı, R. N., & Gençöz, T. (2010). Psychometric properties of a Turkish version of the Difficulties in Emotion Regulation Scale. *Journal of Clinical Psychology*, 66(4), 442–455. https://doi.org/10.1002/jclp.20665
- Watson, D., Clark, L. A., & Tellegen, A. (1988). Development and validation of brief measures of positive and negative affect: The PANAS scales. *Journal of Personality and Social Psychology*, 54(6), 1063–1070. https://doi.org/10.1037/0022-3514.54.6.1063
- Zhao, X., Lynch, J. G., & Chen, Q. (2010). Reconsidering Baron and Kenny: Myths and truths about mediation analysis. *Journal of Consumer Research*, 37(2), 197–206. https://doi.org/10.1086/651257`,
    },
  },
  {
    slug: 'spss-ile-psikolojide-benlik-algisi-testi-veri-analizi',
    keywords: 'rosenberg benlik saygısı ölçeği, benlik saygısı ölçeği, benlik algısı ölçeği, genel öz yeterlik ölçeği, Welch ANOVA, Games-Howell, SPSS, APA 7, Rosenberg self-esteem scale SPSS',
    lastModified: '2026-12-29T17:30:00.000Z',
    coverImage: 'rosenberg-benlik-saygisi-olcegi-anova-spss-kapak-tr.webp',
    coverImageEn: 'rosenberg-self-esteem-scale-anova-spss-cover-en.webp',
    tr: {
      title: 'Rosenberg Benlik Saygısı Ölçeği, Genel Öz-Yeterlik ve SPSS ANOVA Analizi',
      description: 'Rosenberg benlik saygısı ölçeği puanlama, Genel Öz-Yeterlik, SPSS Tek Yönlü/Welch ANOVA, Games-Howell ve APA 7 raporlama rehberini okuyun.',
      summary: '- Sosyal psikoloji, eğitim ve klinik tezlerde Rosenberg Benlik Saygısı Ölçeği (RSES) ve Genel Öz-Yeterlik Ölçeği (GSES) puanlama kurallarını açıklar.\n- Uluslararası 10–40 / 0–30 Likert puanlaması ile Çuhadaroğlu (1986) Guttman 0–6 puanlaması arasındaki yön farkını netleştirir.\n- Üç ve daha fazla grup karşılaştırmasında Levene testi, Welch ANOVA, Games–Howell post-hoc ve ω²/η² APA 7 raporlamasını sunar.',
      coverAlt: 'Rosenberg benlik saygısı ölçeği, Genel Öz-Yeterlik, ters madde kodlama ve SPSS Welch ANOVA Games-Howell analizi kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Rosenberg Benlik Saygısı Ölçeği, Genel Öz-Yeterlik ve SPSS ANOVA Analizi

**Rosenberg benlik saygısı ölçeği** (RSES) ve Genel Öz-Yeterlik Ölçeği (GSES) verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; beş olumsuz maddenin doğru ters kodlanması, Likert ve Guttman puanlama yönlerinin ayırt edilmesi, örneklem güvenirliğinin denetlenmesi ve çoklu grup karşılaştırmalarında Tek Yönlü veya Welch ANOVA ile Games–Howell post-hoc testlerinin raporlanması sürecidir. Hakemli makale ve tezlerde puan yönü hatası tüm yorumu tersine çevirir.

## 1. Rosenberg Benlik Saygısı ve Genel Öz-Yeterlik Karşılaştırması

Psikoloji ve eğitim araştırmalarında benlik algısı tek bir yapı değildir: benlik saygısı bireyin kendine yönelik genel değerlilik yargısını, öz-yeterlik ise zorlukların üstesinden gelme kapasitesine dair inancını ölçer. Araştırma modelinde iki ölçeğin puanlama yapıları net biçimde ayrılmalıdır.

| Ölçüt | Rosenberg Benlik Saygısı Ölçeği (RSES — Alt Ölçek 1) | Genel Öz-Yeterlik Ölçeği (GSES) |
| :--- | :--- | :--- |
| **Özgün Kaynak** | Rosenberg (1965) | Schwarzer & Jerusalem (1995) |
| **Türkçe Uyarlama** | Çuhadaroğlu (1986) | Aypay (2010) |
| **Madde ve Puanlama** | 10 madde, 4'lü Likert (0–30 / 10–40 veya 0–6 Guttman) | 10 madde, 4'lü Likert (10–40) |
| **Ters Kodlu Maddeler** | 5 olumsuz madde (2, 5, 6, 8, 9 — form sırasını doğrulayın!) | Yok (tüm maddeler olumlu yönde) |
| **Ölçtüğü Yapı** | Genel benlik saygısı ve öz-değer algısı | Zorluklarla başa çıkma ve yetkinlik inancı |

Benlik saygısı ölçeği uygulamalarında araştırmacıların en sık düştüğü tuzak, uluslararası 4'lü Likert toplam puanı ile Çuhadaroğlu (1986) uyarlamasındaki Guttman puanlama yönünü birbirine karıştırmaktır. Yöntem bölümünde hangi puanlama kuralının benimsendiği açıkça yazılmalıdır.

## 2. SPSS'te Rosenberg Benlik Saygısı Ölçeği Puanlama ve Ters Kodlama

Güncel uluslararası dergilerin büyük çoğunluğu istatistiksel varyansı koruduğu için 10 maddelik sürekli Likert toplam puanını (0–30 veya 10–40) tercih eder. Buna karşılık Türkiye'deki bazı klasik tezlerde Çuhadaroğlu'nun (1986) 0–6 Guttman puanlaması kullanılır ve bu sistemde **düşük puan yüksek benlik saygısını** (0–1 yüksek, 2–4 orta, 5–6 düşük) gösterir.

### Adım 1: Olumsuz Maddeleri Ters Çevirme (Likert Puanlama)

1. Formunuzdaki madde sırasını mutlaka doğrulayın (standart İngilizce/Türkçe 10 maddelik formda olumsuz maddeler genellikle **2, 5, 6, 8 ve 9** numaralı maddelerdir; bazı çevirilerde sıralama değişebilir).
2. **Transform > Recode into Different Variables** yolunu açarak beş olumsuz maddeyi yeni değişkenlere aktarın (rses2_r, rses5_r, rses6_r, rses8_r, rses9_r).
3. 1–4 kodlamasında 1 → 4, 2 → 3, 3 → 2, 4 → 1 (veya 0–3 kodlamasında 0 → 3, 1 → 2, 2 → 1, 3 → 0) eşleşmesini tanımlayıp **Continue > OK** ile uygulayın.
4. **Transform > Compute Variable** ile RSES_Toplam = SUM(...) puanını hesaplayın; bu puanlamada yüksek skor yüksek benlik saygısını temsil eder. Ardından **Analyze > Scale > Reliability Analysis** ile Cronbach alfa ve madde-toplam korelasyonlarını kontrol edin; ayrıntılı eşikler için [geçerlik ve güvenirlik analizi](/blog/gecerlik-ve-guvenirlik-analizi) sayfamıza bakabilirsiniz.

### Adım 2: Genel Öz-Yeterlik Ölçeği (GSES) Hesabı

Aypay (2010) tarafından Türkçeye uyarlanan **genel öz yeterlik ölçeği** 10 olumlu maddeden oluşur ve ters madde içermez. 1 (Tamamen yanlış) ile 4 (Tamamen doğru) arasındaki yanıtlar doğrudan toplanarak 10–40 aralığında sürekli toplam puan elde edilir; yüksek puan güçlü öz-yeterlik algısını gösterir.

## 3. Üç ve Daha Fazla Grupta Tek Yönlü ANOVA, Welch F ve Post-Hoc Seçimi

Eğitim düzeyi, çalışma statüsü, sınıf düzeyi veya yaş dilimi gibi 3 ve daha fazla grupta benlik saygısı ortalamaları karşılaştırılırken, tek başına klasik F testine güvenmek varyans homojenliği bozulduğunda Tip I hata oranını şişirir (Delacre vd., 2019). Doğru test aşağıdaki karar matrisine göre seçilmelidir:

| Varsayım Durumu (Levene & Dağılım) | Önerilen Omnibus Test | Uygun Post-Hoc Testi | Etki Büyüklüğü |
| :--- | :--- | :--- | :--- |
| **Normal dağılım + Eşit varyans (Levene p > .05)** | Klasik Tek Yönlü ANOVA (F) | Tukey HSD (eşit/yakın n) veya Gabriel | Eta-Kare (η²) / Omega-Kare (ω²) |
| **Normal dağılım + Eşit olmayan varyans (Levene p < .05)** | **Welch ANOVA (Welch F)** | **Games–Howell** (Games & Howell, 1976) | Omega-Kare (ω²) |
| **Şiddetli çarpıklık / Sıralı veri / Çok küçük n** | Kruskal–Wallis H Testi | Dunn–Bonferroni ikili karşılaştırma | Epsilon-Kare (ε²) |

### SPSS'te Welch ANOVA ve Games–Howell Uygulama Adımları

1. **Analyze > Compare Means > One-Way ANOVA** penceresini açın; RSES_Toplam değişkenini Dependent List kutusuna, grup değişkenini (ör. Calisma_Grubu) Factor alanına yerleştirin.
2. **Options** düğmesinden Descriptive, Homogeneity of variance test (Levene) ve **Welch** kutularını işaretleyin.
3. **Post Hoc** penceresinde Equal Variances Assumed altından Tukey'i, Equal Variances Not Assumed altından **Games–Howell** seçeneğini işaretleyin.
4. SPSS 27 ve üzeri sürümlerde ana pencerede **Estimate effect sizes for overall tests** kutusunu işaretleyerek Eta-squared ve Omega-squared güven aralıklarını doğrudan çıktıda alın.

## 4. Örnek Senaryo ve Kopyala-Yapıştır APA 7 Raporlama Tablosu

Aşağıdaki gösterim amaçlı çalışmada (N = 260 yetişkin), dört farklı mesleki deneyim grubunun Rosenberg benlik saygısı puanları (10–40 aralığı) karşılaştırılmıştır. Levene testi varyans homojenliğinin sağlanmadığını gösterdiğinden (F(3, 256) = 4.18, p = .007), Welch ANOVA ve Games–Howell post-hoc testi raporlanmıştır.

| Mesleki Deneyim Grubu | n | Ort. | SS | Welch F | p | ω² | Anlamlı İkili Fark (Games–Howell) |
| :--- | ---: | ---: | ---: | :--- | :--- | ---: | :--- |
| **1. 0–2 Yıl** | 62 | 26.40 | 5.12 | F(3, 138.4) = 8.72 | < .001 | .09 | 1 < 3 (p = .002), 1 < 4 (p < .001) |
| **2. 3–5 Yıl** | 68 | 28.15 | 4.65 | | | | 2 < 4 (p = .014) |
| **3. 6–10 Yıl** | 66 | 29.80 | 3.94 | | | | |
| **4. 11+ Yıl** | 64 | 31.05 | 3.48 | | | | |

**APA 7 Örnek Raporlama Cümlesi:** Mesleki deneyim gruplarına göre benlik saygısı puanlarının farklılaşıp farklılaşmadığını incelemek amacıyla Tek Yönlü ANOVA planlanmıştır (Appelbaum vd., 2018). Levene testi varyans homojenliği varsayımının ihlal edildiğini gösterdiğinden (p = .007), gruplar Welch ANOVA ile karşılaştırılmıştır (Delacre vd., 2019). Sonuçlar mesleki deneyime göre anlamlı ve orta-büyük düzeyde bir fark ortaya koymuştur, Welch F(3, 138.4) = 8.72, p < .001, ω² = .09 (Lakens, 2013). Games–Howell post-hoc karşılaştırmaları (Games & Howell, 1976), 11 yıl ve üzeri deneyime sahip katılımcıların benlik saygısı puanlarının (Ort. = 31.05, SS = 3.48) hem 0–2 yıl (Ort. = 26.40, p < .001) hem de 3–5 yıl (Ort. = 28.15, p = .014) gruplarından anlamlı biçimde yüksek olduğunu göstermiştir.

Benlik saygısını duygu düzenleme mekanizmalarıyla ilişkilendirmek için [duygu düzenleme güçlüğü ölçeği ve PANAS SPSS analizi](/blog/spss-ile-duygularin-analizi) rehberimize, çok boyutlu kişilerarası etkileşim profillerinde MANOVA kullanımı için [sosyal beceri ve empati SPSS MANOVA analizi](/blog/spss-ile-sosyal-beceriler-ve-etkilesim-analizi) yazımıza, akademik ve içsel motivasyon modelleri için ise [motivasyon testi SPSS analizi](/blog/spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir) yazımıza göz atabilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### RSES puanlamasında yüksek puan yüksek benlik saygısı mı demektir?

Puanlama yöntemine bağlıdır. Uluslararası 0–30 veya 10–40 Likert puanlamasında (olumsuz maddeler ters çevrildikten sonra) yüksek puan yüksek benlik saygısını gösterir; Çuhadaroğlu'nun (1986) 0–6 Guttman puanlamasında ise düşük puan (0–1) yüksek benlik saygısına karşılık gelir.

### Varyanslar eşit değilse neden Tukey yerine Games–Howell kullanılır?

Tukey HSD tüm grupların eşit varyansa sahip olduğu varsayımıyla ortak hata terimi kullanır ve eşitsiz varyans/örneklem büyüklüğünde yanlış pozitif sonuç üretebilir. Games–Howell her ikili karşılaştırmada ayrı varyans ve Welch–Satterthwaite serbestlik derecesi kullandığı için çok daha güvenilirdir.

### Etki büyüklüğü olarak η² yerine neden ω² önerilir?

Eta-kare (η²) özellikle küçük ve orta örneklemlerde evren etki büyüklüğünü hafifçe yukarı yanlı tahmin eder. Omega-kare (ω²) bu yanlılığı düzelttiği için hakemli psikoloji dergilerinde raporlanması önerilir (Lakens, 2013).

### Benlik saygısı ile öz-yeterlik aynı regresyon modeline girebilir mi?

Evet; iki yapı kuramsal olarak ilişkili (genellikle r = .35–.55) ancak farklı psikolojik boyutlardır. Çoklu regresyon veya ANOVA öncesi VIF (< 5) değerini kontrol ederek ikisini aynı modelde güvenle analiz edebilirsiniz.

## 6. Psikoloji ve Sosyal Bilimler Tezleriniz İçin Uzman SPSS Desteği

Hakemli makaleler, doçentlik dosyaları ve tezlerde **rosenberg benlik saygısı ölçeği** ters madde doğrulaması, Genel Öz-Yeterlik puanlaması, Welch ANOVA / Games–Howell varsayım denetimi ve ω² etki büyüklüğü raporlaması metodolojik özen gerektirir. Kutup Akademi doktora düzeyindeki istatistik ekibi; temizlenmiş .sav dosyası, tam .spv çıktısı, tekrar üretilebilir syntax ve yayıma hazır APA 7 bulgular tablolarını eksiksiz teslim eder.

Hizmet kapsamımızı incelemek için [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamızı ziyaret edebilir, projenize özel süre ve ücret bilgisi için [fiyat teklifi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize yazabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Aypay, A. (2010). Genel Öz Yeterlik Ölçeği'nin (GÖYÖ) Türkçe'ye uyarlama çalışması. *İnönü Üniversitesi Eğitim Fakültesi Dergisi*, 11(2), 113–131.
- Çuhadaroğlu, F. (1986). *Adölesanlarda benlik saygısı* [Uzmanlık tezi, Hacettepe Üniversitesi].
- Delacre, M., Leys, C., Mora, Y. L., & Lakens, D. (2019). Taking parametric assumptions seriously: Arguments for the use of Welch's F-test instead of the classical F-test in one-way ANOVA. *International Review of Social Psychology*, 32(1), 13. https://doi.org/10.5334/irsp.198
- Games, P. A., & Howell, J. F. (1976). Pairwise multiple comparison procedures with unequal N's and/or variances: A Monte Carlo study. *Journal of Educational Statistics*, 1(2), 113–125. https://doi.org/10.3102/10769986001002113
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863
- Rosenberg, M. (1965). *Society and the adolescent self-image*. Princeton University Press.
- Schwarzer, R., & Jerusalem, M. (1995). Generalized Self-Efficacy scale. In J. Weinman, S. Wright, & M. Johnston (Eds.), *Measures in health psychology: A user's portfolio* (pp. 35–37). NFER-NELSON.`,
    },
    en: {
      title: 'Rosenberg Self-Esteem Scale SPSS: Scoring & Welch ANOVA Guide',
      description: 'Learn Rosenberg self-esteem scale SPSS scoring, General Self-Efficacy, one-way and Welch ANOVA, Games-Howell post-hoc tests, and APA 7 tables.',
      summary: '- Covers Rosenberg Self-Esteem Scale (RSES, 5 reverse items) and General Self-Efficacy Scale (GSES) scoring rules in IBM SPSS.\n- Explains Recode into Different Variables, Compute Variable, Cronbach alpha reliability checks, and Likert scoring ranges.\n- Walks through Levene variance checks, Welch ANOVA, Games–Howell post-hoc comparisons, omega squared (ω²), and APA 7 reporting.',
      coverAlt: 'Rosenberg self-esteem scale SPSS guide cover showing reverse coding, General Self-Efficacy, and Welch ANOVA Games-Howell results',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Rosenberg Self-Esteem Scale SPSS: Scoring & Welch ANOVA Guide

Executing a **Rosenberg self-esteem scale SPSS** workflow for social psychology papers, educational studies, and clinical theses requires accurate reverse coding of five negatively worded items, transparent Likert total scoring alongside the General Self-Efficacy Scale (GSES), sample-level reliability checks, and assumption-verified One-Way or Welch ANOVA in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics). Clear syntax safeguards every group comparison.

## 1. Comparing the Rosenberg Self-Esteem and General Self-Efficacy Scales

Although self-esteem and self-efficacy correlate moderately in empirical cohorts, they represent distinct constructs: global self-worth versus perceived competence in managing demanding tasks.

| Feature | Rosenberg Self-Esteem Scale (RSES) | General Self-Efficacy Scale (GSES) |
| :--- | :--- | :--- |
| **Original Source** | Rosenberg (1965) | Schwarzer & Jerusalem (1995) |
| **Items & Scale** | 10 items, 4-point Likert (0–30 or 10–40) | 10 items, 4-point Likert (10–40) |
| **Reverse-Scored Items** | 5 negative items (typically items 2, 5, 6, 8, 9) | None (all positively keyed) |
| **Measured Construct** | Global self-worth and self-acceptance | Perceived agency under challenge |

International journals almost universally expect continuous Likert scoring (0–30 or 10–40) rather than collapsed categorical cutoffs because continuous totals preserve statistical power in ANOVA and regression models.

## 2. Rosenberg Self-Esteem Scale SPSS Scoring and Reverse Coding

Before computing composite totals, confirm exact item order on your administered survey form because some translated versions renumber negative statements.

### Step 1: Reverse Code Negative RSES Items and Verify Reliability

1. Open **Transform > Recode into Different Variables** and move the five negatively worded items (typically rses2, rses5, rses6, rses8, rses9) into the input box.
2. Assign clear output names (rses2_r through rses9_r) and define 1 → 4, 2 → 3, 3 → 2, 4 → 1 (or 0–3 to 3–0) under **Old and New Values**.
3. Use **Transform > Compute Variable** to compute RSES_Total = SUM(...) so higher scores reflect stronger global self-esteem.
4. Run **Analyze > Scale > Reliability Analysis** on the five positive plus five reverse-coded items to verify Cronbach alpha (typically ≥ .80) and confirm positive item-total correlations; see our [validity and reliability analysis guide](/en/blog/validity-and-reliability-analysis) for reporting details.

### Step 2: Score the General Self-Efficacy Scale (GSES)

The 10-item GSES (Schwarzer & Jerusalem, 1995) contains no reverse-coded statements. Sum all ten items (scored 1 = Not at all true to 4 = Exactly true) via **Transform > Compute Variable** to yield a 10–40 composite where higher values indicate greater general self-efficacy.

## 3. One-Way ANOVA, Welch F, and Post-Hoc Selection in SPSS

When comparing self-esteem across three or more independent groups, relying blindly on classical Fisher F-tests under unequal variances inflates Type I error rates (Delacre et al., 2019). Select your omnibus and pairwise tests using the matrix below:

| Assumption Diagnostic | Omnibus Test | Post-Hoc Test | Effect Size |
| :--- | :--- | :--- | :--- |
| **Normal + Equal variances (Levene p > .05)** | Classical One-Way ANOVA (F) | Tukey HSD | Eta Squared (η²) / Omega Squared (ω²) |
| **Normal + Unequal variances (Levene p < .05)** | **Welch ANOVA (Welch F)** | **Games–Howell** (Games & Howell, 1976) | Omega Squared (ω²) |
| **Severe skewness / Small unequal n** | Kruskal–Wallis H Test | Dunn–Bonferroni pairwise | Epsilon Squared (ε²) |

### Step-by-Step Welch ANOVA and Games–Howell in IBM SPSS

1. Navigate to **Analyze > Compare Means > One-Way ANOVA**, place RSES_Total in Dependent List, and move your grouping variable into Factor.
2. Click **Options** and enable Descriptive, Homogeneity of variance test (Levene), and **Welch**.
3. Open **Post Hoc**, select Tukey under Equal Variances Assumed and **Games–Howell** under Equal Variances Not Assumed.
4. In SPSS 27+, check **Estimate effect sizes for overall tests** so Eta-squared and Omega-squared (ω²) with confidence intervals print automatically.

## 4. Worked Group-Comparison Example and APA 7 Table

The illustrative dataset below (N = 260 adults) compares Rosenberg self-esteem scores (10–40 metric) across four professional experience tiers. Because Levene's test indicated heterogeneous variances, F(3, 256) = 4.18, p = .007, Welch ANOVA and Games–Howell pairwise tests were interpreted.

| Experience Group | n | M | SD | Welch F | p | ω² | Significant Pairs (Games–Howell) |
| :--- | ---: | ---: | ---: | :--- | :--- | ---: | :--- |
| **1. 0–2 Years** | 62 | 26.40 | 5.12 | F(3, 138.4) = 8.72 | < .001 | .09 | 1 < 3 (p = .002), 1 < 4 (p < .001) |
| **2. 3–5 Years** | 68 | 28.15 | 4.65 | | | | 2 < 4 (p = .014) |
| **3. 6–10 Years** | 66 | 29.80 | 3.94 | | | | |
| **4. 11+ Years** | 64 | 31.05 | 3.48 | | | | |

**Sample APA 7 Results Paragraph:** A one-way ANOVA was planned to compare global self-esteem across four experience groups (Appelbaum et al., 2018). Because Levene's test indicated unequal variances (p = .007), Welch's F-test was applied (Delacre et al., 2019). Results revealed a statistically significant moderate-to-large group difference, Welch F(3, 138.4) = 8.72, p < .001, ω² = .09 (Lakens, 2013). Games–Howell post-hoc comparisons (Games & Howell, 1976) showed that professionals with 11+ years of experience (M = 31.05, SD = 3.48) scored significantly higher than both the 0–2 years (M = 26.40, p < .001) and 3–5 years (M = 28.15, p = .014) cohorts.

To connect self-esteem findings with affective regulation mechanisms, review our [emotion regulation scale SPSS guide](/en/blog/spss-ile-duygularin-analizi); for multivariate interpersonal profiles, visit our [social skills scale SPSS MANOVA guide](/en/blog/spss-ile-sosyal-beceriler-ve-etkilesim-analizi); and for academic motivation factor models, explore our [psychological motivation SPSS guide](/en/blog/spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir).

## 5. Frequently Asked Questions (FAQ)

### Does a higher Rosenberg score always indicate higher self-esteem?

Under standard 0–30 or 10–40 Likert scoring with the five negative items reverse coded, higher scores indicate higher self-esteem. Always check legacy regional Guttman scoring protocols (0–6), where lower scores represent higher self-esteem.

### Why choose Games–Howell over Tukey HSD when Levene's test is significant?

Tukey HSD pools variance across all groups and loses error-rate control when group variances and sample sizes diverge. Games–Howell computes separate pairwise variances with Welch–Satterthwaite degrees of freedom, maintaining accurate alpha levels.

### Why report omega squared (ω²) alongside or instead of eta squared (η²)?

Eta squared tends to overestimate population effect size in smaller samples. Omega squared provides a less biased estimate recommended by modern psychological reporting guidelines (Lakens, 2013).

### Can self-esteem and self-efficacy be entered into the same regression model?

Yes. Although moderately correlated, global self-worth and task competence capture distinct variance; verify Variance Inflation Factors (VIF < 5) to confirm acceptable collinearity.

## 6. Expert SPSS Analysis Support for Psychology and Social Sciences

Preparing a **Rosenberg self-esteem scale SPSS** dataset for journal submission or thesis defense requires verified reverse-coding syntax, assumption diagnostics, robust Welch ANOVA / Games–Howell testing, and clean APA 7 reporting. Kutup Akademi's doctoral team delivers cleaned .sav files, complete .spv outputs, reproducible syntax, and publication-ready Word tables on a transparent schedule.

Review deliverables on our [SPSS analysis service](/en/spss-analizi-yaptirma) page, request a custom scope via our [price quote form](/en/fiyat-talebi), or message our methodology specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Delacre, M., Leys, C., Mora, Y. L., & Lakens, D. (2019). Taking parametric assumptions seriously: Arguments for the use of Welch's F-test instead of the classical F-test in one-way ANOVA. *International Review of Social Psychology*, 32(1), 13. https://doi.org/10.5334/irsp.198
- Games, P. A., & Howell, J. F. (1976). Pairwise multiple comparison procedures with unequal N's and/or variances: A Monte Carlo study. *Journal of Educational Statistics*, 1(2), 113–125. https://doi.org/10.3102/10769986001002113
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863
- Rosenberg, M. (1965). *Society and the adolescent self-image*. Princeton University Press.
- Schwarzer, R., & Jerusalem, M. (1995). Generalized Self-Efficacy scale. In J. Weinman, S. Wright, & M. Johnston (Eds.), *Measures in health psychology: A user's portfolio* (pp. 35–37). NFER-NELSON.`,
    },
  },
  {
    slug: 'spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir',
    keywords: 'akademik motivasyon ölçeği, öz belirleme kuramı, içsel motivasyon, motivasyon ölçeği, AMS, AFA, DFA, SPSS, APA 7, academic motivation scale SPSS',
    lastModified: '2026-12-29T17:50:00.000Z',
    coverImage: 'akademik-motivasyon-olcegi-ams-spss-kapak-tr.webp',
    coverImageEn: 'academic-motivation-scale-ams-spss-cover-en.webp',
    tr: {
      title: 'Akademik Motivasyon Ölçeği (AMS) ve Psikolojik Motivasyon SPSS Analizi',
      description: 'Akademik motivasyon ölçeği (AMS-C 28) puanlama, Öz-Belirleme İndeksi (SDI), SPSS AFA (Promax), AMOS 7 faktörlü DFA ve APA 7 rehberini okuyun.',
      summary: '- Eğitim psikolojisi, örgütsel davranış ve lisansüstü tezlerde AMS-C 28 ve Öz-Belirleme Kuramı temelli 7 alt boyutun SPSS puanlama adımlarını açıklar.\n- 28 maddenin neden tek toplam yapılmadığını ve ağırlıklı Öz-Belirleme İndeksi (SDI) formülünü sunar.\n- İlişkili motivasyon faktörleri için SPSS AFA (Promax), AMOS 7 faktörlü DFA (KMO, CFI, RMSEA) ve APA 7 raporlama tablosunu gösterir.',
      coverAlt: 'Akademik motivasyon ölçeği (AMS), Öz-Belirleme Kuramı, SPSS AFA Promax ve AMOS 7 faktörlü DFA analizi kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Akademik Motivasyon Ölçeği (AMS) ve Psikolojik Motivasyon SPSS Analizi

**Akademik motivasyon ölçeği** (AMS-C 28) ve Öz-Belirleme Kuramı temelli psikolojik motivasyon verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; yedi ayrı alt boyutun doğru hesaplanması, ağırlıklı Öz-Belirleme İndeksi (SDI) puanının oluşturulması ve eğik döndürmeli Açımlayıcı Faktör Analizi (AFA) ile AMOS Doğrulayıcı Faktör Analizi (DFA) yapı geçerliğinin doğrulanması sürecidir. Hakemli eğitim ve psikoloji dergilerinde çok boyutlu yapının korunması temel değerlendirme ölçütüdür.

## 1. Öz-Belirleme Kuramı ve AMS-C 28 Ölçeğinin 7 Alt Boyut Yapısı

Ryan ve Deci (2000) tarafından geliştirilen **öz belirleme kuramı**, motivasyonu tek bir "yüksek–düşük" çizgisi yerine özerklik düzeyine göre üç ana kümede ele alır: içsel motivasyon, dışsal motivasyon ve motivasyonsuzluk. Vallerand ve arkadaşları (1992) tarafından geliştirilip Karagüven (2012) tarafından Türkçeye uyarlanan AMS-C 28 ölçeği bu sürekliliği yedi alt boyutta ölçer.

| Üst Kuramsal Küme | Alt Boyut (4'er Madde, 1–7 Likert) | Puan Aralığı | Ölçtüğü Motivasyon Kaynağı |
| :--- | :--- | :---: | :--- |
| **İçsel Motivasyon** | Bilme (IM-Bilme) | 4–28 | Yeni kavramları öğrenme ve keşfetme keyfi |
| **İçsel Motivasyon** | Başarma (IM-Başarma) | 4–28 | Zor görevlerin üstesinden gelme ve ustalaşma hazzı |
| **İçsel Motivasyon** | Uyarım Yaşama (IM-Uyarım) | 4–28 | Ders ve tartışmalardan duyusal/entelektüel heyecan alma |
| **Dışsal Motivasyon** | Özdeşimle Düzenleme (EM-Özdeşim) | 4–28 | Eğitimin kişisel kariyer hedefleri için anlamlı görülmesi |
| **Dışsal Motivasyon** | İçe Yansıtılmış Düzenleme (EM-İçe Yansıtma) | 4–28 | Kendini kanıtlama, suçluluktan veya mahcubiyetten kaçınma |
| **Dışsal Motivasyon** | Dışsal Düzenleme (EM-Dışsal) | 4–28 | Maaş, statü, diploma veya dış ödül odaklı katılım |
| **Motivasyonsuzluk** | Motivasyonsuzluk (Amotivation) | 4–28 | Çalışma ile sonuç arasında bağ kuramama ve anlam kaybı |

Karagüven (2012), Türk üniversite öğrencileri örnekleminde yedi faktörlü yapının yüksek güvenirlikle doğrulandığını ve ölçekte ters kodlanan madde bulunmadığını raporlamıştır. Bununla birlikte motivasyonsuzluk maddeleri kuramsal olarak içsel motivasyonla negatif korelasyon gösterir.

## 2. SPSS'te Akademik Motivasyon Ölçeği Puanlama ve SDI Hesabı

Motivasyon ölçeklerinde yapılan en sık metodolojik hata, 28 maddenin tamamını doğrudan toplayıp tek bir "genel motivasyon puanı" üretmektir. Motivasyonsuzluk ile **içsel motivasyon** zıt psikolojik yönleri ölçtüğünden, düz toplam almak hem iç tutarlılığı bozar hem de gerçek grup farklarını görünmez kılar.

### Adım 1: Yedi Alt Boyutu Ayrı Hesaplama (Compute Variable)

1. Ham verideki 1–7 Likert yanıt aralığını **Analyze > Descriptive Statistics > Frequencies** ile kontrol edin ve kodlama dışı değerleri temizleyin.
2. **Transform > Compute Variable** penceresini açarak her alt boyutun kendi 4 maddesini ayrı değişkenlere atayın (ör. IM_Bilme = MEAN(ams2, ams9, ams16, ams23); aynı şekilde diğer 6 boyut).
3. Ortalama (MEAN) yerine toplam (SUM) tercih ediliyorsa tüm alt boyutlarda aynı ölçek birimini koruyun ve bulgular tablosunda 4–28 ya da 1–7 aralığını açıkça belirtin.

### Adım 2: Ağırlıklı Öz-Belirleme İndeksi (SDI / RAI) Formülü

Çalışmanız tek bir bileşik özerk motivasyon göstergesi gerektiriyorsa, literatürde yaygın kabul gören Öz-Belirleme İndeksi (Self-Determination Index) formülünü **Compute Variable** içine tanımlayın:

- **SDI = 2 × ((IM_Bilme + IM_Başarma + IM_Uyarım) / 3) + 1 × (EM_Özdeşim) − 1 × ((EM_İçeYansıtma + EM_Dışsal) / 2) − 2 × (Motivasyonsuzluk)**
- Pozitif SDI değeri özerk ve içsel yönelimli motivasyonu, negatif SDI değeri ise dışsal baskı veya motivasyonsuzluk baskınlığını yansıtır.

## 3. Motivasyon Ölçeklerinde AFA (Promax) ve AMOS 7 Faktörlü DFA

Yeni bir fakülte, meslek grubu veya iş motivasyonu ölçeği uyarlamasında alt boyutların örnekleminizde kuramsal yapıyla örtüşüp örtüşmediğini göstermek için faktör analizi şarttır.

1. **Örneklem ve Küresellik Kontrolü:** **Analyze > Dimension Reduction > Factor** menüsünde KMO (≥ .80 iyi) ve Bartlett Küresellik Testi (p < .05) değerlerini doğrulayın.
2. **Varimax Yerine Promax / Direct Oblimin Kullanın:** Öz-Belirleme Kuramı'ndaki motivasyon boyutları (ör. Bilme ile Başarma) kuramsal olarak birbirleriyle ilişkilidir (r = .40–.65). Dik (Varimax) döndürme faktörler arası korelasyonu yapay biçimde sıfırladığı için psikometrik makalelerde **eğik döndürme (Promax veya Oblimin)** seçilmelidir; ayrıntılı uygulama adımları için [açımlayıcı faktör analizi](/blog/acimlayici-faktor-analizi) rehberimize bakabilirsiniz.
3. **AMOS 7 Faktörlü DFA Doğrulaması:** Mevcut uyarlanmış ölçekle çalışıyorsanız doğrudan AMOS'ta 7 ilişkili gizil değişkenli ölçüm modelini test edin. Her alt boyut için en az 3 madde (AMS'de 4 madde) ve standartlaştırılmış faktör yüklerinin ≥ .50 olmasını denetleyin; uyum indeksleri ve modifikasyon kuralları için [doğrulayıcı faktör analizi](/blog/dogrulayici-faktor-analizi) yazımızı inceleyebilirsiniz.

## 4. Örnek Araştırma Senaryosu (N = 340) ve APA 7 Yapı Geçerliği Tablosu

Aşağıdaki gösterim amaçlı üniversite örneklemi (N = 340 lisans ve lisansüstü öğrenci), AMS-C 28'in yedi alt boyutunun betimsel istatistiklerini, güvenirlik katsayılarını ve AMOS 7 faktörlü DFA uyum indekslerini özetler.

| AMS Alt Boyutu (4'er Madde, 1–7) | Ort. | SS | Cronbach α | McDonald ω | Standart Yük Aralığı |
| :--- | ---: | ---: | ---: | ---: | :--- |
| **IM – Bilme** | 5.42 | 1.08 | .86 | .87 | .71 – .84 |
| **IM – Başarma** | 5.18 | 1.14 | .84 | .85 | .68 – .81 |
| **IM – Uyarım Yaşama** | 4.65 | 1.26 | .81 | .82 | .64 – .79 |
| **EM – Özdeşimle Düzenleme** | 5.74 | 1.02 | .83 | .84 | .69 – .80 |
| **EM – İçe Yansıtılmış Düzenleme** | 4.89 | 1.29 | .79 | .80 | .62 – .77 |
| **EM – Dışsal Düzenleme** | 5.36 | 1.19 | .82 | .83 | .67 – .82 |
| **Motivasyonsuzluk** | 2.14 | 1.18 | .85 | .86 | .72 – .85 |

*Not.* AFA örnekleme yeterliliği KMO = .91, Bartlett χ²(378) = 4912.40, p < .001 (Promax 7 faktör, açıklanan varyans %66.4). AMOS 7 faktörlü DFA uyum değerleri: χ²(329) = 704.06, CMIN/DF = 2.14, CFI = .94, TLI = .93, RMSEA = .058 (%90 GA [.052, .064]), SRMR = .047.

**APA 7 Örnek Raporlama Cümlesi:** AMS-C 28 ölçek yapısının mevcut örneklemdeki geçerliğini doğrulamak amacıyla AMOS ile yedi faktörlü doğrulayıcı faktör analizi yürütülmüştür (Appelbaum vd., 2018). Model uyum indeksleri kuramsal yedi faktörlü yapının verilerle kabul edilebilir–iyi düzeyde örtüştüğünü göstermiştir, χ²(329) = 704.06, CMIN/DF = 2.14, CFI = .94, TLI = .93, RMSEA = .058 (%90 GA [.052, .064]), SRMR = .047. Tüm alt boyutların iç tutarlılık katsayıları .79 ile .86 arasında değişmiş ve tüm standartlaştırılmış faktör yükleri .62'nin üzerinde gerçekleşmiştir.

Motivasyon bulgularını benlik saygısı ve öz-yeterlikle karşılaştırmak için [Rosenberg benlik saygısı ölçeği SPSS analizi](/blog/spss-ile-psikolojide-benlik-algisi-testi-veri-analizi) rehberimize, bilişsel başarı ve yetenek testleriyle ilişkilendirmek için ise [zeka ve yetenek testleri SPSS analizi](/blog/spss-ile-zeka-ve-yetenek-testleri-arastirmalarinda-veri-analizi-nasil-yapilir) yazımıza göz atabilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### AMS-C 28'de ters kodlanan madde var mıdır?

Hayır. AMS-C 28'deki 28 maddenin tamamı 1–7 aralığında düz puanlanır; ancak motivasyonsuzluk alt boyutu yüksek puan aldığında motivasyon eksikliğini ifade ettiğinden diğer boyutlarla düz toplam alınmaz.

### Aynı örneklemde hem AFA hem de DFA yapılabilir mi?

Hayır. Aynı veri seti üzerinde önce AFA yapıp ardından aynı gözlemlerle DFA çalıştırmak uyum indekslerini yapay olarak şişirir. Uyarlanmış standart bir ölçek kullanıyorsanız doğrudan DFA uygulamanız, yeni ölçek geliştiriyorsanız bağımsız iki ayrı örneklem toplamanız gerekir.

### Faktör analizinde neden Varimax yerine Promax seçilmelidir?

İçsel ve dışsal motivasyon alt boyutları kuramsal olarak korelasyonludur (Ryan & Deci, 2000). Promax gibi eğik döndürme yöntemleri faktörler arasındaki gerçek ilişkiye izin verir ve daha temiz çapraz yük tablosu üretir.

### Motivasyon alt boyutlarını gruplar arasında nasıl karşılaştırabilirim?

Üç veya daha fazla bağımsız grupta tek bir alt boyut (veya SDI) karşılaştırılacaksa Tek Yönlü / Welch ANOVA, yedi alt boyutun tamamı eşzamanlı incelenecekse çoklu hata oranını kontrol etmek için MANOVA veya Bonferroni düzeltmeli karşılaştırmalar tercih edilmelidir.

## 6. Eğitim ve Psikoloji Araştırmalarınız İçin Uzman SPSS & AMOS Desteği

Hakemli dergi makaleleri, doçentlik dosyaları ve lisansüstü tezlerde **akademik motivasyon ölçeği** puanlaması, SDI indeksi, Promax AFA, AMOS 7 faktörlü DFA ve APA 7 yapı geçerliği raporlaması dikkatli psikometrik doğrulama gerektirir. Kutup Akademi doktora düzeyindeki analiz ekibi; temizlenmiş .sav dosyası, tam .spv ve AMOS çıktı dosyaları, tekrar üretilebilir syntax ile yayıma hazır APA 7 tablolarını zamanında teslim eder.

Teslim kapsamını incelemek için [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamızı ziyaret edebilir, projenize özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Karagüven, M. H. Ü. (2012). Akademik motivasyon ölçeğinin Türkçeye adaptasyonu. *Kuram ve Uygulamada Eğitim Bilimleri*, 12(4), 2599–2620.
- Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. *American Psychologist*, 55(1), 68–78. https://doi.org/10.1037/0003-066X.55.1.68
- Vallerand, R. J., Pelletier, L. G., Blais, M. R., Brière, N. M., Senécal, C., & Vallières, E. F. (1992). The Academic Motivation Scale: A measure of intrinsic, extrinsic, and amotivation in education. *Educational and Psychological Measurement*, 52(4), 1003–1017. https://doi.org/10.1177/0013164492052004025`,
    },
    en: {
      title: 'Academic Motivation Scale SPSS: Scoring, SDI & Factor Analysis Guide',
      description: 'Master academic motivation scale SPSS workflows: AMS-28 scoring, Self-Determination Index, Promax EFA, 7-factor AMOS CFA, and APA 7 tables.',
      summary: '- Explains AMS-C 28 seven-subscale scoring grounded in Self-Determination Theory (Ryan & Deci, 2000; Vallerand et al., 1992) inside IBM SPSS.\n- Provides the weighted Self-Determination Index (SDI) Compute Variable formula and clarifies why raw 28-item totals distort results.\n- Walks through oblique Promax EFA, 7-factor AMOS CFA fit indices (CFI, RMSEA, SRMR), and an APA 7 psychometric reporting table.',
      coverAlt: 'Academic motivation scale SPSS guide cover featuring 1–7 Likert items, Promax EFA, and 7-factor AMOS CFA fit summary',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Academic Motivation Scale SPSS: Scoring, SDI & Factor Analysis Guide

Running an **academic motivation scale SPSS** workflow for educational psychology manuscripts, higher-education dissertations, and behavioral research requires computing seven distinct Self-Determination Theory subscales, applying the weighted Self-Determination Index (SDI) when a composite metric is needed, and validating construct structure via oblique Promax EFA and 7-factor AMOS CFA in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics). Preserving dimensionality is critical for peer review.

## 1. Self-Determination Theory and the 7-Factor AMS-C 28 Structure

Grounded in Self-Determination Theory (Ryan & Deci, 2000), the 28-item Academic Motivation Scale (Vallerand et al., 1992) assesses seven distinct regulatory styles along an autonomy continuum spanning intrinsic motivation, extrinsic motivation, and amotivation.

| Broad Domain | Subscale (4 Items Each, 1–7 Likert) | Score Range | Psychological Driver |
| :--- | :--- | :---: | :--- |
| **Intrinsic Motivation** | To Know (IM-Know) | 4–28 | Pleasure in learning and exploring new ideas |
| **Intrinsic Motivation** | Toward Accomplishment (IM-Accomplish) | 4–28 | Satisfaction from mastering challenging tasks |
| **Intrinsic Motivation** | To Experience Stimulation (IM-Stimulation) | 4–28 | Intellectual excitement during coursework |
| **Extrinsic Motivation** | Identified Regulation (EM-Identified) | 4–28 | Valuing education as personally meaningful |
| **Extrinsic Motivation** | Introjected Regulation (EM-Introjected) | 4–28 | Self-worth proof or avoiding guilt |
| **Extrinsic Motivation** | External Regulation (EM-External) | 4–28 | Pursuing salary, prestige, or external rewards |
| **Amotivation** | Amotivation | 4–28 | Perceived disconnect between effort and outcomes |

None of the 28 AMS items require reverse coding, yet amotivation correlates negatively with intrinsic subscales. Consequently, summing all 28 items into an unweighted total score violates the instrument's theoretical structure.

## 2. Academic Motivation Scale SPSS Scoring and the SDI Formula

Accurate scoring begins by checking item bounds (1–7) and screening straight-lining responses before calculating subscale composites.

### Step 1: Compute All Seven Subscales Separately

1. Inspect **Analyze > Descriptive Statistics > Frequencies** to confirm every item falls strictly between 1 and 7 with no out-of-range codes.
2. Open **Transform > Compute Variable** and build each four-item subscale separately using MEAN(...) or SUM(...) (for example, IM_Know = MEAN(ams2, ams9, ams16, ams23)).
3. Maintain consistent scaling (either 1–7 means or 4–28 sums) across all seven subscales and report the chosen metric explicitly in your Methods section.

### Step 2: Calculate the Weighted Self-Determination Index (SDI)

When regression or ANOVA models require a single summary indicator of autonomous motivation, enter the weighted SDI formula inside **Compute Variable**:

- **SDI = 2 × ((IM_Know + IM_Accomplish + IM_Stimulation) / 3) + 1 × (EM_Identified) − 1 × ((EM_Introjected + EM_External) / 2) − 2 × (Amotivation)**
- Higher positive values represent autonomous intrinsic motivation, whereas negative values reflect controlled regulation or amotivation.

## 3. Oblique EFA (Promax) and 7-Factor AMOS CFA Validation

Demonstrating structural validity in your own cohort strengthens manuscript credibility and satisfies journal psychometric standards.

1. **Sampling Adequacy:** Under **Analyze > Dimension Reduction > Factor**, verify KMO ≥ .80 and a significant Bartlett's Test of Sphericity (p < .05).
2. **Choose Oblique Rotation (Promax / Direct Oblimin):** Because adjacent motivation styles on the self-determination simplex correlate meaningfully (r = .40–.65), orthogonal Varimax rotation distorts factor loadings. Use Promax rotation and inspect the Pattern Matrix—see our [exploratory factor analysis guide](/en/blog/exploratory-factor-analysis) for full SPSS rotation steps.
3. **Run 7-Factor CFA in AMOS:** When administering an established AMS language version, test the correlated 7-factor measurement model directly in AMOS and report CMIN/DF, CFI, TLI, RMSEA (with 90% CI), and SRMR; review complete fit thresholds in our [confirmatory factor analysis guide](/en/blog/confirmatory-factor-analysis).

## 4. Worked Example (N = 340) and APA 7 Psychometric Table

The illustrative university cohort below (N = 340 undergraduate and graduate students) summarizes descriptive statistics, reliability estimates, and 7-factor AMOS CFA model fit for AMS-C 28.

| AMS Subscale (4 Items, 1–7 Scale) | M | SD | Cronbach α | McDonald ω | Std. Loading Range |
| :--- | ---: | ---: | ---: | ---: | :--- |
| **IM – To Know** | 5.42 | 1.08 | .86 | .87 | .71 – .84 |
| **IM – Toward Accomplishment** | 5.18 | 1.14 | .84 | .85 | .68 – .81 |
| **IM – Experience Stimulation** | 4.65 | 1.26 | .81 | .82 | .64 – .79 |
| **EM – Identified** | 5.74 | 1.02 | .83 | .84 | .69 – .80 |
| **EM – Introjected** | 4.89 | 1.29 | .79 | .80 | .62 – .77 |
| **EM – External** | 5.36 | 1.19 | .82 | .83 | .67 – .82 |
| **Amotivation** | 2.14 | 1.18 | .85 | .86 | .72 – .85 |

*Note.* EFA diagnostics: KMO = .91, Bartlett χ²(378) = 4912.40, p < .001 (Promax 7 factors, 66.4% variance explained). AMOS 7-factor CFA fit: χ²(329) = 704.06, CMIN/DF = 2.14, CFI = .94, TLI = .93, RMSEA = .058 (90% CI [.052, .064]), SRMR = .047.

**Sample APA 7 Results Paragraph:** A seven-factor confirmatory factor analysis in AMOS evaluated the structural validity of the AMS-C 28 in the study sample (Appelbaum et al., 2018). Global fit indices supported the hypothesized seven-dimensional model, χ²(329) = 704.06, CMIN/DF = 2.14, CFI = .94, TLI = .93, RMSEA = .058 (90% CI [.052, .064]), SRMR = .047. Subscale internal consistency ranged from α = .79 to .86 (ω = .80–.87), with all standardized loadings exceeding .62.

To pair motivation subscales with self-worth group analyses, see our [Rosenberg self-esteem scale SPSS guide](/en/blog/spss-ile-psikolojide-benlik-algisi-testi-veri-analizi); for cognitive and aptitude testing workflows, explore our [intelligence and aptitude SPSS guide](/en/blog/spss-ile-zeka-ve-yetenek-testleri-arastirmalarinda-veri-analizi-nasil-yapilir).

## 5. Frequently Asked Questions (FAQ)

### Are any items on the Academic Motivation Scale reverse scored?

No. All 28 items are scored on a 1–7 scale without reverse coding. However, amotivation represents absence of motivation and must never be summed directly with intrinsic subscales.

### Should I run both EFA and CFA on the same sample?

No. Running EFA and CFA on identical observations overfits the sample and inflates fit indices. Use CFA directly for established validated translations, or collect two independent samples when developing a new instrument.

### Why is Promax rotation preferred over Varimax for motivation scales?

Self-Determination Theory predicts correlated factors across adjacent regulatory styles (Ryan & Deci, 2000). Oblique Promax rotation allows inter-factor correlations and yields cleaner, more interpretable pattern loadings.

### How should I compare all seven motivation subscales across multiple groups?

When testing a single composite such as SDI across three or more groups, use One-Way or Welch ANOVA; when testing all seven subscales simultaneously, run MANOVA or apply Bonferroni corrections to control familywise error.

## 6. Expert SPSS & AMOS Support for Educational and Psychology Research

Delivering a rigorous **academic motivation scale SPSS** and AMOS package—from verified 7-subscale scoring and SDI formulas to Promax EFA, 7-factor CFA, and APA 7 tables—requires specialized psychometric care. Kutup Akademi's doctoral team provides cleaned .sav files, complete .spv and AMOS outputs, reproducible syntax, and publication-ready Word tables.

Review deliverables on our [SPSS analysis service](/en/spss-analizi-yaptirma) page, request a clear quote via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. *American Psychologist*, 55(1), 68–78. https://doi.org/10.1037/0003-066X.55.1.68
- Vallerand, R. J., Pelletier, L. G., Blais, M. R., Brière, N. M., Senécal, C., & Vallières, E. F. (1992). The Academic Motivation Scale: A measure of intrinsic, extrinsic, and amotivation in education. *Educational and Psychological Measurement*, 52(4), 1003–1017. https://doi.org/10.1177/0013164492052004025`,
    },
  },
  {
    slug: 'spss-ile-saglik-psikolojisi-testleri-analizleri',
    keywords: 'sf 36 yaşam kalitesi ölçeği, sağlık psikolojisi, yaşam kalitesi ölçeği, hastane anksiyete ve depresyon ölçeği, HADS ölçeği, WHOQOL-BREF, odds ratio nedir, lojistik regresyon, APA 7, health psychology SPSS analysis',
    lastModified: '2026-12-29T17:50:00.000Z',
    coverImage: 'sf36-yasam-kalitesi-hads-lojistik-spss-kapak-tr.webp',
    coverImageEn: 'health-psychology-sf36-hads-spss-cover-en.webp',
    tr: {
      title: 'SF 36 Yaşam Kalitesi Ölçeği, HADS ve Sağlık Psikolojisi SPSS Analizi',
      description: 'SF 36 yaşam kalitesi ölçeği (0–100 puanlama), WHOQOL-BREF, HADS kesme puanları, SPSS ikili lojistik regresyon (Odds Ratio) ve APA 7 rehberi.',
      summary: '- Tıp uzmanlık tezleri, hemşirelik, fizyoterapi ve sağlık psikolojisi makalelerinde SF-36 (0–100), WHOQOL-BREF ve HADS puanlama kurallarını açıklar.\n- HADS Türkçe klinik kesme değerlerini (Anksiyete > 10, Depresyon > 7) ve SF-36 sekiz alt boyut dönüştürmesini sunar.\n- İkili lojistik regresyon (Odds Ratio / Exp(B), %95 GA, Hosmer–Lemeshow, Nagelkerke R²) ile non-parametrik karar matrisini APA 7 tablosuyla verir.',
      coverAlt: 'SF 36 yaşam kalitesi ölçeği, hastane anksiyete ve depresyon ölçeği (HADS) ve SPSS ikili lojistik regresyon analizi kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# SF 36 Yaşam Kalitesi Ölçeği, HADS ve Sağlık Psikolojisi SPSS Analizi

**SF 36 yaşam kalitesi ölçeği**, WHOQOL-BREF ve Hastane Anksiyete ve Depresyon Ölçeği (HADS) verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; ham maddelerin 0–100 puan aralığına dönüştürülmesi, klinik risk kesme değerlerinin kodlanması ve ikili lojistik regresyonla Odds Ratio (%95 GA) tahminlerinin raporlanması sürecidir. Tıp uzmanlık tezleri, hemşirelik ve sağlık psikolojisi yayınlarında doğru ölçek dönüşümü klinik yorumun temelidir.

## 1. Sağlık Psikolojisinde Temel Ölçekler: SF-36, WHOQOL-BREF ve HADS

Kronik hastalıklar, onkoloji, kardiyoloji, cerrahi sonrası iyileşme ve **sağlık psikolojisi** çalışmalarında yaşam kalitesi ile psikolojik sıkıntıyı birlikte değerlendirmek için üç standart araç öne çıkar. Her aracın puan aralığı, alt boyut sayısı ve Türkçe klinik kesme kuralları farklıdır.

| Ölçek | Özgün Kaynak | Türkçe Uyarlama | Madde ve Alt Boyutlar | Puanlama / Klinik Kesme |
| :--- | :--- | :--- | :--- | :--- |
| **SF-36 (Kısa Form-36)** | Ware & Sherbourne (1992) | Koçyiğit vd. (1999) | 36 madde, 8 alt boyut (Fiziksel, Ağrı, Ruhsal vb.) | Her alt boyut **0–100** (tek toplam puan alınmaz!) |
| **WHOQOL-BREF** | The WHOQOL Group (1998) | Eser vd. (1999) | 26 (+1 TR) madde, 4 yaşam alanı | 4–20 veya **0–100** dönüşümü (alan bazlı) |
| **HADS (Hastane Anksiyete ve Depresyon)** | Zigmond & Snaith (1983) | Aydemir vd. (1997) | 14 madde (7 Anksiyete + 7 Depresyon) | 0–21; TR kesme: **HADS-A > 10**, **HADS-D > 7** |

Özellikle **hastane anksiyete ve depresyon ölçeği**, bedensel hastalıkların yarattığı yorgunluk veya uykusuzluk gibi somatik belirtileri dışarıda bırakarak yatan ve ayaktan hastalarda gerçek psikolojik riski taradığı için tıp dergilerinde en sık tercih edilen tarama ölçeğidir.

## 2. SPSS'te SF 36 Yaşam Kalitesi Ölçeği (0–100) ve HADS Puanlama

Ham hastane anketlerinde seçenek sayıları maddeden maddeye değiştiği için (ör. SF-36'da bazı maddeler 2'li, bazıları 3'lü, 5'li veya 6'lı yanıtlıdır) doğrudan ham toplam almak ciddi bir hesaplama hatasıdır.

### SF-36 Maddelerini 0–100 Ölçeğine Dönüştürme (Recode & Compute)

1. Önce her maddeyi kendi yanıt seçeneğine göre 0–100 puanına yeniden kodlayın (**Transform > Recode into Different Variables**): örneğin 5'li olumlu maddelerde 1 → 100, 2 → 75, 3 → 50, 4 → 25, 5 → 0; 3'lü fiziksel kısıtlılık maddelerinde 1 → 0, 2 → 50, 3 → 100.
2. Tüm alt boyutlarda **yüksek puanın daha iyi yaşam kalitesini** (ağrı boyutunda daha az ağrıyı) temsil ettiğini kontrol edin.
3. Sekiz alt boyutu (Fiziksel İşlevsellik, Fiziksel Rol, Ağrı, Genel Sağlık, Vitalite/Enerji, Sosyal İşlevsellik, Emosyonel Rol, Ruhsal Sağlık) **Transform > Compute Variable** ile kendi madde ortalamaları üzerinden hesaplayın; asla 36 maddenin tamamından tek bir toplam puan üretmeyin.

### HADS Ters Maddeleri ve İkili Klinik Risk Değişkeni (0 / 1)

1. **HADS ölçeği** 0–3 puanlı 14 maddeden oluşur; tek numaralı maddeler Anksiyete (1, 3, 5, 7, 9, 11, 13), çift numaralı maddeler Depresyon (2, 4, 6, 8, 10, 12, 14) boyutunu ölçer.
2. Formdaki ters yönlü maddeleri (1, 3, 5, 6, 8, 10, 11, 13 — Türkçe form anahtarını doğrulayarak) **Recode into Different Variables** ile çevirin ve HADS_A ile HADS_D toplamlarını (0–21) hesaplayın.
3. Aydemir ve arkadaşlarının (1997) Türkiye kesme değerlerine göre lojistik regresyon bağımlı değişkenini oluşturun: **Depresyon_Risk = 1 (HADS_D > 7)**, **0 (HADS_D ≤ 7)**; **Anksiyete_Risk = 1 (HADS_A > 10)**, **0 (HADS_A ≤ 10)**.

## 3. İkili Lojistik Regresyon (Odds Ratio) ve Çarpık Klinik Veri Stratejisi

Klinik araştırmalarda bağımlı değişken iki kategorili olduğunda (ör. HADS-D > 7 depresyon riski var/yok, tedaviye uyum var/yok) doğrusal regresyon yerine **ikili lojistik regresyon** kurulur.

1. **Analyze > Regression > Binary Logistic** penceresini açın; Depresyon_Risk (0/1) değişkenini Dependent kutusuna, SF-36 alt boyutları ve klinik değişkenleri (yaş, hastalık süresi) Covariates kutusuna yerleştirin.
2. **Options** penceresinde **Hosmer–Lemeshow goodness-of-fit** (p > .05 iyi kalibrasyon), **CI for exp(B) 95%** ve Classification plots seçeneklerini işaretleyin.
3. Çıktıdaki Variables in the Equation tablosunda **Exp(B)** sütunu **Odds Ratio (OR)** değerini verir. Peki **odds ratio nedir**? Diğer değişkenler sabit tutulduğunda yordayıcıdaki 1 birimlik artışın olayın gerçekleşme olasılık oranını kaç kat değiştirdiğini gösterir: OR > 1 risk artışı, OR < 1 koruyucu etki, %95 GA'nın 1.00 değerini içermemesi ise istatistiksel anlamlılık kanıtıdır.
4. Klinik yaşam kalitesi alt boyutları (özellikle Fiziksel Rol ve Emosyonel Rol) sıklıkla tavan/taban etkisiyle aşırı çarpık dağıldığından, iki grup karşılaştırmasında ortalama ± SS yerine **Medyan (IQR)** ve **Mann–Whitney U** veya **Spearman rho** tercih edin; ileri klinik biyoistatistik modelleri için [biyoistatistik veri analizi rehberimizi](/blog/biyoistatistik-odevi-yapma) inceleyebilirsiniz.

## 4. Örnek Klinik Senaryo (N = 210) ve APA 7 Lojistik Regresyon Tablosu

Aşağıdaki gösterim amaçlı klinik veri setinde (N = 210 kronik hastalıklı yetişkin; 78 hasta HADS-D > 7 risk grubunda), yaş ve SF-36 yaşam kalitesi alt boyutlarının depresyon riskini yordama gücü ikili lojistik regresyonla incelenmiştir.

| Yordayıcı Değişken | B | SH | Wald | p | Odds Ratio (Exp(B)) | %95 GA [Alt, Üst] |
| :--- | ---: | ---: | ---: | :--- | ---: | :--- |
| **Yaş (yıl)** | 0.03 | 0.01 | 4.82 | .028 | 1.03 | [1.00, 1.06] |
| **SF-36 Fiziksel İşlevsellik (0–100)** | −0.06 | 0.02 | 13.45 | < .001 | **0.94** | **[0.91, 0.97]** |
| **SF-36 Sosyal İşlevsellik (0–100)** | −0.04 | 0.01 | 9.64 | .002 | 0.96 | [0.94, 0.99] |
| **SF-36 Ağrı (0–100)** | −0.02 | 0.01 | 2.71 | .100 | 0.98 | [0.96, 1.00] |

*Not.* Omnibus Model χ²(4) = 54.18, p < .001; Hosmer–Lemeshow χ²(8) = 6.31, p = .612; Nagelkerke R² = .31; Doğru sınıflandırma oranı %78.6.

**APA 7 Örnek Raporlama Cümlesi:** Kronik hastalarda klinik depresyon riskini (HADS-D > 7) yordayan yaşam kalitesi boyutlarını belirlemek amacıyla ikili lojistik regresyon analizi yürütülmüştür (Appelbaum vd., 2018). Model istatistiksel olarak anlamlı (χ²(4) = 54.18, p < .001) ve veriyle iyi kalibre edilmiştir (Hosmer–Lemeshow p = .612, Nagelkerke R² = .31). Yaş kontrol edildiğinde daha yüksek SF-36 Fiziksel İşlevsellik (OR = 0.94, %95 GA [0.91, 0.97], p < .001) ve Sosyal İşlevsellik (OR = 0.96, %95 GA [0.94, 0.99], p = .002) puanları depresyon riskini anlamlı biçimde azaltmıştır.

Klinik kaygı değerlendirmesinde BAI ve STAI ön-test/son-test adımları için [Beck Anksiyete Ölçeği puanlama ve SPSS analizi](/blog/spss-ile-kaygi-duzeyi-analizi) rehberimizi, stres ve başa çıkma modelleri için [algılanan stres ölçeği SPSS analizi](/blog/spss-ile-stres-ve-basa-cikma-stratejileri-analizi) yazımızı okuyabilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### SF-36 ölçeğinden tek bir genel yaşam kalitesi puanı hesaplanır mı?

Hayır. Ware ve Sherbourne (1992) ile Koçyiğit ve arkadaşları (1999) SF-36'nın sekiz ayrı alt boyut (veya standartlaştırılmış Fiziksel/Mental Özet Bileşenleri) hâlinde raporlanmasını önerir; tek bir ham toplam puan bilimsel olarak geçersizdir.

### HADS için Türkiye'de hangi kesme puanları kullanılmalıdır?

Aydemir ve arkadaşlarının (1997) Türkçe geçerlik çalışmasında Anksiyete alt ölçeği (HADS-A) için 10/11, Depresyon alt ölçeği (HADS-D) için 7/8 kesme değerleri belirlenmiştir; buna göre HADS-A > 10 ve HADS-D > 7 risk grubu sayılır.

### Odds Ratio 1'den küçük çıktığında (ör. OR = 0.94) nasıl yorumlanır?

OR < 1 koruyucu etkiyi gösterir. Örneğin SF-36 Fiziksel İşlevsellik puanındaki her 1 puanlık artış, diğer değişkenler sabitken klinik depresyon riski olasılık oranını yaklaşık %6 (1 − 0.94) oranında azaltır.

### Çarpık SF-36 alt boyutlarında ortalama mı yoksa medyan mı raporlanmalıdır?

Rol kısıtlılığı gibi alt boyutlar sıkça 0 ve 100 uçlarında yığılır. Dağılım normallikten belirgin biçimde sapıyorsa Medyan (Çeyrekler Arası Aralık — IQR) raporlamak ve Mann–Whitney U ya da Kruskal–Wallis testi uygulamak en doğru klinik yaklaşımdır.

## 6. Tıp ve Sağlık Bilimleri Araştırmalarınız İçin Uzman SPSS Desteği

Tıp uzmanlık tezleri, hemşirelik, fizyoterapi ve klinik makalelerde **SF 36 yaşam kalitesi ölçeği** 0–100 dönüştürmesi, WHOQOL-BREF / HADS kesme kodlaması, ikili lojistik regresyon (Odds Ratio & %95 GA) ve non-parametrik klinik analizler titiz metodolojik kontrol gerektirir. Kutup Akademi doktora düzeyindeki analiz ekibi; temizlenmiş .sav dosyası, tam .spv çıktısı, tekrar üretilebilir syntax ve hakem standartlarında APA 7 tablolarını zamanında teslim eder.

Uçtan uca teknik akışımızı görmek için [SPSS veri analizi](/spss-veri-analizi-yaptirma-2) sayfamızı inceleyebilir, projenize özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize yazabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Aydemir, Ö., Güvenir, T., Küey, L., & Kültür, S. (1997). Hastane Anksiyete ve Depresyon Ölçeği Türkçe formunun geçerlilik ve güvenilirlik çalışması. *Türk Psikiyatri Dergisi*, 8(4), 280–287.
- Koçyiğit, H., Aydemir, Ö., Fişek, G., Ölmez, N., & Memiş, A. (1999). Kısa Form-36'nın (SF-36) Türkçe versiyonunun güvenilirliği ve geçerliliği. *İlaç ve Tedavi Dergisi*, 12(2), 102–106.
- The WHOQOL Group. (1998). Development of the World Health Organization WHOQOL-BREF quality of life assessment. *Psychological Medicine*, 28(3), 551–558. https://doi.org/10.1017/S0033291798006667
- Ware, J. E., & Sherbourne, C. D. (1992). The MOS 36-item short-form health survey (SF-36): I. Conceptual framework and item selection. *Medical Care*, 30(6), 473–483. https://doi.org/10.1097/00005650-199206000-00002
- Zigmond, A. S., & Snaith, R. P. (1983). The Hospital Anxiety and Depression Scale. *Acta Psychiatrica Scandinavica*, 67(6), 361–370. https://doi.org/10.1111/j.1600-0447.1983.tb09716.x`,
    },
    en: {
      title: 'Health Psychology SPSS Analysis: SF-36, WHOQOL-BREF & HADS Guide',
      description: 'Learn health psychology SPSS analysis for SF-36 (0–100), WHOQOL-BREF, HADS clinical cutoffs, binary logistic regression (OR), and APA 7 tables.',
      summary: '- Covers SF-36 (0–100 transformation), WHOQOL-BREF, and Hospital Anxiety and Depression Scale (HADS) scoring in IBM SPSS for medical and clinical papers.\n- Explains binary risk cutoff coding, skewed quality-of-life diagnostics (Mann–Whitney U / Spearman), and Binary Logistic Regression.\n- Includes a worked clinical dataset (N = 210) with Odds Ratios (Exp(B)), 95% CI, Hosmer–Lemeshow fit, and APA 7 reporting.',
      coverAlt: 'Health psychology SPSS analysis guide cover showing SF-36 and HADS items alongside binary logistic regression odds ratios',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Health Psychology SPSS Analysis: SF-36, WHOQOL-BREF & HADS Guide

Executing a **health psychology SPSS analysis** for medical theses, nursing studies, and clinical manuscripts requires transforming SF-36 and WHOQOL-BREF items onto 0–100 scales, applying validated Hospital Anxiety and Depression Scale (HADS) cutoffs, and modeling binary clinical risk via logistic regression (Odds Ratios and 95% CI) in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics). Accurate scoring safeguards every clinical recommendation.

## 1. Core Clinical Instruments: SF-36, WHOQOL-BREF, and HADS

Hospital and outpatient cohorts commonly combine health-related quality-of-life inventories with non-somatic distress screeners so physical illness symptoms do not confound psychiatric scores.

| Instrument | Original Source | Items & Domains | Scoring Metric / Clinical Cutoffs |
| :--- | :--- | :--- | :--- |
| **SF-36 (Short-Form 36)** | Ware & Sherbourne (1992) | 36 items, 8 health domains | **0–100** per domain (never compute a single raw sum) |
| **WHOQOL-BREF** | The WHOQOL Group (1998) | 26 items, 4 quality-of-life domains | **4–20** or **0–100** transformed domain scores |
| **HADS** | Zigmond & Snaith (1983) | 14 items (7 Anxiety + 7 Depression) | 0–21 per scale; standard ≥ 8 borderline / ≥ 11 case |

Because Zigmond and Snaith (1983) excluded somatic complaints such as fatigue and insomnia from HADS, it remains the preferred screening tool in cardiology, oncology, and chronic disease cohorts.

## 2. SF-36 0–100 Transformation and HADS Coding in SPSS

Raw SF-36 items span mixed response formats (2-, 3-, 5-, and 6-point options). Summing raw codes directly invalidates domain comparisons.

### Transforming SF-36 Items to 0–100

1. Use **Transform > Recode into Different Variables** to map every item to a 0–100 scale so that **higher values consistently reflect better health** (for example, 5-point positive items: 1 → 100, 2 → 75, 3 → 50, 4 → 25, 5 → 0; 3-point physical limitation items: 1 → 0, 2 → 50, 3 → 100).
2. Compute all eight domains (Physical Functioning, Role Physical, Bodily Pain, General Health, Vitality, Social Functioning, Role Emotional, Mental Health) separately via **Transform > Compute Variable** using domain item means.
3. Verify domain distributions with **Explore** before selecting parametric versus non-parametric tests, as role-limitation scales frequently exhibit floor or ceiling effects.

### Scoring HADS and Defining Binary Clinical Risk (0 / 1)

1. Verify reverse-scored items on your validated HADS form, apply **Recode into Different Variables**, and compute HADS_A (odd items) and HADS_D (even items) on the 0–21 scale.
2. Create binary outcome variables for logistic modeling using your cohort's validated clinical threshold (for example, Depression_Risk = 1 above clinical cutoff, 0 otherwise).

## 3. Health Psychology SPSS Analysis: Binary Logistic Regression & Skewed Data

When predicting a dichotomous clinical outcome (such as depression risk or treatment adherence), **binary logistic regression** models odds ratios while controlling for clinical covariates.

1. Open **Analyze > Regression > Binary Logistic**, move Depression_Risk (0/1) into Dependent, and enter SF-36 domain scores and age into Covariates.
2. Under **Options**, check **Hosmer–Lemeshow goodness-of-fit** (p > .05 supports calibration), **CI for exp(B) 95%**, and Classification plots.
3. Interpret **Exp(B)** as the **Odds Ratio (OR)**: OR > 1 indicates increased risk per unit rise, OR < 1 indicates protective effect, and a 95% CI excluding 1.00 confirms statistical significance.
4. For severely skewed quality-of-life domains between two clinical groups, report **Median (IQR)** with **Mann–Whitney U** or **Spearman rho**; for broader survival and epidemiological tests, see our [biostatistics data analysis guide](/en/blog/biyoistatistik-odevi-yapma).

## 4. Worked Clinical Example (N = 210) and APA 7 Table

The illustrative clinical cohort below (N = 210 adults with chronic illness; 78 classified in the HADS-D risk group) tests whether SF-36 domains predict depression risk after controlling for age.

| Predictor Variable | B | SE | Wald | p | Odds Ratio (Exp(B)) | 95% CI [LL, UL] |
| :--- | ---: | ---: | ---: | :--- | ---: | :--- |
| **Age (years)** | 0.03 | 0.01 | 4.82 | .028 | 1.03 | [1.00, 1.06] |
| **SF-36 Physical Functioning (0–100)** | −0.06 | 0.02 | 13.45 | < .001 | **0.94** | **[0.91, 0.97]** |
| **SF-36 Social Functioning (0–100)** | −0.04 | 0.01 | 9.64 | .002 | 0.96 | [0.94, 0.99] |
| **SF-36 Bodily Pain (0–100)** | −0.02 | 0.01 | 2.71 | .100 | 0.98 | [0.96, 1.00] |

*Note.* Omnibus χ²(4) = 54.18, p < .001; Hosmer–Lemeshow χ²(8) = 6.31, p = .612; Nagelkerke R² = .31; Overall classification accuracy = 78.6%.

**Sample APA 7 Results Paragraph:** A binary logistic regression evaluated whether SF-36 quality-of-life domains predicted clinical depression risk on HADS-D (Appelbaum et al., 2018). The overall model was statistically significant, χ²(4) = 54.18, p < .001, demonstrated good calibration (Hosmer–Lemeshow p = .612), and explained 31% of variance (Nagelkerke R² = .31). Controlling for age, higher Physical Functioning (OR = 0.94, 95% CI [0.91, 0.97], p < .001) and Social Functioning (OR = 0.96, 95% CI [0.94, 0.99], p = .002) significantly lowered the odds of clinical depression.

For pre–post clinical anxiety intervention workflows, visit our [anxiety scale SPSS analysis guide](/en/blog/spss-ile-kaygi-duzeyi-analizi); for stress and coping regression models, see our [perceived stress scale SPSS guide](/en/blog/spss-ile-stres-ve-basa-cikma-stratejileri-analizi).

## 5. Frequently Asked Questions (FAQ)

### Can I compute a single overall total score from the SF-36?

No. Ware and Sherbourne (1992) designed the SF-36 as eight distinct domain profiles (or standardized Physical and Mental Component Summaries); summing all 36 items into one raw score is methodologically invalid.

### Which HADS cutoff score should be used for clinical screening?

Zigmond and Snaith (1983) defined 8–10 as borderline and ≥ 11 as probable clinical cases, while regional validation studies may establish slightly different optimal ROC thresholds; always cite the cutoff validated for your study population.

### How is an Odds Ratio below 1.00 (such as OR = 0.94) interpreted?

An OR below 1 reflects a protective association. Holding other predictors constant, each 1-point gain in SF-36 Physical Functioning reduces the odds of depression risk by approximately 6% (1 − 0.94).

### Should skewed SF-36 domains be summarized with means or medians?

When floor or ceiling clustering causes pronounced skewness, reporting Median (IQR) alongside Mann–Whitney U or Kruskal–Wallis tests communicates clinical distributions far more accurately than parametric means.

## 6. Expert SPSS Support for Medical and Health Psychology Research

Delivering a publication-ready **health psychology SPSS analysis**—from verified SF-36 0–100 syntax and HADS risk coding to binary logistic regression and non-parametric diagnostics—demands disciplined biostatistical precision. Kutup Akademi's doctoral team provides cleaned .sav datasets, complete .spv outputs, reproducible syntax, and journal-ready APA 7 tables for medical theses and peer-reviewed papers.

Explore our workflow on the [SPSS data analysis](/en/spss-veri-analizi-yaptirma-2) page, submit your project details via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- The WHOQOL Group. (1998). Development of the World Health Organization WHOQOL-BREF quality of life assessment. *Psychological Medicine*, 28(3), 551–558. https://doi.org/10.1017/S0033291798006667
- Ware, J. E., & Sherbourne, C. D. (1992). The MOS 36-item short-form health survey (SF-36): I. Conceptual framework and item selection. *Medical Care*, 30(6), 473–483. https://doi.org/10.1097/00005650-199206000-00002
- Zigmond, A. S., & Snaith, R. P. (1983). The Hospital Anxiety and Depression Scale. *Acta Psychiatrica Scandinavica*, 67(6), 361–370. https://doi.org/10.1111/j.1600-0447.1983.tb09716.x`,
    },
  },
  {
    slug: 'spss-ile-sosyal-beceriler-ve-etkilesim-analizi',
    keywords: 'sosyal beceri ölçeği, iletişim becerileri ölçeği, empati ölçeği, manova nedir, manova analizi, box m testi, Pillai, SPSS, APA 7, social skills scale SPSS',
    lastModified: '2026-12-29T19:00:00.000Z',
    coverImage: 'sosyal-beceri-olcegi-empati-manova-spss-kapak-tr.webp',
    coverImageEn: 'social-skills-scale-empathy-manova-spss-cover-en.webp',
    tr: {
      title: 'Sosyal Beceri Ölçeği, İletişim, Empati ve SPSS MANOVA Analizi Rehberi',
      description: "Sosyal beceri ölçeği (SSI), İBDÖ, Empati Ölçeği (EQ), SPSS MANOVA, Box's M, Pillai's Trace ve APA 7 raporlama rehberini hemen inceleyin.",
      summary: '- PDR, sosyal psikoloji ve eğitim araştırmalarında Sosyal Beceri Envanteri (SSI), İBDÖ ve Empati Ölçeği (EQ) puanlama kurallarını açıklar.\n- İlişkili çoklu alt boyutlarda neden ayrı ANOVA yerine MANOVA kullanılması gerektiğini ve Tip I hata kontrolünü sunar.\n- SPSS GLM Multivariate (Box M testi, Pillai Trace vs. Wilks Lambda, Bonferroni takip ANOVA ve η²p) ile APA 7 raporlama tablosunu içerir.',
      coverAlt: 'Sosyal beceri ölçeği, iletişim becerileri, empati ölçeği ve SPSS MANOVA Pillai Trace analizi kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Sosyal Beceri Ölçeği, İletişim, Empati ve SPSS MANOVA Analizi Rehberi

**Sosyal beceri ölçeği** (SSI), İletişim Becerilerini Değerlendirme Ölçeği (İBDÖ) ve Empati Ölçeği (EQ) gibi çok boyutlu etkileşim verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; ilişkili alt boyutların tek çatı altında **MANOVA** ile sınanması, Box's M kovaryans eşitliği denetimi, Pillai's Trace yorumu ve Bonferroni düzeltmeli takip testlerinin raporlanması sürecidir. Hakemli PDR ve psikoloji dergilerinde çoklu test hata kontrolü temel ölçüttür.

## 1. Sosyal Beceri, İletişim ve Empati Ölçeklerinin Karşılaştırması

Kişilerarası etkileşim çalışmalarında araştırmacılar genellikle sözel/sözel olmayan anlatım, sosyal duyarlılık ve empati gibi birbiriyle orta düzeyde ilişkili birden fazla boyutu eşzamanlı ölçer.

| Ölçek | Özgün Kaynak | Türkçe Uyarlama | Madde ve Puanlama | Alt Boyut Yapısı |
| :--- | :--- | :--- | :--- | :--- |
| **Sosyal Beceri Envanteri (SSI)** | Riggio (1986) | Yüksel (1998) | 90 madde, 1–5 Likert | 6 alt boyut (Duyuşsal & Sosyal Anlatım, Duyarlılık, Kontrol) |
| **İBDÖ (İletişim Becerileri)** | Korkut (1996) | Özgün Türkçe | 25 madde, 1–5 Likert | Tek faktörlü genel iletişim becerisi (ters madde yok) |
| **Empati Ölçeği (EQ)** | Baron-Cohen & Wheelwright (2004) | Bora & Baysan-Arabacı (2009) | 60 (40 puanlı + 20 dolgu) | 3 boyut (Bilişsel, Duygusal, Sosyal Beceri); 0–1–2 ağırlıklı puan |

Empati Ölçeği'nde (EQ) 4'lü Likert yanıtları doğrudan 1–4 toplanmaz; empatik yönlü seçeneklere **2 ve 1**, diğer iki seçeneğe **0** puan verilir ve 20 dolgu maddesi puanlamaya dâhil edilmez (Bora & Baysan-Arabacı, 2009). Bu puanlama adımı **Transform > Recode into Different Variables** ile yapılmalıdır.

## 2. Çoklu Alt Boyutlarda Neden Ayrı ANOVA Yerine MANOVA?

Peki **manova nedir** ve sosyal etkileşim çalışmalarında neden kritik bir rol oynar? MANOVA (Multivariate Analysis of Variance — Çok Değişkenli Varyans Analizi), bir veya daha fazla bağımsız grup değişkeninin birbiriyle ilişkili birden fazla sürekli bağımlı değişken üzerindeki eşzamanlı etkisini tek bir genel testte inceler.

- **Tip I Hata Enflasyonunu Önler:** Sosyal Beceri Envanteri'nin 6 alt boyutu için ayrı ayrı 6 Tek Yönlü ANOVA çalıştırıldığında aile-içi hata oranı 0.05 yerine yaklaşık **0.26** düzeyine fırlar; gerçekte olmayan farkların anlamlı çıkma olasılığı beş kat artar.
- **Korelasyon Penceresini Kontrol Edin:** MANOVA, bağımlı değişkenler orta düzeyde ilişkili olduğunda (r = .20–.80) en güçlüdür. Boyutlar arasında hiç ilişki yoksa (r < .15) ayrı ANOVA + Bonferroni, aşırı yüksek ilişki varsa (r > .90) çoklu bağlantı nedeniyle tek bileşik puan tercih edilir.

## 3. SPSS'te Sosyal Beceri Ölçeği İçin MANOVA Uygulaması (Box's M & Pillai)

SPSS'te **manova analizi** yürütmeden önce Mahalanobis uzaklığı (Regression > Save > Mahalanobis) ile çok değişkenli uç değerler taranmalı, ardından GLM Multivariate adımları izlenmelidir:

1. **Analyze > General Linear Model > Multivariate** penceresini açın; ilişkili alt boyutları (ör. Duyuşsal Anlatım, Sosyal Duyarlılık ve Empati) Dependent Variables kutusuna, grup değişkenini (ör. Eğitim / Bölüm Grubu) Fixed Factor(s) alanına yerleştirin.
2. **Options** penceresinde Descriptive statistics, **Estimates of effect size (η²p)** ve **Homogeneity tests** (Box's M ve Levene) seçeneklerini işaretleyin.
3. **EM Means** penceresinden grup ortalamalarını aktarıp **Compare main effects > Bonferroni** seçin; ayrıca Post Hoc sekmesinden Tukey veya Games–Howell testini ekleyin.
4. **Box's M Testi ve Çok Değişkenli İstatistik Seçimi:** Çıktıdaki Box's Test of Equality of Covariance Matrices tablosunda **p > .001** ise kovaryans homojenliği sağlanmıştır ve **Wilks' Lambda** raporlanabilir. Box's M p < .001 çıktığında veya grup büyüklükleri dengesiz olduğunda Olson (1976) önerisi gereği ihlallere en dayanıklı istatistik olan **Pillai's Trace (V)** raporlanmalıdır.
5. **Takip (Follow-Up) ANOVA Eşiği:** Genel MANOVA anlamlıysa Tests of Between-Subjects Effects tablosuna geçilir ve k bağımlı değişken için Bonferroni düzeltmeli anlamlılık düzeyi (ör. 3 boyut için α = .05 / 3 = **.017**) uygulanır.

## 4. Örnek Araştırma Senaryosu (N = 216) ve APA 7 MANOVA Tablosu

Aşağıdaki gösterim amaçlı çalışmada (N = 216; üç farklı lisansüstü program: Klinik Psikoloji, PDR ve İşletme), öğrencilerin sosyal beceri ve empati profilleri tek yönlü MANOVA ile karşılaştırılmıştır.

| Bağımlı Değişken (Alt Boyut) | Klinik Psikoloji (n = 72) Ort. (SS) | PDR (n = 74) Ort. (SS) | İşletme (n = 70) Ort. (SS) | Takip F(2, 213) | p | Kısmi η²p |
| :--- | :---: | :---: | :---: | :---: | :---: | ---: |
| **Duyuşsal Anlatım (SSI)** | 52.40 (6.80) | 54.10 (6.45) | 48.20 (7.10) | 14.32 | < .001 | .12 |
| **Sosyal Duyarlılık (SSI)** | 55.80 (6.12) | 53.95 (6.30) | 49.60 (6.95) | 17.48 | < .001 | .14 |
| **Empati Puanı (EQ)** | 46.90 (7.40) | 48.20 (6.90) | 39.80 (8.10) | 25.14 | < .001 | .19 |

*Not.* Box's M = 29.40, F(12, 214500) = 2.41, p = .004 (sağlandı); Çok değişkenli test: **Pillai's Trace V = 0.24, F(6, 424) = 9.65, p < .001, η²p = .12** (Wilks' Λ = 0.77). Takip ANOVA Bonferroni eşiği α = .017.

**APA 7 Örnek Raporlama Cümlesi:** Üç lisansüstü programın kişilerarası etkileşim profillerini eşzamanlı karşılaştırmak amacıyla tek yönlü MANOVA uygulanmıştır (Appelbaum vd., 2018; Olson, 1976). Box's M testi kovaryans matrislerinin eşitliği varsayımının karşılandığını göstermiştir (p = .004). Çok değişkenli analiz, program grubunun birleşik bağımlı değişkenler üzerinde anlamlı ve orta–büyük etkiye sahip olduğunu ortaya koymuştur, Pillai's Trace V = 0.24, F(6, 424) = 9.65, p < .001, η²p = .12. Bonferroni düzeltmeli (α = .017) takip ANOVA'ları Klinik Psikoloji ve PDR gruplarının Duyuşsal Anlatım (p < .001, η²p = .12), Sosyal Duyarlılık (p < .001, η²p = .14) ve Empati (p < .001, η²p = .19) puanlarında İşletme grubundan anlamlı biçimde yüksek olduğunu göstermiştir.

Benlik saygısında tek bağımlı değişkenli Welch ANOVA adımları için [Rosenberg benlik saygısı ölçeği SPSS analizi](/blog/spss-ile-psikolojide-benlik-algisi-testi-veri-analizi), duygu düzenleme aracılık modelleri için [duygu düzenleme güçlüğü ölçeği SPSS analizi](/blog/spss-ile-duygularin-analizi) ve çok boyutlu gizil modeller için [yapısal eşitlik modellemesi analizi](/yapisal-esitlik-modellemesi-analizi) sayfalarımızı inceleyebilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### Box's M testi anlamlı (p < .001) çıkarsa MANOVA iptal mi edilir?

Hayır. Box's M testi büyük örneklemlerde aşırı duyarlıdır; p < .001 çıktığında özellikle grup sayıları dengeliyse MANOVA iptal edilmez, bunun yerine Wilks' Lambda yerine ihlallere dayanıklı **Pillai's Trace** istatistiği raporlanır (Olson, 1976).

### MANOVA anlamlı çıkmazsa takip ANOVA tabloları yorumlanır mı?

Hayır. Çok değişkenli genel test (Pillai's Trace / Wilks' Lambda) anlamlı değilse tek tek alt boyut ANOVA'larına bakıp anlamlı p değeri aramak Tip I hata kontrolünü bozar; istisna yalnızca önceden kuramsal olarak belirlenmiş planlı karşılaştırmalardır.

### Empati Ölçeği (EQ) neden 1–4 yerine 0–1–2 puanlanır?

Baron-Cohen ve Wheelwright (2004), uç empatik yanıtları (Kesinlikle katılıyorum = 2, Biraz katılıyorum = 1) empati yokluğundan (Katılmıyorum seçenekleri = 0) klinik olarak daha keskin ayırmak için bu ağırlıklı anahtarı tanımlamıştır.

### Çok değişkenli uç değerler SPSS'te nasıl saptanır?

Bağımlı değişkenlerinizi doğrusal regresyon penceresinde bağımsız kutusuna koyup Save > Mahalanobis seçeneğini işaretleyin; oluşan MAH_1 değeri, bağımlı değişken sayısı serbestlik derecesi olmak üzere χ² (p < .001) kritik değerini aşan gözlemleri gösterir (3 değişken için 16.27).

## 6. PDR ve Sosyal Psikoloji Araştırmalarınız İçin Uzman SPSS Desteği

Hakemli dergi makaleleri, doçentlik dosyaları ve tezlerde **sosyal beceri ölçeği** puanlaması, EQ 0–1–2 dönüşümü, Mahalanobis uç değer taraması, SPSS MANOVA (Pillai's Trace / Bonferroni) ve APA 7 raporlaması yüksek metodolojik titizlik gerektirir. Kutup Akademi doktora düzeyindeki ekibi; temizlenmiş .sav dosyası, eksiksiz .spv çıktısı, syntax ve hakem standartlarında APA 7 tablolarını şeffaf takvimle sunar.

Yöntem ve analiz desteği için [SPSS danışmanlık hizmeti](/spss-danismanlik-hizmeti) sayfamızı inceleyebilir, projenize özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Baron-Cohen, S., & Wheelwright, S. (2004). The Empathy Quotient: An investigation of adults with Asperger syndrome or high functioning autism, and normal sex differences. *Journal of Autism and Developmental Disorders*, 34(2), 163–175. https://doi.org/10.1023/B:JADD.0000022607.19833.00
- Bora, E., & Baysan-Arabacı, L. (2009). Empati ölçeği-Türkçe formunun üniversite öğrencilerinde psikometrik özellikleri. *Klinik Psikofarmakoloji Bülteni*, 19(1), 39–47.
- Korkut, F. (1996). İletişim Becerileri Değerlendirme Ölçeğinin geliştirilmesi: Güvenirlik ve geçerlik çalışmaları. *Türk Psikolojik Danışma ve Rehberlik Dergisi*, 2(7), 18–23.
- Olson, C. L. (1976). On choosing a test statistic in multivariate analysis of variance. *Psychological Bulletin*, 83(4), 579–586. https://doi.org/10.1037/0033-2909.83.4.579
- Riggio, R. E. (1986). Assessment of basic social skills. *Journal of Personality and Social Psychology*, 51(3), 649–660. https://doi.org/10.1037/0022-3514.51.3.649
- Yüksel, G. (1998). Sosyal Beceri Envanterinin Türkçe'ye uyarlanması: Geçerlik ve güvenirlik çalışmaları. *Türk Psikolojik Danışma ve Rehberlik Dergisi*, 2(9), 39–48.`,
    },
    en: {
      title: 'Social Skills Scale SPSS: Empathy, Communication & MANOVA Guide',
      description: "Master social skills scale SPSS analysis for SSI and Empathy Quotient: Box's M, Pillai's Trace MANOVA, Bonferroni follow-ups, and APA 7 tables.",
      summary: '- Covers Social Skills Inventory (SSI) and Empathy Quotient (EQ 0–1–2 weighted scoring) preparation inside IBM SPSS.\n- Explains why correlated interpersonal subscales require MANOVA instead of separate ANOVAs to protect familywise Type I error.\n- Details Mahalanobis outlier checks, Box M test, Pillai Trace vs. Wilks Lambda, Bonferroni follow-ups, and an APA 7 MANOVA table.',
      coverAlt: 'Social skills scale SPSS guide cover featuring SSI and Empathy Quotient items alongside MANOVA Pillai Trace output',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Social Skills Scale SPSS: Empathy, Communication & MANOVA Guide

Running a **social skills scale SPSS** workflow for counseling psychology papers, educational studies, and social behavior dissertations requires scoring multi-dimensional instruments such as the Social Skills Inventory (SSI) and Empathy Quotient (EQ), screening multivariate outliers, and testing correlated subscales simultaneously via **MANOVA** in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics). Multivariate testing protects manuscripts against inflated false-positive rates.

## 1. Comparing Social Skills and Empathy Instruments

Interpersonal competence research typically captures correlated dimensions—such as emotional expressivity, social sensitivity, and cognitive empathy—that share moderate covariance.

| Instrument | Original Source | Items & Scoring Format | Subscale Structure |
| :--- | :--- | :--- | :--- |
| **Social Skills Inventory (SSI)** | Riggio (1986) | 90 items, 1–5 Likert | 6 subscales (Emotional & Social Expressivity, Sensitivity, Control) |
| **Empathy Quotient (EQ)** | Baron-Cohen & Wheelwright (2004) | 60 items (40 scored + 20 filler) | Weighted **0–1–2** scoring across cognitive, affective, and social empathy |

When preparing Empathy Quotient data in SPSS, never sum raw 1–4 Likert codes: apply **Transform > Recode into Different Variables** so strongly empathic responses receive 2, mildly empathic responses receive 1, non-empathic responses receive 0, and the 20 filler items are excluded.

## 2. Why MANOVA Replaces Separate ANOVAs for Correlated Subscales

Running six separate One-Way ANOVAs across SSI subscales inflates familywise Type I error from .05 to roughly **.26**, dramatically increasing spurious findings.

- **Optimal Correlation Window:** MANOVA delivers maximum power when dependent subscales correlate moderately (r = .20–.80). Uncorrelated outcomes (r < .15) suit separate Bonferroni-adjusted ANOVAs, whereas near-redundant outcomes (r > .90) signal multicollinearity.
- **Multivariate Outlier Screening:** Before running GLM Multivariate, enter all dependent subscales as predictors in Regression and save **Mahalanobis distance**; flag cases exceeding the critical χ² value at p < .001 (16.27 for 3 dependent variables).

## 3. Social Skills Scale SPSS MANOVA Steps: Box's M and Pillai's Trace

Follow this reproducible menu workflow inside IBM SPSS to run and diagnose a one-way MANOVA:

1. Open **Analyze > General Linear Model > Multivariate**, move the correlated subscales (such as Emotional Expressivity, Social Sensitivity, and Empathy) into Dependent Variables, and place your grouping factor in Fixed Factor(s).
2. Under **Options**, check Descriptive statistics, **Estimates of effect size (η²p)**, and **Homogeneity tests** (Box's M and Levene's tests).
3. Under **EM Means**, move your factor and enable **Compare main effects > Bonferroni**; optionally select Tukey or Games–Howell under Post Hoc.
4. **Choosing Pillai's Trace vs. Wilks' Lambda:** When Box's M yields p > .001 with balanced cells, Wilks' Lambda is appropriate. When Box's M is significant (p < .001) or group sizes diverge, report **Pillai's Trace (V)**, which Olson (1976) demonstrated is most robust to assumption departures.
5. **Bonferroni Follow-Up Threshold:** Interpret univariate Tests of Between-Subjects Effects only after a significant multivariate omnibus test, applying α / k (for 3 outcomes, α = .017).

## 4. Worked Group Example (N = 216) and APA 7 MANOVA Table

The illustrative dataset below (N = 216 graduate students across Clinical Psychology, Counseling, and Business programs) compares three correlated interpersonal competence outcomes simultaneously.

| Dependent Subscale | Clinical Psych (n = 72) M (SD) | Counseling (n = 74) M (SD) | Business (n = 70) M (SD) | Follow-Up F(2, 213) | p | Partial η²p |
| :--- | :---: | :---: | :---: | :---: | :---: | ---: |
| **Emotional Expressivity (SSI)** | 52.40 (6.80) | 54.10 (6.45) | 48.20 (7.10) | 14.32 | < .001 | .12 |
| **Social Sensitivity (SSI)** | 55.80 (6.12) | 53.95 (6.30) | 49.60 (6.95) | 17.48 | < .001 | .14 |
| **Empathy Quotient (EQ)** | 46.90 (7.40) | 48.20 (6.90) | 39.80 (8.10) | 25.14 | < .001 | .19 |

*Note.* Box's M = 29.40, F(12, 214500) = 2.41, p = .004; Multivariate test: **Pillai's Trace V = 0.24, F(6, 424) = 9.65, p < .001, η²p = .12** (Wilks' Λ = 0.77). Bonferroni-adjusted follow-up threshold α = .017.

**Sample APA 7 Results Paragraph:** A one-way MANOVA tested group differences across three graduate cohorts on Emotional Expressivity, Social Sensitivity, and Empathy (Appelbaum et al., 2018; Olson, 1976). Box's M confirmed equality of covariance matrices (p = .004). The multivariate effect of program group was statistically significant with a moderate-to-large effect size, Pillai's Trace V = 0.24, F(6, 424) = 9.65, p < .001, η²p = .12. Bonferroni-adjusted univariate ANOVAs (α = .017) revealed significantly higher scores among Clinical Psychology and Counseling cohorts than Business students across Emotional Expressivity (p < .001, η²p = .12), Social Sensitivity (p < .001, η²p = .14), and Empathy (p < .001, η²p = .19).

For single-outcome Welch ANOVA workflows, see our [Rosenberg self-esteem scale SPSS guide](/en/blog/spss-ile-psikolojide-benlik-algisi-testi-veri-analizi); for emotion regulation mediation models, visit our [emotion regulation scale SPSS guide](/en/blog/spss-ile-duygularin-analizi); and for latent structural paths, review our [structural equation modeling service](/en/yapisal-esitlik-modellemesi-analizi).

## 5. Frequently Asked Questions (FAQ)

### Does a significant Box's M test (p < .001) invalidate MANOVA?

No. Box's M is overly sensitive in larger samples; when p < .001 occurs, retain MANOVA (especially with balanced cells) and report **Pillai's Trace** instead of Wilks' Lambda (Olson, 1976).

### Can I interpret individual univariate ANOVAs if the omnibus MANOVA is non-significant?

No. Inspecting univariate follow-up tests after a non-significant multivariate test reintroduces Type I error inflation unless hypotheses were pre-registered as planned contrasts.

### Why does the Empathy Quotient use 0–1–2 scoring instead of 1–4?

Baron-Cohen and Wheelwright (2004) designed the 0–1–2 weighting so non-empathic responses collapse cleanly to zero while strong versus moderate empathic endorsements remain differentiated.

### How many participants are needed per cell for MANOVA?

Every cell must contain more observations than the number of dependent variables, and methodological texts recommend at least 20–30 participants per group for stable covariance estimates and adequate statistical power.

## 6. Expert Support for Counseling and Social Psychology Studies

Executing a publication-ready **social skills scale SPSS** and MANOVA package—from EQ 0–1–2 recoding and Mahalanobis diagnostics to Pillai's Trace, Bonferroni follow-ups, and APA 7 tables—requires specialized multivariate expertise. Kutup Akademi's doctoral team delivers cleaned .sav datasets, complete .spv outputs, reproducible syntax, and journal-ready Word tables.

Explore methodological support on our [SPSS consulting service](/en/spss-danismanlik-hizmeti) page, request a custom scope via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Baron-Cohen, S., & Wheelwright, S. (2004). The Empathy Quotient: An investigation of adults with Asperger syndrome or high functioning autism, and normal sex differences. *Journal of Autism and Developmental Disorders*, 34(2), 163–175. https://doi.org/10.1023/B:JADD.0000022607.19833.00
- Olson, C. L. (1976). On choosing a test statistic in multivariate analysis of variance. *Psychological Bulletin*, 83(4), 579–586. https://doi.org/10.1037/0033-2909.83.4.579
- Riggio, R. E. (1986). Assessment of basic social skills. *Journal of Personality and Social Psychology*, 51(3), 649–660. https://doi.org/10.1037/0022-3514.51.3.649`,
    },
  },
  {
    slug: 'spss-ile-zeka-ve-yetenek-testleri-arastirmalarinda-veri-analizi-nasil-yapilir',
    keywords: 'madde güçlük indeksi, madde ayırt edicilik indeksi, z puanı hesaplama, t puanı hesaplama, z ve t puanı, KR-20, Kuder Richardson, madde analizi, APA 7, item analysis SPSS',
    lastModified: '2026-12-29T19:00:00.000Z',
    coverImage: 'madde-gucluk-indeksi-kr20-zt-puani-spss-kapak-tr.webp',
    coverImageEn: 'item-analysis-kr20-zt-score-spss-cover-en.webp',
    tr: {
      title: 'Zeka ve Yetenek Testlerinde Madde Güçlük İndeksi, KR-20 ve Z/T SPSS Analizi',
      description: 'Madde güçlük indeksi (p), madde ayırt edicilik (r), KR-20 güvenirlik, SPSS Z/T puanı hesaplama ve zeka-yetenek testi APA 7 analiz rehberi.',
      summary: '- Bilişsel yetenek, zeka (Raven) ve çoktan seçmeli başarı testlerindeki 0–1 (doğru–yanlış) verilerin SPSS madde analizi adımlarını açıklar.\n- Madde güçlük indeksi (p), madde ayırt edicilik indeksi (r) ve KR-20 (Kuder–Richardson 20) karar eşiklerini tablo hâlinde sunar.\n- SPSS Z puanı ve T puanı (50 + 10Z) norm dönüşümü ile örnek 25 maddelik APA 7 madde analizi tablosunu içerir.',
      coverAlt: 'Madde güçlük indeksi, madde ayırt edicilik, KR-20 güvenirlik ve SPSS Z ve T puanı hesaplama kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Zeka ve Yetenek Testlerinde Madde Güçlük İndeksi, KR-20 ve Z/T SPSS Analizi

**Madde güçlük indeksi** (*p*), madde ayırt edicilik indeksi (*r*), **KR-20** güvenirliği ve standart **Z / T puanı** dönüşümleri; zeka, bilişsel yetenek ve çoktan seçmeli başarı testlerindeki 0–1 (doğru–yanlış) kodlu verilerin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile psikometrik olarak analiz edilmesi sürecidir. Eğitimde ölçme–değerlendirme, psikometri ve tez çalışmalarında 0–1 test verileri Likert ölçeklerden farklı kurallarla incelenir.

## 1. Likert Ölçekler ile 0–1 Puanlı Zeka ve Yetenek Testlerinin Farkı

Tutum ölçeklerinde doğru ya da yanlış yanıt yoktur; buna karşın Raven İlerleyen Matrisler (Raven, 2000), sayısal/sözel yetenek bataryaları ve akademik başarı testlerinde her madde **1 (Doğru)** veya **0 (Yanlış/Boş)** biçiminde iki kategorili puanlanır.

| Ölçüt | Tutum / Kişilik Ölçeği (Likert 1–5) | Zeka, Yetenek & Başarı Testi (0–1 İkili) |
| :--- | :--- | :--- |
| **Veri Yapısı** | Sıralı / çok kategorili dereceleme | İkili (dichotomous): 1 = Doğru, 0 = Yanlış |
| **Madde Düzeyi Göstergesi** | Madde ortalaması ve standart sapması | **Güçlük değeri (*p*)** + **Ayırt edicilik (*r*)** |
| **İç Tutarlılık Katsayısı** | Cronbach Alfa (α) / McDonald Omega (ω) | **KR-20** (Kuder & Richardson, 1937) |
| **Norm Karşılaştırması** | Ham veya alt boyut ortalaması | **Z puanı**, **T puanı (50 + 10Z)** ve yüzdelik dilim |

## 2. SPSS'te Madde Güçlük İndeksi (*p*), Ayırt Edicilik (*r*) ve KR-20

SPSS arayüzünde ayrı bir "KR-20" düğmesi yer almaz; ancak Kuder ve Richardson (1937) formülü 0–1 puanlı verilerde matematiksel olarak **Cronbach Alfa ile birebir özdeştir**. Bu nedenle tüm klasik **madde analizi** göstergeleri iki hızlı SPSS adımıyla eksiksiz hesaplanır:

1. **Güçlük (*p*) Hesabı:** Tüm maddeler 0–1 kodlandıktan sonra **Analyze > Descriptive Statistics > Descriptives** yolunu izleyin. Her maddenin **Mean (Ortalama)** değeri, o maddeyi doğru yanıtlayan katılımcı oranını yani doğrudan ***p* güçlük değerini** verir (0.00 ile 1.00 arası).
2. **KR-20 ve Madde Ayırt Edicilik İndeksi (*r*) Hesabı:** **Analyze > Scale > Reliability Analysis** penceresine tüm 0–1 maddeleri ekleyin, Model = Alpha bırakın ve **Statistics** içinden **Scale if item deleted** kutusunu işaretleyin.
3. Çıktıdaki Cronbach's Alpha değeri doğrudan **KR-20** katsayısıdır; Item-Total Statistics tablosundaki **Corrected Item-Total Correlation** sütunu ise nokta-çift serili **madde ayırt edicilik indeksi (*rjx*)** değerini verir.

| Gösterge | Değer Aralığı | Psikometrik Karar (Crocker & Algina, 1986) |
| :--- | :--- | :--- |
| **Güçlük (*p*)** | .40 – .60 (geniş aralık .30 – .70) | İdeal orta güçlük; seçme ve sıralama testleri için en yüksek bilgi |
| **Güçlük (*p*)** | < .20 (çok zor) veya > .85 (çok kolay) | Özel tanı/tavan amacı yoksa gözden geçirilir |
| **Ayırt Edicilik (*rjx*)** | ≥ .40 | Çok iyi ayırt edici madde (testte doğrudan korunur) |
| **Ayırt Edicilik (*rjx*)** | .30 – .39 | İyi madde (küçük iyileştirme opsiyonel) |
| **Ayırt Edicilik (*rjx*)** | .20 – .29 | Düzeltilerek yeniden denenmeli |
| **Ayırt Edicilik (*rjx*)** | < .20 (veya negatif) | Testten çıkarılmalı (bilenle bilmeyeni ayırmıyor) |

Kapsamlı test geliştirme ve güvenirlik eşikleri için [ölçek geliştirme ve uyarlama hizmeti](/spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti) ile [geçerlik ve güvenirlik analizi](/blog/gecerlik-ve-guvenirlik-analizi) sayfalarımızı inceleyebilirsiniz.

## 3. Z Puanı Hesaplama ve T Puanı Hesaplama (SPSS Norm Dönüşümü)

Farklı madde sayılarına veya güçlük düzeylerine sahip iki yetenek/başarı testinin ham doğru sayıları doğrudan kıyaslanamaz. Standart norm karşılaştırması için **z ve t puanı** dönüşümü gerekir:

1. **Toplam Doğru Puanı:** **Transform > Compute Variable** ile Ham_Toplam = SUM(m1 to m25) değişkenini oluşturun.
2. **SPSS'te Z Puanı Hesaplama:** **Analyze > Descriptive Statistics > Descriptives** penceresinde Ham_Toplam değişkenini aktarın ve sol alttaki **Save standardized values as variables** kutusunu işaretleyip OK'a basın. SPSS veri setinin en sağına otomatik olarak **ZHam_Toplam** (Ort. = 0, SS = 1) sütununu ekler.
3. **SPSS'te T Puanı Hesaplama:** Negatif ve ondalıklı Z değerlerini raporlaması kolay pozitif bir ölçeğe taşımak için **Transform > Compute Variable** penceresinde **T_Puani = 50 + (10 * ZHam_Toplam)** formülünü çalıştırın (Ort. = 50, SS = 10; bilişsel IQ-tipi norm gerekiyorsa 100 + 15 × Z kullanılır).

## 4. Örnek Bilişsel Test Senaryosu (N = 310, 25 Madde) ve APA 7 Tablosu

Aşağıdaki gösterim amaçlı bilişsel yetenek testi verisi (N = 310; 25 doğru–yanlış madde, test geneli Ort. = 15.80, SS = 4.20, **KR-20 = .84**), örnek altı maddenin klasik test kuramı analiz sonuçlarını özetler.

| Madde No | Madde Güçlük (*p*) | Ayırt Edicilik (*rjx*) | Silinirse KR-20 | Psikometrik Karar |
| :---: | ---: | ---: | ---: | :--- |
| **M03** | .54 | .48 | .83 | Çok iyi madde — Korunur |
| **M07** | .49 | .44 | .83 | Çok iyi madde — Korunur |
| **M12** | .61 | .36 | .84 | İyi madde — Korunur |
| **M16** | .28 | .24 | .84 | Zor & orta ayırt edici — Revize |
| **M19** | .91 | .11 | .85 | Çok kolay & düşük ayırt edicilik — Çıkarılır |
| **M24** | .17 | −.06 | .86 | Hatalı/ters çeldirici — Çıkarılır |

**APA 7 Örnek Raporlama Cümlesi:** Bilişsel yetenek testinin (25 madde, 0–1 puanlama) psikometrik nitelikleri Klasik Test Kuramı çerçevesinde incelenmiştir (Appelbaum vd., 2018; Kuder & Richardson, 1937). Testin ortalama güçlüğü p = .52, ortalama ayırt ediciliği r = .46 ve iç tutarlılığı KR-20 = .84 olarak hesaplanmıştır. Ayırt edicilik indeksi .20'nin altında kalan iki madde (M19 ve M24) çıkarıldığında KR-20 katsayısı .86'ya yükselmiştir. Katılımcı ham puanları (Ort. = 15.80, SS = 4.20) standart Z ve T puanlarına (T = 50 + 10Z) dönüştürülerek norm profili oluşturulmuştur; örneğin 20 doğru yanıt Z = +1.00 ve T = 60.0 puanına karşılık gelmektedir.

Yetenek testlerini akademik motivasyon faktörleriyle ilişkilendirmek için [akademik motivasyon ölçeği SPSS analizi](/blog/spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir), klinik sağlık çıktılarıyla eşleştirmek için [SF-36 ve HADS sağlık psikolojisi SPSS analizi](/blog/spss-ile-saglik-psikolojisi-testleri-analizleri) rehberlerimizi okuyabilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### SPSS'te Kuder–Richardson 20 (KR-20) nasıl hesaplanır?

Maddeleriniz 0 (Yanlış) ve 1 (Doğru) biçiminde kodlandığında **Analyze > Scale > Reliability Analysis > Alpha** yolundan elde edilen değer matematiksel olarak birebir KR-20 katsayısına eşittir; ayrıca ek eklenti gerekmez.

### Güçlük değeri (*p*) .90 çıkan bir soru mutlaka testten atılmalı mıdır?

Seçme ve sıralama amaçlı yetenek testlerinde p > .85 maddeler öğrencileri ayırt etmediği için genellikle çıkarılır. Ancak bir başarı testinde temel kazanımı yoklayan ısınma sorusu olarak bilinçli konulduysa ve ayırt ediciliği pozitifse uzman görüşüyle korunabilir.

### Z puanı neden negatif çıkar ve T puanına neden dönüştürülür?

Z puanı ortalamanın altındaki gözlemler için eksi değer üretir (ör. Z = −1.20). T = 50 + 10Z dönüşümü eksi işaretleri ve ondalık karışıklığını ortadan kaldırarak veli, öğretmen ve klinik raporlarda anlaşılır bir norm ölçeği sunar.

### 0–1 puanlı yetenek testlerinde yapı geçerliği için standart SPSS AFA yeterli midir?

Standart Pearson korelasyonuna dayalı AFA, ikili (0–1) verilerde faktör yüklerini yapay olarak küçültebilir. Hakemli psikometri dergileri 0–1 testlerde tetrakorik korelasyon matrisi veya R (lavaan/mirt) ortamında WLSMV doğrulayıcı faktör analizi ile Madde Tepki Kuramı (MTK / IRT) raporlanmasını önerir.

## 6. Psikometri ve Ölçme–Değerlendirme Çalışmalarınız İçin Uzman Destek

Eğitim bilimleri, psikometri ve bilişsel değerlendirme araştırmalarında **madde güçlük indeksi**, ayırt edicilik analizi, KR-20, Z/T norm tablosu ve ileri tetrakorik/IRT modelleri uzman metodolojik kontrol ister. Kutup Akademi doktora düzeyindeki ekibi; temizlenmiş .sav veri dosyası, tam .spv çıktısı, syntax ve hakem standartlarında APA 7 madde analizi tablolarını zamanında teslim eder.

Çalışmanız için net kapsam ve takvim almak üzere [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Crocker, L., & Algina, J. (1986). *Introduction to classical and modern test theory*. Holt, Rinehart and Winston.
- Kuder, G. F., & Richardson, M. W. (1937). The theory of the estimation of test reliability. *Psychometrika*, 2(3), 151–160. https://doi.org/10.1007/BF02288391
- Raven, J. (2000). The Raven's progressive matrices: Change and stability over culture and time. *Cognitive Psychology*, 41(1), 1–48. https://doi.org/10.1006/cogp.1999.0735`,
    },
    en: {
      title: 'Item Analysis SPSS: Cognitive & Aptitude Test Difficulty, KR-20 and Z/T Guide',
      description: 'Learn item analysis SPSS workflows for aptitude and cognitive tests: difficulty (p), point-biserial r, KR-20 reliability, Z/T norms, and APA 7.',
      summary: '- Walks through Classical Test Theory item analysis for 0–1 (right/wrong) cognitive, aptitude, and achievement tests inside IBM SPSS.\n- Explains Item Difficulty (p), Point-Biserial Discrimination (rjx), and KR-20 equivalence with Cronbach Alpha.\n- Covers Z-score and T-score (50 + 10Z) norm transformations plus a worked 25-item APA 7 item-analysis table.',
      coverAlt: 'Item analysis SPSS guide cover featuring 0–1 cognitive test items, KR-20 reliability, and Z/T norm transformation output',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Item Analysis SPSS: Cognitive & Aptitude Test Difficulty, KR-20 and Z/T Guide

Conducting an **item analysis SPSS** workflow for cognitive ability, aptitude, and multiple-choice achievement tests involves coding items dichotomously (1 = correct, 0 = incorrect), calculating item difficulty (*p*) and point-biserial discrimination (*r*), computing **KR-20** reliability, and transforming raw totals into standardized **Z and T norm scores** inside [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics). Dichotomous ability tests follow different rules from Likert scales.

## 1. How 0–1 Cognitive and Aptitude Tests Differ from Likert Scales

Unlike attitude surveys with no right or wrong answers, instruments such as Raven's Progressive Matrices (Raven, 2000) and standardized aptitude tests produce binary accuracy responses.

| Criterion | Attitude / Personality Scale (1–5 Likert) | Cognitive & Aptitude Test (0–1 Binary) |
| :--- | :--- | :--- |
| **Response Metric** | Polytomous ordinal rating | Dichotomous accuracy (1 = Correct, 0 = Incorrect) |
| **Item-Level Metrics** | Item mean and SD | **Item Difficulty (*p*)** + **Discrimination (*rjx*)** |
| **Internal Consistency** | Cronbach's Alpha / McDonald's Omega | **KR-20** (Kuder & Richardson, 1937) |
| **Normative Scoring** | Raw or subscale average | **Z-scores**, **T-scores (50 + 10Z)**, percentiles |

## 2. Item Analysis SPSS Steps: Difficulty (*p*), Discrimination (*r*), and KR-20

Although SPSS does not display a separate "KR-20" menu label, Kuder and Richardson's (1937) KR-20 formula is mathematically identical to Cronbach's Alpha whenever every item is scored 0 or 1. Run two quick SPSS procedures to obtain all Classical Test Theory diagnostics:

1. **Item Difficulty (*p*):** Open **Analyze > Descriptive Statistics > Descriptives**, move all 0–1 items into Variable(s), and click OK. Each item's **Mean** equals the exact proportion of examinees answering correctly (*p*, ranging from 0.00 to 1.00).
2. **KR-20 and Point-Biserial Discrimination (*rjx*):** Navigate to **Analyze > Scale > Reliability Analysis**, enter all 0–1 items with Model = Alpha, and check **Scale if item deleted** under Statistics.
3. Read the overall Cronbach's Alpha row as **KR-20**, and read **Corrected Item-Total Correlation** as each item's point-biserial discrimination index (*rjx*).

| Psychometric Index | Range | Decision Benchmark (Crocker & Algina, 1986) |
| :--- | :--- | :--- |
| **Item Difficulty (*p*)** | .40 – .60 (acceptable .30 – .70) | Ideal medium difficulty maximizing test information |
| **Item Difficulty (*p*)** | < .20 (very hard) or > .85 (very easy) | Review unless designed as floor/ceiling screening |
| **Discrimination (*rjx*)** | ≥ .40 | Very good discriminating item — retain |
| **Discrimination (*rjx*)** | .30 – .39 | Good item — retain or minor polish |
| **Discrimination (*rjx*)** | .20 – .29 | Marginal — revise stem or distractors |
| **Discrimination (*rjx*)** | < .20 (or negative) | Remove — fails to separate high vs. low performers |

For broader validation workflows, review our [scale development and adaptation service](/en/spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti) and [validity and reliability analysis guide](/en/blog/validity-and-reliability-analysis).

## 3. Standardizing Raw Scores into Z and T Norms in SPSS

Raw correct counts cannot be compared across tests with different lengths or difficulties. Standard norm conversion takes two steps in SPSS:

1. **Compute Raw Total:** Open **Transform > Compute Variable** and calculate Raw_Total = SUM(item1 to item25).
2. **Generate Z-Scores Automatically:** Go to **Analyze > Descriptive Statistics > Descriptives**, insert Raw_Total, and check **Save standardized values as variables**. SPSS appends **ZRaw_Total** (M = 0, SD = 1) directly to your dataset.
3. **Convert to Positive T-Scores:** Open **Transform > Compute Variable** and run **T_Score = 50 + (10 * ZRaw_Total)** (M = 50, SD = 10; for IQ-style cognitive norms, apply 100 + 15 × Z).

## 4. Worked Aptitude Test Example (N = 310, 25 Items) and APA 7 Table

The illustrative cognitive test dataset below (N = 310; 25 binary items, M = 15.80, SD = 4.20, **KR-20 = .84**) summarizes six representative items from an **item analysis SPSS** output.

| Item | Difficulty (*p*) | Discrimination (*rjx*) | KR-20 if Deleted | Psychometric Decision |
| :---: | ---: | ---: | ---: | :--- |
| **Item 03** | .54 | .48 | .83 | Very good item — Retain |
| **Item 07** | .49 | .44 | .83 | Very good item — Retain |
| **Item 12** | .61 | .36 | .84 | Good item — Retain |
| **Item 16** | .28 | .24 | .84 | Difficult & marginal — Revise |
| **Item 19** | .91 | .11 | .85 | Too easy & weak discrimination — Remove |
| **Item 24** | .17 | −.06 | .86 | Flawed key/distractor — Remove |

**Sample APA 7 Results Paragraph:** Classical Test Theory diagnostics evaluated the 25-item cognitive aptitude test (N = 310; Appelbaum et al., 2018; Kuder & Richardson, 1937). Mean item difficulty was p = .52, mean point-biserial discrimination was r = .46, and overall internal consistency reached KR-20 = .84. Removing two non-discriminating items (Items 19 and 24, r < .20) increased reliability to KR-20 = .86. Raw totals (M = 15.80, SD = 4.20) were standardized into Z and T norms (T = 50 + 10Z), where a raw score of 20 corresponds to Z = +1.00 and T = 60.0.

To relate aptitude scores with academic motivation factors, read our [academic motivation scale SPSS guide](/en/blog/spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir); for medical and clinical psychometric outcomes, see our [health psychology SPSS analysis guide](/en/blog/spss-ile-saglik-psikolojisi-testleri-analizleri).

## 5. Frequently Asked Questions (FAQ)

### Does SPSS calculate KR-20 directly without extra plugins?

Yes. When all test items are coded 0 (incorrect) and 1 (correct), **Analyze > Scale > Reliability Analysis > Alpha** computes the exact KR-20 coefficient mathematically.

### Should an item with difficulty p = .90 always be deleted?

In norm-referenced selection tests, items above .85 contribute little discrimination and are usually removed. In criterion-referenced mastery exams, an easy foundational item may be retained if content validity justifies it.

### Why convert Z-scores into T-scores for psychological reports?

Z-scores contain negative values and decimals that are easy to misread in clinical or educational summaries. Transforming via T = 50 + 10Z yields strictly positive, intuitive norm scores centered at 50.

### Is standard Pearson EFA appropriate for 0–1 dichotomous test items?

Standard Pearson-based EFA in SPSS can underestimate factor loadings and create artificial difficulty factors on binary data. Peer-reviewed psychometrics journals recommend tetrachoric correlation matrices, WLSMV CFA (in R lavaan), or Item Response Theory (IRT) models.

## 6. Expert Psychometric Support for Educational and Cognitive Studies

Delivering a rigorous **item analysis SPSS** report—covering difficulty (*p*), discrimination (*r*), KR-20, Z/T norm tables, and advanced tetrachoric/IRT checks—requires specialized psychometric oversight. Kutup Akademi's doctoral team provides cleaned .sav files, full .spv outputs, reproducible syntax, and publication-ready APA 7 tables.

Request a tailored scope via our [price quote form](/en/fiyat-talebi) or message our methodology specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Crocker, L., & Algina, J. (1986). *Introduction to classical and modern test theory*. Holt, Rinehart and Winston.
- Kuder, G. F., & Richardson, M. W. (1937). The theory of the estimation of test reliability. *Psychometrika*, 2(3), 151–160. https://doi.org/10.1007/BF02288391
- Raven, J. (2000). The Raven's progressive matrices: Change and stability over culture and time. *Cognitive Psychology*, 41(1), 1–48. https://doi.org/10.1006/cogp.1999.0735`,
    },
  },
  {
    slug: 'norolojik-rehabilitasyon-arastirmalarinda-spss-analizi-yaptirmak',
    keywords: 'barthel indeksi, berg denge ölçeği, modifiye ashworth skalası, friedman testi, wilcoxon testi, ICC, nörolojik rehabilitasyon, SPSS, APA 7, neurological rehabilitation SPSS analysis',
    lastModified: '2026-12-30T07:20:00.000Z',
    coverImage: 'barthel-indeksi-berg-denge-spss-ftr-kapak-tr.webp',
    coverImageEn: 'neurological-rehabilitation-bbs-barthel-spss-cover-en.webp',
    tr: {
      title: 'Barthel İndeksi, Berg Denge Ölçeği ve Nörolojik Rehabilitasyon SPSS Analizi',
      description: 'Barthel indeksi, Berg Denge Ölçeği (BBS), Modifiye Ashworth (1+ kodlama), SPSS Friedman/Wilcoxon, ICC güvenirlik ve APA 7 raporlama rehberi.',
      summary: '- İnme, MS, Parkinson ve spinal kord çalışmalarında Barthel İndeksi, Berg Denge Ölçeği (BBS) ve Modifiye Ashworth Skalası SPSS kodlamasını açıklar.\n- Sıralı ve küçük örneklemli tekrarlı ölçümlerde Friedman testi + Bonferroni düzeltmeli Wilcoxon ve Kendall W etki büyüklüğünü sunar.\n- Fizyoterapistler arası uyum için SPSS ICC (Two-Way Random, Absolute Agreement) eşiklerini ve APA 7 raporlama tablosunu içerir.',
      coverAlt: 'Barthel indeksi, Berg Denge Ölçeği, Modifiye Ashworth ve SPSS Friedman/ICC nörolojik rehabilitasyon analizi kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Barthel İndeksi, Berg Denge Ölçeği ve Nörolojik Rehabilitasyon SPSS Analizi

**Barthel indeksi**, Berg Denge Ölçeği (BBS) ve Modifiye Ashworth Skalası (MAS) gibi nörolojik rehabilitasyon verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; sıralı klinik puanların doğru kodlanması, üç ve üzeri zaman noktalı izlemlerde **Friedman testi** ile Bonferroni düzeltmeli **Wilcoxon testi** uygulanması ve fizyoterapistler arası uyumun **ICC** ile doğrulanması sürecidir. FTR, nöroloji uzmanlık tezleri ve hakemli dergi makalelerinde non-parametrik ve güvenilirlik disiplini klinik geçerliğin temelidir.

## 1. Barthel İndeksi, Berg Denge ve Modifiye Ashworth SPSS Kodlaması

İnme, multipl skleroz (MS), Parkinson ve travmatik beyin hasarı araştırmalarında fonksiyonel bağımsızlık, denge ve spastisite üç temel klinik araçla değerlendirilir. Bu ölçeklerin çoğu sıralı (ordinal) yapıda olduğundan veri girişinde yapılan küçük kodlama hataları tüm istatistiği bozar.

| Klinik Ölçek | Özgün / Türkçe Doğrulama | Puan Aralığı | Kritik SPSS Veri Girişi Kuralı |
| :--- | :--- | :---: | :--- |
| **Barthel Günlük Yaşam İndeksi** | Mahoney & Barthel (1965); Küçükdeveci vd. (2000) | 0 – 100 | 10 aktivite (0–5–10–15 basamaklı); toplam skor bağımsızlık düzeyi |
| **Berg Denge Ölçeği (BBS)** | Berg vd. (1992); Şahin vd. (2008) | 0 – 56 | 14 görev (0–4 Likert); < 45 yüksek düşme riski eşiği |
| **Modifiye Ashworth Skalası (MAS)** | Bohannon & Smith (1987) | 0, 1, 1+, 2, 3, 4 | **1+** değeri metin bırakılmaz; sıralı **0–5** (0=0, 1=1, 1+=2, 2=3, 3=4, 4=5) kodlanır |

Özellikle **modifiye ashworth skalası** sütununa "1+" metni girildiğinde SPSS o değişkeni String (metin) olarak algılar ve hiçbir non-parametrik testi çalıştırmaz. Analiz öncesinde mutlaka 0–5 sıralı sayısal kodlama tanımlayıp Value Labels bölümüne orijinal klinik etiketleri (0, 1, 1+, 2, 3, 4) işlemeniz gerekir.

## 2. SPSS'te Tekrarlı Klinik Ölçümler: Friedman Testi ve Post-Hoc Wilcoxon

Nörolojik rehabilitasyon tezlerinde hasta sayısı sıklıkla n = 25–50 bandındadır ve **berg denge ölçeği** veya spastisite puanları taban/tavan etkisi nedeniyle normal dağılmaz. Başlangıç, taburculuk ve izlem gibi üç veya daha fazla zaman noktasında tekrarlı ANOVA yerine **friedman testi** seçilmelidir:

1. Veriyi geniş (wide) formatta düzenleyin: Her hasta tek satırda, BBS_Baslangic, BBS_4Hafta ve BBS_12Hafta ayrı sütunlarda bulunsun.
2. **Analyze > Nonparametric Tests > Legacy Dialogs > K Related Samples** menüsünü açın, üç zaman noktasını Test Variables kutusuna aktarın, **Friedman** ve etki büyüklüğü için **Kendall's W** kutularını işaretleyin (Statistics altından Quartiles seçerek Medyan ve IQR alın).
3. Genel Friedman testi anlamlı (p < .05) çıkarsa farkın hangi zaman çiftlerinden kaynaklandığını görmek için **Analyze > Nonparametric Tests > Legacy Dialogs > 2 Related Samples > Wilcoxon** ile üç ikili karşılaştırma yapın (0–4. hafta, 0–12. hafta, 4–12. hafta).
4. **Bonferroni Düzeltmesi ve Etki Büyüklüğü:** Üç ikili **wilcoxon testi** için anlamlılık eşiğini α = .05 / 3 = **.017** olarak güncelleyin ve her çift için **r = |Z| / √(2N)** (veya √N çift sayısı) etki büyüklüğünü raporlayın.

## 3. Fizyoterapistler Arası Uyum: SPSS'te ICC (Sınıf İçi Korelasyon)

Aynı inme hastasının **barthel indeksi** veya BBS puanını iki farklı fizyoterapist değerlendirdiğinde ya da aynı terapist 7 gün arayla test–tekrar test uyguladığında Pearson korelasyonu yeterli değildir; çünkü Pearson sistematik puan kaymasını (ör. bir değerlendiricinin sürekli +5 puan yüksek vermesini) yakalayamaz. Koo ve Li (2016) kılavuzuna göre SPSS'te **ICC** şu adımlarla hesaplanır:

1. **Analyze > Scale > Reliability Analysis** penceresine Değerlendirici_1 ve Değerlendirici_2 sütunlarını aktarın.
2. **Statistics** düğmesinden **Intraclass correlation coefficient** kutusunu işaretleyin; Model olarak **Two-Way Random** (genellenebilirlik için), Type olarak **Absolute Agreement** (birebir puan uyumu) ve %95 Güven Aralığını seçin.
3. Yorumlama eşikleri (Koo & Li, 2016): ICC %95 GA alt sınırına göre **< .50** zayıf, **.50 – .75** orta, **.75 – .90** iyi, **> .90** mükemmel güvenirliktir. Kapsamlı psikometrik güvenirlik karşılaştırmaları için [geçerlik ve güvenirlik analizi](/blog/gecerlik-ve-guvenirlik-analizi) rehberimize bakabilirsiniz.

## 4. Örnek İnme Rehabilitasyon Senaryosu (N = 42) ve APA 7 Tablosu

Aşağıdaki gösterim amaçlı klinik çalışma (N = 42 subakut inme hastası), 12 haftalık nörogelişimsel rehabilitasyon programında Berg Denge Ölçeği (0–56) ve **barthel indeksi** değişimini üç zaman noktasında Friedman ve Wilcoxon testleriyle özetler.

| Klinik Ölçüm (N = 42) | Başlangıç Medyan [IQR] | 4. Hafta Medyan [IQR] | 12. Hafta Medyan [IQR] | Friedman χ²(2) | p | Kendall's W |
| :--- | :---: | :---: | :---: | :---: | :---: | ---: |
| **Berg Denge Ölçeği (0–56)** | 32.0 [26.0–38.0] | 41.5 [35.0–46.0] | 46.0 [40.0–50.0] | 54.80 | < .001 | .65 |
| **Barthel Günlük Yaşam (0–100)** | 55.0 [45.0–65.0] | 75.0 [65.0–80.0] | 85.0 [75.0–90.0] | 61.20 | < .001 | .73 |

*Not.* Post-hoc Wilcoxon karşılaştırmaları Bonferroni düzeltmeli α = .017 eşiğinde tüm zaman çiftlerinde anlamlıdır (p < .001; etki büyüklükleri r = .58–.82). İki fizyoterapist arası değerlendiriciler arası uyum: ICC(2,1) = .93, %95 GA [.88, .96].

**APA 7 Örnek Raporlama Cümlesi:** On iki haftalık nörolojik rehabilitasyon sürecindeki denge ve günlük yaşam bağımsızlığı değişimi üç zaman noktasında Friedman testi ile değerlendirilmiştir (Appelbaum vd., 2018). **Berg denge ölçeği** puanlarında zaman içinde istatistiksel olarak anlamlı ve büyük etki düzeyinde artış saptanmıştır, χ²(2) = 54.80, p < .001, Kendall's W = .65. Bonferroni düzeltmeli (α = .017) Wilcoxon analizleri, 4. hafta (Medyan = 41.5) ve 12. hafta (Medyan = 46.0) puanlarının başlangıca (Medyan = 32.0) göre anlamlı biçimde yükseldiğini göstermiştir (p < .001). Değerlendiriciler arası güvenirlik mükemmel düzeydedir, ICC = .93, %95 GA [.88, .96] (Koo & Li, 2016).

Ortopedik ağrı (VAS), Oswestry ve ROC/MCID analizi için [ortopedi araştırmalarında SPSS analizi](/blog/ortopedi-arastirmalarinda-spss-analizi-yaptirmak), genel klinik sağkalım ve lojistik modeller için [biyoistatistik veri analizi rehberi](/blog/biyoistatistik-odevi-yapma) yazılarımıza göz atabilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### Modifiye Ashworth Skalası'ndaki 1+ puanı SPSS'e nasıl girilir?

SPSS metin içeren sütunları analiz edemediğinden 0 → 0, 1 → 1, 1+ → 2, 2 → 3, 3 → 4 ve 4 → 5 şeklinde sıralı (Ordinal) sayısal kodlama yapılmalı, orijinal etiketler Value Labels sütununa yazılmalıdır.

### Nörolojik rehabilitasyonda ortalama ± SS mi yoksa Medyan (IQR) mı raporlanmalıdır?

Sıralı (Ashworth) ya da normallikten sapan küçük örneklemli BBS ve **barthel indeksi** verilerinde Medyan ve Çeyrekler Arası Aralık (IQR — 25. ve 75. yüzdelikler) raporlamak hakemli FTR dergilerinin temel standardıdır.

### ICC hesaplanırken Consistency mi yoksa Absolute Agreement mı seçilmelidir?

İki fizyoterapistin aynı hastaya birebir yakın puanlar verip vermediğini sınamak için daima **Absolute Agreement** (Mutlak Uyum) seçilmelidir; Consistency yalnızca sıralama paralelliğini ölçer (Koo & Li, 2016).

### Tekrarlı ölçümde sadece iki zaman noktası (ön-test / son-test) varsa hangi test kullanılır?

Üç ve üzeri zaman noktasında Friedman, yalnızca iki zaman noktasında ise dağılım normalse Eşleştirilmiş Örneklem t-Testi, normal değilse veya veri sıralıysa doğrudan Wilcoxon İşaretli Sıralar Testi uygulanır.

## 6. FTR ve Nöroloji Araştırmalarınız İçin Uzman SPSS Desteği

Tıp uzmanlık tezleri, fizyoterapi yüksek lisans–doktora çalışmaları ve hakemli rehabilitasyon makalelerinde **barthel indeksi**, Berg Denge, Modifiye Ashworth sıralı kodlaması, Friedman/Wilcoxon etki büyüklükleri ve ICC güvenirlik raporlaması titiz biyoistatistik kontrolü gerektirir. Kutup Akademi doktora düzeyindeki ekibi; temizlenmiş .sav veri dosyası, tam .spv çıktısı, syntax ve yayıma hazır APA 7 tablolarını zamanında teslim eder.

Hizmet kapsamımızı incelemek için [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamızı ziyaret edebilir, projenize özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Berg, K. O., Wood-Dauphinee, S. L., Williams, J. I., & Maki, B. (1992). Measuring balance in the elderly: Validation of an instrument. *Canadian Journal of Public Health*, 83(Suppl. 2), S7–S11.
- Koo, T. K., & Li, M. Y. (2016). A guideline of selecting and reporting intraclass correlation coefficients for reliability research. *Journal of Chiropractic Medicine*, 15(2), 155–163. https://doi.org/10.1016/j.jcm.2016.02.012
- Küçükdeveci, A. A., Yavuzer, G., Tennant, A., Süldür, N., Sonel, B., & Arasil, T. (2000). Adaptation of the modified Barthel Index for use in physical medicine and rehabilitation in Turkey. *Scandinavian Journal of Rehabilitation Medicine*, 32(2), 87–92. https://doi.org/10.1080/003655000750045604
- Şahin, F., Yılmaz, F., Ozmaden, A., Kotevoglu, N., Sahin, T., & Kuran, B. (2008). Reliability and validity of the Turkish version of the Berg Balance Scale. *Journal of Geriatric Physical Therapy*, 31(1), 32–37. https://doi.org/10.1519/00139143-200831010-00006`,
    },
    en: {
      title: 'Neurological Rehabilitation SPSS Analysis: Barthel, BBS, Friedman & ICC Guide',
      description: 'Master neurological rehabilitation SPSS analysis for Barthel Index, Berg Balance Scale, Modified Ashworth, Friedman/Wilcoxon, and ICC reliability.',
      summary: '- Covers Barthel Index (0–100), Berg Balance Scale (0–56), and Modified Ashworth Scale (1+ ordinal coding) preparation in IBM SPSS.\n- Walks through three-wave non-parametric Friedman testing with Bonferroni Wilcoxon post-hoc comparisons and Kendall W effect sizes.\n- Details Two-Way Random Absolute Agreement ICC inter-rater reliability (Koo & Li, 2016) and APA 7 clinical tables.',
      coverAlt: 'Neurological rehabilitation SPSS analysis guide cover showing Berg Balance Scale, Barthel Index, Friedman test, and ICC reliability',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Neurological Rehabilitation SPSS Analysis: Barthel, BBS, Friedman & ICC Guide

Analyzing stroke, multiple sclerosis, and Parkinson's clinical datasets in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) involves ordinal coding of Modified Ashworth scores, analyzing non-normal multi-wave outcomes via the **Friedman test** with Bonferroni **Wilcoxon** follow-ups, and verifying inter-rater agreement with **Intraclass Correlation Coefficients (ICC)**. Rigorous non-parametric reporting protects clinical validity in peer review.

## 1. Core Neurological Rehabilitation Scales and SPSS Coding Rules

Clinical rehabilitation cohorts typically evaluate functional independence, postural balance, and spasticity using ordinal instruments susceptible to floor and ceiling clustering.

| Clinical Instrument | Foundational / Validation Source | Score Range | Critical SPSS Coding Rule |
| :--- | :--- | :---: | :--- |
| **Barthel Index (MBI)** | Küçükdeveci et al. (2000) | 0 – 100 | 10 ADL items; higher composite reflects greater independence |
| **Berg Balance Scale (BBS)** | Berg et al. (1992); Şahin et al. (2008) | 0 – 56 | 14 balance tasks (0–4); scores < 45 flag elevated fall risk |
| **Modified Ashworth Scale (MAS)** | Bohannon & Smith (1987) | 0, 1, 1+, 2, 3, 4 | Recode **1+** numerically into ordinal **0–5** (0=0, 1=1, 1+=2, 2=3, 3=4, 4=5) |

Entering literal text ("1+") into an SPSS numeric column converts the variable to String format and blocks every statistical test. Always store MAS numerically as 0–5 with clear Value Labels displaying the original clinical grades.

## 2. Neurological Rehabilitation SPSS Analysis: Friedman & Wilcoxon

Because neurological trial samples frequently range between n = 25 and 50 with skewed ordinal distributions, non-parametric Friedman testing outperforms repeated-measures ANOVA across three or more waves (baseline, discharge, follow-up):

1. Arrange data in wide format with one patient per row (BBS_Baseline, BBS_Week4, BBS_Week12).
2. Navigate to **Analyze > Nonparametric Tests > Legacy Dialogs > K Related Samples**, enter all three waves, check **Friedman** and **Kendall's W**, and request **Quartiles** under Statistics to obtain Medians and IQRs.
3. Following a significant omnibus Friedman test (p < .05), run pairwise **2 Related Samples > Wilcoxon** tests (baseline vs. Week 4, baseline vs. Week 12, Week 4 vs. Week 12).
4. Apply a **Bonferroni-adjusted threshold** (α = .05 / 3 = **.017**) and report pairwise effect sizes **r = |Z| / √(2N)** alongside exact p-values.

## 3. Inter-Rater Reliability in SPSS: ICC Guidelines (Koo & Li, 2016)

When two physiotherapists score the same patient's balance or ADL function, Pearson correlation misses systematic rater bias. Follow Koo and Li's (2016) protocol in IBM SPSS:

1. Open **Analyze > Scale > Reliability Analysis** and move Rater_1 and Rater_2 into Items.
2. Under **Statistics**, enable **Intraclass correlation coefficient**, select Model = **Two-Way Random**, Type = **Absolute Agreement**, and 95% Confidence Intervals.
3. Interpret ICC using the **95% CI bounds**: < .50 poor, .50–.75 moderate, .75–.90 good, and > .90 excellent reliability. Review additional psychometric benchmarks in our [validity and reliability analysis guide](/en/blog/validity-and-reliability-analysis).

## 4. Worked Stroke Rehabilitation Example (N = 42) and APA 7 Table

The illustrative clinical cohort below (N = 42 subacute stroke patients) evaluates 12-week neurorehabilitation gains across three assessment waves using Friedman and Wilcoxon procedures.

| Clinical Measure (N = 42) | Baseline Median [IQR] | Week 4 Median [IQR] | Week 12 Median [IQR] | Friedman χ²(2) | p | Kendall's W |
| :--- | :---: | :---: | :---: | :---: | :---: | ---: |
| **Berg Balance Scale (0–56)** | 32.0 [26.0–38.0] | 41.5 [35.0–46.0] | 46.0 [40.0–50.0] | 54.80 | < .001 | .65 |
| **Barthel Index (0–100)** | 55.0 [45.0–65.0] | 75.0 [65.0–80.0] | 85.0 [75.0–90.0] | 61.20 | < .001 | .73 |

*Note.* Bonferroni-adjusted Wilcoxon comparisons (α = .017) were significant across all wave pairs (p < .001, r = .58–.82). Inter-rater reliability between two therapists: ICC(2,1) = .93, 95% CI [.88, .96].

**Sample APA 7 Results Paragraph:** Functional recovery across the 12-week neurological rehabilitation program was analyzed via Friedman tests (Appelbaum et al., 2018). Berg Balance Scale scores improved significantly with a large effect size, χ²(2) = 54.80, p < .001, Kendall's W = .65. Post-hoc Wilcoxon tests with Bonferroni adjustment (α = .017) confirmed significant gains from baseline (Median = 32.0) to Week 4 (Median = 41.5) and Week 12 (Median = 46.0), all p < .001. Inter-rater agreement was excellent, ICC = .93, 95% CI [.88, .96] (Koo & Li, 2016).

For musculoskeletal pain, Oswestry, and ROC/MCID workflows, see our [orthopedic research SPSS analysis guide](/en/blog/ortopedi-arastirmalarinda-spss-analizi-yaptirmak); for broader clinical regression models, explore our [biostatistics data analysis guide](/en/blog/biyoistatistik-odevi-yapma).

## 5. Frequently Asked Questions (FAQ)

### How should the 1+ grade on the Modified Ashworth Scale be coded in SPSS?

Recode the six grades into consecutive ordinal integers (0=0, 1=1, 1+=2, 2=3, 3=4, 4=5) and attach the clinical grades as Value Labels so non-parametric SPSS procedures execute cleanly.

### Should rehabilitation trials report Means (SD) or Medians (IQR)?

For ordinal scales or skewed small-sample clinical cohorts, reporting Medians with Interquartile Ranges (25th–75th percentiles) alongside non-parametric tests is the gold standard in rehabilitation journals.

### Should I choose Consistency or Absolute Agreement for inter-rater ICC?

Select **Absolute Agreement** whenever exact score concordance across raters matters clinically; Consistency ignores systematic mean shifts between raters (Koo & Li, 2016).

### What if my clinical study only includes pre-test and post-test waves?

For two waves, use the Wilcoxon Signed-Rank Test on ordinal or skewed data, or a Paired-Samples t-Test when difference scores meet normality assumptions.

## 6. Expert Support for Physiotherapy and Neurology Studies

Delivering a publication-ready **neurological rehabilitation SPSS analysis**—from ordinal MAS coding and Friedman/Wilcoxon diagnostics to Two-Way Random ICC and APA 7 tables—requires specialized biostatistical oversight. Kutup Akademi's doctoral team provides cleaned .sav files, complete .spv outputs, reproducible syntax, and journal-ready Word tables.

Explore deliverables on our [SPSS analysis service](/en/spss-analizi-yaptirma) page, submit your scope via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Berg, K. O., Wood-Dauphinee, S. L., Williams, J. I., & Maki, B. (1992). Measuring balance in the elderly: Validation of an instrument. *Canadian Journal of Public Health*, 83(Suppl. 2), S7–S11.
- Koo, T. K., & Li, M. Y. (2016). A guideline of selecting and reporting intraclass correlation coefficients for reliability research. *Journal of Chiropractic Medicine*, 15(2), 155–163. https://doi.org/10.1016/j.jcm.2016.02.012
- Küçükdeveci, A. A., Yavuzer, G., Tennant, A., Süldür, N., Sonel, B., & Arasil, T. (2000). Adaptation of the modified Barthel Index for use in physical medicine and rehabilitation in Turkey. *Scandinavian Journal of Rehabilitation Medicine*, 32(2), 87–92. https://doi.org/10.1080/003655000750045604
- Şahin, F., Yılmaz, F., Ozmaden, A., Kotevoglu, N., Sahin, T., & Kuran, B. (2008). Reliability and validity of the Turkish version of the Berg Balance Scale. *Journal of Geriatric Physical Therapy*, 31(1), 32–37. https://doi.org/10.1519/00139143-200831010-00006`,
    },
  },
  {
    slug: 'ortopedi-arastirmalarinda-spss-analizi-yaptirmak',
    keywords: 'vas ağrı skalası, vas skalası, görsel analog skala, Oswestry, ODI, WOMAC, roc analizi, auc nedir, MCID, SPSS, APA 7, orthopedic research SPSS analysis',
    lastModified: '2026-12-30T07:20:00.000Z',
    coverImage: 'vas-agri-skalasi-odi-roc-ortopedi-spss-kapak-tr.webp',
    coverImageEn: 'orthopedic-research-vas-odi-roc-spss-cover-en.webp',
    tr: {
      title: 'Ortopedi Araştırmalarında VAS Ağrı Skalası, ODI, WOMAC ve ROC SPSS Analizi',
      description: 'VAS ağrı skalası, Oswestry (ODI), WOMAC, SPSS ROC analizi (AUC ve Youden J kesme), MCID klinik anlamlı fark ve APA 7 raporlama rehberi.',
      summary: '- Ortopedi, travmatoloji ve kas-iskelet fizyoterapisinde VAS Ağrı Skalası, Oswestry (ODI) ve WOMAC ölçeklerinin SPSS puanlamasını açıklar.\n- İstatistiksel anlamlılık (p < .05) ile Minimal Klinik Anlamlı Fark (MCID) ayrımını cerrahi öncesi–sonrası örneklerle netleştirir.\n- SPSS ROC analizi, AUC yorumu, Youden J optimal kesme noktası ve APA 7 ortopedi raporlama tablosunu sunar.',
      coverAlt: 'VAS ağrı skalası, Oswestry (ODI), WOMAC, SPSS ROC analizi ve AUC/MCID ortopedi istatistiği kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Ortopedi Araştırmalarında VAS Ağrı Skalası, ODI, WOMAC ve ROC SPSS Analizi

**VAS ağrı skalası** (Görsel Analog Skala), Oswestry Bel Özürlülük İndeksi (ODI) ve WOMAC verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; ameliyat öncesi–sonrası ağrı ve fonksiyon değişiminin ölçülmesi, **ROC analizi / AUC** ile optimal klinik kesme değerinin bulunması ve Minimal Klinik Anlamlı Fark (**MCID**) yorumunun raporlanması sürecidir. Ortopedi uzmanlık tezleri ve hakemli dergi makalelerinde yalnızca p değeri değil, klinik iyileşme eşiği de sorgulanır.

## 1. VAS Ağrı Skalası, Oswestry (ODI) ve WOMAC Ölçekleri

Omurga cerrahisi, diz–kalça artroplastisi ve spor yaralanmaları araştırmalarında ağrı yoğunluğu ve eklem fonksiyonu üç uluslararası standart ölçekle ölçülür. Her ölçeğin eksik madde kuralı ve yüzde dönüşümü farklıdır.

| Klinik Ölçek | Özgün / Türkçe Doğrulama | Puan Aralığı | SPSS Puanlama ve Klinik Kural |
| :--- | :--- | :---: | :--- |
| **VAS (Görsel Analog Skala)** | Huskisson (1974) | 0 – 10 cm (veya 0–100 mm) | 0 = ağrı yok, 10 = dayanılmaz ağrı; sürekli veya sıralı analiz |
| **Oswestry Bel Özürlülük İndeksi (ODI)** | Fairbank & Pynsent (2000); Yakut vd. (2004) | %0 – %100 | 10 bölüm (0–5); eksik bölüm varsa: **(Toplam / (5 × yanıtlanan bölüm)) × 100** |
| **WOMAC Osteoartrit İndeksi** | Bellamy vd. (1988); Tüzün vd. (2005) | 0–96 (veya 0–100) | 24 madde: Ağrı (5), Sertlik (2), Fiziksel Fonksiyon (17) ayrı raporlanır |

Oswestry formunda hastalar sıklıkla cinsel yaşam maddesini boş bırakır. 9 bölüm yanıtlandığında toplam puanı 50 yerine **45'e bölüp 100 ile çarpmamak** sistematik %10'luk ölçüm hatası yaratır; bu düzeltme SPSS **Transform > Compute Variable** ile tek satırda formüle edilmelidir.

## 2. İstatistiksel Anlamlılık (p < .05) vs. Minimal Klinik Anlamlı Fark (MCID)

Ortopedi dergilerinde hakemlerin en sık yönelttiği eleştiri, istatistiksel anlamlılık ile hastanın gerçekten hissettiği klinik iyileşmenin karıştırılmasıdır. Örneğin N = 300 hastalık büyük bir kohortta **vas skalası** ortalamasının 6.2'den 5.6'ya düşmesi p = .004 ile istatistiksel olarak anlamlı çıkabilir; ancak 0.6 cm'lik azalma hastanın günlük yaşamında fark edilir bir rahatlama sağlamaz.

- **MCID (Minimal Clinically Important Difference):** Hastanın klinik olarak anlamlı algıladığı en küçük değişim eşiğidir. Omurga ve eklem ortopedisi literatüründe yaygın referans eşikleri **görsel analog skala** için yaklaşık **1.5 – 2.0 cm**, Oswestry (ODI) için **10 – 14 yüzde puanı** bandındadır.
- **Test Seçimi:** Cerrahi öncesi (pre-op) ve sonrası (post-op) iki ölçümde fark puanları normal dağılıyorsa Eşleştirilmiş t-Testi (Cohen d ile), çarpık veya küçük örneklemdeyse Wilcoxon İşaretli Sıralar Testi (r = |Z| / √(2N) ile) uygulanır.

## 3. SPSS'te ROC Analizi, AUC Yorumu ve Optimal Kesme Değeri (Youden J)

Bir ameliyat sonrası ağrı veya fonksiyon değişiminin hasta memnuniyetini ya da klinik başarıyı ne kadar iyi ayırt ettiğini sınamak ve en uygun kesme değerini (cut-off) bulmak için **roc analizi** uygulanır. Peki **auc nedir**? ROC eğrisinin altında kalan alan (Area Under the Curve — AUC), testin iyileşen ile iyileşmeyen hastayı rastgele iki kişi arasından doğru ayırt etme olasılığını gösterir (Hanley & McNeil, 1982).

1. **Analyze > Classify > ROC Curve** menüsünü açın; Test Variable(s) kutusuna sürekli değişim puanını (ör. ODI_Azalma veya VAS_Azalma), State Variable kutusuna iki kategorili klinik başarı değişkenini (Value of State Variable = 1) yerleştirin.
2. **ROC Curve**, **With diagonal reference line**, **Standard error and confidence interval** ve **Coordinate points of the ROC Curve** kutularının tamamını işaretleyip OK'a basın.
3. **AUC Eşik Yorumu (Hanley & McNeil, 1982):** .50 rastgele tahmin, **.70 – .79** kabul edilebilir, **.80 – .89** mükemmel, **≥ .90** olağanüstü ayırt ediciliktir.
4. **Youden J Optimal Kesme Noktası:** Çıktıdaki Coordinates of the Curve tablosunda her aday kesme değeri için **J = Duyarlılık + Özgüllük − 1** (yani Sensitivity − (1 − Specificity)) değerini hesaplayın; J'yi maksimize eden puan optimal klinik kesme değeridir. İleri klinik lojistik ve sağkalım modelleri için [biyoistatistik veri analizi rehberimizi](/blog/biyoistatistik-odevi-yapma) inceleyebilirsiniz.

## 4. Örnek Ortopedi Cerrahi Senaryosu (N = 114) ve APA 7 Tablosu

Aşağıdaki gösterim amaçlı lomber disk hernisi cerrahi kohortu (N = 114), pre-op ve 6. ay post-op ağrı (VAS) ile ODI değişimini ve klinik başarıyı ayırt eden ROC/AUC bulgularını özetler.

| Klinik Ölçüm (N = 114) | Pre-Op Ort. (SS) | 6. Ay Post-Op Ort. (SS) | Ortalama Değişim | p | Etki Büyüklüğü (d) | ROC AUC [%95 GA] |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **VAS Ağrı (0–10 cm)** | 7.40 (1.35) | 2.60 (1.42) | −4.80 | < .001 | 2.15 | .83 [.75, .91] |
| **Oswestry – ODI (%0–100)** | 52.40 (12.80) | 21.80 (11.10) | −30.60 | < .001 | 1.94 | **.86 [.79, .93]** |

*Not.* ROC analizi bağımlı klinik ölçütü: 6. ayda hasta bildirimli global iyileşme (1 = Belirgin iyileşme, 0 = Yetersiz iyileşme). Youden J ile belirlenen optimal ODI azalma kesme eşiği (MCID): **≥ 14 puan** (Duyarlılık = %84, Özgüllük = %79, p < .001).

**APA 7 Örnek Raporlama Cümlesi:** Lomber cerrahi sonrası 6. ayda ağrı ve fonksiyonel özürlülük değişimi eşleştirilmiş testlerle, klinik başarıyı ayırt etme gücü ise ROC analiziyle incelenmiştir (Appelbaum vd., 2018; Hanley & McNeil, 1982). Pre-op döneme kıyasla **VAS ağrı skalası** (7.40'tan 2.60'a, p < .001, d = 2.15) ve ODI puanlarında (%52.40'tan %21.80'e, p < .001, d = 1.94) hem istatistiksel hem klinik olarak anlamlı düşüş saptanmıştır. ROC analizi, ODI değişim puanının klinik başarıyı mükemmel düzeyde ayırt ettiğini göstermiştir (AUC = .86, %95 GA [.79, .93], p < .001); Youden J indeksine göre ≥ 14 puanlık azalma %84 duyarlılık ve %79 özgüllük sağlamıştır.

Nörolojik rehabilitasyonda Friedman, Wilcoxon ve ICC adımları için [Barthel İndeksi ve Berg Denge SPSS analizi](/blog/norolojik-rehabilitasyon-arastirmalarinda-spss-analizi-yaptirmak), yaşam kalitesi (SF-36) ve HADS lojistik modelleri için [sağlık psikolojisi SPSS analizi](/blog/spss-ile-saglik-psikolojisi-testleri-analizleri) rehberlerimizi okuyabilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### Oswestry (ODI) anketinde bir bölüm boş bırakılırsa puan nasıl hesaplanır?

Fairbank ve Pynsent (2000) kılavuzuna göre 9 bölüm yanıtlandığında toplam ham puan 50'ye değil 45'e bölünerek 100 ile çarpılır. Bu düzeltme yapılmazsa hastanın özürlülük yüzdesi olduğundan düşük çıkar.

### ROC eğrisi çizdirirken AUC = .50 çıkması ne anlama gelir?

AUC = .50 ve %95 güven aralığının .50 değerini içermesi, testin klinik başarıyı yazı-tura atmaktan daha iyi ayırt edemediğini (ayırt ediciliğin anlamsız olduğunu) gösterir.

### Görsel Analog Skala (VAS) parametrik mi yoksa non-parametrik mi analiz edilmelidir?

Büyük cerrahi örneklemlerde (n ≥ 30) pre-op/post-op fark dağılımı yaklaşık normalse parametrik testler (eşleştirilmiş t, ANOVA) güvenle kullanılır; ancak küçük örneklemde veya belirgin çarpıklıkta Wilcoxon / Mann–Whitney U ile Medyan (IQR) raporlanmalıdır.

### WOMAC ölçeğinde alt boyutlar tek toplamda mı yoksa ayrı mı analiz edilir?

Hakemli ortopedi ve romatoloji dergileri WOMAC'ın Ağrı, Eklem Sertliği ve Fiziksel Fonksiyon alt boyutlarını ayrı ayrı raporlamanızı bekler; toplam puan yalnızca ek özet bilgi olarak verilir (Tüzün vd., 2005).

## 6. Ortopedi ve FTR Uzmanlık Tezleriniz İçin Uzman SPSS Desteği

Ortopedi, travmatoloji ve kas-iskelet fizyoterapisi makalelerinde **VAS ağrı skalası** pre-op/post-op karşılaştırmaları, eksik maddeli ODI/WOMAC puanlaması, SPSS ROC/AUC kesme değeri ve MCID analizleri uzman biyoistatistik özeni ister. Kutup Akademi doktora düzeyindeki ekibi; temizlenmiş .sav veri dosyası, tam .spv çıktısı, syntax ve hakem standartlarında APA 7 tablolarını zamanında teslim eder.

Teknik analiz aşamalarımızı görmek için [SPSS veri analizi](/spss-veri-analizi-yaptirma-2) sayfamızı inceleyebilir, projenize özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Fairbank, J. C., & Pynsent, P. B. (2000). The Oswestry Disability Index. *Spine*, 25(22), 2940–2952. https://doi.org/10.1097/00007632-200011150-00017
- Hanley, J. A., & McNeil, B. J. (1982). The meaning and use of the area under a receiver operating characteristic (ROC) curve. *Radiology*, 143(1), 29–36. https://doi.org/10.1148/radiology.143.1.7063747
- Tüzün, E. H., Eker, L., Aytar, A., Daşkapan, A., & Bayramoğlu, M. (2005). Acceptability, reliability, validity and responsiveness of the Turkish version of WOMAC osteoarthritis index. *Osteoarthritis and Cartilage*, 13(1), 28–33. https://doi.org/10.1016/j.joca.2004.10.010
- Yakut, E., Düger, T., Öksüz, Ç., Yörükan, S., Üreten, K., Turan, D., Fırat, T., Kiraz, S., Kırdı, N., Kayhan, H., Yakut, Y., & Güler, Ç. (2004). Validation of the Turkish version of the Oswestry Disability Index for patients with low back pain. *Spine*, 29(5), 581–585. https://doi.org/10.1097/01.brs.0000113869.13209.03`,
    },
    en: {
      title: 'Orthopedic Research SPSS Analysis: VAS, ODI, WOMAC & ROC/MCID Guide',
      description: 'Learn orthopedic research SPSS analysis for VAS pain scores, Oswestry (ODI), WOMAC, ROC curve AUC cutoffs, MCID interpretation, and APA 7 tables.',
      summary: '- Covers Visual Analog Scale (VAS), Oswestry Disability Index (ODI missing-item formula), and WOMAC osteoarthritis scoring in IBM SPSS.\n- Distinguishes statistical significance (p < .05) from Minimal Clinically Important Difference (MCID) in surgical cohorts.\n- Walks through SPSS ROC Curve analysis, AUC benchmarks, Youden J optimal cutoffs, and APA 7 orthopedic reporting.',
      coverAlt: 'Orthopedic research SPSS analysis guide cover showing VAS pain scale, Oswestry ODI, ROC curve AUC, and MCID threshold',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Orthopedic Research SPSS Analysis: VAS, ODI, WOMAC & ROC/MCID Guide

Evaluating spine surgery, arthroplasty, and musculoskeletal rehabilitation cohorts in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) involves scoring Visual Analog Scale (VAS), Oswestry Disability Index (ODI), and WOMAC outcomes, comparing pre-operative versus post-operative recovery, and establishing **ROC curve (AUC)** and Minimal Clinically Important Difference (**MCID**) thresholds. Surgical journals increasingly scrutinize clinical relevance alongside p-values.

## 1. Core Orthopedic Instruments: VAS, Oswestry (ODI), and WOMAC

Musculoskeletal trials routinely combine pain intensity ratings with condition-specific disability indices whose scoring rules require careful verification before inferential modeling.

| Clinical Instrument | Validation Reference | Score Range | Key SPSS Scoring Rule |
| :--- | :--- | :---: | :--- |
| **Visual Analog Scale (VAS)** | Huskisson (1974) | 0 – 10 cm (or 0–100 mm) | 0 = no pain, 10 = worst pain; check normality before test choice |
| **Oswestry Disability Index (ODI)** | Fairbank & Pynsent (2000); Yakut et al. (2004) | 0% – 100% | 10 sections (0–5); adjust denominator if skipped: **(Sum / (5 × answered)) × 100** |
| **WOMAC Osteoarthritis Index** | Tüzün et al. (2005) | 0–96 (or 0–100) | Report Pain (5), Stiffness (2), and Physical Function (17) separately |

Patients frequently skip the sex-life section on the ODI. Dividing a 9-section raw sum by 50 instead of **45** introduces a systematic 10% downward bias; always encode the dynamic denominator inside **Transform > Compute Variable**.

## 2. Statistical Significance (p < .05) vs. Minimal Clinically Important Difference (MCID)

In large orthopedic registries (e.g., N = 300), a 0.6-cm VAS drop can yield p = .004 while remaining clinically imperceptible to patients.

- **MCID Thresholds:** MCID defines the smallest score improvement patients perceive as meaningful—typically **1.5–2.0 cm on VAS** and **10–14 percentage points on ODI** in lumbar and joint surgery cohorts.
- **Pre-Op / Post-Op Test Selection:** When paired difference scores approximate normality, apply a Paired-Samples t-Test with Cohen's d; for skewed or small surgical samples, report Medians (IQR) with Wilcoxon Signed-Rank Test and effect size r.

## 3. Orthopedic Research SPSS Analysis: ROC Curves, AUC, and Youden's J

Use **ROC curve analysis** to quantify how accurately a pain or disability change score discriminates clinically successful recoveries and to derive an evidence-based cut-off (Hanley & McNeil, 1982):

1. Open **Analyze > Classify > ROC Curve**, place the continuous change variable (such as ODI_Reduction) in Test Variable(s), and assign the binary clinical success anchor (Value = 1) to State Variable.
2. Enable **ROC Curve**, **With diagonal reference line**, **Standard error and confidence interval**, and **Coordinate points of the ROC Curve**.
3. **Interpreting AUC:** .50 indicates chance performance, **.70–.79** acceptable, **.80–.89** excellent, and **≥ .90** outstanding discrimination.
4. **Youden's J Cutoff:** From the Coordinate Points table, identify the threshold maximizing **J = Sensitivity + Specificity − 1** as the optimal clinical cut-off. For multivariable clinical risk models, see our [biostatistics data analysis guide](/en/blog/biyoistatistik-odevi-yapma).

## 4. Worked Lumbar Surgery Cohort (N = 114) and APA 7 Table

The illustrative surgical cohort below (N = 114 lumbar disc patients) reports baseline versus 6-month VAS and ODI outcomes alongside ROC discrimination accuracy.

| Clinical Outcome (N = 114) | Pre-Op M (SD) | 6-Month Post-Op M (SD) | Mean Change | p | Cohen's d | ROC AUC [95% CI] |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **VAS Pain (0–10 cm)** | 7.40 (1.35) | 2.60 (1.42) | −4.80 | < .001 | 2.15 | .83 [.75, .91] |
| **Oswestry – ODI (0%–100%)** | 52.40 (12.80) | 21.80 (11.10) | −30.60 | < .001 | 1.94 | **.86 [.79, .93]** |

*Note.* Anchor for ROC analysis: patient-reported global improvement at 6 months (1 = substantial improvement, 0 = insufficient improvement). Optimal ODI reduction cut-off (MCID) via Youden's J: **≥ 14 points** (Sensitivity = 84%, Specificity = 79%, p < .001).

**Sample APA 7 Results Paragraph:** Six-month post-operative recovery was evaluated with paired tests and ROC curve analysis (Appelbaum et al., 2018; Hanley & McNeil, 1982). Both VAS pain (7.40 to 2.60, p < .001, d = 2.15) and ODI disability (52.40% to 21.80%, p < .001, d = 1.94) improved beyond established MCID benchmarks. ROC diagnostics demonstrated excellent discriminative accuracy for ODI change (AUC = .86, 95% CI [.79, .93], p < .001), with a ≥ 14-point reduction yielding 84% sensitivity and 79% specificity.

For multi-wave neurological rehabilitation Friedman and ICC protocols, review our [neurological rehabilitation SPSS analysis guide](/en/blog/norolojik-rehabilitasyon-arastirmalarinda-spss-analizi-yaptirmak); for SF-36 quality-of-life logistic models, explore our [health psychology SPSS analysis guide](/en/blog/spss-ile-saglik-psikolojisi-testleri-analizleri).

## 5. Frequently Asked Questions (FAQ)

### How do I calculate ODI when a patient leaves one section blank?

Per Fairbank and Pynsent (2000), divide the raw sum by 45 (5 × 9 answered sections) rather than 50 before multiplying by 100 so missing items do not artificially deflate disability scores.

### What does an ROC AUC of .50 mean?

An AUC of .50 (or a 95% CI crossing .50) indicates the measure discriminates clinical success no better than random chance.

### Should VAS pain scores be analyzed with parametric or non-parametric tests?

In larger surgical cohorts (n ≥ 30) with approximately normal change scores, paired t-tests and ANOVA are robust; for skewed or smaller cohorts, report Medians (IQR) with Wilcoxon or Mann–Whitney U tests.

### Should WOMAC subscales be reported separately?

Yes. Orthopedic and rheumatology journals expect separate Pain, Stiffness, and Physical Function subscale scores alongside optional total summaries (Tüzün et al., 2005).

## 6. Expert Support for Orthopedic and Physiotherapy Research

Delivering a rigorous **orthopedic research SPSS analysis**—from adjusted ODI/WOMAC scoring and pre–post diagnostics to ROC/AUC curves, Youden's J cutoffs, and MCID reporting—requires specialized clinical biostatistics. Kutup Akademi's doctoral team delivers cleaned .sav datasets, complete .spv outputs, reproducible syntax, and publication-ready APA 7 tables.

Explore our workflow on the [SPSS data analysis](/en/spss-veri-analizi-yaptirma-2) page, request a clear scope via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Fairbank, J. C., & Pynsent, P. B. (2000). The Oswestry Disability Index. *Spine*, 25(22), 2940–2952. https://doi.org/10.1097/00007632-200011150-00017
- Hanley, J. A., & McNeil, B. J. (1982). The meaning and use of the area under a receiver operating characteristic (ROC) curve. *Radiology*, 143(1), 29–36. https://doi.org/10.1148/radiology.143.1.7063747
- Tüzün, E. H., Eker, L., Aytar, A., Daşkapan, A., & Bayramoğlu, M. (2005). Acceptability, reliability, validity and responsiveness of the Turkish version of WOMAC osteoarthritis index. *Osteoarthritis and Cartilage*, 13(1), 28–33. https://doi.org/10.1016/j.joca.2004.10.010
- Yakut, E., Düger, T., Öksüz, Ç., Yörükan, S., Üreten, K., Turan, D., Fırat, T., Kiraz, S., Kırdı, N., Kayhan, H., Yakut, Y., & Güler, Ç. (2004). Validation of the Turkish version of the Oswestry Disability Index for patients with low back pain. *Spine*, 29(5), 581–585. https://doi.org/10.1097/01.brs.0000113869.13209.03`,
    },
  },
  {
    slug: 'spss-anket-verisi-analizi',
    keywords: 'likert ölçeği, likert ölçeği nedir, spss veri girişi, ki kare testi, ki kare testi nedir, çapraz tablo nedir, excelden spss veri aktarma, kayıp veri analizi spss, spss anket analizi, APA 7, SPSS survey data analysis',
    lastModified: '2026-12-30T08:00:00.000Z',
    coverImage: 'likert-olcegi-spss-veri-girisi-ki-kare-kapak-tr.webp',
    coverImageEn: 'spss-survey-data-analysis-likert-chisquare-cover-en.webp',
    tr: {
      title: 'Likert Ölçeği, SPSS Veri Girişi ve Anket Verisi Analizi (Ki-Kare & Kayıp Veri)',
      description: 'Likert ölçeği puanlama, Excelden SPSS veri girişi, Little MCAR kayıp veri, Çoklu Yanıt, Çapraz Tablo, Ki-Kare (Cramér V) ve APA 7 rehberi.',
      summary: '- Google Forms ve Excel anketlerinin SPSS veri girişi, Measure tanımları ve 5’li Likert ölçeği aralık tablosunu adım adım açıklar.\n- Eksik veri yapısını Little MCAR testiyle denetlemeyi ve çoktan seçmeli anket sorularını Çoklu Yanıt Kümesi (Multiple Response Sets) ile analiz etmeyi gösterir.\n- Çapraz tablo, Ki-Kare testi (Fisher ve Cramér V etki büyüklüğü) ile N=264 örnek APA 7 raporlamasını sunar.',
      coverAlt: 'Likert ölçeği, SPSS veri girişi, Little MCAR kayıp veri, Çoklu Yanıt ve Ki-Kare çapraz tablo anket analizi kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Likert Ölçeği, SPSS Veri Girişi ve Anket Verisi Analizi (Ki-Kare & Kayıp Veri)

**Likert ölçeği** ve kategorik anket verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; Google Forms veya Excel çıktılarının hatasız kodlanması, eksik verilerin **Little MCAR** testiyle sınanması, çoklu yanıt kümelerinin tanımlanması ve **ki kare testi** ile gruplar arası ilişkilerin APA 7 standartlarında raporlanması sürecidir. Hakemli dergi makaleleri ve lisansüstü tezlerde temiz veri hazırlığı tüm bulguların güvenirliğini belirler.

## 1. Excel'den SPSS Veri Girişi ve Likert Ölçeği Aralık Tablosu

Araştırmacıların anket çalışmalarında en sık karşılaştığı sorun, çevrim içi formdan gelen metin cevaplarını doğrudan analize sokmaya çalışmaktır. Sağlıklı bir **spss veri girişi** ve **excelden spss veri aktarma** akışı şu dört kurala dayanır:

1. **Sayısal Kodlama ve Variable View:** Metin yanıtları ("Kesinlikle Katılıyorum" vb.) Excel'de 1–5 sayısına dönüştürülür, SPSS'te **File > Import Data > Excel** ile aktarılır ve **Values** sütununa etiketler işlenir.
2. **Ölçüm Düzeyi (Measure):** Cinsiyet ve fakülte gibi sınıflamalar **Nominal**, tekil **likert ölçeği** maddeleri **Ordinal**, maddelerin toplanmasıyla oluşan boyut skorları **Scale** olarak ayarlanır.
3. **Eksik Değer Tanımı:** Boş hücrelere rastgele "0" yazılmaz; SPSS **Missing** sütununda sistem dışı bir kod (ör. 999) tanımlanır.
4. **Ters Madde Kontrolü:** Olumsuz ifadeli maddeler toplam puan hesaplanmadan önce **Transform > Recode into Different Variables** ile ters çevrilir.

Peki **likert ölçeği nedir** ve 5'li ortalama puanlar nasıl yorumlanır? Katılımcıların bir ifadeye katılım düzeyini derecelendiren bu araçta tekil maddeler sıralı kabul edilirken, geçerliği doğrulanmış çok maddeli bileşik ölçek toplamlarının parametrik analizlere uygun olduğu güçlü kanıtlarla gösterilmiştir (Norman, 2010; Sullivan & Artino, 2013). Beşli derecelendirmede 4 / 5 = 0.80 aralık genişliği esas alınır:

| 5'li Likert Puan Aralığı | Katılım / Değerlendirme Düzeyi | Yorumlama Kuralı |
| :---: | :--- | :--- |
| **1.00 – 1.80** | Kesinlikle Katılmıyorum (Çok Düşük) | Belirgin olumsuzluk veya yetersizlik |
| **1.81 – 2.60** | Katılmıyorum (Düşük) | Beklenenin altında algı veya tutum |
| **2.61 – 3.40** | Kararsızım (Orta) | Nötr veya heterojen görüş dağılımı |
| **3.41 – 4.20** | Katılıyorum (Yüksek) | Olumlu eğilim ve güçlü onay |
| **4.21 – 5.00** | Kesinlikle Katılıyorum (Çok Yüksek) | Üst düzey uzlaşı veya memnuniyet |

## 2. Kayıp Veri Kontrolü (Little MCAR) ve Çoklu Yanıt Kümeleri

Anketlerde boş bırakılan yanıtları incelemeden doğrudan ortalama atamak veya tüm satırları silmek ciddi yanlılık üretir. Bilimsel **kayıp veri analizi spss** uygulamasında ilk adım eksikliğin rastlantısal olup olmadığını test etmektir (Little, 1988):

- **Little MCAR Testi:** **Analyze > Missing Value Analysis** penceresine sürekli/ölçek değişkenlerini aktarın ve **EM** kutusunu işaretleyin. Çıktıdaki Little's MCAR testi **p > .05** çıkarsa kayıplar tamamen rastlantısaldır (MCAR); eksik oranı %5'in altındaysa EM tahmini veya çiftli silme güvenle uygulanır.
- **Çoklu Yanıt Kümeleri (Multiple Response Sets):** Katılımcıların birden fazla seçenek işaretleyebildiği sorular ("Hangi istatistik yazılımlarını kullanıyorsunuz?") tek sütuna virgüle ayrılmış metin olarak girilmez. Her seçenek ayrı bir **0 = Hayır, 1 = Evet** ikili (dichotomous) değişken olarak kodlanır; ardından **Analyze > Multiple Response > Define Variable Sets** üzerinden Counted Value = 1 tanımlanıp **Frequencies** veya **Crosstabs** tablosu alınır.

## 3. Çapraz Tablo ve Ki-Kare Testi Nedir? SPSS Adımları ve Cramér's V

Akademik **spss anket analizi** raporlarında iki kategorik değişken arasında anlamlı bir ilişki bulunup bulunmadığını sınamak için çapraz tablolar kullanılır. Peki **çapraz tablo nedir** ve **ki kare testi nedir**? Çapraz tablo, iki sınıflama değişkeninin kesişim hücrelerindeki gözlenen ve beklenen frekansları özetler; Pearson **ki kare testi** ise gözlenen dağılımın bağımsızlık varsayımından anlamlı biçimde sapıp sapmadığını ölçer (McHugh, 2013).

1. **Analyze > Descriptive Statistics > Crosstabs** menüsünü açın; bağımsız kategorik değişkeni **Row(s)**, bağımlı kategorik değişkeni **Column(s)** kutusuna yerleştirin.
2. **Statistics** penceresinden **Chi-square** ile etki büyüklüğü için **Phi and Cramer's V** kutularını işaretleyin.
3. **Cells** penceresinden **Observed**, **Expected**, **Row Percentages** ve hangi hücrenin fark yarattığını görmek için **Adjusted Standardized Residuals** seçeneğini açın.
4. **Varsayım ve Fisher Kuralı:** Beklenen frekansı 5'ten küçük hücre oranı **%20'yi aşıyorsa** Pearson Ki-Kare yerine 2×2 tablolarda **Fisher's Exact Test**, daha büyük tablolarda **Fisher-Freeman-Halton** kesin testi raporlanır (McHugh, 2013).
5. **Hücre Yorumu:** Mutlak değeri **±1.96'yı aşan** düzeltilmiş standartlaştırılmış artıklar, istatistiksel farkın hangi kategoriden kaynaklandığını netleştirir.

## 4. Örnek Kurumsal ve Eğitim Anketi Senaryosu (N = 264) ve APA 7 Tablosu

Aşağıdaki gösterim amaçlı üniversite araştırması (N = 264 lisansüstü araştırmacı), akademik kariyer kademesi ile birincil veri analizi yaklaşımı arasındaki ilişkiyi ve ölçek tutumlarını incelemektedir. Veri setinde eksik veri oranı %1,8 olup Little MCAR testi eksikliğin tamamen rastlantısal olduğunu doğrulamıştır (χ² = 14.20, p = .41).

| Akademik Kademe (N = 264) | Temel Tanımlayıcı n (%) | Regresyon & ANOVA n (%) | YEM & İleri Modelleme n (%) | Toplam n (%) |
| :--- | :---: | :---: | :---: | :---: |
| **Yüksek Lisans (n = 112)** | 48 (%42,9)* | 44 (%39,3) | 20 (%17,9)* | 112 (%100) |
| **Doktora (n = 88)** | 19 (%21,6) | 38 (%43,2) | 31 (%35,2) | 88 (%100) |
| **Akademisyen / Dr. Öğr. Üyesi (n = 64)** | 12 (%18,8)* | 24 (%37,5) | 28 (%43,8)* | 64 (%100) |

*Not.* Pearson χ²(4, N = 264) = 18.42, p < .001, Cramér's V = .26 (orta–geniş etki). * işaretli hücrelerde düzeltilmiş standartlaştırılmış artık |z| > 1.96'dır.

**APA 7 Örnek Raporlama Cümlesi:** Akademik kademe ile tercih edilen istatistiksel analiz düzeyi arasındaki ilişki Pearson Ki-Kare bağımsızlık testi ile incelenmiştir (Appelbaum vd., 2018; McHugh, 2013). Beklenen frekansı 5'ten küçük hücre bulunmamış ve iki değişken arasında istatistiksel olarak anlamlı, orta–geniş düzeyde bir ilişki saptanmıştır, χ²(4, N = 264) = 18.42, p < .001, Cramér's V = .26. Artık incelemesi, yüksek lisans grubunda temel tanımlayıcı analizlerin (z = 2.84), akademisyen grubunda ise YEM ve ileri modelleme tercihinin (z = 2.61) anlamlı biçimde yoğunlaştığını göstermiştir.

Anket ölçeğinizin güvenirlik katsayısını hesaplamak için [Cronbach alfa rehberi](/blog/cronbach-alfa), yapı geçerliği için [geçerlik ve güvenirlik analizi](/blog/gecerlik-ve-guvenirlik-analizi), ön-test son-test deneysel eğitim verileri için [eğitimde öğrenme düzeyi ANCOVA analizi](/blog/spss-ile-egitimde-ogrenme-duzeylerini-analiz-etme) yazılarımıza geçebilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### Likert ölçeği verileri parametrik testlerle mi yoksa non-parametrik testlerle mi analiz edilir?

Tek bir maddeden oluşan sıralı ölçümlerde Mann-Whitney U veya Kruskal-Wallis tercih edilir; ancak geçerlik-güvenirliği kanıtlanmış çok maddeli **likert ölçeği** toplam puanları normallik koşullarını sağladığında t-testi, ANOVA ve regresyon gibi parametrik testlerle güvenle analiz edilebilir (Norman, 2010).

### Anket verisinde kayıp veri %5'in altındaysa nasıl bir yol izlenmelidir?

Önce Little MCAR testiyle eksikliğin sistematik olmadığı doğrulanır (p > .05); oran %5'in altındaysa Expectation-Maximization (EM) ataması veya analiz bazlı çiftli silme tercih edilerek yöntem bölümünde şeffafça belirtilir.

### Ki-Kare testinde beklenen frekansı 5'ten küçük hücreler %20'yi aşarsa ne yapılır?

2×2 çapraz tablolarda doğrudan **Fisher's Exact Test** p değeri raporlanır; 2×2'den büyük tablolarda ise benzer alt kategoriler kuramsal olarak birleştirilir veya Fisher-Freeman-Halton kesin testi çalıştırılır.

### Birden fazla seçenek işaretlenebilen anket soruları SPSS'e nasıl girilir?

Her seçenek için ayrı bir 0/1 ikili sütun açılır ve **Analyze > Multiple Response > Define Variable Sets** menüsüyle tek bir çoklu yanıt kümesi altında birleştirilerek hem yanıt yüzdesi (% of Responses) hem katılımcı yüzdesi (% of Cases) birlikte raporlanır.

## 6. Makale ve Tez Anketleriniz İçin Uzman SPSS Desteği

Hakemli dergi makaleleri, doçentlik dosyaları ve lisansüstü tezlerde **likert ölçeği** ters madde kontrolü, temiz **spss veri girişi**, Little MCAR kayıp veri denetimi, çoklu yanıt tabloları ve Cramér's V destekli Ki-Kare analizleri yüksek yöntemsel özen gerektirir. Kutup Akademi doktora düzeyindeki ekibi; etiketlenmiş temiz .sav dosyası, tam .spv çıktısı, tekrarlanabilir syntax ve yayıma hazır APA 7 tablolarını zamanında teslim eder.

Uçtan uca teknik akışımızı görmek için [SPSS veri analizi](/spss-veri-analizi-yaptirma-2) sayfamızı inceleyebilir, projenize özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Little, R. J. A. (1988). A test of missing completely at random for multivariate data with missing values. *Journal of the American Statistical Association*, 83(404), 1198–1202. https://doi.org/10.1080/01621459.1988.10478722
- McHugh, M. L. (2013). The chi-square test of independence. *Biochemia Medica*, 23(2), 143–149. https://doi.org/10.11613/BM.2013.018
- Norman, G. (2010). Likert scales, levels of measurement and the "laws" of statistics. *Advances in Health Sciences Education*, 15(5), 625–632. https://doi.org/10.1007/s10459-010-9222-y
- Sullivan, G. M., & Artino, A. R. (2013). Analyzing and interpreting data from Likert-type scales. *Journal of Graduate Medical Education*, 5(4), 541–542. https://doi.org/10.4300/JGME-5-4-18`,
    },
    en: {
      title: 'SPSS Survey Data Analysis: Likert Scales, Missing Data & Chi-Square Guide',
      description: 'Master SPSS survey data analysis: Excel import, Likert scale scoring, Little MCAR missing data, Multiple Response sets, Chi-Square & APA 7.',
      summary: '- Guides researchers from Excel/Google Forms import and Variable View coding to 5-point Likert composite scoring and interval cutoffs.\n- Demonstrates Little MCAR missing-data diagnostics and Multiple Response Sets for check-all-that-apply survey questions.\n- Walks through Crosstabs, Pearson Chi-Square vs. Fisher Exact rules, Cramér V effect sizes, adjusted residuals, and APA 7 tables.',
      coverAlt: 'SPSS survey data analysis guide cover showing Likert scale coding, Little MCAR test, Multiple Response sets, and Chi-Square table',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# SPSS Survey Data Analysis: Likert Scales, Missing Data & Chi-Square Guide

Rigorous **SPSS survey data analysis** for peer-reviewed articles and graduate theses begins with structured Excel-to-SPSS import and codebook setup in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics), continues through **Little's MCAR** missing-data checks and **Multiple Response Sets**, and concludes with **Chi-Square** crosstabulation, Cramér's V effect sizes, and APA 7 reporting. Clean preparation protects every downstream hypothesis test.

## 1. Excel-to-SPSS Data Entry and 5-Point Likert Scale Scoring Rules

Importing raw online questionnaire spreadsheets directly as text strings is the most common bottleneck in survey projects. Follow four preparation rules before computing any inferential statistics:

1. **Numeric Import and Value Labels:** Convert verbal anchors ("Strongly Agree") to numeric codes (1–5) in Excel, import via **File > Import Data > Excel**, and document exact wording under **Variable View > Values**.
2. **Measurement Levels:** Assign categorical demographics to **Nominal**, single Likert items to **Ordinal**, and validated multi-item composite scores to **Scale**.
3. **Explicit Missing Codes:** Never replace blank cells with zero; declare a distinct out-of-range value (such as 999) in the **Missing** column.
4. **Reverse-Scored Items:** Recode negatively worded statements via **Transform > Recode into Different Variables** before creating dimension totals.

While single Likert-type items remain ordinal, psychometric evidence confirms that parametric procedures are robust for validated multi-item Likert composite scores (Norman, 2010; Sullivan & Artino, 2013). For descriptive interpretation of 5-point means, apply the standard 0.80 interval width:

| 5-Point Likert Mean Interval | Agreement / Evaluation Level | Analytical Interpretation |
| :---: | :--- | :--- |
| **1.00 – 1.80** | Strongly Disagree (Very Low) | Pronounced negative perception or deficit |
| **1.81 – 2.60** | Disagree (Low) | Below-benchmark endorsement |
| **2.61 – 3.40** | Neutral (Moderate) | Indecisive or polarized response pattern |
| **3.41 – 4.20** | Agree (High) | Favorable endorsement across respondents |
| **4.21 – 5.00** | Strongly Agree (Very High) | Strong consensus or high satisfaction |

## 2. Missing Data Diagnostics (Little's MCAR) and Multiple Response Sets

Imputing blanks blindly or running listwise deletion without auditing missingness patterns can bias survey estimates (Little, 1988):

- **Little's MCAR Test:** Open **Analyze > Missing Value Analysis**, transfer quantitative scale items, and check **EM**. A non-significant Little's MCAR result (**p > .05**) supports Missing Completely at Random; when missingness stays below 5%, EM estimation or pairwise deletion is defensible and transparent. Always document exact case exclusions, missing-value percentages per variable, and any imputation method in the Methods section so reviewers can verify reproducibility.
- **Multiple Response Sets:** Check-all-that-apply questions ("Which statistical tools do you use?") must never be stored as comma-separated strings. Encode each option as a separate binary column (**0 = No, 1 = Yes**), then group them under **Analyze > Multiple Response > Define Variable Sets** (Counted Value = 1) to generate clean percentage-of-responses and percentage-of-cases tables alongside frequency counts. Save the exact SPSS Syntax script for every recode and variable-set step to ensure full auditability across journal revision rounds.

## 3. SPSS Survey Data Analysis for Crosstabs, Chi-Square, and Cramér's V

To test independence between two categorical survey variables, apply Pearson's Chi-Square procedure alongside effect sizes and cell-level diagnostics (McHugh, 2013):

1. Navigate to **Analyze > Descriptive Statistics > Crosstabs**, placing the grouping factor in **Row(s)** and the categorical outcome in **Column(s)**.
2. Under **Statistics**, enable **Chi-square** and **Phi and Cramer's V**.
3. Under **Cells**, select **Observed**, **Expected**, **Row Percentages**, and **Adjusted Standardized Residuals**.
4. **Expected Count Rule:** Whenever more than **20% of cells** have expected frequencies below 5, report **Fisher's Exact Test** (for 2×2 tables) or the **Fisher-Freeman-Halton** exact test (for larger tables) rather than asymptotic Pearson Chi-Square (McHugh, 2013).
5. **Pinpointing Cell Drivers:** Adjusted standardized residuals exceeding **±1.96** identify the exact categories driving statistical significance.

## 4. Worked Survey Dataset Example (N = 264) and APA 7 Crosstab Table

The illustrative graduate-researcher survey below (N = 264) examines associations between academic rank and primary statistical workflow. Missingness was 1.8% and confirmed MCAR via Little's test (χ² = 14.20, p = .41).

| Academic Stage (N = 264) | Descriptive Only n (%) | Regression & ANOVA n (%) | SEM & Advanced Models n (%) | Total n (%) |
| :--- | :---: | :---: | :---: | :---: |
| **Master's Students (n = 112)** | 48 (42.9%)* | 44 (39.3%) | 20 (17.9%)* | 112 (100%) |
| **Doctoral Candidates (n = 88)** | 19 (21.6%) | 38 (43.2%) | 31 (35.2%) | 88 (100%) |
| **Faculty Members (n = 64)** | 12 (18.8%)* | 24 (37.5%) | 28 (43.8%)* | 64 (100%) |

*Note.* Pearson χ²(4, N = 264) = 18.42, p < .001, Cramér's V = .26 (medium-to-large association). Asterisks denote cells with |adjusted standardized residual| > 1.96.

**Sample APA 7 Results Paragraph:** The association between academic stage and primary analytical approach was evaluated using Pearson's chi-square test of independence (Appelbaum et al., 2018; McHugh, 2013). Zero cells exhibited expected counts below 5, and the relationship was statistically significant with a medium-to-large effect size, χ²(4, N = 264) = 18.42, p < .001, Cramér's V = .26. Residual inspection indicated that master's students relied disproportionately on descriptive methods (z = 2.84), whereas faculty members selected SEM and advanced modeling significantly more often (z = 2.61).

To verify internal consistency of Likert composites, read our [Cronbach's alpha guide](/en/blog/cronbachs-alpha) and [validity and reliability analysis guide](/en/blog/validity-and-reliability-analysis); for educational pretest-posttest interventions, visit our [ANCOVA SPSS analysis guide](/en/blog/spss-ile-egitimde-ogrenme-duzeylerini-analiz-etme).

## 5. Frequently Asked Questions (FAQ)

### Should Likert scale surveys be analyzed with parametric or non-parametric tests?

Single ordinal survey items warrant non-parametric tests such as Mann-Whitney U or Kruskal-Wallis, whereas validated multi-item Likert composite scores meeting distributional checks support parametric t-tests, ANOVA, and regression (Norman, 2010).

### How should missing survey data below 5% be handled in SPSS?

Verify randomness first with Little's MCAR test (p > .05); below 5% MCAR missingness, EM imputation or pairwise deletion produces unbiased estimates when documented transparently.

### What if more than 20% of Chi-Square cells have expected counts under 5?

Report Fisher's Exact Test in 2×2 tables, or merge sparse categories conceptually / run the Fisher-Freeman-Halton exact test for larger contingency tables (McHugh, 2013).

### How are check-all-that-apply survey questions entered into SPSS?

Code each response option as its own 0/1 binary variable and combine them via **Analyze > Multiple Response > Define Variable Sets** so SPSS computes accurate response and case percentages.

## 6. Expert Support for Academic Survey Research

Delivering publication-grade **SPSS survey data analysis**—from clean Excel import, reverse-coded Likert composites, and Little's MCAR audits to Multiple Response tables and Chi-Square diagnostics—requires disciplined workflow control. Kutup Akademi's doctoral team provides labeled .sav files, complete .spv outputs, reproducible syntax, and journal-ready APA 7 tables.

Review our technical deliverables on the [SPSS data analysis](/en/spss-veri-analizi-yaptirma-2) page, request a clear scope via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Little, R. J. A. (1988). A test of missing completely at random for multivariate data with missing values. *Journal of the American Statistical Association*, 83(404), 1198–1202. https://doi.org/10.1080/01621459.1988.10478722
- McHugh, M. L. (2013). The chi-square test of independence. *Biochemia Medica*, 23(2), 143–149. https://doi.org/10.11613/BM.2013.018
- Norman, G. (2010). Likert scales, levels of measurement and the "laws" of statistics. *Advances in Health Sciences Education*, 15(5), 625–632. https://doi.org/10.1007/s10459-010-9222-y
- Sullivan, G. M., & Artino, A. R. (2013). Analyzing and interpreting data from Likert-type scales. *Journal of Graduate Medical Education*, 5(4), 541–542. https://doi.org/10.4300/JGME-5-4-18`,
    },
  },
  {
    slug: 'spss-ile-egitimde-ogrenme-duzeylerini-analiz-etme',
    keywords: 'ön test son test, kovaryans nedir, kovaryans analizi, ancova, ancova nedir, bağımlı örneklem t testi, yarı deneysel desen, eta kare, etki büyüklüğü, APA 7, ANCOVA SPSS analysis',
    lastModified: '2026-12-30T08:00:00.000Z',
    coverImage: 'on-test-son-test-spss-ancova-egitim-kapak-tr.webp',
    coverImageEn: 'ancova-spss-analysis-pretest-posttest-cover-en.webp',
    tr: {
      title: 'Eğitim Araştırmalarında Ön Test Son Test Analizi: Yarı Deneysel Desen ve SPSS ANCOVA',
      description: 'Ön test son test kontrol gruplu yarı deneysel desenlerde SPSS ANCOVA (kovaryans analizi), eğim homojenliği, kısmi eta kare ve APA 7 rehberi.',
      summary: '- Eğitim bilimlerinde tek gruplu ve ön test son test kontrol gruplu yarı deneysel desenler için doğru SPSS test seçimini netleştirir.\n- Tek yönlü ANCOVA (kovaryans analizi) adımlarını, regresyon eğimleri homojenliği (p > .05) kontrolünü ve düzeltilmiş ortalamaları (EM Means) gösterir.\n- Kısmi eta kare (η²p) etki büyüklüğü yorumuyla N=68 örnek eğitim senaryosu ve APA 7 raporlama tablosunu içerir.',
      coverAlt: 'Ön test son test, yarı deneysel desen, SPSS ANCOVA kovaryans analizi ve kısmi eta kare eğitim istatistiği kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Eğitim Araştırmalarında Ön Test Son Test Analizi: Yarı Deneysel Desen ve SPSS ANCOVA

Eğitim bilimlerinde **ön test son test** verilerinin [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile analizi; deney ve kontrol sınıflarının başlangıç başarı düzeylerini istatistiksel olarak eşitleyen **kovaryans analizi (ANCOVA)**, regresyon eğimlerinin homojenliği sınaması, düzeltilmiş son-test ortalamaları ve **kısmi eta kare (η²p)** etki büyüklüğü hesaplaması sürecidir. Hakemli eğitim dergileri ve lisansüstü tez jürileri, yarı deneysel sınıflarda yalnızca ham fark değil başlangıç kontrolü arar.

## 1. Ön Test Son Test Kontrol Gruplu Desenlerde Doğru Test Seçimi

Okul ortamında öğrencileri sınıflara tamamen rastgele dağıtmak çoğu zaman mümkün olmadığından eğitim tezlerinin büyük bölümü **yarı deneysel desen** ile yürütülür. Araştırma desenine göre kullanılacak temel istatistiksel testler aşağıdaki karar matrisinde özetlenmiştir:

| Eğitim Araştırma Deseni | Örneklem / Varsayım Koşulu | Önerilen SPSS Analizi | Neden Tercih Edilir? |
| :--- | :--- | :--- | :--- |
| **Tek Gruplu Ön Test–Son Test** | Fark puanları normal dağılıyor | **Bağımlı Örneklem t-Testi** | Aynı grubun uygulama öncesi–sonrası ortalama kazanımını ölçer |
| **Tek Gruplu (Küçük / Çarpık)** | n < 20 veya normal dağılmıyor | **Wilcoxon İşaretli Sıralar** | Sıralı veya çarpık başarı puanlarında parametrik olmayan güvenli çözüm |
| **Deney + Kontrol (Yarı Deneysel)** | Eğim homojenliği (p > .05) sağlanıyor | **Tek Yönlü ANCOVA** | Ön-testi kovaryant olarak sabitler, istatistiksel gücü en yüksek yöntemdir |
| **Deney + Kontrol + Kalıcılık (3+ Zaman)** | Karma desen, 3+ ölçüm dalgası | **Tekrarlı Ölçümlerde Karma ANOVA** | Grup × Zaman etkileşimini ve kalıcılık seyrini tek modelde sınar |

Araştırmacıların sık yaptığı hata, iki grubun yalnızca kazanç puanlarını (Son-Test − Ön-Test) bağımsız t-testi ile karşılaştırmaktır. Metodoloji literatürü, başlangıçtaki küçük puan dengesizliklerinin ve ortalamaya gerileme (regression to the mean) etkisinin kazanç puanı analizini yanlılaştırdığını; buna karşın ön-testin kovaryant alındığı **ANCOVA** modelinin çok daha yüksek istatistiksel güç ve tarafsızlık sunduğunu kanıtlamıştır (Vickers & Altman, 2001; Dimitrov & Rumrill, 2003).

## 2. Kovaryans Nedir? SPSS'te Tek Yönlü ANCOVA ve Eğim Homojenliği

Peki **kovaryans nedir** ve **ancova nedir**? Kovaryans, iki sürekli değişkenin birlikte değişim yönünü ifade eder; **kovaryans analizi** (Analysis of Covariance — **ANCOVA**) ise grupların son-test başarı ortalamalarını, ön-test başarı puanının doğrusal etkisinden arındırarak karşılaştıran genel doğrusal modeldir. SPSS'te yarı deneysel sınıf verisi için tek yönlü ANCOVA şu beş adımda uygulanır:

1. **Regresyon Eğimlerinin Homojenliği Ön Testi (Zorunlu):** **Analyze > General Linear Model > Univariate** penceresine SonTest'i **Dependent Variable**, Grup'u (Deney=1, Kontrol=2) **Fixed Factor(s)** ve OnTest'i **Covariate(s)** kutusuna yerleştirin. **Model > Build Terms** üzerinden **Grup**, **OnTest** ve **Grup * OnTest** etkileşimini ekleyip çalıştırın. Çıktıda **Grup * OnTest** etkileşimi anlamsız (**p > .05**) çıkarsa eğim homojenliği sağlanmıştır.
2. **Ana ANCOVA Modelini Kurma:** Etkileşim anlamsız doğrulandıktan sonra **Model** penceresini tekrar **Full factorial** ayarına döndürün.
3. **Düzeltilmiş Ortalamalar (EM Means):** **EM Means** penceresinde Grup değişkenini sağa aktarın, **Compare main effects** kutusunu işaretleyip **Bonferroni** düzeltmesini seçin.
4. **Varsayım ve Etki Büyüklüğü Seçenekleri:** **Options** penceresinden **Descriptive statistics**, **Estimates of effect size** (Partial Eta Squared) ve varyans homojenliği için **Homogeneity tests** (Levene testi) kutularını işaretleyin.
5. **Çıktı Denetimi:** Levene testinin p > .05 olduğunu doğrulayın, Tests of Between-Subjects Effects tablosundan Grup satırının F, p ve η²p değerlerini okuyun.

## 3. Kısmi Eta Kare (η²p) ve Eğitim Araştırmalarında Etki Büyüklüğü

Yalnızca p < .05 raporlamak uygulanan öğretim yönteminin sınıfta ne kadar güçlü bir öğrenme farkı yarattığını göstermez. Eğitim araştırmalarında ANCOVA için standart **etki büyüklüğü** ölçütü kısmi **eta kare** (η²p) katsayısıdır ve Richardson (2011) referans eşikleriyle yorumlanır:

- **η²p = .01:** Küçük etki (son-test varyansının %1'i öğretim müdahalesiyle açıklanır).
- **η²p = .06:** Orta etki (eğitim müdahalelerinde pratik olarak anlamlı kabul edilen eşik).
- **η²p ≥ .14:** Büyük etki (güçlü pedagojik öğrenme kazanımı).

Buna ek olarak, deneysel bir eğitim araştırmasının pratik değerini tartışırken yalnızca F istatistiğini değil, düzeltilmiş son-test ortalamaları arasındaki ham puan farkını ve %95 güven aralığını birlikte vermek hakemlerin çalışmanın sınıf içi etkisini doğrudan değerlendirmesini kolaylaştırır. Örneklem büyüklüğü küçük olduğunda yüksek kısmi eta kare değerleri geniş güven aralıkları taşıyabileceğinden, etki büyüklüğünü daima sınıf mevcudu ve ölçme aracının güvenirliğiyle birlikte yorumlayın.

## 4. Örnek Yarı Deneysel Eğitim Senaryosu (N = 68) ve APA 7 ANCOVA Tablosu

Aşağıdaki gösterim amaçlı STEM öğretim araştırması (N = 68; 34 deney, 34 kontrol öğrencisi), 8 haftalık probleme dayalı öğrenme uygulamasının 100 puanlık başarı testi üzerindeki etkisini ön-test kovaryans kontrolüyle değerlendirmektedir. Regresyon eğimleri homojenliği (F(1, 64) = 0.84, p = .36) ve Levene varyans homojenliği (p = .48) sağlanmıştır.

| Grup (N = 68) | Ön-Test Ort. (SS) | Ham Son-Test Ort. (SS) | Düzeltilmiş Son-Test Ort. (SH) | F(1, 65) | p | Kısmi η² |
| :--- | :---: | :---: | :---: | :---: | :---: | ---: |
| **Deney Grubu (n = 34)** | 54.20 (8.90) | 78.60 (7.40) | **78.22 (1.18)** | 21.84 | < .001 | .25 |
| **Kontrol Grubu (n = 34)** | 52.80 (9.10) | 65.40 (8.10) | **65.78 (1.18)** | — | — | — |

*Not.* Kovaryant (ön-test başarı puanı) = 53.50 düzeyinde sabitlenmiştir. Düzeltilmiş ortalama farkı = 12.44 puan, %95 GA [7.12, 17.76], Bonferroni p < .001.

**APA 7 Örnek Raporlama Cümlesi:** Sekiz haftalık öğretim müdahalesinin akademik başarı üzerindeki etkisi, ön-test puanlarının kovaryant olarak kontrol edildiği tek yönlü ANCOVA ile test edilmiştir (Appelbaum vd., 2018; Dimitrov & Rumrill, 2003). Regresyon eğimlerinin homojenliği (F(1, 64) = 0.84, p = .36) ve varyans eşitliği (p = .48) varsayımları karşılanmıştır. Ön-test puanları kontrol altına alındığında deney grubunun düzeltilmiş son-test ortalaması (Ort. = 78.22, SH = 1.18), kontrol grubuna (Ort. = 65.78, SH = 1.18) kıyasla istatistiksel olarak anlamlı ve büyük etki düzeyinde yüksek bulunmuştur, F(1, 65) = 21.84, p < .001, η²p = .25 (Richardson, 2011).

Başarı testinizin madde güçlüğü ve KR-20 güvenirliği için [madde güçlük indeksi ve KR-20 analizi](/blog/spss-ile-zeka-ve-yetenek-testleri-arastirmalarinda-veri-analizi-nasil-yapilir), anket veri hazırlığı için [Likert ölçeği ve SPSS veri girişi](/blog/spss-anket-verisi-analizi), motivasyon alt boyutları için [akademik motivasyon ölçeği SPSS rehberi](/blog/spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir) yazılarımızı inceleyebilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### Deney ve kontrol gruplarının ön-test puanları başlangıçta farklı çıkarsa ne yapılmalıdır?

Yarı deneysel sınıflarda başlangıç farkı sık görülür; bu durumda kazanç puanı t-testi yerine ön-testi kovaryant alan Tek Yönlü ANCOVA uygulanarak grupların başlangıç farkı matematiksel olarak eşitlenir (Vickers & Altman, 2001).

### Regresyon eğimlerinin homojenliği testi p < .05 çıkarsa ANCOVA uygulanabilir mi?

Hayır. Grup × Ön-Test etkileşiminin anlamlı çıkması, öğretim müdahalesinin düşük ve yüksek ön-bilgili öğrencilerde farklı çalıştığını gösterir; bu durumda standart ANCOVA yerine Johnson–Neyman etkileşim analizi veya düzey bazlı regresyon raporlanmalıdır.

### Sınıf mevcudu küçükse (n < 20) başarı puanları hangi testle analiz edilir?

Normal dağılım varsayımı sağlanmıyorsa grup içi değişim için Wilcoxon İşaretli Sıralar Testi, deney ve kontrol gruplarının kazanım farkı için ise Mann–Whitney U Testi ile Medyan (IQR) ve etki büyüklüğü (r) raporlanır.

### Tek Yönlü ANCOVA ile 2×2 Karma ANOVA arasındaki temel fark nedir?

ANCOVA ön-testi istatistiksel kontrol değişkeni (kovaryant) olarak kullanıp düzeltilmiş son-test ortalamalarını kıyaslar; 2×2 Karma ANOVA ise ön-test ve son-testi tekrarlı ölçüm faktörü yapıp Grup × Zaman etkileşimini inceler.

## 6. Eğitim Bilimleri Tez ve Makaleleriniz İçin Uzman SPSS Desteği

Eğitim bilimleri makaleleri, yüksek lisans ve doktora tezlerinde **ön test son test** yarı deneysel desenleri, regresyon eğimi homojenliği sınaması, SPSS ANCOVA düzeltilmiş ortalamaları ve kısmi eta kare raporlaması metodolojik hassasiyet ister. Kutup Akademi doktora düzeyindeki ekibi; temizlenmiş .sav veri dosyası, tam .spv çıktısı, syntax ve hakem standartlarında APA 7 tablolarını zamanında teslim eder.

Uçtan uca analiz kapsamımız için [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamızı ziyaret edebilir, çalışmanıza özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Dimitrov, D. M., & Rumrill, P. D. (2003). Pretest-posttest designs and measurement of change. *Work*, 20(2), 159–165. https://doi.org/10.3233/WOR-2003-00285
- Richardson, J. T. E. (2011). Eta squared and partial eta squared as measures of effect size in educational research. *Educational Research Review*, 6(2), 135–147. https://doi.org/10.1016/j.edurev.2010.12.001
- Vickers, A. J., & Altman, D. G. (2001). Statistics notes: Analysing controlled trials with baseline and follow up measurements. *BMJ*, 323(7321), 1123–1124. https://doi.org/10.1136/bmj.323.7321.1123`,
    },
    en: {
      title: 'ANCOVA SPSS Analysis for Pretest-Posttest & Quasi-Experimental Education Studies',
      description: 'Run ANCOVA SPSS analysis for pretest-posttest quasi-experimental education studies: slope homogeneity, adjusted means, partial eta squared.',
      summary: '- Clarifies test selection across single-group and pretest-posttest control-group quasi-experimental designs in education research.\n- Details one-way ANCOVA SPSS analysis steps including homogeneity of regression slopes (p > .05), Levene checks, and Bonferroni EM Means.\n- Presents Richardson (2011) partial eta squared benchmarks alongside a worked N=68 STEM classroom dataset and APA 7 table.',
      coverAlt: 'ANCOVA SPSS analysis guide cover showing pretest-posttest adjusted means, regression slope homogeneity, and partial eta squared',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# ANCOVA SPSS Analysis for Pretest-Posttest & Quasi-Experimental Education Studies

Executing a rigorous **ANCOVA SPSS analysis** in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) allows educational researchers to evaluate quasi-experimental pretest-posttest interventions while statistically controlling baseline achievement differences, verifying **homogeneity of regression slopes**, extracting **adjusted posttest means**, and reporting **partial eta squared (η²p)** under APA 7 guidelines. Peer reviewers routinely prefer baseline-adjusted ANCOVA over raw gain scores.

## 1. Choosing the Right Test for Pretest-Posttest Educational Designs

Because intact school classrooms rarely permit true random assignment, most educational evaluations use quasi-experimental designs. Match your design and sample conditions to the appropriate procedure below:

| Educational Research Design | Sample / Assumption Profile | Recommended SPSS Test | Methodological Rationale |
| :--- | :--- | :--- | :--- |
| **Single-Group Pretest–Posttest** | Normal difference scores | **Paired-Samples t-Test** | Evaluates within-group mean learning gain |
| **Single-Group (Small / Skewed)** | n < 20 or non-normal | **Wilcoxon Signed-Rank Test** | Robust non-parametric alternative for skewed scores |
| **Control-Group Quasi-Experimental** | Parallel slopes (p > .05) | **One-Way ANCOVA** | Adjusts posttest for baseline score; highest statistical power |
| **Control-Group + Retention (3+ Waves)** | Multi-wave longitudinal | **Mixed Repeated-Measures ANOVA** | Evaluates Group × Time interaction and long-term retention |

Comparing simple gain scores (Posttest − Pretest) via an independent t-test suffers from regression-to-the-mean artifacts whenever groups differ slightly at baseline. Methodological benchmarks demonstrate that one-way ANCOVA using pretest scores as a covariate yields greater power and unbiased treatment estimates (Vickers & Altman, 2001; Dimitrov & Rumrill, 2003).

## 2. Step-by-Step ANCOVA SPSS Analysis and Slope Homogeneity Testing

Follow these five steps inside IBM SPSS to verify every core assumption before interpreting group differences:

1. **Test Homogeneity of Regression Slopes (Mandatory First Step):** Navigate to **Analyze > General Linear Model > Univariate**, move Posttest to **Dependent Variable**, Group (Treatment=1, Control=2) to **Fixed Factor(s)**, and Pretest to **Covariate(s)**. Under **Model > Build Terms**, include **Group**, **Pretest**, and the interaction **Group * Pretest**. A non-significant interaction (**p > .05**) confirms parallel slopes across groups.
2. **Fit the Main ANCOVA Model:** Return to **Model** and switch back to **Full factorial** so the interaction term is dropped from the final adjusted estimate.
3. **Request Adjusted Means (EM Means):** Open **EM Means**, transfer Group to Display Means for, check **Compare main effects**, and choose **Bonferroni** adjustment.
4. **Enable Effect Size and Variance Diagnostics:** Under **Options**, check **Descriptive statistics**, **Estimates of effect size** (Partial Eta Squared), and **Homogeneity tests** (Levene's test).
5. **Inspect Core Output Tables:** Verify Levene's test (p > .05), then extract the Group row F-ratio, exact p-value, and η²p from Tests of Between-Subjects Effects alongside adjusted means from Estimated Marginal Means.

## 3. Interpreting Partial Eta Squared (η²p) in Educational Research

Statistical significance alone does not convey instructional impact. Under Richardson's (2011) guidelines for educational research, interpret partial eta squared (η²p) as the proportion of unexplained posttest variance accounted for by the intervention:

- **η²p = .01:** Small practical learning effect.
- **η²p = .06:** Medium effect—commonly regarded as educationally meaningful in classroom trials.
- **η²p ≥ .14:** Large instructional effect indicating substantial achievement gain.

## 4. Worked Quasi-Experimental Classroom Dataset (N = 68) and APA 7 Table

The illustrative STEM classroom study below (N = 68; 34 experimental, 34 control students) evaluates an 8-week problem-based curriculum on a 100-point achievement test. Homogeneity of regression slopes (F(1, 64) = 0.84, p = .36) and Levene's variance equality (p = .48) were satisfied.

| Classroom Group (N = 68) | Pretest M (SD) | Raw Posttest M (SD) | Adjusted Posttest M (SE) | F(1, 65) | p | Partial η² |
| :--- | :---: | :---: | :---: | :---: | :---: | ---: |
| **Experimental (n = 34)** | 54.20 (8.90) | 78.60 (7.40) | **78.22 (1.18)** | 21.84 | < .001 | .25 |
| **Control (n = 34)** | 52.80 (9.10) | 65.40 (8.10) | **65.78 (1.18)** | — | — | — |

*Note.* Covariate (pretest achievement score) evaluated at M = 53.50. Adjusted mean difference = 12.44 points, 95% CI [7.12, 17.76], Bonferroni p < .001.

**Sample APA 7 Results Paragraph:** The instructional effect on posttest achievement was evaluated using a one-way ANCOVA controlling for baseline pretest scores (Appelbaum et al., 2018; Dimitrov & Rumrill, 2003). Both homogeneity of regression slopes (F(1, 64) = 0.84, p = .36) and Levene's test of variance equality (p = .48) were met. After adjusting for pretest scores, students in the experimental group achieved significantly higher posttest scores (Adjusted M = 78.22, SE = 1.18) than control students (Adjusted M = 65.78, SE = 1.18), with a large effect size, F(1, 65) = 21.84, p < .001, η²p = .25 (Richardson, 2011).

For achievement test item difficulty and KR-20 reliability, review our [item analysis SPSS guide](/en/blog/spss-ile-zeka-ve-yetenek-testleri-arastirmalarinda-veri-analizi-nasil-yapilir); for questionnaire preparation, see our [SPSS survey data analysis guide](/en/blog/spss-anket-verisi-analizi); for student motivation subscales, read our [academic motivation scale SPSS guide](/en/blog/spss-ile-psikolojik-motivasyon-testi-veri-analizi-nasil-yapilir).

## 5. Frequently Asked Questions (FAQ)

### What if experimental and control groups differ slightly on the pretest?

Baseline imbalance is common in quasi-experimental classrooms; entering the pretest as a covariate in one-way ANCOVA adjusts posttest means mathematically and delivers higher statistical power than gain-score t-tests (Vickers & Altman, 2001).

### Can I still run ANCOVA if homogeneity of regression slopes is violated (p < .05)?

No. A significant Group × Pretest interaction means the treatment effect depends on students' prior achievement level; report a Johnson–Neyman moderated regression instead of standard ANCOVA.

### Which test fits small classrooms (n < 20) with non-normal achievement scores?

Use the Wilcoxon Signed-Rank Test for within-group pre–post change and the Mann–Whitney U Test on change scores between groups, reporting Medians (IQR) and effect size r.

### How does one-way ANCOVA differ from a 2×2 Mixed ANOVA?

One-way ANCOVA treats pretest as a covariate to compare baseline-adjusted posttest means, whereas 2×2 Mixed ANOVA treats pretest and posttest as repeated measures to test the Group × Time interaction.

## 6. Expert Support for Educational Research and Dissertations

Delivering a publication-ready **ANCOVA SPSS analysis**—from slope homogeneity verification and Bonferroni adjusted means to partial eta squared and APA 7 classroom tables—demands careful statistical oversight. Kutup Akademi's doctoral team provides cleaned .sav files, complete .spv outputs, reproducible syntax, and journal-ready Word tables.

Explore full deliverables on our [SPSS analysis service](/en/spss-analizi-yaptirma) page, submit your research scope via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Dimitrov, D. M., & Rumrill, P. D. (2003). Pretest-posttest designs and measurement of change. *Work*, 20(2), 159–165. https://doi.org/10.3233/WOR-2003-00285
- Richardson, J. T. E. (2011). Eta squared and partial eta squared as measures of effect size in educational research. *Educational Research Review*, 6(2), 135–147. https://doi.org/10.1016/j.edurev.2010.12.001
- Vickers, A. J., & Altman, D. G. (2001). Statistics notes: Analysing controlled trials with baseline and follow up measurements. *BMJ*, 323(7321), 1123–1124. https://doi.org/10.1136/bmj.323.7321.1123`,
    },
  },
  {
    slug: 'tuketici-arastirmalari-icin-spss-analizi',
    keywords: 'çoklu regresyon analizi, regresyon analizi nedir, çoklu doğrusal regresyon, servqual nedir, servqual ölçeği, hizmet kalitesi ölçeği, müşteri memnuniyeti analizi, tüketici araştırmaları, VIF, APA 7, multiple regression SPSS analysis',
    lastModified: '2026-12-30T11:25:00.000Z',
    coverImage: 'coklu-regresyon-servqual-ipa-tuketici-spss-kapak-tr.webp',
    coverImageEn: 'multiple-regression-spss-servqual-ipa-cover-en.webp',
    tr: {
      title: 'Tüketici Araştırmalarında Çoklu Regresyon Analizi, SERVQUAL Ölçeği ve IPA Rehberi',
      description: 'Çoklu regresyon analizi (VIF, Durbin-Watson, R²), SERVQUAL hizmet kalitesi ölçeği, Önem-Performans (IPA) matrisi ve tüketici SPSS rehberi.',
      summary: '- Tüketici araştırmaları ve hizmet pazarlamasında SERVQUAL (5 boyut, 22 madde) ile SERVPERF puanlama ayrımını netleştirir.\n- SPSS çoklu regresyon analizi adımlarını, VIF (< 5), Tolerance (> .20) ve Durbin-Watson (1.5–2.5) varsayım denetimleriyle açıklar.\n- Önem-Performans Analizi (IPA) 4 kadran matrisini ve N=312 tüketici memnuniyeti APA 7 regresyon tablosunu sunar.',
      coverAlt: 'Çoklu regresyon analizi, SERVQUAL 5 boyut, VIF, Durbin-Watson ve Önem-Performans (IPA) tüketici SPSS kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Tüketici Araştırmalarında Çoklu Regresyon Analizi, SERVQUAL Ölçeği ve IPA Rehberi

Pazarlama ve tüketici araştırmalarında **çoklu regresyon analizi**, hizmet kalitesi alt boyutlarının müşteri memnuniyeti ve marka sadakati üzerindeki eşzamanlı etkisini [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile modelleme, **VIF** ve **Durbin-Watson** varsayımlarını denetleme ve bulguları **SERVQUAL** ile Önem–Performans Analizi (**IPA**) çerçevesinde APA 7 biçiminde raporlama sürecidir. İşletme ve turizm dergilerinde yüksek açıklanan varyans kadar varsayım şeffaflığı da aranır.

## 1. SERVQUAL Nedir? Hizmet Kalitesi Ölçeği (5 Boyut) ve SERVPERF Farkı

Hizmet pazarlaması, turizm, sağlık yönetimi ve bankacılık alanındaki **tüketici araştırmaları** çalışmalarında en yaygın kullanılan araç **servqual ölçeği** modelidir (Parasuraman vd., 1988). Peki **servqual nedir**? Katılımcının hizmetten beklentisi (B) ile algıladığı performans (A) arasındaki boşluk skorunu (A − B) beş temel boyut altında 22 maddeyle ölçen çok boyutlu **hizmet kalitesi ölçeği** yapısıdır.

| Hizmet Kalitesi Boyutu | Madde Sayısı | Ölçülen Tüketici Algısı | Analizde Dikkat Edilecek Nokta |
| :--- | :---: | :--- | :--- |
| **Fiziksel Özellikler (Tangibles)** | 4 | Ekipman, mekân, dijital arayüz ve personel görünümü | Sektöre göre dijital UX maddeleriyle uyarlanabilir |
| **Güvenilirlik (Reliability)** | 5 | Söz verilen hizmetin ilk seferde ve hatasız sunulması | Regresyon modellerinde çoğu zaman en güçlü β yordayıcısıdır |
| **Heveslilik (Responsiveness)** | 4 | Hızlı geri dönüş ve müşteriye yardım istekliliği | Bekleme süresi yüksek sektörlerde kritik ayrıştırıcıdır |
| **Güven / Yeterlilik (Assurance)** | 4 | Personel bilgisi, nezaket ve işlem güvenliği | Finans, sağlık ve e-ticaret çalışmalarında belirleyicidir |
| **Empati (Empathy)** | 5 | Bireyselleştirilmiş ilgi ve çalışma saatleri esnekliği | Sadakat ve yeniden satın alma niyetiyle güçlü ilişkilidir |

Bununla birlikte Cronin ve Taylor (1992), aynı katılımcıya hem 22 beklenti hem 22 algı maddesi (toplam 44 soru) sormanın yanıt yorgunluğu yarattığını ve yalnızca algılanan performansı ölçen **SERVPERF** yaklaşımının **müşteri memnuniyeti analizi** modellerinde daha yüksek açıklanan varyans (R²) ürettiğini göstermiştir. Tez ve makalelerde yalnızca performans skoru (SERVPERF) kullanıldığında bu tercih yöntem bölümünde açıkça gerekçelendirilmelidir.

## 2. Regresyon Analizi Nedir? SPSS Çoklu Regresyon Analizi ve Varsayım Denetimi

Peki **regresyon analizi nedir** ve **çoklu doğrusal regresyon** SPSS'te nasıl kurulur? Regresyon analizi, bir sürekli bağımlı değişkenin (ör. müşteri sadakati) bir veya birden fazla bağımsız değişken (ör. 5 SERVQUAL boyutu) tarafından ne ölçüde yordandığını ölçer. SPSS'te standart doğrusal model şu beş adımda yürütülür:

1. **Model Kurulumu:** **Analyze > Regression > Linear** penceresinde bağımlı değişkeni (Sadakat) **Dependent**, beş SERVQUAL boyut ortalamasını **Independent(s)** kutusuna aktarın (Method = **Enter**).
2. **Çoklu Doğrusallık ve Otokorelasyon:** **Statistics** penceresinden **Estimates**, **Confidence intervals (%95)**, **Model fit**, **Collinearity diagnostics** (VIF ve Tolerance) ve **Durbin-Watson** seçeneklerini işaretleyin.
3. **Artık ve Uç Değer Kontrolleri:** **Plots** altından Y eksenine *ZRESID*, X eksenine *ZPRED* koyup **Normal probability plot** kutusunu açın; **Save** altından **Cook's Distance** kaydedin (Cook's D < 1.00 olmalıdır).
4. **VIF ve Tolerance Eşiği (O'Brien, 2007):** Yordayıcılar arasında yüksek korelasyon (multicollinearity) katsayıları kararsızlaştırır. Güvenli akademik eşikler **VIF < 5** (sıkı kriterde < 3) ve **Tolerance > .20** düzeyidir; O'Brien (2007), yalnızca mekanik eşiklere bakmak yerine kuramsal örtüşmenin de incelenmesini önerir.
5. **Durbin-Watson Bağımsızlık Kuralı:** Hata terimlerinin bağımsızlığı için Durbin-Watson istatistiği **1.50 – 2.50** aralığında (ideali 2.00'a yakın) olmalıdır.

## 3. Önem–Performans Analizi (IPA) Matrisi: 4 Stratejik Kadran

Regresyon katsayılarını yöneticiler ve dergi okuyucuları için eyleme dönüştüren en etkili tamamlayıcı araç Martilla ve James (1977) tarafından geliştirilen **Önem–Performans Analizi (IPA)** matrisidir. Her boyutun ortalama performans puanı (X ekseni) ile tüketici önem düzeyi veya standardize β ağırlığı (Y ekseni) kesiştirilerek dört kadran elde edilir:

- **Öncelikli İyileştir (Kadran I — Yüksek Önem, Düşük Performans):** Tüketici için kritik olduğu hâlde performansı geride kalan alanlar; acil yatırım önceliğidir.
- **İyi İşi Sürdür (Kadran II — Yüksek Önem, Yüksek Performans):** Rekabet üstünlüğü sağlayan çekirdek güçlü yönlerdir.
- **Düşük Öncelik (Kadran III — Düşük Önem, Düşük Performans):** Sınırlı etki yaratır; ek bütçe ayrılması gerekmez.
- **Aşırı Kaynak (Kadran IV — Düşük Önem, Yüksek Performans):** Kaynakların Kadran I'e kaydırılabileceği alanlardır.

## 4. Örnek Tüketici Memnuniyeti Araştırması (N = 312) ve APA 7 Tablosu

Aşağıdaki gösterim amaçlı hizmet sektörü çalışması (N = 312 müşteri), beş SERVQUAL boyutunun müşteri sadakati üzerindeki etkisini **çoklu regresyon analizi** ile test etmektedir. Tüm varsayımlar sağlanmıştır (Durbin-Watson = 1.94, maksimum VIF = 2.08, Cook's D ≤ 0.09).

| Yordayıcı Değişken (N = 312) | B | SH | Standardize β | t | p | Tolerance | VIF |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | ---: |
| **(Sabit / Intercept)** | 0.48 | 0.19 | — | 2.53 | .012 | — | — |
| **Güvenilirlik** | 0.36 | 0.05 | **.34** | 7.20 | < .001 | .54 | 1.85 |
| **Empati** | 0.25 | 0.05 | **.26** | 5.42 | < .001 | .59 | 1.69 |
| **Heveslilik** | 0.21 | 0.05 | **.21** | 4.38 | < .001 | .48 | 2.08 |
| **Güven / Yeterlilik** | 0.18 | 0.05 | **.18** | 3.74 | < .001 | .61 | 1.64 |
| **Fiziksel Özellikler** | 0.07 | 0.04 | .07 | 1.62 | .106 | .72 | 1.39 |

*Not.* Model özeti: R = .76, R² = .58, Düzeltilmiş R² = .57, F(5, 306) = 84.52, p < .001, Durbin-Watson = 1.94.

**APA 7 Örnek Raporlama Cümlesi:** Beş SERVQUAL hizmet kalitesi boyutunun müşteri sadakatini yordama gücü standart çoklu doğrusal regresyon ile sınanmıştır (Appelbaum vd., 2018). Çoklu doğrusallık (VIF = 1.39–2.08; O'Brien, 2007) ve artık bağımsızlığı (Durbin-Watson = 1.94) varsayımları karşılanmıştır. Model istatistiksel olarak anlamlıdır ve müşteri sadakatindeki toplam varyansın %58'ini açıklamaktadır, R² = .58, Düzeltilmiş R² = .57, F(5, 306) = 84.52, p < .001. Güvenilirlik (β = .34, p < .001) en güçlü yordayıcı olurken, onu Empati (β = .26), Heveslilik (β = .21) ve Güven (β = .18) izlemiş; Fiziksel Özellikler anlamlı katkı sağlamamıştır (β = .07, p = .106).

Müşteri gruplarını segmentlere ayırmak için [kümeleme analizi (K-Means ve Ward) SPSS rehberi](/blog/piyasa-arastirmasi-icin-spss-analizi), Likert anket veri hazırlığı için [Likert ölçeği ve SPSS veri girişi](/blog/spss-anket-verisi-analizi), gizil değişkenli çok aşamalı modeller için [doğrulayıcı faktör analizi (DFA)](/blog/dogrulayici-faktor-analizi) rehberlerimize göz atabilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### Tüketici araştırmalarında SERVQUAL mı yoksa SERVPERF mi tercih edilmelidir?

Hizmetteki beklenti–algı boşluğunu (gap) özel olarak tanılamak istiyorsanız SERVQUAL uygundur; ancak anket uzunluğunu yarıya indirmek ve daha yüksek açıklanan varyans elde etmek için hakemli pazarlama dergilerinde SERVPERF sıklıkla tercih edilir (Cronin & Taylor, 1992).

### Çoklu regresyonda VIF değeri 5 veya 10'u aşarsa ne yapılmalıdır?

Yüksek VIF, iki yordayıcı boyutun neredeyse aynı yapıyı ölçtüğünü gösterir; korelasyon matrisinden yüksek örtüşen boyutlar belirlenir, kuramsal olarak tek faktörde birleştirilir, bileşik skor oluşturulur veya Ridge/PLS regresyon gibi alternatiflere geçilir.

### Standardize Beta (β) ile standardize edilmemiş B katsayısı arasındaki fark nedir?

B katsayısı bağımsız değişkendeki 1 birimlik artışın bağımlı değişkende kaç birim değişim yarattığını gösterir; standardize β ise tüm değişkenleri aynı ölçeğe (Z-skoru) çekerek hangi boyutun en güçlü yordayıcı olduğunu doğrudan kıyaslamanızı sağlar.

### Müşteri memnuniyeti çalışmasında regresyon mu yoksa Yapısal Eşitlik Modellemesi (YEM) mi seçilmelidir?

Tek bir bağımlı değişkeniniz varsa ve ölçek toplam puanlarıyla çalışıyorsanız çoklu regresyon yeterlidir; ancak gizil değişkenler, ölçüm hatası kontrolü ve aynı anda birden fazla aracılık yolu test ediliyorsa [Yapısal Eşitlik Modellemesi (YEM)](/yapisal-esitlik-modellemesi-analizi) kullanılmalıdır.

## 6. Pazarlama ve Tüketici Araştırmalarınız İçin Uzman SPSS Desteği

İşletme, pazarlama ve turizm makaleleri ile lisansüstü tezlerde **çoklu regresyon analizi**, SERVQUAL/SERVPERF boyut puanlaması, VIF–Durbin-Watson varsayım testleri ve IPA strateji matrisi titiz ekonometrik özen gerektirir. Kutup Akademi doktora düzeyindeki ekibi; temizlenmiş .sav veri dosyası, tam .spv çıktısı, syntax ve hakem standartlarında APA 7 tablolarını zamanında teslim eder.

Çalışmanıza özel kapsam ve net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Cronin, J. J., Jr., & Taylor, S. A. (1992). Measuring service quality: A reexamination and extension. *Journal of Marketing*, 56(3), 55–68. https://doi.org/10.1177/002224299205600304
- Martilla, J. A., & James, J. C. (1977). Importance-performance analysis. *Journal of Marketing*, 41(1), 77–79. https://doi.org/10.1177/002224297704100112
- O'Brien, R. M. (2007). A caution regarding rules of thumb for variance inflation factors. *Quality & Quantity*, 41(5), 673–690. https://doi.org/10.1007/s11135-006-9018-6
- Parasuraman, A., Zeithaml, V. A., & Berry, L. L. (1988). SERVQUAL: A multiple-item scale for measuring consumer perceptions of service quality. *Journal of Retailing*, 64(1), 12–40.`,
    },
    en: {
      title: 'Multiple Regression SPSS Analysis in Consumer Research: SERVQUAL & IPA Guide',
      description: 'Master multiple regression SPSS analysis for consumer research: SERVQUAL & SERVPERF scoring, VIF & Durbin-Watson checks, IPA, and APA 7.',
      summary: '- Clarifies SERVQUAL (5 dimensions, 22 items) gap scoring versus performance-only SERVPERF in marketing and service quality studies.\n- Walks through multiple regression SPSS analysis including VIF (< 5), Tolerance (> .20), Durbin-Watson (1.5–2.5), and Cook Distance diagnostics.\n- Combines Importance-Performance Analysis (IPA) quadrants with a worked N=312 consumer loyalty APA 7 regression table.',
      coverAlt: 'Multiple regression SPSS analysis cover showing SERVQUAL five dimensions, VIF multicollinearity check, IPA matrix, and APA 7 table',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Multiple Regression SPSS Analysis in Consumer Research: SERVQUAL & IPA Guide

Conducting a **multiple regression SPSS analysis** in marketing and service-management research enables scholars to quantify how multiple service-quality dimensions predict customer satisfaction and loyalty in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics), verify **VIF** and **Durbin-Watson** assumptions, and translate coefficients into **SERVQUAL** and Importance-Performance Analysis (**IPA**) recommendations under APA 7 standards. Rigorous assumption checks protect publication credibility.

## 1. SERVQUAL Five Dimensions vs. Performance-Only SERVPERF

Across hospitality, retail, banking, and healthcare consumer studies, the five-dimension, 22-item **SERVQUAL** instrument remains a foundational benchmark (Parasuraman et al., 1988). Traditional SERVQUAL computes Perceptions minus Expectations (P − E) gap scores across five dimensions:

| Service Quality Dimension | Items | Consumer Perception Captured | Modeling Consideration |
| :--- | :---: | :--- | :--- |
| **Tangibles** | 4 | Physical facilities, digital interfaces, equipment, appearance | Adaptable to omnichannel and mobile UX contexts |
| **Reliability** | 5 | Accurate, dependable delivery of promised service on time | Frequently emerges as the strongest β predictor of loyalty |
| **Responsiveness** | 4 | Prompt service speed and staff willingness to assist | Critical differentiator in high-wait service environments |
| **Assurance** | 4 | Staff competence, courtesy, and transaction security | Central in finance, healthcare, and e-commerce research |
| **Empathy** | 5 | Individualized attention and convenient service access | Strongly linked to affective commitment and repeat purchase |

However, Cronin and Taylor (1992) demonstrated that administering 44 paired expectation and perception items increases respondent fatigue, whereas performance-only **SERVPERF** scales regularly achieve superior psychometric reliability and higher explained variance (R²) in satisfaction models. Always state explicitly in your Methods section whether gap scores or SERVPERF performance composites were entered into the model.

## 2. Step-by-Step Multiple Regression SPSS Analysis and Assumption Diagnostics

Follow these five diagnostic steps inside IBM SPSS before interpreting standardized predictor weights:

1. **Model Specification:** Navigate to **Analyze > Regression > Linear**, assign the continuous outcome (Customer_Loyalty) to **Dependent**, and enter the five SERVQUAL composite means into **Independent(s)** using Method = **Enter**.
2. **Multicollinearity and Independence Checks:** Open **Statistics** and enable **Estimates**, **95% Confidence intervals**, **Model fit**, **Collinearity diagnostics** (Tolerance and VIF), and **Durbin-Watson**.
3. **Residual and Influence Plots:** Under **Plots**, plot *ZRESID* (Y) against *ZPRED* (X) and enable the **Normal probability plot**; under **Save**, export **Cook's Distance** to verify no single case unduly distorts slopes (Cook's D < 1.00).
4. **Evaluating VIF and Tolerance (O'Brien, 2007):** Multicollinearity inflates standard errors and destabilizes β weights. Standard benchmarks look for **VIF < 5** (strictly < 3) and **Tolerance > .20**, though O'Brien (2007) reminds researchers to inspect theoretical overlap alongside numerical cutoffs rather than applying rules mechanically.
5. **Autocorrelation Check:** Confirm that **Durbin-Watson** falls between **1.50 and 2.50** (ideally near 2.00) to support independent residuals across respondents.

Before interpreting statistical significance, always verify that your sample size supports stable parameter estimation across all predictors and avoid mechanical stepwise variable selection unless explicitly justified for exploratory screening. Reporting exact SPSS syntax, confidence intervals for unstandardized slopes, and visual residual plots ensures transparent reproducibility across marketing journal peer review rounds.

## 3. Importance-Performance Analysis (IPA): Four Strategic Quadrants

To connect statistical beta weights directly to managerial prioritization, pair your regression table with **Importance-Performance Analysis (IPA)** (Martilla & James, 1977), plotting attribute performance (X-axis) against stated or regression-derived importance (Y-axis):

- **Concentrate Here (Quadrant I — High Importance, Low Performance):** Urgent improvement priorities driving customer defection.
- **Keep Up the Good Work (Quadrant II — High Importance, High Performance):** Core competitive advantages to protect and reinforce.
- **Low Priority (Quadrant III — Low Importance, Low Performance):** Limited strategic return; maintain baseline standards only.
- **Possible Overkill (Quadrant IV — Low Importance, High Performance):** Excess investment that can be reallocated toward Quadrant I deficits.

## 4. Worked Consumer Loyalty Study (N = 312) and APA 7 Regression Table

The illustrative service-sector dataset below (N = 312 customers) models customer loyalty from the five SERVQUAL dimensions. All core assumptions were satisfied (Durbin-Watson = 1.94, maximum VIF = 2.08, maximum Cook's D = 0.09).

| Predictor Variable (N = 312) | B | SE | Standardized β | t | p | Tolerance | VIF |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | ---: |
| **(Constant)** | 0.48 | 0.19 | — | 2.53 | .012 | — | — |
| **Reliability** | 0.36 | 0.05 | **.34** | 7.20 | < .001 | .54 | 1.85 |
| **Empathy** | 0.25 | 0.05 | **.26** | 5.42 | < .001 | .59 | 1.69 |
| **Responsiveness** | 0.21 | 0.05 | **.21** | 4.38 | < .001 | .48 | 2.08 |
| **Assurance** | 0.18 | 0.05 | **.18** | 3.74 | < .001 | .61 | 1.64 |
| **Tangibles** | 0.07 | 0.04 | .07 | 1.62 | .106 | .72 | 1.39 |

*Note.* Model summary: R = .76, R² = .58, Adjusted R² = .57, F(5, 306) = 84.52, p < .001, Durbin-Watson = 1.94.

**Sample APA 7 Results Paragraph:** A standard simultaneous regression evaluated how well the five SERVQUAL dimensions predicted customer loyalty (Appelbaum et al., 2018). Collinearity diagnostics (VIF = 1.39–2.08; O'Brien, 2007) and residual independence (Durbin-Watson = 1.94) confirmed model adequacy. Overall, the predictors explained 58% of variance in loyalty, R² = .58, Adjusted R² = .57, F(5, 306) = 84.52, p < .001. Reliability (β = .34, p < .001) emerged as the strongest determinant, followed by Empathy (β = .26), Responsiveness (β = .21), and Assurance (β = .18), whereas Tangibles did not reach statistical significance (β = .07, p = .106).

To segment customers into distinct profiles, read our [cluster analysis SPSS guide](/en/blog/piyasa-arastirmasi-icin-spss-analizi); for survey codebook preparation, see [SPSS survey data analysis](/en/blog/spss-anket-verisi-analizi); for latent measurement validation, review [confirmatory factor analysis (CFA)](/en/blog/confirmatory-factor-analysis).

## 5. Frequently Asked Questions (FAQ)

### Should marketing theses use SERVQUAL gap scores or SERVPERF?

Use SERVQUAL when diagnosing explicit expectation-minus-perception gaps is your primary research goal; otherwise, SERVPERF cuts questionnaire length in half and consistently exhibits stronger predictive validity (Cronin & Taylor, 1992).

### What if VIF exceeds 5 or 10 in my consumer regression model?

Severe multicollinearity indicates redundant predictors; inspect bivariate correlations, consolidate overlapping constructs theoretically, or consider PLS/Ridge estimation while reporting the rationale transparently (O'Brien, 2007).

### What is the difference between unstandardized B and standardized β?

Unstandardized B represents raw-unit outcome change per one-unit predictor shift, whereas standardized β converts all predictors to Z-scores so you can rank relative predictor strength directly across differently scaled variables.

### When should I choose Structural Equation Modeling (SEM) over regression?

Standard linear regression suffices for a single composite outcome without latent measurement error; when testing simultaneous mediation paths, latent constructs, and global fit indices, transition to [Structural Equation Modeling (SEM)](/en/yapisal-esitlik-modellemesi-analizi).

## 6. Expert Support for Consumer and Marketing Research

Delivering publication-grade **multiple regression SPSS analysis**—from SERVQUAL/SERVPERF scoring and multicollinearity audits to IPA strategy matrices and APA 7 tables—requires specialized econometric accuracy. Kutup Akademi's doctoral team provides cleaned .sav datasets, complete .spv outputs, reproducible syntax, and journal-ready Word tables.

Request a clear scope and timeline via our [price quote form](/en/fiyat-talebi), or message our research specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Cronin, J. J., Jr., & Taylor, S. A. (1992). Measuring service quality: A reexamination and extension. *Journal of Marketing*, 56(3), 55–68. https://doi.org/10.1177/002224299205600304
- Martilla, J. A., & James, J. C. (1977). Importance-performance analysis. *Journal of Marketing*, 41(1), 77–79. https://doi.org/10.1177/002224297704100112
- O'Brien, R. M. (2007). A caution regarding rules of thumb for variance inflation factors. *Quality & Quantity*, 41(5), 673–690. https://doi.org/10.1007/s11135-006-9018-6
- Parasuraman, A., Zeithaml, V. A., & Berry, L. L. (1988). SERVQUAL: A multiple-item scale for measuring consumer perceptions of service quality. *Journal of Retailing*, 64(1), 12–40.`,
    },
  },
  {
    slug: 'piyasa-arastirmasi-icin-spss-analizi',
    keywords: 'kümeleme analizi, kümeleme analizi nedir, k means nedir, k means algoritması, hiyerarşik kümeleme, dendrogram nedir, müşteri segmentasyonu, piyasa araştırması, diskriminant analizi, APA 7, cluster analysis SPSS',
    lastModified: '2026-12-30T11:25:00.000Z',
    coverImage: 'kumeleme-analizi-ward-kmeans-piyasa-spss-kapak-tr.webp',
    coverImageEn: 'cluster-analysis-spss-ward-kmeans-market-cover-en.webp',
    tr: {
      title: 'Piyasa Araştırması ve Müşteri Segmentasyonunda SPSS Kümeleme Analizi (Ward & K-Means)',
      description: 'Piyasa araştırması ve müşteri segmentasyonunda SPSS kümeleme analizi: Z-skoru, Ward hiyerarşik dendrogram, K-Means, diskriminant ve APA 7.',
      summary: '- Piyasa araştırması ve müşteri segmentasyonunda Z-skoru standartlaştırma ile iki aşamalı (Ward Hiyerarşik + K-Means) kümeleme analizini açıklar.\n- SPSS dendrogram okuma, Agglomeration Schedule sıçrama noktası, K-Means küme merkezleri ve ANOVA ayrışmasını adım adım gösterir.\n- Diskriminant analizi ile çapraz doğrulama (%92,4 isabet) ve N=280 örnek 3 segmentli APA 7 profil tablosunu sunar.',
      coverAlt: 'Kümeleme analizi, Ward hiyerarşik dendrogram, K-Means müşteri segmentasyonu ve diskriminant doğrulama SPSS kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Piyasa Araştırması ve Müşteri Segmentasyonunda SPSS Kümeleme Analizi (Ward & K-Means)

Piyasa araştırması ve **müşteri segmentasyonu** çalışmalarında **kümeleme analizi**, benzer satın alma davranışına veya tutuma sahip tüketicileri [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile kendi içinde homojen, birbirinden ayrışmış hedef gruplara ayırma; önce **Ward hiyerarşik dendrogram** ile optimal küme sayısını belirleyip ardından **K-Means** ve **diskriminant analizi** ile segmentleri doğrulama sürecidir. Hakemli pazarlama dergilerinde iki aşamalı doğrulama temel kalite ölçütüdür.

## 1. Kümeleme Analizi Nedir? İki Aşamalı Strateji ve Z-Skoru Zorunluluğu

Peki **kümeleme analizi nedir** ve neden doğrudan K-Means ile başlamak risklidir? Kümeleme, önceden etiketlenmemiş gözlemleri çok boyutlu benzerliklerine göre doğal segmentlere ayıran denetimsiz çok değişkenli tekniktir. Punj ve Stewart (1983) ile Ketchen ve Shook (1996), akademik **piyasa araştırması** çalışmalarında tek bir algoritma yerine **iki aşamalı strateji** önerir:

1. **Zorunlu Z-Skoru Standartlaştırma:** Segmentasyonda hem gelir (ör. 25.000–120.000 TL) hem de 1–5 Likert tutum puanı aynı modele girerse, yüksek varyanslı gelir değişkeni uzaklık hesabını tek başına domine eder. **Analyze > Descriptive Statistics > Descriptives** penceresinde **Save standardized values as variables** işaretlenerek tüm değişkenler Z-skoruna (Ort. = 0, SS = 1) çevrilir.
2. **Aşama 1 (Hiyerarşik Ward):** Küme sayısını (k) önceden tahmin etmek yerine veri yapısından doğal küme sayısını ve başlangıç merkezlerini keşfetmek için uygulanır.
3. **Aşama 2 (K-Means + Diskriminant):** Belirlenen k sayısıyla iteratif K-Means çalıştırılarak küme üyelikleri optimize edilir, ardından diskriminant analiziyle sınıflandırma tutarlılığı test edilir.

| SPSS Kümeleme Yöntemi | Uygun Veri Tipi | Örneklem Boyutu | En Güçlü Kullanım Amacı |
| :--- | :--- | :---: | :--- |
| **Hiyerarşik (Ward Yöntemi)** | Sürekli / Z-skorlu | n ≤ 400 | Optimal küme sayısını (k) ve **dendrogram** yapısını keşfetmek |
| **K-Means Kümeleme** | Sürekli / Z-skorlu | n ≥ 200 (büyük) | Bilinen k sayısıyla segment merkezlerini ve profillerini netleştirmek |
| **İki Aşamalı (TwoStep Cluster)** | Sürekli + Kategorik karma | Her boyut | Demografik (cinsiyet/şehir) ve davranışsal veriyi birlikte segmentlemek |

## 2. Hiyerarşik Kümeleme ve Dendrogram Nedir? SPSS Ward Adımları

İlk aşamada uygulanan **hiyerarşik kümeleme**, her tüketiciyi başlangıçta ayrı bir küme sayıp en yakın çiftleri adım adım birleştirir. Ward (1963) yöntemi her birleştirme adımında küme içi hata kareleri toplamındaki artışı en aza indirdiği için dengeli pazarlama segmentleri üretir. Peki **dendrogram nedir**? Gözlemlerin hangi uzaklık düzeyinde birleştiğini gösteren ağaç diyagramıdır:

1. **Analyze > Classify > Hierarchical Cluster** penceresine tüm Z-skorlu segmentasyon değişkenlerini aktarın.
2. **Method** altından Cluster Method = **Ward's method**, Measure = **Squared Euclidean distance** seçin.
3. **Plots** penceresinden **Dendrogram**, **Statistics** altından **Agglomeration schedule** kutusunu işaretleyin.
4. **Optimal Küme Sayısı (k) Kararı:** Agglomeration Schedule tablosunun en alt satırlarından yukarıya doğru Coefficients sütunundaki ani sıçrama noktası ile dendrogramdaki en geniş yatay kesim aralığı optimal küme sayısını (ör. k = 3) verir.

## 3. K-Means Nedir? SPSS K-Means Algoritması ve Diskriminant Doğrulaması

Peki **k means nedir** ve **k means algoritması** nasıl çalışır? K-Means, araştırmacının belirlediği k adet küme merkezi etrafında her gözlemi en yakın Öklid merkezine atayıp merkezleri yakınsama sağlanana kadar güncelleyen hızlı bölümleme algoritmasıdır:

1. **Analyze > Classify > K-Means Cluster** penceresine Z-skorlu değişkenleri ekleyin, **Number of Clusters** kutusuna Ward aşamasında saptanan sayıyı (ör. 3) girin ve **Iterate** altından maksimum iterasyonu 50 yapın.
2. **Options** altından **ANOVA table** (hangi değişkenin kümeleri en güçlü ayırdığını görmek için) ve **Save** altından **Cluster membership** (QCL_1) seçeneğini işaretleyin.
3. **Diskriminant Analizi ile Geçerlik Testi:** Oluşan QCL_1 küme değişkenini **Analyze > Classify > Discriminant** penceresinde Grouping Variable (1–3), segmentasyon değişkenlerini Independents yapın; **Classify > Leave-one-out classification** seçeneğiyle çapraz doğrulamalı isabet oranını denetleyin. %85–%90 üzeri doğru sınıflandırma, segment yapısının yüksek kararlılığını kanıtlar.

Veri setinizde gelir veya harcama tutarı gibi sürekli değişkenlerin yanında şehir, cinsiyet ya da üyelik türü gibi kategorik değişkenler de bulunuyorsa, standart K-Means yerine **Analyze > Classify > TwoStep Cluster** menüsünü kullanın. TwoStep yaklaşımı, Schwarz Bayesyen Kriteri (BIC) ile optimal segment sayısını otomatik önerir ve **Silhouette** uyum ölçütünü (> 0.50 iyi ayrışma) grafiksel olarak raporlayarak karma pazarlama verilerinde hakem beklentilerini doğrudan karşılar.

## 4. Örnek Piyasa Segmentasyonu Senaryosu (N = 280) ve APA 7 Profil Tablosu

Aşağıdaki gösterim amaçlı e-ticaret araştırması (N = 280 tüketici), dört 5'li Likert satın alma ölçütü üzerinden iki aşamalı **kümeleme analizi** ile elde edilen üç pazar segmentini ve tek yönlü ANOVA ayrışma bulgularını özetlemektedir.

| Segmentasyon Kriteri (1–5) | Küme 1: Fiyat Duyarlılar (n = 96) | Küme 2: Marka Sadıkları (n = 104) | Küme 3: Dijital Yenilikçiler (n = 80) | ANOVA F(2, 277) | p | η² |
| :--- | :---: | :---: | :---: | :---: | :---: | ---: |
| **Fiyat Hassasiyeti** | **4.42 (0.51)** | 2.68 (0.64) | 3.15 (0.59) | 228.40 | < .001 | .62 |
| **Marka Güveni ve Sadakat** | 2.74 (0.66) | **4.51 (0.48)** | 3.62 (0.57) | 241.15 | < .001 | .64 |
| **Dijital Kanal Tercihi** | 3.08 (0.62) | 3.24 (0.60) | **4.64 (0.42)** | 198.70 | < .001 | .59 |
| **Hızlı Teslimat Önceliği** | 3.12 (0.58) | 3.85 (0.55) | **4.48 (0.46)** | 142.30 | < .001 | .51 |

*Not.* Değerler Ort. (SS) biçimindedir. Çapraz doğrulamalı (leave-one-out) diskriminant analizi doğru sınıflandırma oranı: **%92,4** (Wilks' Λ = .14, p < .001).

**APA 7 Örnek Raporlama Cümlesi:** Tüketici profilleri, Z-skoruna dönüştürülmüş dört satın alma boyutu üzerinden iki aşamalı kümeleme stratejisiyle incelenmiştir (Appelbaum vd., 2018; Punj & Stewart, 1983). Ward hiyerarşik analizi ve dendrogram incelemesi üç kümeli yapıyı desteklemiş (Ward, 1963), ardından yürütülen K-Means algoritması Fiyat Duyarlılar (n = 96, %34,3), Marka Sadıkları (n = 104, %37,1) ve Dijital Yenilikçiler (n = 80, %28,6) olmak üzere belirgin profiller üretmiştir. Tüm boyutlarda kümeler arası farklar büyük etki düzeyinde anlamlıdır (F(2, 277) ≥ 142.30, p < .001, η² = .51–.64) ve çapraz doğrulamalı diskriminant analizi %92,4 isabet oranı sağlamıştır.

Segmentlerin müşteri sadakati yordayıcıları için [çoklu regresyon ve SERVQUAL SPSS analizi](/blog/tuketici-arastirmalari-icin-spss-analizi), anket verisinin ön temizliği için [Likert ölçeği ve SPSS veri girişi](/blog/spss-anket-verisi-analizi), boyut indirgeme için [açımlayıcı faktör analizi (AFA)](/blog/acimlayici-faktor-analizi) yazılarımıza geçebilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### Kümeleme analizinde Z-skoru standartlaştırma neden zorunludur?

Farklı ölçüm birimlerine (TL, yaş, 1–5 Likert) sahip değişkenler ham hâlde girildiğinde Öklid uzaklığını yalnızca sayısal aralığı geniş değişken belirler; Z-skoru tüm kriterlere eşit ağırlık tanır (Ketchen & Shook, 1996).

### Optimal küme sayısı (k) SPSS'te nasıl belirlenir?

Ward hiyerarşik analizindeki Agglomeration Schedule tablosunda katsayının ani sıçrama yaptığı basamak sayısı ile dendrogramdaki en uzun yatay dal aralığı birlikte değerlendirilir ve kuramsal yorumlanabilirlik kontrol edilir.

### K-Means algoritması uç değerlerden (outliers) etkilenir mi?

Evet. Aşırı uç gözlemler küme merkezlerini kendi yönüne çekerek yapay tek kişilik kümeler oluşturabilir; bu yüzden analiz öncesinde Z-skoru ±3.29 dışındaki uç değerler ve Mahalanobis uzaklığı mutlaka denetlenmelidir.

### Kategorik ve sürekli değişkenler aynı anda segmentasyona girecekse hangi yöntem kullanılır?

Ward ve K-Means yalnızca sürekli değişkenlerle sağlıklı çalışır; cinsiyet, eğitim veya abonelik paketi gibi kategorik değişkenler sürekli verilerle birlikte analiz edilecekse SPSS **Analyze > Classify > TwoStep Cluster** (BIC/AIC ölçütlü) yöntemi seçilmelidir.

## 6. Piyasa Araştırması ve Segmentasyon Çalışmalarınız İçin Uzman SPSS Desteği

İşletme, pazarlama ve stratejik yönetim tezleriyle hakemli dergi makalelerinde **kümeleme analizi**, Z-skoru hazırlığı, Ward dendrogram kesimi, K-Means profil tabloları ve diskriminant doğrulaması metodolojik titizlik gerektirir. Kutup Akademi doktora düzeyindeki ekibi; temizlenmiş .sav veri dosyası, tam .spv çıktısı, syntax ve yayına hazır APA 7 tablolarını zamanında teslim eder.

Uçtan uca analiz hizmetimizi incelemek için [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamızı ziyaret edebilir, projenize özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Ketchen, D. J., Jr., & Shook, C. L. (1996). The application of cluster analysis in strategic management research: An analysis and critique. *Strategic Management Journal*, 17(6), 441–458. https://doi.org/10.1002/(SICI)1097-0266(199606)17:6<441::AID-SMJ819>3.0.CO;2-G
- Punj, G., & Stewart, D. W. (1983). Cluster analysis in marketing research: Review and suggestions for application. *Journal of Marketing Research*, 20(2), 134–148. https://doi.org/10.1177/002224378302000204
- Ward, J. H., Jr. (1963). Hierarchical grouping to optimize an objective function. *Journal of the American Statistical Association*, 58(301), 236–244. https://doi.org/10.1080/01621459.1963.10500845`,
    },
    en: {
      title: 'Cluster Analysis SPSS Guide: Ward Hierarchical, K-Means & Market Segmentation',
      description: 'Run cluster analysis SPSS workflows for market segmentation: Z-score standardization, Ward dendrogram, K-Means centroids, discriminant check.',
      summary: '- Explains the gold-standard two-stage cluster analysis SPSS strategy combining Ward hierarchical clustering with iterative K-Means.\n- Covers mandatory Z-score standardization, Agglomeration Schedule elbow checks, dendrogram cutting, and ANOVA segment profiling.\n- Demonstrates cross-validated discriminant classification (92.4% hit ratio) with a worked N=280 three-segment APA 7 table.',
      coverAlt: 'Cluster analysis SPSS guide cover showing Ward hierarchical dendrogram, K-Means market segmentation, and discriminant validation',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Cluster Analysis SPSS Guide: Ward Hierarchical, K-Means & Market Segmentation

Applying a rigorous **cluster analysis SPSS** workflow in market research allows scholars to group consumers with similar purchasing behaviors into homogeneous segments in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics), determine optimal cluster counts via **Ward's hierarchical dendrogram**, refine centroids with **K-Means**, and validate segment stability using **discriminant analysis** under APA 7 guidelines. Two-stage validation satisfies peer-review rigor.

## 1. The Two-Stage Segmentation Strategy and Z-Score Standardization

Running K-Means alone forces researchers to guess the number of segments arbitrarily. Seminal marketing and management reviews (Punj & Stewart, 1983; Ketchen & Shook, 1996) establish a disciplined two-stage segmentation pipeline:

1. **Mandatory Z-Score Standardization:** Whenever segmentation variables span different units (e.g., annual income in thousands vs. 1–5 Likert ratings), raw Euclidean distances become dominated by high-variance scales. Open **Analyze > Descriptive Statistics > Descriptives** and check **Save standardized values as variables** to transform every input to M = 0, SD = 1.
2. **Stage 1 (Hierarchical Ward Clustering):** Explores the natural cluster count (k) and dendrogram structure without pre-specifying segment numbers.
3. **Stage 2 (K-Means + Discriminant Validation):** Optimizes final cluster assignments iteratively for the chosen k, then tests classification stability via leave-one-out discriminant analysis.

| SPSS Clustering Method | Eligible Data Types | Typical Sample Size | Primary Analytical Role |
| :--- | :--- | :---: | :--- |
| **Hierarchical (Ward's Method)** | Continuous / Z-scored | n ≤ 400 | Discover optimal cluster count (k) and inspect **dendrogram** |
| **K-Means Clustering** | Continuous / Z-scored | n ≥ 200 (large) | Refine centroids and segment profiles for known k |
| **TwoStep Cluster** | Mixed Continuous + Categorical | Any size | Segment joint demographic and behavioral market datasets |

## 2. Hierarchical Clustering and Reading the Ward Dendrogram

Ward's (1963) hierarchical algorithm starts with every respondent as an individual cluster and merges pairs iteratively to minimize within-cluster error sum of squares, producing well-balanced market segments:

1. Open **Analyze > Classify > Hierarchical Cluster** and transfer all Z-scored segmentation inputs.
2. Under **Method**, select Cluster Method = **Ward's method** and Interval Measure = **Squared Euclidean distance**.
3. Enable **Dendrogram** under **Plots** and **Agglomeration schedule** under **Statistics**.
4. **Selecting Optimal k:** Inspect the bottom rows of the Agglomeration Schedule for a sharp jump in the Coefficients column, then confirm the longest horizontal gap on the dendrogram to establish the optimal number of clusters (e.g., k = 3).

## 3. Running K-Means in Cluster Analysis SPSS and Discriminant Validation

Once Stage 1 identifies k = 3, execute iterative K-Means and cross-validate segment membership:

1. Open **Analyze > Classify > K-Means Cluster**, enter the Z-scored variables, set **Number of Clusters** to 3, and raise maximum iterations to 50 under **Iterate**.
2. Under **Options**, check **ANOVA table** (to inspect separating power per criterion); under **Save**, save **Cluster membership** (QCL_1).
3. **Cross-Validated Discriminant Check:** Navigate to **Analyze > Classify > Discriminant**, assign QCL_1 as Grouping Variable (range 1–3) and the segmentation criteria as Independents, and enable **Classify > Leave-one-out classification**. Achieving 85%–90%+ cross-validated accuracy confirms robust segment separation.

When your market survey mixes continuous spending or attitude scales with categorical demographics such as region, gender, or subscription tier, switch from standard K-Means to **Analyze > Classify > TwoStep Cluster** using log-likelihood distance. TwoStep automatically recommends the parsimonious number of segments via Schwarz's Bayesian Criterion (BIC) and reports the **Silhouette measure of cohesion and separation**, where values above 0.50 confirm strong, distinct segment boundaries. Finally, save your full SPSS syntax and verify stability across split-half subsamples so reviewers can confirm that identified buyer profiles replicate reliably beyond a single sample draw rather than reflecting random noise.

## 4. Worked Market Segmentation Cohort (N = 280) and APA 7 Profile Table

The illustrative e-commerce survey below (N = 280 consumers) segments buyers across four 5-point purchasing criteria using the two-stage Ward + K-Means pipeline.

| Segmentation Criterion (1–5) | Cluster 1: Price Sensitive (n = 96) | Cluster 2: Brand Loyal (n = 104) | Cluster 3: Digital Innovators (n = 80) | ANOVA F(2, 277) | p | η² |
| :--- | :---: | :---: | :---: | :---: | :---: | ---: |
| **Price Sensitivity** | **4.42 (0.51)** | 2.68 (0.64) | 3.15 (0.59) | 228.40 | < .001 | .62 |
| **Brand Trust & Loyalty** | 2.74 (0.66) | **4.51 (0.48)** | 3.62 (0.57) | 241.15 | < .001 | .64 |
| **Digital Channel Preference** | 3.08 (0.62) | 3.24 (0.60) | **4.64 (0.42)** | 198.70 | < .001 | .59 |
| **Fast Delivery Priority** | 3.12 (0.58) | 3.85 (0.55) | **4.48 (0.46)** | 142.30 | < .001 | .51 |

*Note.* Values denote M (SD). Leave-one-out cross-validated discriminant classification accuracy: **92.4%** (Wilks' Λ = .14, p < .001).

**Sample APA 7 Results Paragraph:** Market segments were identified using a two-stage hierarchical and iterative partitioning approach across four Z-standardized buying criteria (Appelbaum et al., 2018; Punj & Stewart, 1983). Ward's hierarchical agglomeration schedule and dendrogram supported a three-cluster solution (Ward, 1963), which K-Means refined into Price Sensitive (n = 96, 34.3%), Brand Loyal (n = 104, 37.1%), and Digital Innovators (n = 80, 28.6%). One-way ANOVA confirmed large, significant differences across all four criteria, F(2, 277) ≥ 142.30, p < .001, η² = .51–.64, and cross-validated discriminant analysis achieved 92.4% classification accuracy.

To predict customer loyalty across these segments, read our [multiple regression SPSS analysis guide](/en/blog/tuketici-arastirmalari-icin-spss-analizi); for survey cleaning, see [SPSS survey data analysis](/en/blog/spss-anket-verisi-analizi); for dimension reduction prior to clustering, explore [exploratory factor analysis (EFA)](/en/blog/exploratory-factor-analysis).

## 5. Frequently Asked Questions (FAQ)

### Why is Z-score standardization essential before clustering?

Without standardization, variables measured on wider numeric ranges dominate Euclidean distance calculations, distorting cluster boundaries; Z-scoring gives every criterion equal statistical weight (Ketchen & Shook, 1996).

### How do researchers choose the optimal number of clusters (k) in SPSS?

Combine the elbow jump in Ward's Agglomeration Schedule coefficients, the widest horizontal dendrogram cut, and managerial interpretability across competing solutions.

### Does K-Means clustering suffer from extreme outliers?

Yes. Outliers pull cluster centroids toward extreme cases and create artificial single-case clusters; screen univariate Z-scores beyond ±3.29 and Mahalanobis distances prior to partitioning.

### Which SPSS procedure handles mixed categorical and continuous market data?

When combining categorical variables (region, subscription tier) with continuous metrics, run **Analyze > Classify > TwoStep Cluster** using BIC or AIC criteria rather than K-Means.

## 6. Expert Support for Market Research and Segmentation Studies

Delivering publication-ready **cluster analysis SPSS** projects—from Z-score preparation and Ward dendrogram cutting to K-Means segment profiles and discriminant cross-validation—requires disciplined multivariate expertise. Kutup Akademi's doctoral team provides cleaned .sav files, complete .spv outputs, reproducible syntax, and journal-ready APA 7 tables.

Explore full deliverables on our [SPSS analysis service](/en/spss-analizi-yaptirma) page, submit your research scope via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Ketchen, D. J., Jr., & Shook, C. L. (1996). The application of cluster analysis in strategic management research: An analysis and critique. *Strategic Management Journal*, 17(6), 441–458. https://doi.org/10.1002/(SICI)1097-0266(199606)17:6<441::AID-SMJ819>3.0.CO;2-G
- Punj, G., & Stewart, D. W. (1983). Cluster analysis in marketing research: Review and suggestions for application. *Journal of Marketing Research*, 20(2), 134–148. https://doi.org/10.1177/002224378302000204
- Ward, J. H., Jr. (1963). Hierarchical grouping to optimize an objective function. *Journal of the American Statistical Association*, 58(301), 236–244. https://doi.org/10.1080/01621459.1963.10500845`,
    },
  },
  {
    slug: 'spss-ile-rakip-firma-analizleri',
    keywords: 'marka konumlandırma, benchmarking nedir, rakip analizi nedir, çok boyutlu ölçekleme, uygunluk analizi, algı haritası nedir, PROXSCAL, Kruskal Stress, APA 7, competitor analysis SPSS',
    lastModified: '2026-12-30T15:10:00.000Z',
    coverImage: 'marka-konumlandirma-mds-rakip-firma-spss-kapak-tr.webp',
    coverImageEn: 'competitor-analysis-spss-mds-correspondence-cover-en.webp',
    tr: {
      title: 'Marka Konumlandırma ve Rakip Firma Analizinde SPSS Çok Boyutlu Ölçekleme & Algı Haritası',
      description: 'Rakip firma analizi ve marka konumlandırma için SPSS Çok Boyutlu Ölçekleme (PROXSCAL), Uygunluk Analizi, algı haritası, benchmarking ve APA 7.',
      summary: '- Stratejik yönetim ve pazarlama araştırmalarında benchmarking ile rakip firma veri matrisinin SPSS kurgusunu açıklar.\n- Çok Boyutlu Ölçekleme (PROXSCAL) ile algı haritası çizimini, Kruskal Stress-I (< .10) ve DAF ölçütlerini adım adım gösterir.\n- Uygunluk Analizi (Correspondence) atalet oranlarını ve 6 rakip markalık (N=240) APA 7 konumlandırma tablosunu sunar.',
      coverAlt: 'Marka konumlandırma, benchmarking, SPSS Çok Boyutlu Ölçekleme PROXSCAL ve uygunluk analizi algı haritası kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Marka Konumlandırma ve Rakip Firma Analizinde SPSS Çok Boyutlu Ölçekleme & Algı Haritası

Stratejik yönetim ve pazarlama araştırmalarında **marka konumlandırma** ve rakip firma analizi; tüketicilerin rakip firmaları hangi algı eksenlerinde ayrıştırdığını [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile **Çok Boyutlu Ölçekleme (PROXSCAL)** ve **Uygunluk Analizi (Correspondence)** üzerinden görselleştirme, Kruskal Stress uyumunu denetleme ve bulguları APA 7 standartlarında raporlama sürecidir. Bilimsel kıyaslama, sezgisel strateji tahminlerinin yerini kanıta dayalı haritalarla doldurur.

## 1. Benchmarking Nedir ve Rakip Analizi SPSS'te Nasıl Kurgulanır?

Peki **benchmarking nedir** ve **rakip analizi nedir**? Benchmarking, bir işletmenin süreçlerini, kalite metriklerini veya müşteri algısını sektör lideri rakiplerle sistematik biçimde kıyaslayarak ölçülebilir performans boşluklarını belirleme yöntemidir (Dattakumar & Jagadeesh, 2003; Moriarty & Smallman, 2009). Akademik işletme tezlerinde ve SSCI dergi makalelerinde rakip karşılaştırması yalnızca tanımlayıcı ortalama tablosuyla bırakılmaz; rakipler arasındaki çok boyutlu uzaklıklar algı haritasına dönüştürülür.

Araştırmanızın veri yapısına göre SPSS'te seçeceğiniz temel rakip kıyaslama ve rekabet haritalama yöntemleri şu tabloda karşılaştırılmıştır:

| Analiz Yöntemi | Veri Giriş Formatı | Temel Uyum Ölçütü | En Uygun Stratejik Kullanım |
| :--- | :--- | :--- | :--- |
| **Çok Boyutlu Ölçekleme (PROXSCAL)** | Marka çiftleri arası benzerlik/uzaklık matrisi veya ortalama puanlar | Kruskal Stress-I (< .10), DAF / R² | Rakiplerin tüketici zihnindeki yakınlık ve boşluk analizi |
| **Uygunluk Analizi (Correspondence)** | Marka × Nitelik kategorik frekans (çapraz) tablosu | Ki-kare anlamlılığı, Açıklanan Atalet (Inertia) | Hangi markanın hangi sıfatla ("yenilikçi", "ekonomik") eşleştiği |
| **Kümeleme Analizi (Ward + K-Means)** | Rakip veya müşteri bazlı standartlaştırılmış Z-skorları | ANOVA F, Diskriminant isabet oranı | Stratejik grupları veya benzer rakip kümelerini ayırma |

Veri toplama aşamasında her katılımcıya sektördeki 5–8 ana rakip markayı 6–10 temel rekabet kriteri (fiyat avantajı, kalite algısı, dijital deneyim, satış sonrası hız, sürdürülebilirlik vb.) üzerinden 1–7 ölçeğinde puanlatmak hem PROXSCAL hem de ek kümeleme modelleri için temiz bir girdi matrisi oluşturur.

## 2. Çok Boyutlu Ölçekleme (PROXSCAL) ile Algı Haritası Nasıl Çizilir?

Peki **algı haritası nedir**? Rakiplerin iki veya üç ortogonal boyut (ör. Kalite–İnovasyon vs. Fiyat–Erişim) üzerindeki görece konumlarını gösteren koordinat düzlemidir. SPSS'te klasik ALSCAL yerine modern **PROXSCAL** motoru tercih edilmelidir çünkü eksik uzaklıkları ve sıralı dönüşümleri daha kararlı optimize eder:

1. **Veri Matrisi Hazırlığı:** Rakip markaları satırlara, değerlendirme kriterlerinin ortalama skorlarını sütunlara yerleştirin (ya da simetrik yakınlık/uzaklık matrisi oluşturun).
2. **Menü Yolu:** **Analyze > Scale > Multidimensional Scaling (PROXSCAL)** penceresini açın; ham nitelik puanlarından uzaklık üretiyorsanız **Create proximities from data** seçeneğini işaretleyin.
3. **Uzaklık ve Dönüşüm Ayarları:** Measure olarak **Euclidean distance**, Model altından Proximity Transformations = **Interval** (veya sıralı veride **Ordinal**), Dimensions = **Minimum 2, Maximum 2** seçin.
4. **Kruskal Stress-I ve DAF Yorumu (Kruskal, 1964):** Çıktıdaki Stress and Fit Measures tablosunda **Normalized Raw Stress** ve **Stress-I** değerlerini okuyun. Kruskal (1964) ölçütlerine göre Stress-I **< .05** mükemmel, **.05 – .10** iyi, **.10 – .20** kabul edilebilir, **> .20** zayıf uyumdur. Dispersion Accounted For (**DAF**) değerinin **.90'ın üzerinde** olması iki boyutlu haritanın veri yapısını yüksek sadakatle temsil ettiğini gösterir.

## 3. Uygunluk Analizi (Correspondence Analysis): Marka ve Nitelik Eşleştirme

Tüketicilere her marka için "bu markayı hangi özelliklerle ilişkilendirirsiniz?" biçiminde kategorik işaretleme soruları yönelttiyseniz, **uygunluk analizi** hem markaları hem nitelikleri aynı iki boyutlu harita üzerinde konumlandırır (Hoffman & Franke, 1986):

1. Veriyi Marka (satır), Nitelik (sütun) ve Frekans (ağırlık) olarak yapılandırıp **Data > Weight Cases** üzerinden frekans değişkenini tanımlayın.
2. **Analyze > Dimension Reduction > Correspondence Analysis** penceresinde Row = Marka (aralık tanımlı), Column = Nitelik (aralık tanımlı) girin.
3. **Model** altından Distance Measure = **Chi-square**, Normalization Method = **Symmetrical** (marka–nitelik görece yakınlığını dengeli okumak için) seçin; **Plots** altından **Biplot** kutusunu işaretleyin.
4. **Atalet (Inertia) Denetimi:** Summary tablosundaki toplam Ki-kare değeri anlamlı (p < .001) olmalı ve ilk iki boyut toplam ataletin (Proportion of Inertia) tercihen **%70 ve üzerini** açıklamalıdır.

## 4. Örnek 6 Rakip Marka Konumlandırma Senaryosu (N = 240) ve APA 7 Tablosu

Aşağıdaki gösterim amaçlı perakende teknoloji araştırması (N = 240 tüketici), altı rakip markanın sekiz rekabet kriteri üzerinden SPSS PROXSCAL ile elde edilen iki boyutlu **marka konumlandırma** koordinatlarını ve paralel uygunluk analizi bulgularını özetlemektedir.

| Rakip Marka (N = 240) | Boyut 1: Kalite & İnovasyon | Boyut 2: Fiyat & Erişim | Baskın Uygunluk Niteliği | Stratejik Konum |
| :--- | :---: | :---: | :--- | :--- |
| **Marka A (Lider)** | +0.84 | −0.32 | Yüksek Güven & Premium | Üst Segment Kalite Lideri |
| **Marka B (Yenilikçi)** | +0.62 | +0.48 | Dijital Deneyim & Hız | Dinamik Büyüme Rakibi |
| **Marka C (Dengeli)** | +0.18 | +0.21 | Fiyat / Performans Dengesi | Orta Segment Çekirdek |
| **Marka D (Fiyat Odaklı)** | −0.71 | +0.68 | Ekonomik & Yaygın Ağ | Maliyet Lideri |
| **Marka E (Niş)** | +0.41 | −0.78 | Uzmanlık & Özel Hizmet | Dar Niş Odak |
| **Marka F (Zayıf Konum)** | −0.66 | −0.54 | Belirgin Ayrışma Yok | Yeniden Konumlandırma Adayı |

*Not.* PROXSCAL uyum değerleri: Kruskal Stress-I = .064, Normalized Raw Stress = .004, DAF = .96, Tucker's Coefficient of Congruence = .98. Paralel Uygunluk Analizi toplam açıklanan atalet (ilk 2 boyut) = %89,2 (χ²(35) = 314.60, p < .001).

**APA 7 Örnek Raporlama Cümlesi:** Altı rakip markanın tüketici algısındaki görece konumları SPSS PROXSCAL çok boyutlu ölçekleme ve uygunluk analizi ile incelenmiştir (Appelbaum vd., 2018; Hoffman & Franke, 1986). İki boyutlu PROXSCAL çözümü iyi düzeyde uyum sergilemiştir, Stress-I = .064, DAF = .96 (Kruskal, 1964). Birinci boyut kalite–inovasyon eksenini, ikinci boyut ise fiyat–erişim algısını temsil etmiştir. Marka A (+0.84, −0.32) premium kalite lideri olarak ayrışırken, Marka D (−0.71, +0.68) maliyet liderliği kadranında konumlanmıştır; Marka F'nin (−0.66, −0.54) net bir değer önerisi taşımadığı ve stratejik yeniden konumlandırmaya ihtiyaç duyduğu saptanmıştır.

Segment bazlı müşteri gruplarını oluşturmak için [kümeleme analizi (K-Means ve Ward)](/blog/piyasa-arastirmasi-icin-spss-analizi), hizmet kalitesinin sadakate etkisini ölçmek için [çoklu regresyon ve SERVQUAL analizi](/blog/tuketici-arastirmalari-icin-spss-analizi), dönemler arası verimlilik takibi için [zaman serisi ve ARIMA KPI analizi](/blog/spss-ile-firmanizin-verimlilik-analizleri) rehberlerimize geçebilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### Çok Boyutlu Ölçekleme (MDS) ile Uygunluk Analizi arasındaki temel fark nedir?

MDS (PROXSCAL) markalar arası sürekli uzaklık veya benzerlik puanlarından algı haritası kurar; Uygunluk Analizi ise kategorik marka × özellik frekans tablolarından Ki-kare uzaklığıyla hem markaları hem sıfatları aynı düzlemde eşleştirir (Hoffman & Franke, 1986).

### PROXSCAL analizinde Kruskal Stress-I değeri kaçın altında olmalıdır?

Kruskal (1964) ölçütlerine göre Stress-I değerinin .10'un altında olması iyi uyumu, .05'in altında olması mükemmel uyumu gösterir; .15–.20 üzerine çıkıyorsa 3 boyutlu çözüm test edilmelidir.

### Marka konumlandırma haritası için en az kaç rakip marka ve katılımcı gerekir?

İki boyutlu kararlı bir algı haritası için en az 5–6 rakip marka (tercihen 6–10) ve ortalama algıların kararlı olması adına en az 150–250 tüketici değerlendirmesi önerilir.

### Rakip analizinde kümeleme ve konumlandırma nasıl birlikte kullanılır?

Önce kümeleme analiziyle pazarın alt müşteri segmentleri belirlenir, ardından her segment için ayrı algı haritası çizilerek aynı markanın farklı hedef kitlelerde nasıl algılandığı karşılaştırılır.

## 6. Stratejik Yönetim ve Marka Araştırmalarınız İçin Uzman SPSS Desteği

İşletme, pazarlama ve stratejik yönetim tezleriyle hakemli dergi makalelerinde **marka konumlandırma**, benchmarking kıyaslama matrisleri, SPSS PROXSCAL Stress doğrulaması ve Uygunluk Analizi algı haritaları uzman çok değişkenli istatistik deneyimi gerektirir. Kutup Akademi doktora düzeyindeki ekibi; temizlenmiş .sav veri dosyası, tam .spv çıktısı, syntax ve yüksek çözünürlüklü APA 7 grafik/tablolarını zamanında teslim eder.

Uçtan uca analiz kapsamımızı görmek için [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamızı ziyaret edebilir, projenize özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Dattakumar, R., & Jagadeesh, R. (2003). A review of literature on benchmarking. *Benchmarking: An International Journal*, 10(3), 176–209. https://doi.org/10.1108/14635770310477744
- Hoffman, D. L., & Franke, G. R. (1986). Correspondence analysis: Graphical representation of categorical data in marketing research. *Journal of Marketing Research*, 23(3), 213–227. https://doi.org/10.1177/002224378602300302
- Kruskal, J. B. (1964). Multidimensional scaling by optimizing goodness of fit to a nonmetric hypothesis. *Psychometrika*, 29(1), 1–27. https://doi.org/10.1007/BF02289565
- Moriarty, J. P., & Smallman, C. (2009). En route to a theory of benchmarking. *Benchmarking: An International Journal*, 16(4), 484–503. https://doi.org/10.1108/14635770910972423`,
    },
    en: {
      title: 'Competitor Analysis SPSS Guide: Benchmarking, MDS (PROXSCAL) & Perceptual Maps',
      description: 'Master competitor analysis SPSS workflows: benchmarking, Multidimensional Scaling (PROXSCAL), Correspondence Analysis perceptual maps & APA 7.',
      summary: '- Structures quantitative benchmarking matrices for competitor analysis SPSS studies in strategic management and marketing.\n- Walks through Multidimensional Scaling (PROXSCAL), Kruskal Stress-I (< .10), and Dispersion Accounted For (DAF) benchmarks.\n- Pairs Correspondence Analysis biplots with a worked 6-brand perceptual map (N=240) and APA 7 reporting table.',
      coverAlt: 'Competitor analysis SPSS guide cover showing benchmarking, PROXSCAL MDS perceptual map, Kruskal Stress, and Correspondence Analysis',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Competitor Analysis SPSS Guide: Benchmarking, MDS (PROXSCAL) & Perceptual Maps

Executing a rigorous **competitor analysis SPSS** workflow enables marketing and strategy researchers to translate consumer brand ratings into spatial perceptual maps using **Multidimensional Scaling (PROXSCAL)** and **Correspondence Analysis** in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics), verify Kruskal Stress fit, and report objective brand positioning gaps under APA 7 guidelines. Quantitative mapping replaces intuition with verifiable competitive evidence.

## 1. Strategic Benchmarking and Selecting the Right Multivariate Method

Benchmarking systematically measures an organization's service quality, pricing power, or customer perceptions against top industry rivals to expose actionable performance gaps (Dattakumar & Jagadeesh, 2003; Moriarty & Smallman, 2009). Rather than stopping at descriptive brand means, peer-reviewed marketing manuscripts map multi-attribute distances visually. Match your measurement format to the optimal SPSS positioning tool below:

| Multivariate Procedure | Required Data Structure | Primary Goodness-of-Fit Index | Strategic Application |
| :--- | :--- | :--- | :--- |
| **Multidimensional Scaling (PROXSCAL)** | Brand-by-brand proximity matrix or mean attribute scores | Kruskal Stress-I (< .10), DAF / R² | Mapping perceived brand similarity and white-space opportunities |
| **Correspondence Analysis** | Categorical Brand × Attribute contingency table | Chi-Square significance, Explained Inertia | Linking specific brands to verbal positioning attributes |
| **Cluster Analysis (Ward + K-Means)** | Z-standardized firm or respondent rating profiles | One-way ANOVA F, Discriminant accuracy | Grouping strategic rivals or distinct buyer segments |

During questionnaire design, asking respondents to evaluate 5 to 8 key industry rivals across 6 to 10 core competitive attributes (quality, innovation, price fairness, digital agility, service speed) yields a versatile input matrix suitable for PROXSCAL mapping and follow-up segmentation. Standardizing ratings across respondents before averaging prevents extreme scale-usage styles from distorting perceptual distances between brands, ensuring cleaner two-dimensional interpretation in peer review.

## 2. Building Perceptual Maps via Multidimensional Scaling (PROXSCAL)

A perceptual map places competing brands onto two orthogonal dimensions (for instance, Quality–Innovation versus Price–Accessibility) so strategic overlap and uncontested market niches stand out immediately. Use SPSS's modern **PROXSCAL** engine rather than legacy ALSCAL for superior convergence and ordinal flexibility:

1. **Format the Input Matrix:** Place competing brands in rows and standardized mean attribute ratings in columns (or supply a symmetric dissimilarity matrix directly).
2. **Launch PROXSCAL:** Open **Analyze > Scale > Multidimensional Scaling (PROXSCAL)** and choose **Create proximities from data** when starting from attribute ratings.
3. **Configure Distance & Dimensions:** Select **Euclidean distance** under Measure, set Proximity Transformations to **Interval** (or **Ordinal** for rank data), and specify **Minimum 2, Maximum 2** dimensions for interpretable 2D maps.
4. **Interpret Kruskal Stress-I and DAF (Kruskal, 1964):** Inspect Stress and Fit Measures. Under Kruskal's (1964) criteria, Stress-I **< .05** denotes excellent fit, **.05–.10** good fit, **.10–.20** fair fit, and **> .20** poor fit. Confirm that Dispersion Accounted For (**DAF**) exceeds **.90** to validate spatial fidelity.

## 3. Correspondence Analysis: Joint Brand–Attribute Mapping

Whenever market surveys collect binary or frequency checklists ("Check every attribute associated with Brand X"), **Correspondence Analysis** projects both brands and attributes simultaneously onto a shared perceptual biplot (Hoffman & Franke, 1986):

1. Structure the file with Brand (row), Attribute (column), and Frequency (count), then activate **Data > Weight Cases** on the count column.
2. Open **Analyze > Dimension Reduction > Correspondence Analysis**, define Brand ranges for Row and Attribute ranges for Column.
3. Under **Model**, choose **Chi-square** distance and **Symmetrical** normalization so brand-to-attribute proximities remain balanced visually; enable **Biplot** under **Plots**.
4. **Audit Total Inertia:** Confirm overall Chi-Square significance (p < .001) and verify that the first two dimensions capture at least **70% of total inertia** before interpreting quadrant associations.

## 4. Worked Six-Brand Competitor Analysis SPSS Example (N = 240) and APA 7 Table

The illustrative retail technology survey below (N = 240 consumers) evaluates six competing brands across eight competitive criteria via PROXSCAL multidimensional scaling and parallel Correspondence Analysis.

| Competing Brand (N = 240) | Dim 1: Quality & Innovation | Dim 2: Price & Accessibility | Dominant Attribute Association | Strategic Position |
| :--- | :---: | :---: | :--- | :--- |
| **Brand A (Market Leader)** | +0.84 | −0.32 | Premium Trust & Quality | High-End Quality Leader |
| **Brand B (Challenger)** | +0.62 | +0.48 | Digital UX & Speed | High-Growth Innovator |
| **Brand C (Core Value)** | +0.18 | +0.21 | Balanced Value Ratio | Mainstream Mid-Tier |
| **Brand D (Cost Leader)** | −0.71 | +0.68 | Low Price & Wide Reach | Discount Cost Leader |
| **Brand E (Specialist)** | +0.41 | −0.78 | Niche Expertise & Service | Focused Specialist |
| **Brand F (Stuck in Middle)** | −0.66 | −0.54 | Weak Differentiation | Repositioning Candidate |

*Note.* PROXSCAL fit indices: Kruskal Stress-I = .064, Normalized Raw Stress = .004, DAF = .96, Tucker's Congruence = .98. Parallel Correspondence Analysis cumulative inertia (2 dimensions) = 89.2% (χ²(35) = 314.60, p < .001).

**Sample APA 7 Results Paragraph:** Perceived competitive positioning across six retail brands was examined using PROXSCAL multidimensional scaling and Correspondence Analysis (Appelbaum et al., 2018; Hoffman & Franke, 1986). The two-dimensional PROXSCAL solution exhibited good spatial fit, Stress-I = .064, DAF = .96 (Kruskal, 1964). Dimension 1 separated quality and innovation from basic offerings, whereas Dimension 2 reflected price accessibility. Brand A (+0.84, −0.32) anchored the premium quality quadrant while Brand D (−0.71, +0.68) dominated cost leadership; Brand F (−0.66, −0.54) lacked a clear competitive advantage and emerged as the primary candidate for strategic repositioning.

To group buyers before mapping brand perceptions, explore our [cluster analysis SPSS guide](/en/blog/piyasa-arastirmasi-icin-spss-analizi); to quantify loyalty drivers, read our [multiple regression SPSS analysis guide](/en/blog/tuketici-arastirmalari-icin-spss-analizi); to forecast corporate KPIs over time, see [time series analysis SPSS](/en/blog/spss-ile-firmanizin-verimlilik-analizleri).

## 5. Frequently Asked Questions (FAQ)

### What is the core difference between MDS (PROXSCAL) and Correspondence Analysis?

PROXSCAL maps continuous dissimilarity or rating matrices between brands, whereas Correspondence Analysis analyzes categorical Brand × Attribute contingency tables using chi-square distances to display brands and descriptors together (Hoffman & Franke, 1986).

### What Kruskal Stress-I threshold is acceptable in peer-reviewed journals?

Under Kruskal's (1964) guidelines, Stress-I below .10 indicates good fit and below .05 indicates excellent fit; values above .15–.20 signal that a third dimension or cleaner attribute set should be tested.

### How many brands and respondents are needed for a stable perceptual map?

Include at least 5 to 6 competing brands (ideally 6–10) and 150 to 250 consumer ratings so mean attribute coordinates stabilize reliably across subsamples.

### Can competitor mapping and customer segmentation be combined?

Yes. Run Ward and K-Means clustering first to identify buyer segments, then generate segment-specific PROXSCAL perceptual maps to uncover how different customer groups perceive the same rivals.

## 6. Expert Support for Strategic Management and Competitive Research

Delivering a publication-ready **competitor analysis SPSS** manuscript—from benchmarking matrices and PROXSCAL Stress verification to Correspondence biplots and APA 7 tables—requires advanced multivariate experience. Kutup Akademi's doctoral team provides cleaned .sav datasets, complete .spv outputs, reproducible syntax, and high-resolution APA 7 figures.

Review deliverables on our [SPSS analysis service](/en/spss-analizi-yaptirma) page, submit your research scope via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Dattakumar, R., & Jagadeesh, R. (2003). A review of literature on benchmarking. *Benchmarking: An International Journal*, 10(3), 176–209. https://doi.org/10.1108/14635770310477744
- Hoffman, D. L., & Franke, G. R. (1986). Correspondence analysis: Graphical representation of categorical data in marketing research. *Journal of Marketing Research*, 23(3), 213–227. https://doi.org/10.1177/002224378602300302
- Kruskal, J. B. (1964). Multidimensional scaling by optimizing goodness of fit to a nonmetric hypothesis. *Psychometrika*, 29(1), 1–27. https://doi.org/10.1007/BF02289565
- Moriarty, J. P., & Smallman, C. (2009). En route to a theory of benchmarking. *Benchmarking: An International Journal*, 16(4), 484–503. https://doi.org/10.1108/14635770910972423`,
    },
  },
  {
    slug: 'spss-ile-firmanizin-verimlilik-analizleri',
    keywords: 'zaman serisi analizi, kpi nedir, trend analizi nedir, zaman serisi nedir, arima nedir, arima modeli, verimlilik analizi, Ljung-Box Q, MAPE, APA 7, time series analysis SPSS',
    lastModified: '2026-12-30T15:10:00.000Z',
    coverImage: 'zaman-serisi-arima-kpi-verimlilik-spss-kapak-tr.webp',
    coverImageEn: 'time-series-analysis-spss-arima-kpi-cover-en.webp',
    tr: {
      title: 'Firma Verimlilik Ölçümünde Zaman Serisi Analizi: KPI Trendleri, ARIMA ve SPSS Expert Modeler',
      description: 'İşletme verimlilik ve zaman serisi analizi için SPSS Expert Modeler, ARIMA, üstel düzeltme, KPI trend analizi, Ljung-Box Q, MAPE ve APA 7.',
      summary: '- İşletme ve ekonometri çalışmalarında KPI performans göstergelerinin trend, mevsimsellik ve döngüsellik ayrıştırmasını açıklar.\n- SPSS Zaman Serisi Analizi (Define Date and Time + Expert Modeler), Üstel Düzeltme ve ARIMA(p,d,q) kurulumunu adım adım gösterir.\n- Ljung-Box Q (p > .05) artık denetimi, MAPE tahmin doğruluğu ve 48 aylık üretim verimliliği APA 7 tablosunu sunar.',
      coverAlt: 'Zaman serisi analizi, ARIMA modeli, KPI trend ayrıştırma, SPSS Expert Modeler, Ljung-Box Q ve MAPE kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Firma Verimlilik Ölçümünde Zaman Serisi Analizi: KPI Trendleri, ARIMA ve SPSS Expert Modeler

İşletme verimliliği ve operasyon yönetiminde **zaman serisi analizi**, aylık KPI göstergelerindeki trend ve mevsimsellik örüntülerini [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) **Expert Modeler** ile **ARIMA** veya üstel düzeltme modellerine dönüştürme, **Ljung-Box Q** ile artık bağımsızlığını doğrulama ve gelecek tahminlerini APA 7 biçiminde raporlama sürecidir. Sıralı verilerde otokorelasyonu yok sayan standart regresyon yanıltıcı sonuç verir.

## 1. KPI Nedir? Trend Analizi ve Verimlilik Bileşenlerinin Ayrıştırılması

Peki **kpi nedir** ve **trend analizi nedir**? KPI (Key Performance Indicator — Temel Performans Göstergesi), bir firmanın stratejik verimlilik hedeflerine ulaşma hızını sayısal olarak izleyen ölçüttür (ör. kişi başı üretim çıktısı, çevrim süresi, hata oranı veya aylık net kâr marjı). Peki **zaman serisi nedir**? Bu KPI metriklerinin eşit zaman aralıklarında (haftalık, aylık, çeyreklik) kronolojik olarak kaydedilmesiyle oluşan gözlem dizisidir.

Sağlıklı bir kurumsal **verimlilik analizi** yapabilmek için seri dört temel bileşene ayrılır: uzun dönemli yönelim (**Trend**), takvime bağlı tekrarlayan dalgalanma (**Mevsimsellik**), makroekonomik **Döngüsellik** ve rastgele **Düzensiz Hata**. SPSS Forecasting modülünde bu bileşenleri modelleyen iki ana yaklaşım karşılaştırılmıştır:

| Modelleme Yaklaşımı | Temel Mekanizma | En Güçlü Kullanım Senaryosu | Temel Akademik Referans |
| :--- | :--- | :--- | :--- |
| **Üstel Düzeltme (Holt-Winters)** | Yakın dönem gözlemlere üstel olarak artan ağırlık verir | Kısa–orta uzunlukta (24–48 ay) belirgin trend ve mevsimsel KPI serileri | Gardner (2006) |
| **ARIMA(p, d, q) / Mevsimsel SARIMA** | Gecikmeli otoregresyon (p), fark alma (d) ve hareketli ortalama (q) | Uzun seriler (≥ 48–60 dönem), karmaşık otokorelasyon ve ekonometrik yayınlar | Ljung & Box (1978) |
| **SPSS Expert Modeler** | Tüm aday ARIMA ve Üstel Düzeltme modellerini otomatik kıyaslar | En düşük BIC ve en yüksek Durağan R² veren optimal modeli seçmek | IBM SPSS Forecasting |

## 2. SPSS'te Zaman Serisi Analizi, Tarih Tanımlama ve Expert Modeler (ARIMA)

Araştırmacıların SPSS'te en sık atladığı ilk adım, veri setine takvim periyodu tanımlamadan doğrudan model çalıştırmaya kalkışmaktır. Kronolojik periyot tanımlanmazsa SPSS mevsimsellik döngüsünü algılayamaz. Güvenilir bir tahmin modeli şu beş adımda yürütülür:

1. **Tarih Periyodu Tanımlama:** **Data > Define Date and Time** menüsünden serinizin sıklığına uygun seçeneği (ör. Years, Months — başlangıç 2023 Ay 1) tanımlayın; SPSS otomatik olarak *YEAR_*, *MONTH_* ve *DATE_* değişkenlerini üretir.
2. **Görsel Keşif ve Durağanlık:** **Analyze > Forecasting > Sequence Charts** ile KPI grafiğini çizdirin; belirgin yükseliş trendi veya büyüyen varyans varsa serinin durağan olmadığını (fark alma d ≥ 1 veya doğal logaritma dönüşümü gerektiğini) not edin.
3. **ACF ve PACF Denetimi:** **Analyze > Forecasting > Autocorrelations** penceresinde seriyi ekleyip ACF ve PACF grafiklerinde anlamlı gecikme (lag) çubuklarını gözlemleyin.
4. **Expert Modeler ve ARIMA Kurulumu:** **Analyze > Forecasting > Create Traditional Models** penceresine verimlilik KPI değişkenini **Dependent Variables** kutusuna aktarın. Method = **Expert Modeler** (veya özel **ARIMA**), **Statistics** altından **Stationary R-squared**, **R-squared**, **RMSE**, **MAPE**, **Normalized BIC**, **Parameter estimates** ve **Display forecasts** seçeneklerini işaretleyin.
5. **Tahmin Ufku ve Güven Aralığı:** **Options** sekmesinden ileri tahmin dönemini (ör. sonraki 6 veya 12 ay) ve **Plots** altından **Residual ACF / Residual PACF** grafiklerini açarak modeli çalıştırın.

## 3. Model Doğrulama Ölçütleri: Ljung-Box Q, Durağan R² ve MAPE

Peki **arima nedir** ve kurulan **arima modeli** hakemli dergilerde nasıl doğrulanır? ARIMA(p, d, q) modeli; seriyi *d* kez fark alarak durağanlaştırdıktan sonra geçmiş değerlerin (*p*) ve geçmiş tahmin hatalarının (*q*) bugünkü KPI değerini nasıl açıkladığını modeller. Kurulan modelin bilimsel geçerliliği üç temel ölçüt üzerinden raporlanır:

- **Ljung-Box Q Beyaz Gürültü Testi (Ljung & Box, 1978):** Modelin artık (residual) hatalarında açıklanmamış otokorelasyon kalmamalıdır. Model Statistics tablosundaki Ljung-Box Q değerinin **p > .05** çıkması artıkların rastgele beyaz gürültü olduğunu ve modelin doğru kurulduğunu kanıtlar.
- **Durağan R² (Stationary R²):** Trend veya mevsimsellik içeren serilerde klasik R² yapay olarak .95 çıkabilir; bu nedenle modelin gerçek katkısını gösteren **Stationary R²** mutlaka birlikte sunulmalıdır.
- **MAPE ve RMSE Tahmin Doğruluğu (Hyndman & Koehler, 2006):** Ortalama Mutlak Yüzde Hata (**MAPE**), tahmin sapmasını yüzde cinsinden özetler; yönetim ve operasyon literatüründe **MAPE < %10** yüksek tahmin doğruluğu, **%10–%20** iyi tahmin olarak yorumlanır.

## 4. Örnek 48 Aylık Üretim Verimliliği KPI Senaryosu ve APA 7 Tablosu

Aşağıdaki gösterim amaçlı sanayi işletmesi çalışması (T = 48 ay, 2023–2026), aylık kişi başı üretim verimliliği indeksini SPSS Expert Modeler ile modellemekte ve sonraki 6 ay için talep/kapasite öngörüsü üretmektedir.

| Model ve Uyum Ölçütü (T = 48 Ay) | Seçilen Model: ARIMA(1,1,1)(0,1,1)₁₂ | Akademik Referans / Eşik | Değerlendirme |
| :--- | :---: | :---: | :--- |
| **Durağan R² (Stationary R²)** | **.74** | > .50 güçlü açıklayıcılık | Güçlü model katkısı |
| **Klasik R²** | .91 | 0 – 1 aralığı | Yüksek toplam uyum |
| **MAPE (Ort. Mutlak Yüzde Hata)** | **%4,82** | < %10 yüksek doğruluk | Yüksek tahmin kesinliği |
| **RMSE / Normalized BIC** | 2.14 / 1.86 | Düşük değer daha iyi | Aday modeller arası en düşük |
| **Ljung-Box Q(16)** | **13.40 (p = .64)** | p > .05 (beyaz gürültü) | Artıklarda otokorelasyon yok |

*Not.* Mevsimsel AR(1) katsayısı φ₁ = 0.62 (SH = 0.14, t = 4.43, p < .001), mevsimsel MA(1) katsayısı θ₁₂ = 0.54 (SH = 0.15, t = 3.60, p = .001).

**APA 7 Örnek Raporlama Cümlesi:** Kırk sekiz aylık üretim verimliliği KPI serisi, SPSS Expert Modeler aracılığıyla ekonometrik tahminleme kapsamında modellenmiştir (Appelbaum vd., 2018; Gardner, 2006). Hem doğrusal trend hem 12 aylık mevsimsellik farkı gerektiren seri için en düşük BIC değerini üreten ARIMA(1,1,1)(0,1,1)₁₂ modeli seçilmiştir. Model durağan varyansın %74'ünü açıklamış (Stationary R² = .74) ve yüksek öngörü doğruluğu sergilemiştir, MAPE = %4,82, RMSE = 2.14 (Hyndman & Koehler, 2006). Ljung-Box testi artık hataların beyaz gürültü varsayımını karşıladığını doğrulamıştır, Q(16) = 13.40, p = .64 (Ljung & Box, 1978).

Departman ve çalışma modeline göre çalışan performans farkları için [korelasyon analizi ve İki Yönlü ANOVA](/blog/spss-ile-isletmeniz-uzerine-analizler), sektör içi rakip kıyaslaması için [marka konumlandırma ve benchmarking SPSS](/blog/spss-ile-rakip-firma-analizleri), müşteri memnuniyeti yordayıcıları için [çoklu regresyon ve SERVQUAL analizi](/blog/tuketici-arastirmalari-icin-spss-analizi) rehberlerimize göz atabilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### ARIMA(p, d, q) modelindeki p, d ve q harfleri ne anlama gelir?

p serinin geçmiş değerlerine dayanan otoregresyon derecesini, d seriyi durağanlaştırmak için alınan fark sayısını, q ise geçmiş dönem tahmin hatalarını kullanan hareketli ortalama derecesini gösterir.

### Sağlıklı bir ARIMA tahmin modeli için en az kaç dönemlik veri gerekir?

Mevsimsellik içermeyen temel üstel düzeltme modelleri için en az 24–30 dönem, mevsimsel ARIMA (SARIMA) modellerinin güvenilir tahmin üretmesi için ise en az 48–60 aylık (4–5 tam döngülük) veri önerilir.

### Ljung-Box Q testi p < .05 çıkarsa model neden yeniden kurulmalıdır?

p < .05 sonucu modelin artık hatalarında hâlâ sistemli otokorelasyon kaldığını gösterir; bu durumda p/q dereceleri artırılmalı veya mevsimsel bileşen eklenerek beyaz gürültü sağlanmalıdır (Ljung & Box, 1978).

### İşletme tahminlemesinde Üstel Düzeltme mi yoksa ARIMA mı tercih edilmelidir?

Kısa serilerde ve saf mevsimsel satış/verimlilik verilerinde Holt-Winters üstel düzeltme son derece kararlıdır (Gardner, 2006); daha uzun ekonometrik serilerde ve dışsal açıklayıcı değişkenler (ARIMAX) eklendiğinde ARIMA üstünlük sağlar.

## 6. Kurumsal Verimlilik ve Tahminleme Çalışmalarınız İçin Uzman SPSS Desteği

İşletme, ekonometri ve endüstri mühendisliği makaleleriyle lisansüstü tezlerde **zaman serisi analizi**, KPI trend ayrıştırma, SPSS Expert Modeler / ARIMA seçimi, Ljung-Box Q doğrulaması ve MAPE öngörü tabloları teknik hassasiyet gerektirir. Kutup Akademi doktora düzeyindeki ekibi; tarih tanımlı .sav veri dosyası, tam .spv çıktısı, syntax ve yayına hazır APA 7 tablolarını zamanında teslim eder.

Teknik analiz aşamalarımızı görmek için [SPSS veri analizi](/spss-veri-analizi-yaptirma-2) sayfamızı inceleyebilir, çalışmanıza özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Gardner, E. S., Jr. (2006). Exponential smoothing: The state of the art—Part II. *International Journal of Forecasting*, 22(4), 637–666. https://doi.org/10.1016/j.ijforecast.2006.03.005
- Hyndman, R. J., & Koehler, A. B. (2006). Another look at measures of forecast accuracy. *International Journal of Forecasting*, 22(4), 679–688. https://doi.org/10.1016/j.ijforecast.2006.03.001
- Ljung, G. M., & Box, G. E. P. (1978). On a measure of lack of fit in time series models. *Biometrika*, 65(2), 297–303. https://doi.org/10.1093/biomet/65.2.297`,
    },
    en: {
      title: 'Time Series Analysis SPSS Guide: Corporate KPIs, ARIMA & Expert Modeler',
      description: 'Run time series analysis SPSS workflows for productivity and KPIs: Expert Modeler, ARIMA(p,d,q), Exponential Smoothing, Ljung-Box Q, and MAPE.',
      summary: '- Decomposes corporate productivity KPIs into trend, seasonality, cyclicality, and irregular error components.\n- Guides researchers through SPSS Define Date and Time, Expert Modeler, Holt-Winters Exponential Smoothing, and ARIMA(p,d,q).\n- Validates white-noise residuals via Ljung-Box Q (p > .05), Stationary R², and MAPE in a worked 48-month APA 7 table.',
      coverAlt: 'Time series analysis SPSS guide cover showing ARIMA model, KPI productivity trend, Ljung-Box Q test, and MAPE accuracy',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Time Series Analysis SPSS Guide: Corporate KPIs, ARIMA & Expert Modeler

Conducting a **time series analysis SPSS** study in operations and econometrics allows researchers to decompose KPI productivity trends and seasonality via **Expert Modeler**, **Exponential Smoothing**, and **ARIMA** in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics), verify white-noise residuals with **Ljung-Box Q**, and report multi-period forecasts under APA 7 guidelines. Standard OLS fails when sequential data are autocorrelated.

## 1. Decomposing Corporate KPIs: Trend, Seasonality, and Model Choice

Key Performance Indicators (KPIs)—such as output per labor hour, defect rates, cycle times, or monthly operating margin—form chronological time series whenever recorded at equal intervals. Sound productivity forecasting separates each series into four structural components: long-term **Trend**, calendar-bound **Seasonality**, macroeconomic **Cyclicality**, and random **Irregular Noise**. Compare the two core SPSS Forecasting families below:

| Forecasting Family | Modeling Mechanism | Optimal Research Scenario | Seminal Reference |
| :--- | :--- | :--- | :--- |
| **Exponential Smoothing (Holt-Winters)** | Assigns exponentially decaying weights to older periods | Short-to-medium series (24–48 months) with clear trend and seasonality | Gardner (2006) |
| **ARIMA(p, d, q) / Seasonal SARIMA** | Combines autoregression (p), differencing (d), and moving average (q) | Longer series (≥ 48–60 periods) with complex autocorrelation structures | Ljung & Box (1978) |
| **SPSS Expert Modeler** | Screens candidate ARIMA and Smoothing specifications automatically | Selecting the lowest-BIC, highest Stationary R² specification objectively | IBM SPSS Forecasting |

## 2. Step-by-Step Time Series Analysis SPSS Workflow and Expert Modeler

Skipping calendar definition is the single most frequent SPSS forecasting mistake: without explicit periodicity, SPSS cannot identify seasonal lags. Follow these five steps to build a reproducible model:

1. **Define Calendar Periodicity:** Navigate to **Data > Define Date and Time**, choose your sampling frequency (e.g., Years, Months starting January 2023), and let SPSS generate *YEAR_*, *MONTH_*, and *DATE_* index variables automatically.
2. **Inspect Stationarity Visually:** Plot your productivity KPI via **Analyze > Forecasting > Sequence Charts**; an upward drift or widening variance signals non-stationarity requiring differencing (d ≥ 1) or log transformation.
3. **Check ACF and PACF Correlograms:** Open **Analyze > Forecasting > Autocorrelations** to examine significant autocorrelation and partial autocorrelation spikes across lags.
4. **Configure Expert Modeler / ARIMA:** Go to **Analyze > Forecasting > Create Traditional Models**, move your productivity KPI into **Dependent Variables**, select **Expert Modeler** (or manual **ARIMA**), and check **Stationary R-squared**, **R-squared**, **RMSE**, **MAPE**, **Normalized BIC**, **Parameter estimates**, and **Display forecasts** under **Statistics**.
5. **Set Forecast Horizon & Diagnostics:** Under **Options**, specify future forecast periods (e.g., next 6 or 12 months); under **Plots**, enable **Residual ACF** and **Residual PACF** to confirm no unmodeled autocorrelation remains.

## 3. Model Validation Metrics: Ljung-Box Q, Stationary R², and MAPE

Peer reviewers in forecasting and operations journals evaluate time-series rigor across three mandatory diagnostic criteria rather than relying on raw R² alone:

- **Ljung-Box Q White-Noise Test (Ljung & Box, 1978):** Residuals must behave like independent random noise. A non-significant **Ljung-Box Q (p > .05)** confirms that no systematic autocorrelation was left unmodeled.
- **Stationary R²:** Because trending series artificially inflate traditional R² near .95, **Stationary R²** measures genuine improvement over a simple baseline mean model and should always be reported alongside R².
- **MAPE and RMSE Accuracy (Hyndman & Koehler, 2006):** Mean Absolute Percentage Error (**MAPE**) expresses forecast error intuitively in percentage terms; **MAPE < 10%** indicates high forecasting accuracy, whereas **10%–20%** reflects good operational precision.

In addition to baseline accuracy, real-world corporate KPI series frequently experience structural breaks caused by supply-chain shocks, ERP migrations, or abrupt pricing shifts. Inside SPSS Expert Modeler, activating automatic outlier detection flags Additive, Level Shift, and Innovational outliers so transient disruptions do not distort long-term AR or MA parameter estimates. Always pair point forecasts with their 95% Upper and Lower Confidence Limits (UCL and LCL) in executive reports, and evaluate out-of-sample holdout performance across the final six historical periods whenever sample length permits, ensuring that reported forecasting precision generalizes reliably beyond in-sample curve fitting.

## 4. Worked 48-Month Manufacturing KPI Forecast (T = 48) and APA 7 Table

The illustrative industrial productivity cohort below (T = 48 monthly periods, 2023–2026) models output per employee via SPSS Expert Modeler to produce a 6-month capacity forecast.

| Fit & Diagnostic Metric (T = 48 Months) | Selected Model: ARIMA(1,1,1)(0,1,1)₁₂ | Academic Benchmark | Interpretation |
| :--- | :---: | :---: | :--- |
| **Stationary R²** | **.74** | > .50 strong contribution | Strong explanatory lift |
| **Traditional R²** | .91 | 0 – 1 scale | High overall tracking |
| **MAPE (Mean Absolute % Error)** | **4.82%** | < 10% high accuracy | High forecast precision |
| **RMSE / Normalized BIC** | 2.14 / 1.86 | Lower is superior | Optimal among candidates |
| **Ljung-Box Q(16)** | **13.40 (p = .64)** | p > .05 (white noise) | Independent residuals verified |

*Note.* Seasonal AR(1) parameter φ₁ = 0.62 (SE = 0.14, t = 4.43, p < .001); seasonal MA(1) parameter θ₁₂ = 0.54 (SE = 0.15, t = 3.60, p = .001).

**Sample APA 7 Results Paragraph:** Forty-eight monthly productivity KPI observations were analyzed via SPSS Expert Modeler (Appelbaum et al., 2018; Gardner, 2006). Accounting for both linear trend and 12-month seasonality, the lowest-BIC specification was ARIMA(1,1,1)(0,1,1)₁₂, explaining 74% of stationary variance (Stationary R² = .74) with high forecast precision, MAPE = 4.82%, RMSE = 2.14 (Hyndman & Koehler, 2006). Residual diagnostics confirmed white-noise independence, Ljung-Box Q(16) = 13.40, p = .64 (Ljung & Box, 1978).

To evaluate cross-sectional departmental differences, read our [correlation analysis SPSS guide](/en/blog/spss-ile-isletmeniz-uzerine-analizler); for brand positioning against rivals, see [competitor analysis SPSS](/en/blog/spss-ile-rakip-firma-analizleri); for service-quality loyalty models, visit [multiple regression SPSS analysis](/en/blog/tuketici-arastirmalari-icin-spss-analizi).

## 5. Frequently Asked Questions (FAQ)

### What do the parameters p, d, and q represent in ARIMA(p, d, q)?

p specifies autoregressive lags of prior values, d denotes the differencing order needed to achieve stationarity, and q indicates moving-average lags of prior forecast errors.

### How many time periods are required for reliable ARIMA modeling?

Basic exponential smoothing works reliably with 24 to 30 periods, whereas seasonal ARIMA (SARIMA) models generally require at least 48 to 60 monthly periods (4 to 5 full seasonal cycles) for stable parameter estimation.

### Why does a significant Ljung-Box Q (p < .05) invalidate a forecast model?

A significant Ljung-Box Q statistic signals remaining autocorrelation inside the residuals, indicating that higher AR/MA orders or seasonal terms are needed before trusting out-of-sample forecasts (Ljung & Box, 1978).

### Should I choose Exponential Smoothing or ARIMA for business KPI forecasting?

Holt-Winters exponential smoothing excels on shorter, strongly seasonal operational series (Gardner, 2006), whereas ARIMA/ARIMAX offers greater flexibility on longer econometric series and exogenous predictor inputs.

## 6. Expert Support for Corporate Productivity and Econometric Studies

Delivering publication-ready **time series analysis SPSS** studies—from calendar setup and Expert Modeler selection to Ljung-Box Q residual audits, MAPE benchmarks, and APA 7 tables—requires specialized econometric rigor. Kutup Akademi's doctoral team delivers date-indexed .sav datasets, complete .spv outputs, reproducible syntax, and journal-ready Word tables.

Explore our technical workflow on the [SPSS data analysis](/en/spss-veri-analizi-yaptirma-2) page, submit your scope via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Gardner, E. S., Jr. (2006). Exponential smoothing: The state of the art—Part II. *International Journal of Forecasting*, 22(4), 637–666. https://doi.org/10.1016/j.ijforecast.2006.03.005
- Hyndman, R. J., & Koehler, A. B. (2006). Another look at measures of forecast accuracy. *International Journal of Forecasting*, 22(4), 679–688. https://doi.org/10.1016/j.ijforecast.2006.03.001
- Ljung, G. M., & Box, G. E. P. (1978). On a measure of lack of fit in time series models. *Biometrika*, 65(2), 297–303. https://doi.org/10.1093/biomet/65.2.297`,
    },
  },
  {
    slug: 'spss-ile-isletmeniz-uzerine-analizler',
    keywords: 'korelasyon analizi, korelasyon nedir, korelasyon analizi nedir, pearson korelasyon, spearman korelasyon, iki yönlü anova, faktöriyel anova, örgütsel performans, APA 7, correlation analysis SPSS',
    lastModified: '2026-12-30T15:10:00.000Z',
    coverImage: 'korelasyon-pearson-spearman-iki-yonlu-anova-spss-kapak-tr.webp',
    coverImageEn: 'correlation-analysis-spss-pearson-spearman-anova-cover-en.webp',
    tr: {
      title: 'İşletme Araştırmalarında Korelasyon Analizi (Pearson & Spearman) ve İki Yönlü Faktöriyel ANOVA',
      description: 'İşletme araştırmalarında korelasyon analizi (Pearson r, Spearman rho), katsayı yorumu, SPSS İki Yönlü Faktöriyel ANOVA etkileşimi ve APA 7.',
      summary: '- İşletme ve örgütsel davranış çalışmalarında Pearson r, Spearman rho ve Kendall tau-b korelasyon analizi seçim kurallarını açıklar.\n- Korelasyon katsayısı yorum eşikleri (Schober vd., 2018; Akoglu, 2018) ile korelasyon–nedensellik ayrımını netleştirir.\n- SPSS İki Yönlü Faktöriyel ANOVA etkileşim grafiği, kısmi eta kare ve N=216 örgütsel performans APA 7 tablolarını sunar.',
      coverAlt: 'Korelasyon analizi, Pearson r, Spearman rho, SPSS İki Yönlü Faktöriyel ANOVA etkileşim grafiği ve APA 7 kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# İşletme Araştırmalarında Korelasyon Analizi (Pearson & Spearman) ve İki Yönlü Faktöriyel ANOVA

İşletme ve örgütsel davranış araştırmalarında **korelasyon analizi**, iş tatmini, örgütsel bağlılık ve performans arasındaki ilişkinin yönünü ve gücünü [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics) ile **Pearson r** veya **Spearman rho** katsayılarıyla ölçme; ardından **İki Yönlü Faktöriyel ANOVA** ile departman ve çalışma modeli etkileşimlerini APA 7 biçiminde raporlama sürecidir. Doğru katsayı seçimi hakem güveninin temelidir.

## 1. Korelasyon Nedir? Pearson ve Spearman Korelasyon Seçim Tablosu

Peki **korelasyon nedir** ve **korelasyon analizi nedir**? Korelasyon, iki değişkenin birlikte değişim yönünü ve şiddetini **−1 ile +1** arasında özetleyen boyutsuz ilişki ölçütüdür. Katsayının **+1'e** yaklaşması güçlü pozitif (biri artarken diğeri de artar), **−1'e** yaklaşması güçlü negatif (biri artarken diğeri azalır), **0'a** yaklaşması ise doğrusal ilişki yokluğunu gösterir (Schober vd., 2018; Akoglu, 2018).

İşletme veri setinde hangi ilişki katsayısının seçileceği ölçüm düzeyine ve dağılıma bağlıdır:

| Korelasyon Katsayısı | Veri & Varsayım Koşulu | Ne Zaman Seçilir? | Temel Dikkat Noktası |
| :--- | :--- | :--- | :--- |
| **Pearson Korelasyon (r)** | Sürekli, normal dağılım, doğrusal ilişki, uç değer yok | Çok maddeli Likert boyut puanları, gelir, performans skoru | Uç değerlere (outliers) aşırı duyarlıdır; mutlaka saçılım grafiği çizilir |
| **Spearman Korelasyon (ρ)** | Sıralı (ordinal) veya çarpık dağılımlı sürekli veri | Küçük örneklem, tekil sıralı anket maddesi, monotonik eğrisel ilişki | Sıra numaraları (ranks) üzerinden hesaplandığı için uç değerlere dirençlidir |
| **Kendall Tau-b (τb)** | Küçük örneklem ve çok sayıda eşit/bağlı (tied) sıra değeri | 5'li tekil Likert maddeleri veya n < 30 sıralı yönetici değerlendirmeleri | Aynı sırada çok gözlem olduğunda Spearman'dan daha muhafazakâr ve kararlıdır |

Katsayının büyüklüğünü yorumlarken Schober, Boer ve Schwarte (2018) uluslararası referans eşikleri esas alınır: **|r| = .00–.10** ihmal edilebilir, **.10–.39** zayıf, **.40–.69** orta, **.70–.89** güçlü, **≥ .90** çok güçlü ilişki düzeyidir (sosyal ve işletme bilimlerinde .40–.65 arası ilişkiler pratikte oldukça yüksek kabul edilir).

## 2. SPSS'te Korelasyon Analizi ve İki Yönlü Faktöriyel ANOVA Adımları

Örgütsel çalışmalarda önce değişkenler arası **pearson korelasyon** veya **spearman korelasyon** matrisi kurulur, ardından iki kategorik örgütsel faktörün (ör. Departman × Hibrit/Ofis Çalışma Modeli) çalışan performansı üzerindeki ortak etkisi **iki yönlü anova** (diğer adıyla **faktöriyel anova**) ile test edilir:

1. **SPSS Korelasyon Matrisi:** **Analyze > Correlate > Bivariate** penceresine tüm sürekli ölçek puanlarını aktarın; normal dağılım varsa **Pearson**, çarpıklık veya sıralı veri varsa **Spearman** kutusunu işaretleyin, Test of Significance = **Two-tailed** ve **Flag significant correlations** açık kalsın.
2. **Saçılım Grafiği Denetimi:** **Graphs > Legacy Dialogs > Scatter/Dot > Simple Scatter** ile ilişkinin doğrusal olduğunu ve tek bir uç gözlemin katsayıyı yapay şişirmediğini doğrulayın.
3. **İki Yönlü Faktöriyel ANOVA Kurulumu:** **Analyze > General Linear Model > Univariate** penceresine performans puanını **Dependent Variable**, Departman (3 düzey) ve Çalışma_Modeli (2 düzey) değişkenlerini **Fixed Factor(s)** kutusuna yerleştirin.
4. **Etkileşim Grafiği ve Varsayımlar:** **Plots** sekmesinde yatay eksene Departman, ayrı çizgilere Çalışma_Modeli koyup **Add** düğmesine basın; **Options** altından **Descriptive statistics**, **Estimates of effect size** (kısmi η²) ve **Homogeneity tests** (Levene testi) kutularını işaretleyin.
5. **Etkileşim Önceliği Kuralı:** Çıktıda **Departman * Çalışma_Modeli** etkileşimi anlamlı (**p < .05**) çıkarsa, ana etkileri tek başına yorumlamak yerine etkileşim grafiği ve basit ana etkiler (EM Means + Bonferroni) üzerinden hangi departmanda hibrit çalışmanın fark yarattığını raporlayın.

## 3. Korelasyon Nedensellik Değildir: Ortak Varyans (r²) ve Kısmi Eta Kare

İki örgütsel değişken arasında r = .64 (p < .001) çıkması, birinin diğerinin doğrudan nedeni olduğunu tek başına kanıtlamaz; üçüncü bir karıştırıcı değişken (ör. liderlik kalitesi) her ikisini aynı anda yükseltiyor olabilir. Bu nedenle raporlamada katsayının karesi olan **ortak varyans (r² = .41, yani %41 paylaşılan varyans)** belirtilmeli ve deneysel/boylamsal tasarım yoksa nedensellik iddiasından kaçınılmalıdır. Faktöriyel ANOVA tarafında ise Lakens (2013) rehberliğiyle her ana etki ve etkileşim için mutlaka **kısmi eta kare (η²p)** raporlanmalıdır.

## 4. Örnek Örgütsel Performans Araştırması (N = 216) ve APA 7 Tabloları

Aşağıdaki gösterim amaçlı kurumsal çalışma (N = 216 beyaz yaka çalışan), örgütsel bağlılık, iş tatmini ve performans arasındaki ilişki matrisini ve 3×2 Departman × Çalışma Modeli faktöriyel ANOVA bulgularını özetlemektedir.

| Değişken (N = 216) | Ort. | SS | 1. İş Tatmini | 2. Örgütsel Bağlılık | 3. Performans |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **1. İş Tatmini (1–5)** | 3.74 | 0.68 | — | | |
| **2. Örgütsel Bağlılık (1–5)** | 3.58 | 0.72 | .61** | — | |
| **3. İş Performansı (0–100)** | 79.40 | 9.80 | **.58**** | **.64**** | — |

*Not.* ** p < .001 (iki yönlü Pearson r). Ek 3×2 İki Yönlü ANOVA sonuçları (Levene p = .39): Departman ana etkisi F(2, 210) = 4.18, p = .017, η²p = .04; Çalışma Modeli ana etkisi F(1, 210) = 9.45, p = .002, η²p = .04; **Departman × Çalışma Modeli etkileşimi F(2, 210) = 6.92, p = .001, η²p = .06**.

**APA 7 Örnek Raporlama Cümlesi:** Değişkenler arası ilişkiler Pearson korelasyon ile, departman ve çalışma modelinin performans üzerindeki ortak etkisi ise 3×2 iki yönlü faktöriyel ANOVA ile test edilmiştir (Appelbaum vd., 2018; Schober vd., 2018). Örgütsel bağlılık ile iş performansı arasında pozitif yönlü, orta–güçlü ve istatistiksel olarak anlamlı bir ilişki saptanmıştır, r(214) = .64, p < .001, r² = .41. Faktöriyel ANOVA sonucunda anlamlı bir Departman × Çalışma Modeli etkileşimi gözlenmiştir, F(2, 210) = 6.92, p = .001, η²p = .06 (Lakens, 2013); basit etkiler incelemesi hibrit çalışmanın Ar-Ge ve yazılım ekiplerinde ofis modeline kıyasla anlamlı performans artışı sağladığını (p < .001), satış ekibinde ise fark yaratmadığını göstermiştir.

Dönemsel KPI tahminlemesi için [zaman serisi ve ARIMA verimlilik analizi](/blog/spss-ile-firmanizin-verimlilik-analizleri), çoklu yordayıcı modelleri için [çoklu regresyon ve SERVQUAL analizi](/blog/tuketici-arastirmalari-icin-spss-analizi), Likert anket kodlaması için [Likert ölçeği ve SPSS veri girişi](/blog/spss-anket-verisi-analizi) rehberlerimizi inceleyebilirsiniz.

## 5. Sık Sorulan Sorular (SSS)

### Pearson korelasyon mu yoksa Spearman korelasyon mu seçilmelidir?

Her iki değişken de sürekli, yaklaşık normal dağılımlı ve doğrusal ilişkiliyse Pearson r; değişkenlerden en az biri sıralı, belirgin çarpık veya uç değer içeriyorsa Spearman rho (ρ) seçilmelidir (Akoglu, 2018).

### Korelasyon katsayısının negatif (eksi) çıkması ne anlama gelir?

Negatif işaret ilişkinin zayıf olduğunu değil, ters yönlü olduğunu gösterir: örneğin iş stresi arttıkça iş tatmini düşüyorsa r = −.54 güçlü bir ters yönlü ilişkiyi ifade eder.

### İki Yönlü ANOVA'da etkileşim anlamlı çıkarsa ana etkiler tek başına yorumlanır mı?

Hayır. Anlamlı etkileşim bir faktörün etkisinin diğer faktörün düzeylerine göre değiştiğini gösterir; bu yüzden ana etkiler yerine etkileşim grafiği ve Bonferroni düzeltmeli basit etkiler raporlanmalıdır.

### Korelasyon analizi ile regresyon analizi arasındaki fark nedir?

Korelasyon iki değişken arasındaki simetrik ilişkinin yönünü ve gücünü ölçer (bağımlı–bağımsız ayrımı yoktur); regresyon ise bir veya birden fazla bağımsız değişkenin bağımlı değişken üzerindeki yordayıcı etkisini denklemle modeller.

## 6. Örgütsel Davranış ve İşletme Tezleriniz İçin Uzman SPSS Desteği

İşletme, insan kaynakları ve yönetim makaleleriyle lisansüstü tezlerde **korelasyon analizi** varsayım kontrolleri, Pearson/Spearman seçimi, 3×2 İki Yönlü Faktöriyel ANOVA etkileşim grafikleri ve APA 7 raporlaması titiz istatistiksel doğrulama gerektirir. Kutup Akademi doktora düzeyindeki ekibi; temizlenmiş .sav veri dosyası, tam .spv çıktısı, syntax ve hakem standartlarında APA 7 tablolarını zamanında teslim eder.

Analiz ve yöntem danışmanlığı kapsamımız için [SPSS danışmanlık hizmeti](/spss-danismanlik-hizmeti) sayfamızı inceleyebilir, projenize özel net teklif için [fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize ulaşabilirsiniz.

## Kaynakça

- Akoglu, H. (2018). User's guide to correlation coefficients. *Turkish Journal of Emergency Medicine*, 18(3), 91–93. https://doi.org/10.1016/j.tjem.2018.08.001
- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863
- Schober, P., Boer, C., & Schwarte, L. A. (2018). Correlation coefficients: Appropriate use and interpretation. *Anesthesia & Analgesia*, 126(5), 1763–1768. https://doi.org/10.1213/ANE.0000000000002864`,
    },
    en: {
      title: 'Correlation Analysis SPSS Guide: Pearson r, Spearman rho & Two-Way Factorial ANOVA',
      description: 'Master correlation analysis SPSS workflows for business studies: Pearson r vs. Spearman rho cutoffs, Two-Way Factorial ANOVA interactions, APA 7.',
      summary: '- Clarifies selection rules among Pearson r, Spearman rho, and Kendall tau-b in organizational and business research.\n- Summarizes Schober et al. (2018) and Akoglu (2018) strength benchmarks alongside shared variance (r²) and causality safeguards.\n- Walks through SPSS Two-Way Factorial ANOVA interaction plots, partial eta squared, and a worked N=216 APA 7 organizational study.',
      coverAlt: 'Correlation analysis SPSS guide cover showing Pearson r, Spearman rho, Two-Way Factorial ANOVA interaction plot, and APA 7 table',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Correlation Analysis SPSS Guide: Pearson r, Spearman rho & Two-Way Factorial ANOVA

Executing a rigorous **correlation analysis SPSS** workflow in management research measures the direction and strength of association among continuous business constructs via **Pearson r** or **Spearman rho** in [IBM SPSS Statistics](https://www.ibm.com/products/spss-statistics), then tests joint Department × Work Mode interactions via **Two-Way Factorial ANOVA** under APA 7 guidelines. Accurate reporting anchors peer-review credibility.

## 1. Choosing Between Pearson r, Spearman rho, and Kendall tau-b

Correlation summarizes how strongly two variables covary on a dimensionless scale from **−1.00 to +1.00**, where positive values indicate co-movement in the same direction, negative values indicate inverse movement, and zero reflects absence of linear association (Schober et al., 2018; Akoglu, 2018). Match your organizational dataset's measurement scale and distribution to the optimal coefficient below:

| Correlation Coefficient | Data & Distributional Profile | Best Business Use Case | Key Methodological Caution |
| :--- | :--- | :--- | :--- |
| **Pearson's r** | Continuous, approximately normal, linear, outlier-free | Validated Likert composite scales, revenue, KPI performance | Highly sensitive to extreme outliers; always verify scatterplots |
| **Spearman's rho (ρ)** | Ordinal ranks or skewed continuous distributions | Small teams, single survey items, monotonic curved trends | Rank-based transformation resists extreme outlier distortion |
| **Kendall's tau-b (τb)** | Small samples with frequent tied rank scores | Single 5-point items or n < 30 executive ratings | More conservative and stable than Spearman under heavy ties |

When interpreting magnitude, apply Schober, Boer, and Schwarte's (2018) widely cited thresholds: **|r| = .00–.10** negligible, **.10–.39** weak, **.40–.69** moderate, **.70–.89** strong, and **≥ .90** very strong (in organizational and behavioral studies, correlations between .40 and .65 represent substantial real-world relationships).

## 2. Step-by-Step Correlation Analysis SPSS and Two-Way Factorial ANOVA

Management theses commonly pair a bivariate correlation matrix with a **Two-Way Factorial ANOVA** examining whether two categorical workplace factors interact to influence employee performance:

1. **Run the Bivariate Matrix:** Navigate to **Analyze > Correlate > Bivariate**, transfer your continuous scales, check **Pearson** (normal linear data) or **Spearman** (skewed/ordinal data), keep **Two-tailed** selected, and enable **Flag significant correlations**.
2. **Audit Linearity via Scatterplots:** Open **Graphs > Legacy Dialogs > Scatter/Dot > Simple Scatter** to confirm linear trends and ensure no isolated outlier inflates the correlation artificially.
3. **Specify Two-Way Factorial ANOVA:** Open **Analyze > General Linear Model > Univariate**, assign Employee_Performance to **Dependent Variable**, and enter Department (3 levels) and Work_Mode (2 levels) into **Fixed Factor(s)**.
4. **Enable Interaction Plots & Diagnostics:** Under **Plots**, map Department to the Horizontal Axis and Work_Mode to Separate Lines and click **Add**; under **Options**, request **Descriptive statistics**, **Estimates of effect size** (partial η²), and **Homogeneity tests** (Levene's test).
5. **Prioritize the Interaction Term:** Whenever the **Department * Work_Mode** interaction is significant (**p < .05**), avoid interpreting main effects in isolation—inspect the interaction profile plot and Bonferroni-adjusted simple main effects to pinpoint exactly where the factor gap occurs.

## 3. Correlation Is Not Causation: Shared Variance (r²) and Partial Eta Squared

Observing r = .64 (p < .001) between organizational commitment and job performance never establishes causation by itself; an unmeasured third variable such as transformational leadership may drive both simultaneously. Always report shared variance (**r² = .41**, or 41% shared variance) without claiming causal direction in cross-sectional designs, and accompany every factorial ANOVA F-ratio with **partial eta squared (η²p)** per Lakens (2013).

## 4. Worked Organizational Performance Study (N = 216) and APA 7 Tables

The illustrative corporate cohort below (N = 216 white-collar employees) reports bivariate Pearson correlations alongside a 3×2 Department × Work Mode Two-Way Factorial ANOVA.

| Variable (N = 216) | M | SD | 1. Job Satisfaction | 2. Org. Commitment | 3. Performance |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **1. Job Satisfaction (1–5)** | 3.74 | 0.68 | — | | |
| **2. Org. Commitment (1–5)** | 3.58 | 0.72 | .61** | — | |
| **3. Job Performance (0–100)** | 79.40 | 9.80 | **.58**** | **.64**** | — |

*Note.* ** p < .001 (two-tailed Pearson r). Companion 3×2 Two-Way ANOVA (Levene p = .39): Department main effect F(2, 210) = 4.18, p = .017, η²p = .04; Work Mode main effect F(1, 210) = 9.45, p = .002, η²p = .04; **Department × Work Mode interaction F(2, 210) = 6.92, p = .001, η²p = .06**.

**Sample APA 7 Results Paragraph:** Bivariate associations were examined using Pearson correlations, while joint departmental and work-mode differences were tested with a 3×2 two-way factorial ANOVA (Appelbaum et al., 2018; Schober et al., 2018). Organizational commitment correlated moderately to strongly with job performance, r(214) = .64, p < .001, r² = .41. The factorial ANOVA revealed a statistically significant Department × Work Mode interaction, F(2, 210) = 6.92, p = .001, η²p = .06 (Lakens, 2013); simple effects showed that hybrid schedules improved performance significantly in R&D and software teams (p < .001) but showed no difference in sales teams.

For multi-period KPI forecasting, see our [time series analysis SPSS guide](/en/blog/spss-ile-firmanizin-verimlilik-analizleri); for multivariable satisfaction predictors, visit [multiple regression SPSS analysis](/en/blog/tuketici-arastirmalari-icin-spss-analizi); for survey preparation, read [SPSS survey data analysis](/en/blog/spss-anket-verisi-analizi).

## 5. Frequently Asked Questions (FAQ)

### When should I run Spearman rho instead of Pearson r?

Choose Pearson r for continuous, approximately normal, linear pairs without extreme outliers; switch to Spearman rho (ρ) whenever either variable is ordinal, heavily skewed, or nonlinearly monotonic (Akoglu, 2018).

### Does a negative correlation coefficient mean a weak relationship?

No. The minus sign indicates direction rather than strength: r = −.54 represents a substantial inverse relationship where increases in one variable coincide with decreases in the other.

### Should main effects be interpreted alone when a Two-Way ANOVA interaction is significant?

No. A significant interaction shows that one factor's effect depends on the level of the second factor; report the interaction profile plot and Bonferroni-adjusted simple effects instead.

### How does correlation differ from linear regression?

Correlation quantifies symmetric co-movement between two variables without designating a predictor or outcome, whereas linear regression estimates directional prediction equations and explained variance from one or more predictors.

## 6. Expert Support for Business and Organizational Behavior Research

Delivering publication-ready **correlation analysis SPSS** workflows—from Pearson/Spearman assumption screening and Two-Way Factorial ANOVA interaction plots to APA 7 matrices—requires disciplined statistical expertise. Kutup Akademi's doctoral team provides cleaned .sav datasets, complete .spv outputs, reproducible syntax, and journal-ready Word tables.

Explore targeted review options on our [SPSS consulting service](/en/spss-danismanlik-hizmeti) page, submit your research scope via our [price quote form](/en/fiyat-talebi), or message our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Akoglu, H. (2018). User's guide to correlation coefficients. *Turkish Journal of Emergency Medicine*, 18(3), 91–93. https://doi.org/10.1016/j.tjem.2018.08.001
- Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist*, 73(1), 3–25. https://doi.org/10.1037/amp0000191
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863
- Schober, P., Boer, C., & Schwarte, L. A. (2018). Correlation coefficients: Appropriate use and interpretation. *Anesthesia & Analgesia*, 126(5), 1763–1768. https://doi.org/10.1213/ANE.0000000000002864`,
    },
  },
  {
    slug: 'ingilizce-tez-yazma',
    keywords: 'İngilizce tez yazımı, akademik İngilizce, tez danışmanlığı, akademik dil, English thesis writing',
    lastModified: '2026-12-04T00:00:00.000Z',
    tr: {
      title: 'İngilizce Tez Yazımında Akademik Dil Rehberi',
      description: 'Kendi İngilizce tezinizi yazarken akademik dil, bölüm yapısı, kaynak kullanımı ve etik editoryal destek ilkelerini öğrenin.',
      summary: '- İngilizce tez araştırmacı tarafından yazılır.\n- Danışmanlık, akademik dil ve yapı hakkında gerekçeli geri bildirim sunar.\n- Kaynaklar, yorumlar ve nihai metin araştırmacının sorumluluğundadır.',
      introduction: 'İngilizce tez yazmak yalnızca bir metni başka dile çevirmek değildir. Araştırma sorusunu açık kurmak, yöntem tercihlerini gerekçelendirmek ve kanıt ile yorum arasındaki sınırı korumak gerekir.',
      goal: 'Amaç, araştırmacının kendi tezini alanının akademik söylemine uygun, tutarlı ve denetlenebilir biçimde geliştirebilmesidir. Tezin yapısı ve yöntemi için [tez danışmanlığı](/tez-danismanligi), biçim ve dil kontrolü için [tez biçim ve dil incelemesi](/tez-duzenleme-hizmetleri) sayfasına bakabilirsiniz.',
      steps: [
        'Üniversitenizin tez kılavuzunu ve kullanmanız gereken İngilizce çeşidini belirleyin.',
        'Araştırma sorusu, temel kavramlar ve yöntem için tutarlı bir terim listesi oluşturun.',
        'Giriş, literatür, yöntem, bulgular ve tartışma bölümlerinin aynı araştırma odağını koruduğunu denetleyin.',
        'İddiaların gücünü kullanılan kanıtın ve araştırma tasarımının sınırlarıyla eşleştirin.',
        'Son metni kaynak, dil, biçim ve kurum kuralları bakımından ayrı turlarda kontrol edin.',
      ],
      checks: ['Kaynak ile araştırmacının yorumu açıkça ayrılıyor.', 'Terimler ve zaman kullanımı metin boyunca tutarlı.', 'Doğrudan alıntılar ve parafrazlar doğru biçimde kaynaklandırılmış.', 'Son kararlar ve nihai metin araştırmacıya ait.'],
      mistakes: ['Kaynağı yalnızca kelime değiştirerek veya çevirerek gizlemek.', 'Yöntem ve bulguların desteklemediği kesinlikte iddialar kurmak.', 'Editoryal önerileri anlamadan otomatik olarak kabul etmek.'],
      faq: [
        { question: 'İngilizce tez benim adıma yazılır mı?', answer: 'Hayır. Danışmanlık yalnızca araştırmacının kendi taslağına dil, yapı ve yöntem açısından geri bildirim verir.' },
        { question: 'Dil incelemesi neleri kapsar?', answer: 'Açıklık, akış, dil bilgisi, terim tutarlılığı ve akademik üslup hakkında gerekçeli öneriler sunulabilir.' },
      ],
    },
    en: {
      title: 'Academic Language Guide for Writing a Thesis in English',
      description: 'Learn academic language, section structure, source use, and ethical editorial support principles while writing your own thesis in English.',
      summary: '- The thesis is written by the researcher.\n- Consulting provides reasoned feedback on language and structure.\n- Sources, interpretations, and the final text remain the researcher’s responsibility.',
      introduction: 'Writing a thesis in English is more than translating a text. It requires a clear research question, justified methodological choices, and a visible distinction between evidence and interpretation.',
      goal: 'The goal is to help researchers develop their own thesis in a consistent, auditable form that fits the academic discourse of their field. For thesis structure and method, see [thesis consulting](/en/tez-danismanligi); for formatting and language checks, see [thesis formatting and language review](/en/tez-duzenleme-hizmetleri).',
      steps: ['Identify the institutional thesis guide and required variety of English.', 'Create a consistent terminology list for the question, concepts, and methods.', 'Check alignment across the introduction, literature, methods, findings, and discussion.', 'Match the strength of each claim to the evidence and design.', 'Review sources, language, formatting, and institutional rules in separate passes.'],
      checks: ['Sources and the researcher’s interpretation are clearly distinguished.', 'Terminology and tense remain consistent.', 'Quotations and paraphrases are cited correctly.', 'Final decisions and authorship remain with the researcher.'],
      mistakes: ['Concealing a source through word substitution or translation.', 'Making claims stronger than the method or findings support.', 'Accepting editorial suggestions without understanding them.'],
      faq: [
        { question: 'Will you write an English thesis for me?', answer: 'No. Consulting provides language, structure, and methodology feedback only on the researcher’s own draft.' },
        { question: 'What can language review cover?', answer: 'It can provide reasoned suggestions on clarity, flow, grammar, terminology, and academic style.' },
      ],
    },
  },
  {
    slug: 'intihal-dusurme',
    keywords: 'benzerlik raporu, intihal düşürme, iThenticate benzerlik raporu, Turnitin benzerlik oranı, DergiPark benzerlik raporu, tez benzerlik raporu, APA 7, similarity report',
    lastModified: '2026-12-22T12:00:00.000Z',
    coverImage: 'benzerlik-raporu-yorumlama-kapak-tr.webp',
    coverImageEn: 'similarity-report-interpretation-cover-en.webp',
    tr: {
      title: 'Benzerlik Raporu Yorumlama: Makale (iThenticate) ve Tez (Turnitin) Etik Rehberi',
      description: 'Benzerlik raporu nasıl yorumlanır? Makaleler için iThenticate ve DergiPark, tezler için Turnitin eşleşme ayrımı, etik sentez ve APA 7 atıf rehberi.',
      summary: '- Benzerlik raporu yüzdesi tek başına intihal kararı değildir; her eşleşme bağlam içinde incelenmelidir.\n- Makalelerde iThenticate ve DergiPark, tezlerde Turnitin kuralları ile tek kaynak (%1–%3) sınırı esastır.\n- Yapay kelime değişimi yerine özgün sentez ve APA 7 atıf bütünlüğü bilimsel güvenilirliği korur.',
      coverAlt: 'Benzerlik raporu yorumlama, iThenticate, Turnitin, DergiPark eşleşme türü ayrımı, APA 7 atıf kontrolü ve COPE yayın etiği kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Benzerlik Raporu Yorumlama: Makale (iThenticate) ve Tez (Turnitin) Etik Rehberi

**Benzerlik raporu**, iThenticate veya Turnitin gibi metin eşleştirme yazılımlarının bir akademik makaleyi, doçentlik dosyasını ya da lisansüstü tezi mevcut yayınlar ve tez arşivleriyle karşılaştırarak ürettiği metinsel örtüşme özetidir. Raporda çıkan toplam yüzde tek başına intihal kararı değildir; doğru yorumlama, her eşleşmenin kaynak türüne, alıntı kurallarına ve ilgili dergi ya da enstitü politikasına göre incelenmesini gerektirir.

Hakemli dergi gönderimi öncesinde yüksek görünen bir **iThenticate benzerlik raporu** veya tez tesliminde beklenmedik bir Turnitin oranı, akademisyenler ve lisansüstü öğrencilerde sıkça kaygı yaratır. Oysa yapay eş anlamlı kelime değişimleri yerine eşleşme türlerini ayırmak, özgün sentez kurmak ve APA 7 atıf bütünlüğünü doğrulamak hem yayın kalitesini yükseltir hem de etik riskleri ortadan kaldırır.

## 1. iThenticate, Turnitin ve DergiPark Benzerlik Raporu Arasındaki Farklar

Akademik yayın sürecinde kullanılan platformlar hedef kitleye ve teslim türüne göre ayrılır. Özellikle makale yazarları ile tez öğrencileri arasındaki sistem farkını bilmek doğru hazırlık için temel oluşturur:

| Özellik | iThenticate (Akademisyen & Makale) | DergiPark / TR Dizin Süreci | Turnitin (Yüksek Lisans, Doktora & Ödev) |
| :--- | :--- | :--- | :--- |
| **Birincil kullanıcı** | Öğretim üyeleri, doçentlik adayları, SCI/SSCI dergi editörleri | TR Dizin ve ulusal hakemli dergi yazarları | Lisansüstü tez yazarları, danışmanlar ve ders ödevleri |
| **Tarama havuzu** | Crossref / yayınlanmış akademik dergi, kitap ve bildiriler | Derginin tercihine göre iThenticate veya intihal.net / Turnitin | Akademik yayınlar + küresel öğrenci ödevi/tez deposu |
| **Kritik dikkat noktası** | Önceki kongre bildirisi veya tezden türetilen makalede öz-intihal beyanı | Dergi bazlı tek kaynak (%1–%3) ve kaynakça filtre kuralı | Depoya kaydetme (*no repository*) ayarı ve enstitü kılavuzu |

Türkiye'de hakemli makale gönderiminde **benzerlik raporu DergiPark** üzerinden yüklendiğinde dergi editörleri yalnızca toplam yüzdeye değil, özellikle Giriş ve Tartışma bölümlerindeki tekil kaynak yoğunluğuna odaklanır. Lisansüstü **tez benzerlik raporu** incelemelerinde ise YÖK ve enstitü yönergeleri belirleyicidir.

## 2. Turnitin Benzerlik Oranı Kaç Olmalı ve Nasıl Hesaplanır?

Araştırmacıların en sık sorduğu **"Turnitin benzerlik oranı kaç olmalı"** sorusunun evrensel tek bir sayısal yanıtı yoktur. Her dergi ve enstitü kendi üst sınırını (sıklıkla kaynakça hariç %15–%20 toplam ve tek kaynaktan %1–%3) ayrı ayrı tanımlar. **Turnitin benzerlik oranı hesaplama** mantığında yazılım, belge içindeki toplam kelime sayısına oranla veri tabanında eşleşen ardışık kelime dizilerini yüzdeler; ancak bağlamı ve alıntı niyetini ayırt edemez.

Akademik etik literatüründe intihal, başkasına ait fikir, veri veya ifadelerin uygun atıf verilmeden kendi çalışmasıymış gibi sunulmasıdır (Helgesson ve Eriksson, 2015). [COPE (Committee on Publication Ethics)](https://publicationethics.org/) ilkeleri, otomatik eşleştirme yazılımlarının yalnızca bir **ön tarama aracı** olduğunu ve nihai değerlendirmenin mutlaka uzman insan incelemesiyle yapılması gerektiğini vurgular. Bu nedenle:

- Toplam oranı %8 olan bir makalede tek bir kaynaktan atıfsız alınmış bir paragraf ciddi etik ihlal oluşturabilir.
- Kaynakça, ölçek maddeleri veya etik kurul onam metni filtrelenmeden tarandığında oran %25'in üzerine çıksa bile metinde intihal bulunmayabilir.

## 3. Eşleşme Türlerini Ayırma ve Etik Müdahale Tablosu

Bir **benzerlik raporu** incelenirken tüm renkli bloklara aynı işlemi uygulamak yerine eşleşmeleri dört sınıfa ayırarak ilerlemek gerekir:

| Eşleşme Türü | Tipik Örnek | Doğru ve Etik Müdahale |
| :--- | :--- | :--- |
| **Kaynakça ve Ön Sayfalar** | Kapak, onay sayfası, kurum adı, APA 7 kaynakça listesi | Dergi veya enstitü kılavuzuna göre tarama filtresinden hariç tutulup tutulmadığını kontrol edin. |
| **Standart Yöntem ve İstatistik Kalıpları** | "Veriler IBM SPSS Statistics 29 ile analiz edilmiştir", ölçek adları | Bilimsel terimleri yapay eş anlamlılarla bozmayın; standart teknik ifadeyi koruyun. |
| **Tırnak İçinde Doğrudan Alıntı** | Kavramsal tanımın veya kanun maddesinin tırnak ve sayfa numarasıyla aktarımı | APA 7'ye göre tırnak, yazar-yıl ve sayfa numarasını doğrulayın; aşırı uzun blokları özetleyin. |
| **Yüzeysel Parafraz / Atıfsız Örtüşme** | Kaynak cümlesinden yalnızca birkaç kelime değiştirilerek yazılan pasaj | Kaynağı yeniden okuyup temel fikri kendi bilimsel sentezinizle kurun ve eksiksiz atıf verin. |

## 4. "İntihal Düşürme" Yanılgısı Yerine 5 Adımda Özgün Sentez ve APA 7 Kontrolü

Arama motorlarında sıkça aranan **intihal düşürme** ifadesi çoğu zaman hatalı biçimde "kelime değiştirerek oranı aşağı çekme" gibi algılanır. Oysa akademik dürüstlük ve yayın kalitesi açısından yapılması gereken, raporu bir redaksiyon kontrol listesi gibi okuyup özgün sentezi güçlendirmektir:

1. **Dergi veya enstitü filtresini doğrulayın:** Kaynakça hariç/dâhil ayarı, 5 kelimeden kısa eşleşmelerin elenmesi ve tek kaynak üst sınırı kuralını kontrol edin.
2. **En büyük tekil kaynaklardan başlayın:** Sağ paneldeki kaynak listesini yüksekten düşüğe sıralayıp %1 ve üzeri örtüşme gösteren her bloğu bağlamında okuyun.
3. **Doğrudan alıntıları APA 7 ile eşleştirin:** Amerikan Psikoloji Derneği kılavuzuna (American Psychological Association, 2020) göre 40 kelimeden kısa doğrudan alıntılar çift tırnak içinde, 40 kelime ve üzeri alıntılar blok biçiminde ve sayfa numarasıyla verilmelidir.
4. **Yüzeysel aktarım (*patchwriting*) yerine çoklu sentez kurun:** Tek bir kaynağın cümle iskeletini korumak yerine, iki veya üç çalışmanın bulgusunu kendi araştırma sorunuz ekseninde karşılaştırarak kendi akademik cümlenizi yazın ve tüm kaynaklara atıf verin.
5. **Metin içi atıf ve kaynakça çapraz kontrolü yapın:** Metindeki her yazar-yıl kaydının kaynakçada doğrulanmış DOI bilgisiyle eşleştiğini teyit edin.

### Örnek: Yüzeysel Parafraz ile Özgün Akademik Sentez Farkı

- **Yüzeysel aktarım (*patchwriting*):** *"Otomatik eşleştirme yazılımları yalnızca bir ön tarama aracıdır ve nihai değerlendirme mutlaka uzman insan incelemesiyle yapılmalıdır."* (Kaynak cümle yapısı neredeyse aynen korunur.)
- **Özgün akademik sentez:** *"Helgesson ve Eriksson (2015) ile COPE rehberleri, metin eşleştirme oranlarının bağlamdan bağımsız okunamayacağını; editör ve danışmanların alıntı niyetini bizzat denetleyerek karar vermesi gerektiğini ortaya koymaktadır."*

## 5. ChatGPT ve Yapay Zekâ Araçlarıyla Yeniden Yazım Neden Risklidir?

Son dönemde sıkça gündeme gelen **ChatGPT intihal düşürme** veya otomatik yeniden yazıcı (*spinner*) araçlarını kullanmak, akademik yayınlarda ciddi riskler doğurur:

- Otomatik yeniden yazım, istatistiksel ve kuramsal terimleri bozarak hakem incelemesinde anında göze batan anlamsız ifadeler üretir.
- Görünmez karakter, beyaz nokta veya metni görsele çevirme gibi hileler Turnitin ve iThenticate tarafından **bütünlük uyarısı (*integrity flags*)** olarak işaretlenir ve doğrudan disiplin/etik incelemeye yol açar.
- Kurumunuzun izin verdiği yapay zekâ kullanımının şeffaf biçimde nasıl beyan edileceğini [Akademik Çalışmalarda Yapay Zekâ Kullanımını Şeffaf Beyan Etme](/blog/yapay-zeka-bypass) rehberimizde inceleyebilirsiniz.

## 6. Sık Sorulan Sorular (SSS)

### Turnitin veya iThenticate raporu nasıl alınır?

iThenticate erişimi genellikle üniversitelerin kütüphane ve dokümantasyon daireleri aracılığıyla akademisyenlere tanımlanır; Turnitin taraması ise tez danışmanları veya ilgili enstitü birimleri üzerinden gerçekleştirilir. Tarama öncesi "depoya ekleme (*no repository*)" seçeneğinin doğrulanması, sonraki taramada çalışmanın kendisiyle %100 eşleşmesini önler.

### Kendi tezinden üretilen makalede benzerlik yüksek çıkarsa ne yapılır?

Yüksek lisans veya doktora tezinden üretilen makalelerde tezin YÖK Ulusal Tez Merkezi'nde yayımlanmış olması nedeniyle yüksek örtüşme görülebilir. Bu durumda dergiye sunulan kapak mektubunda (*cover letter*) ve dipnotta makalenin ilgili tezden üretildiği açıkça beyan edilir.

### Ölçek maddeleri ve istatistik kalıpları oranı yükselttiğinde değiştirilmeli midir?

Hayır. Geçerliği kanıtlanmış ölçek maddelerini veya standart SPSS/AMOS raporlama terimlerini oranı düşürmek için bozmak bilimsel hata doğurur; bu eşleşmelerin teknik niteliği editöre veya danışmana kısa bir notla açıklanmalıdır.

### Benzerlik raporu incelemesi ve redaksiyon için editoryal destek alabilir miyim?

Evet. Belirli bir yüzde taahhüdü vermeden ve kaynak gizlemeden; atıf tutarlılığı, APA 7 kaynakça biçimi, doğru alıntı kuralları ve dil açıklığı açısından profesyonel redaksiyon geri bildirimi alabilirsiniz.

## Sonuç: Şeffaf ve Savunulabilir Akademik Kaynak Kullanımı

Hakemli dergi gönderimlerinden doçentlik dosyalarına, lisansüstü tezlerden ders ödevlerine kadar her **benzerlik raporu**, çalışmanızın atıf bütünlüğünü ve özgün sentez gücünü teslim öncesinde denetlemenizi sağlayan değerli bir kalite kontrol aracıdır. Kaynakça çapraz kontrolü, yazım kılavuzu uyumu ve akademik redaksiyon için [Tez Düzenleme Hizmetleri](/tez-duzenleme-hizmetleri) sayfamızı; makale ve tez taslaklarında bölüm bazlı geri bildirim için [Akademik Danışmanlık](/akademik-danismanlik) veya [Tez Danışmanlığı](/tez-danismanligi) sayfalarımızı inceleyebilirsiniz.

Çalışmanızın sayfa sayısını, atıf sistemini ve hedef teslim tarihinizi paylaşarak kapsamlı değerlendirme almak için [ücretsiz fiyat talebi formunu](/fiyat-talebi) doldurabilir veya doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) bize ulaşabilirsiniz.

## Kaynakça

- American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000
- Helgesson, G., & Eriksson, S. (2015). Plagiarism in research. *Medicine, Health Care and Philosophy*, 18(1), 91–101. https://doi.org/10.1007/s11019-014-9583-8`,
    },
    en: {
      title: 'Similarity Report Interpretation: Ethical Guide for iThenticate Manuscripts and Turnitin Theses',
      description: 'Learn how to interpret a similarity report for iThenticate journal manuscripts and Turnitin theses: match triage, ethical paraphrasing, and APA 7 audits.',
      summary: '- A similarity report percentage alone is never a plagiarism ruling; every match must be audited in context.\n- Faculty manuscripts follow iThenticate and journal single-source rules (1%–3%), while theses follow Turnitin institutional guides.\n- Original multi-source synthesis and verified APA 7 citations strengthen scholarly integrity.',
      coverAlt: 'Similarity report interpretation cover visual showing iThenticate and Turnitin match breakdown, ethical paraphrasing, APA 7 audit, and COPE ethics',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Similarity Report Interpretation: Ethical Guide for iThenticate Manuscripts and Turnitin Theses

A **similarity report** is a text-matching summary generated by tools such as iThenticate or Turnitin comparing a journal manuscript, academic promotion dossier, or graduate thesis against published literature and repository archives. The headline percentage alone is never a plagiarism ruling; sound evaluation requires inspecting each match by source category, quotation rules, and journal or university policy.

Encountering an unexpectedly high score on an iThenticate screening before journal submission or a Turnitin thesis check often triggers unnecessary anxiety. Rather than swapping synonyms mechanically, distinguishing match types, strengthening original synthesis, and auditing APA 7 citations simultaneously improves scholarly clarity and eliminates ethical risk.

## 1. Comparing iThenticate, Turnitin, and Journal Screening Workflows

Academic text-matching systems serve distinct publication stages, making it essential to understand how manuscript screening differs from graduate thesis review:

| Feature | iThenticate (Faculty & Journals) | Indexed Journal Portals (e.g., DergiPark) | Turnitin (Master's, PhD & Coursework) |
| :--- | :--- | :--- | :--- |
| **Primary audience** | Faculty authors, promotion applicants, SCI/SSCI editors | National and international peer-reviewed journal authors | Graduate thesis writers, advisors, and coursework instructors |
| **Comparison database** | Crossref, published journals, scholarly books, proceedings | Journal-selected iThenticate or equivalent screening | Published literature plus global student/thesis repositories |
| **Key risk to verify** | Self-plagiarism disclosure for thesis-derived or conference papers | Per-source caps (1%–3%) and bibliography exclusion settings | No-repository draft setting and institutional threshold rules |

For faculty authors submitting to peer-reviewed journals, editors focus less on the aggregate percentage and more on concentrated single-source overlap inside the Introduction and Discussion sections. For graduate theses, institutional graduate-school guidelines govern permissible filters and single-source limits.

## 2. How Similarity Percentages Are Calculated—and Why No Universal Cutoff Exists

Researchers frequently ask what percentage is "acceptable," yet no universal numerical cutoff applies across all publishers or universities. Many journals and graduate schools expect overall overlap below 15%–20% (excluding references) and single-source matches below 1%–3%, but exact rules always come from the target institution. Screening algorithms calculate the proportion of matching consecutive strings relative to total words without understanding context or citation intent.

In research ethics, plagiarism is presenting another person's ideas, data, or wording as your own without proper attribution (Helgesson & Eriksson, 2015). Guidance from [COPE (Committee on Publication Ethics)](https://publicationethics.org/) stresses that text-matching software is strictly a **screening aid** requiring informed human judgment:

- A manuscript with an 8% overall score can still contain an uncited copied paragraph from a single paper, constituting serious misconduct.
- A thesis scanned with references, validated scale items, and ethics consent forms included can exceed 25% without containing any plagiarism.

## 3. Similarity Report Match Triage and Ethical Paraphrasing Table

When auditing a **similarity report**, avoid treating every highlighted block identically. Classify matches into four distinct categories first:

| Match Type | Typical Example | Appropriate Ethical Action |
| :--- | :--- | :--- |
| **References & Front Matter** | Title page, approval sheet, institutional boilerplate, APA 7 bibliography | Confirm whether journal or university rules exclude bibliographies and front matter. |
| **Standard Method & Stats Phrases** | "Data were analyzed using IBM SPSS Statistics 29", validated scale names | Never distort technical terminology with awkward synonyms; keep standard phrasing intact. |
| **Quoted Material with Citation** | Direct definitions or legal text inside quotation marks with page numbers | Verify quotation marks, author-year, and page numbers under APA 7; paraphrase long blocks. |
| **Close Paraphrasing / Missing Citation** | Sentences mirroring source syntax with only minor synonym swaps | Re-read the source, synthesize the idea in your own academic voice, and add full citation. |

## 4. Five-Step Workflow for Ethical Synthesis and APA 7 Citation Audits

Rather than chasing mechanical "score reduction," treat your pre-submission audit as a structured editorial review that strengthens originality:

1. **Confirm institutional filter rules:** Verify bibliography exclusion, short-match word thresholds, and per-source overlap caps before editing.
2. **Start with the largest individual sources:** Sort matched sources from highest to lowest and inspect every overlap above 1% in full context.
3. **Audit direct quotations against APA 7:** Under the APA 7th edition manual (American Psychological Association, 2020), quotes under 40 words take quotation marks and page numbers, while quotes of 40 words or more require block formatting with explicit attribution.
4. **Replace patchwriting with multi-source synthesis:** Instead of retaining one author's sentence frame and swapping words, synthesize findings across two or three studies around your own research question and cite each transparently.
5. **Cross-check in-text citations and references:** Confirm every in-text author-year citation matches an accurate reference entry with verified DOI links.

### Example: Patchwriting vs. Original Academic Synthesis

- **Weak paraphrase (patchwriting):** *"Automated text-matching software is strictly a screening aid requiring informed human judgment."* (Preserves nearly identical source syntax.)
- **Original academic synthesis:** *"Both Helgesson and Eriksson (2015) and COPE publishing guidelines underscore that raw text-overlap scores lack contextual nuance, requiring editors and advisors to evaluate attribution intent directly rather than relying on an automated percentage alone."*

## 5. Why AI Spinners and Technical Bypass Tricks Backfire

Turning to automated paraphrasing spinners or unverified AI rewriting prompts creates severe publishing risks:

- Automated rewriting frequently corrupts statistical terminology and theoretical constructs, raising immediate red flags for peer reviewers.
- Inserting invisible characters, white punctuation, or text-as-images triggers automated **integrity flags** in iThenticate and Turnitin and escalates manuscripts for ethics review.
- For compliant institutional transparency when using approved AI assistance, read our [Transparent Disclosure of AI Use in Academic Work](/en/blog/yapay-zeka-bypass) guide.

## 6. Frequently Asked Questions (FAQ)

### How do researchers access iThenticate or Turnitin safely?

Universities typically provide faculty access to iThenticate through library portals, while graduate theses are screened via advisors or graduate-school offices on Turnitin. Always confirm the "no repository" setting on draft checks so your final submission does not match your own draft at 100%.

### What if a manuscript derived from my own thesis shows high overlap?

When an article is adapted from a published master's or doctoral thesis archived in a national repository, overlap is expected. Disclose the thesis origin transparently in your journal cover letter and manuscript author note.

### Should validated questionnaire items or statistical wording be altered to lower the score?

No. Modifying established scale items or standard SPSS/AMOS statistical phrases introduces scientific inaccuracies; note these technical overlaps briefly for your editor or supervisor.

### Can I obtain ethical editorial support for reviewing a similarity report?

Yes. Without promising fixed percentages or concealing sources, academic editors can help audit APA 7 references, quotation mechanics, terminology consistency, and clear paraphrasing.

## Conclusion: Build Transparent, Defensible Academic Attribution

Across journal submissions, academic promotion files, graduate theses, and coursework, a **similarity report** serves best as a pre-submission quality audit of your citation accuracy and original synthesis. For formatting, reference cross-checks, and academic polishing, explore [Thesis Editing Services](/en/tez-duzenleme-hizmetleri); for structured manuscript or thesis feedback, visit [Academic Consulting](/en/akademik-danismanlik) or [Thesis Consulting](/en/tez-danismanligi).

Share your page count, citation style, and target deadline via our [free price quote form](/en/fiyat-talebi), or message us directly on [WhatsApp](https://wa.me/905078334417) for a quick initial review.

## References

- American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000
- Helgesson, G., & Eriksson, S. (2015). Plagiarism in research. *Medicine, Health Care and Philosophy*, 18(1), 91–101. https://doi.org/10.1007/s11019-014-9583-8`,
    },
  },
  {
    slug: 'yapay-zeka-bypass',
    keywords: 'akademik yapay zeka kullanımı, yapay zeka beyanı, akademik dürüstlük, AI disclosure, responsible AI',
    lastModified: '2026-12-04T00:00:00.000Z',
    tr: {
      title: 'Akademik Çalışmalarda Yapay Zekâ Kullanımını Şeffaf Beyan Etme',
      description: 'Yapay zekâyı tespit sistemlerini atlatmak için değil; kurum kurallarına uygun, doğrulanabilir ve şeffaf biçimde kullanmayı öğrenin.',
      summary: '- Yapay zekâ tespitini atlatmaya yönelik yöntem sunulmaz.\n- Kurum politikaları kullanımdan önce kontrol edilmelidir.\n- Her çıktı doğrulanmalı ve gerekli kullanım beyanı yapılmalıdır.',
      introduction: 'Üretken yapay zekâ araçları fikir düzenleme, kavram açıklama ve dil kontrolünde yardımcı olabilir. Kabul edilebilir kullanım sınırı ise üniversiteye, dergiye, derse ve çalışma türüne göre değişir.',
      goal: 'Amaç, yapay zekâ kullanımını gizlemek değil; izin verilen kullanımı doğrulanabilir, sınırlı ve şeffaf biçimde belgelemektir. Tez sürecinde yöntem ve yazım kararlarınıza geri bildirim almak isterseniz [tez danışmanlığı](/tez-danismanligi) sayfasına bakabilirsiniz.',
      steps: ['Kurumunuzun veya hedef derginin güncel politikasını okuyun.', 'Aracı hangi sınırlı amaçla kullanacağınızı önceden belirleyin.', 'Kişisel veri, katılımcı bilgisi ve yayımlanmamış bulgu yüklemeyin.', 'Her bilgi, kaynak ve hesaplamayı güvenilir kaynaklardan doğrulayın.', 'Gerekli kullanım beyanına araç, amaç, tarih ve doğrulama sürecini ekleyin.'],
      checks: ['Nihai argüman ve yorum araştırmacıya ait.', 'Yapay zekânın önerdiği kaynaklar okunarak doğrulandı.', 'Kurumun istediği kullanım beyanı eklendi.', 'Çalışma notları ve sürümler saklandı.'],
      mistakes: ['Yapay zekâ çıktısını insan tarafından yazılmış gibi sunmak.', 'Tespit sistemini atlatmaya çalışmak.', 'Gizli veya kişisel verileri üçüncü taraf araçlara yüklemek.'],
      faq: [
        { question: 'Yapay zekâ tespitini aşma hizmeti veriliyor mu?', answer: 'Hayır. Tespit sistemlerini yanıltmaya yönelik yöntem veya hizmet sunulmaz.' },
        { question: 'Yapay zekâ kullanımı nasıl beyan edilir?', answer: 'Kurumun istediği biçimde araç, kullanım amacı, kapsamı ve doğrulama süreci açıklanmalıdır.' },
      ],
    },
    en: {
      title: 'Transparent Disclosure of AI Use in Academic Work',
      description: 'Learn to use AI transparently, verifiably, and under institutional rules rather than attempting to bypass detection systems.',
      summary: '- No AI-detection bypass methods are provided.\n- Institutional policies must be checked first.\n- Every output must be verified and required use disclosed.',
      introduction: 'Generative AI can support idea organization, concept explanation, and language checks. Acceptable use varies by university, journal, course, and type of work.',
      goal: 'The goal is not to conceal AI use but to document permitted use in a limited, verifiable, and transparent way. If you would like feedback on method and writing decisions during your thesis, see [thesis consulting](/en/tez-danismanligi).',
      steps: ['Read the current institutional or journal policy.', 'Define the limited purpose of the tool in advance.', 'Do not upload personal data, participant information, or unpublished findings.', 'Verify every fact, reference, and calculation.', 'Disclose the tool, purpose, date, and verification process when required.'],
      checks: ['The final argument and interpretation belong to the researcher.', 'AI-suggested sources were read and verified.', 'The required disclosure was included.', 'Working notes and versions were retained.'],
      mistakes: ['Presenting AI output as human-authored.', 'Attempting to bypass detection systems.', 'Uploading confidential or personal data to third-party tools.'],
      faq: [
        { question: 'Do you provide AI-detection bypass?', answer: 'No. No method or service intended to mislead detection systems is provided.' },
        { question: 'How should AI use be disclosed?', answer: 'Follow the institution’s format and explain the tool, purpose, scope, and verification process.' },
      ],
    },
  },
  {
    slug: 'tez-sunumu-hazirlama',
    keywords: 'tez sunumu, tez savunması, sunum provası, akademik sunum, thesis defense presentation',
    lastModified: '2026-12-04T00:00:00.000Z',
    tr: {
      title: 'Tez Sunumunu Geliştirme ve Savunma Provası',
      description: 'Kendi tez sunumunuzu açık bir akışla geliştirin; süre yönetimi, görsel sadelik ve jüri sorularına hazırlık için uygulanabilir öneriler alın.',
      summary: '- Sunum ve konuşma notları araştırmacı tarafından hazırlanır.\n- Danışmanlık akış, süre, görsel tasarım ve prova geri bildirimi sağlar.\n- Araştırmacı yöntem ve bulgularını kendi sözleriyle savunur.',
      introduction: 'Etkili bir tez sunumu, çalışmanın tamamını slaytlara taşımak yerine araştırma problemini, yöntemi, temel bulguları ve katkıyı anlaşılır bir anlatı içinde sunar.',
      goal: 'Amaç, araştırmacının kendi çalışmasına hâkimiyetini açık bir sunum ve gerçekçi savunma provasıyla gösterebilmesidir. Savunma öncesinde tezin bütününü gözden geçirmek isterseniz [tez danışmanlığı](/tez-danismanligi) sayfasına bakabilirsiniz.',
      steps: ['Problem ve araştırma gerekçesini tek bir ana mesajla açıklayın.', 'Amaç, yöntem, temel bulgular, tartışma ve sınırlılıklar için dengeli bir akış kurun.', 'Her slaytı tek bir ana fikre hizmet edecek biçimde sadeleştirin.', 'Tam süreli prova yaparak zor geçişleri ve uzayan açıklamaları belirleyin.', 'Örneklem, varsayımlar, alternatif yöntemler ve sınırlılıklar için dürüst yanıtlar hazırlayın.'],
      checks: ['Slaytlar araştırmacı tarafından hazırlandı.', 'Tablo ve grafiklerin eksen, birim ve örneklem bilgileri görünür.', 'Sunum belirlenen süre içinde tamamlanıyor.', 'Araştırmacı her yöntemi ve bulguyu kendi sözleriyle açıklayabiliyor.'],
      mistakes: ['Tezin tamamını küçük yazıyla slaytlara aktarmak.', 'Sınırlılıkları gizlemek veya bilmediği konuda tahmin yürütmek.', 'Konuşma metnini başkasına hazırlatıp ezberlemek.'],
      faq: [
        { question: 'Sunum benim adıma hazırlanır mı?', answer: 'Hayır. Araştırmacının hazırladığı slaytlara akış, görsel sadelik, süre ve anlatım bakımından geri bildirim verilir.' },
        { question: 'Savunma provası nasıl yürütülür?', answer: 'Olası jüri soruları üzerinden yöntem, bulgular ve sınırlılıkların araştırmacı tarafından açıklanması çalışılır.' },
      ],
    },
    en: {
      title: 'Improving Your Thesis Presentation and Defense Rehearsal',
      description: 'Improve your own thesis presentation with guidance on flow, timing, visual simplicity, and committee questions.',
      summary: '- Slides and speaking notes are prepared by the researcher.\n- Consulting provides feedback on flow, timing, visuals, and rehearsal.\n- Researchers defend their methods and findings in their own words.',
      introduction: 'An effective thesis presentation does not copy the entire document onto slides. It presents the research problem, method, key findings, and contribution as a clear narrative.',
      goal: 'The goal is to demonstrate command of one’s own research through a clear presentation and realistic defense rehearsal. If you would like to review your thesis as a whole before the defense, see [thesis consulting](/en/tez-danismanligi).',
      steps: ['Explain the problem and rationale with one main message.', 'Balance the purpose, method, findings, discussion, and limitations.', 'Simplify each slide around a single idea.', 'Run a full timed rehearsal and identify difficult transitions.', 'Prepare honest answers about the sample, assumptions, alternatives, and limitations.'],
      checks: ['Slides were prepared by the researcher.', 'Tables and charts show axes, units, and sample details.', 'The presentation fits the allotted time.', 'The researcher can explain every method and finding in their own words.'],
      mistakes: ['Copying the thesis onto slides in small text.', 'Hiding limitations or guessing when an answer is unknown.', 'Having someone else prepare and script the defense.'],
      faq: [
        { question: 'Will the presentation be prepared for me?', answer: 'No. Feedback is provided on flow, visual simplicity, timing, and delivery for slides prepared by the researcher.' },
        { question: 'How does defense rehearsal work?', answer: 'The researcher practices explaining methods, findings, and limitations through possible committee questions.' },
      ],
    },
  },
  {
    slug: 'ingilizce-odev-yaptirma',
    keywords: 'İngilizce akademik ödev, akademik İngilizce, yazım rehberi, kaynak kullanımı, English academic writing',
    lastModified: '2026-12-04T12:00:00.000Z',
    tr: {
      title: 'İngilizce Akademik Ödevlerde Yazım ve Dil Rehberi',
      description: 'Kendi İngilizce ödevinizi planlama, kaynaklandırma ve akademik dil bakımından geliştirme yollarını öğrenin.',
      summary: '- Ödev öğrenci tarafından hazırlanır.\n- Destek; planlama, dil öğrenimi ve taslağa geri bildirimle sınırlıdır.\n- Teslim edilen metnin yazarlığı ve sorumluluğu öğrenciye aittir.',
      introduction: 'İngilizce akademik ödev, yalnızca doğru dil bilgisi değil; açık bir soru, kaynaklara dayalı gerekçelendirme ve tutarlı bir bölüm yapısı gerektirir.',
      goal: 'Amaç, öğrencinin kendi düşüncesini akademik İngilizceyle açıkça ifade etme ve kaynakları etik biçimde kullanma becerisini geliştirmektir. Kendi metninize dil, yapı ve kaynak kullanımı açısından geri bildirim almak isterseniz [akademik danışmanlık](/akademik-danismanlik) sayfasına bakabilirsiniz.',
      extraSections: `## Ödev Türünü Tanıyın

İngilizce ödevlerde yapı, ödev türüne göre değişir. Yönergede başka bir yapı isteniyorsa her zaman yönerge esas alınır.

| Ödev türü | Temel görev | Sık kullanılan yapı |
| --- | --- | --- |
| Essay | Bir soruya gerekçeli bir yanıt vermek | Giriş ve tez cümlesi, gelişme paragrafları, sonuç |
| Report | Bir durumu veya veriyi incelemek, bulguya dayalı öneri sunmak | Giriş, yöntem veya arka plan, bulgular, tartışma, öneriler |
| Literature review | Kaynakları temalar etrafında karşılaştırmak | Tema başlıkları, kaynaklar arası benzerlik ve ayrılıklar, açık kalan sorular |
| Reflective writing | Bir deneyimi kuram ve ders içeriğiyle ilişkilendirmek | Deneyim, çözümleme, öğrenilenler, sonraki adım |
| Case study | Bir vakayı ders kavramlarıyla çözümlemek | Vaka özeti, sorun, çözümleme, öneriler |

## Görev Fiilleri Ne İster?

Soru cümlesindeki fiil, metnin ne yapması gerektiğini söyler.

| Fiil | Beklenen |
| --- | --- |
| Describe | Neyin olduğunu ve özelliklerini anlatmak |
| Explain | Bir şeyin neden veya nasıl olduğunu açıklamak |
| Compare / Contrast | Benzerlikleri veya farkları belirli ölçütlere göre göstermek |
| Analyse | Konuyu parçalarına ayırıp aralarındaki ilişkileri incelemek |
| Discuss | Farklı görüşleri kanıtla tartıp bir sonuca varmak |
| Evaluate / Assess | Güçlü ve zayıf yönleri ölçütlere göre tartıp yargıya varmak |
| To what extent | Bir iddianın ne ölçüde geçerli olduğuna dair dengeli ve derecelendirilmiş bir yanıt vermek |

Sık yapılan hata, "discuss" veya "evaluate" isteyen bir soruya yalnızca betimlemeyle yanıt vermektir. Bu durumda metin dil bakımından doğru olsa bile görevi karşılamaz.

## Örnek Senaryo: Bir Paragrafı Güçlendirmek

Bu senaryo yöntemi göstermek için kurgulanmıştır.

Soru: "To what extent does remote work improve employee well-being?"

İlk taslaktaki cümle: "Remote work is very good for employees because they are happier at home."

Bu cümlede üç sorun var: aşırı genelleme ("very good"), kanıt yok ve sorunun "ne ölçüde" kısmına yanıt verilmiyor.

Gözden geçirilmiş paragrafın iskeleti:

1. **Konu cümlesi:** "Remote work may improve well-being, but mainly when employees have control over their schedules."
2. **Kanıt:** Okuduğunuz bir kaynaktaki bulguyu kendi cümlenizle aktarın ve atıf verin, örneğin "(Author, Year)".
3. **Yorum:** Bu bulgunun soruya ne kattığını ve hangi koşulda geçerli olmadığını açıklayın.
4. **Bağlantı:** Bir sonraki paragrafa geçişi hazırlayın, örneğin iş ve özel yaşam sınırlarının bulanıklaşması.

"(Author, Year)" yalnızca yer tutucudur; gerçekten okuduğunuz kaynakla değiştirilmelidir.

## Kaynak Kullanımı: Alıntı, Özet ve Yeniden İfade

- **Doğrudan alıntı:** Kaynağın cümlesi tırnak içinde verilir; APA gibi biçimlerde sayfa numarası da eklenir. Kısa ve gerçekten gerekli olduğunda kullanılır.
- **Yeniden ifade (paraphrase):** Kaynağı okuyup kapatın, notlarınızdan kendi cümle yapınızla yazın, sonra özgün metinle karşılaştırıp atıf ekleyin.
- **Özet:** Bir bölümün ana fikrini çok daha kısa biçimde aktarın ve atıf verin.
- **Kaçının:** Kaynağın cümle yapısını koruyup yalnızca kelimeleri eş anlamlılarıyla değiştirmek. Birçok kurum bunu atıf verilse bile intihal kapsamında değerlendirir.

Akademik kalıp ifadeler için [Manchester Üniversitesi'nin Academic Phrasebank kaynağı](https://www.phrasebank.manchester.ac.uk/) yararlıdır. Sitenin kendi açıklamasına göre buradaki genel kalıplar içerikten bağımsızdır ve kullanılmaları intihal sayılmaz; yine de cümledeki fikir size ait olmalıdır. Benzerlik raporuyla ilgili sorular için [benzerlik raporunu etik biçimde yorumlama](/blog/intihal-dusurme) yazımıza bakabilirsiniz.

## Türkçe Düşünüp İngilizce Yazarken Sık Görülen Noktalar

- **Çok uzun cümleler:** Türkçedeki uzun ve yan cümleli yapıları İngilizceye taşımak okunurluğu düşürür. Bir cümlede tek ana fikir hedefleyin.
- **Article kullanımı (a, an, the):** Türkçede karşılığı olmadığı için sık atlanır. Son okumada ayrıca kontrol edin.
- **Aşırı kesin dil:** "prove" veya "always" yerine kanıtın gücüne uygun "suggest", "indicate" veya "may" gibi temkinli ifadeler kullanın.
- **Gündelik dil:** "don't", "a lot of" veya "thing" yerine akademik karşılıklarını seçin.
- **Zaman tutarlılığı:** Kaynak aktarırken seçtiğiniz zaman kipini (örneğin "argues" ya da "found") metin boyunca tutarlı kullanın.

## Çeviri ve Yapay Zekâ Araçları

Metni Türkçe yazıp makine çevirisiyle İngilizceye aktarmak, birçok derste ölçülen yazma becerisini devre dışı bırakır. İzin verilip verilmediği dersin kuralına bağlıdır; izin yoksa çeviri aracı yalnızca tek tek kelime veya kalıp kontrolü için kullanılmalıdır. Yapay zekâ kullanımının çerçevesi için [ödevlerde yapay zekâyı etik ve şeffaf kullanma](/blog/yapay-zeka-ile-odev-yaptirma) yazımıza, tez düzeyinde İngilizce yazım için [İngilizce tez yazımında akademik dil rehberimize](/blog/ingilizce-tez-yazma) bakabilirsiniz.`,
      steps: ['Ödev yönergesindeki görev fiillerini ve değerlendirme ölçütlerini belirleyin.', 'Soruyu yanıtlayan kısa bir tez cümlesi ve bölüm planı oluşturun.', 'Güvenilir kaynakları okuyup her kaynağın katkısını kendi notlarınızla özetleyin.', 'İlk taslağı kaynaklara bakmadan kendi cümlelerinizle yazın ve gerekli atıfları ekleyin.', 'Dil, akış, kaynakça ve yönerge uyumunu ayrı kontrol turlarında değerlendirin.'],
      checks: ['Ana iddia soruyu doğrudan yanıtlıyor.', 'Her paragraf tek bir işlev taşıyor.', 'Kaynaklar doğru biçimde atfediliyor.', 'Öğrenci metindeki her cümleyi açıklayabiliyor.'],
      mistakes: ['Hazır bir metni teslim etmek veya çeviriyle yazarlığı gizlemek.', 'Kaynak okumadan yapay zekâ çıktısını kullanmak.', 'Dil düzeltmesini yeni içerik üretimiyle karıştırmak.'],
      faq: [
        { question: 'İngilizce ödev benim adıma hazırlanır mı?', answer: 'Hayır. Öğrenci adına teslim edilecek ödev hazırlanmaz; öğrencinin kendi taslağına öğretici geri bildirim verilir.' },
        { question: 'Hangi destekler alınabilir?', answer: 'Yönergeyi anlama, çalışma planı, akademik dil açıklamaları, kaynak kullanımı ve taslak geri bildirimi alınabilir.' },
        { question: 'Ödevimin dilini kontrol ettirebilir miyim?', answer: 'Kurumunuz izin veriyorsa, kendi metninizdeki dil sorunları örneklerle gösterilir ve nedenleri açıklanır. Metin sizin adınıza yeniden yazılmaz; düzeltmeyi siz yaparsınız.' },
        { question: 'Academic Phrasebank gibi kalıpları kullanmak intihal mi?', answer: '"This study aims to..." gibi genel ve içerikten bağımsız kalıplar kullanılabilir. Bir yazarın özgün fikrini veya ayırt edici cümlesini kullanıyorsanız atıf gerekir.' },
      ],
    },
    en: {
      title: 'Writing and Language Guide for English Academic Assignments',
      description: 'Learn how to plan, reference, and improve your own English assignment in an academically responsible way.',
      summary: '- The student prepares the assignment.\n- Support is limited to planning, language learning, and draft feedback.\n- Authorship and responsibility remain with the student.',
      introduction: 'An English academic assignment requires more than correct grammar. It needs a clear question, source-based reasoning, and a coherent structure.',
      goal: 'The goal is to develop the student’s ability to express their own reasoning in academic English and use sources ethically. If you would like feedback on the language, structure and source use of your own text, see [academic consulting](/en/akademik-danismanlik).',
      extraSections: `## Know Your Assignment Type

In English assignments, the structure depends on the assignment type. If the brief asks for a different structure, always follow the brief.

| Assignment type | Core task | Common structure |
| --- | --- | --- |
| Essay | Give a reasoned answer to a question | Introduction and thesis statement, body paragraphs, conclusion |
| Report | Examine a situation or data and make evidence-based recommendations | Introduction, method or background, findings, discussion, recommendations |
| Literature review | Compare sources around themes | Theme headings, similarities and differences between sources, open questions |
| Reflective writing | Relate an experience to theory and course content | Experience, analysis, what was learned, next step |
| Case study | Analyse a case using course concepts | Case summary, problem, analysis, recommendations |

## What Do Task Verbs Ask For?

The verb in the question tells you what the text needs to do.

| Verb | What is expected |
| --- | --- |
| Describe | Say what something is and what its features are |
| Explain | Explain why or how something happens |
| Compare / Contrast | Show similarities or differences against set criteria |
| Analyse | Break the topic into parts and examine how they relate |
| Discuss | Weigh different views with evidence and reach a conclusion |
| Evaluate / Assess | Weigh strengths and weaknesses against criteria and reach a judgement |
| To what extent | Give a balanced, graded answer on how far a claim holds |

A common mistake is answering a question that asks you to "discuss" or "evaluate" with description alone. In that case the text does not meet the task, even if the language is correct.

## Example Scenario: Strengthening a Paragraph

This scenario was constructed to illustrate the method.

Question: "To what extent does remote work improve employee well-being?"

Sentence in the first draft: "Remote work is very good for employees because they are happier at home."

This sentence has three problems: overgeneralisation ("very good"), no evidence, and no answer to the "to what extent" part of the question.

Outline of the revised paragraph:

1. **Topic sentence:** "Remote work may improve well-being, but mainly when employees have control over their schedules."
2. **Evidence:** Report a finding from a source you have read in your own words and cite it, for example "(Author, Year)".
3. **Interpretation:** Explain what this finding adds to the question and under which conditions it does not hold.
4. **Link:** Prepare the move to the next paragraph, for example the blurring of boundaries between work and private life.

"(Author, Year)" is only a placeholder; replace it with a source you have actually read.

## Using Sources: Quotation, Summary and Paraphrase

- **Direct quotation:** The source’s sentence is given in quotation marks; in styles such as APA, the page number is added. Use it when it is short and genuinely necessary.
- **Paraphrase:** Read the source, close it, write from your notes using your own sentence structure, then compare with the original and add a citation.
- **Summary:** Give the main idea of a section in a much shorter form and cite it.
- **Avoid:** Keeping the source’s sentence structure and only swapping words for synonyms. Many institutions treat this as plagiarism even when a citation is given.

[The University of Manchester’s Academic Phrasebank](https://www.phrasebank.manchester.ac.uk/) is useful for academic phrases. According to the site’s own explanation, its generic phrases are content-neutral and using them does not constitute plagiarism; the idea in the sentence must still be yours. For questions about similarity reports, see our guide on [interpreting a similarity report ethically](/en/blog/intihal-dusurme).

## Common Issues When Thinking in Turkish and Writing in English

- **Very long sentences:** Carrying long Turkish structures with many subordinate clauses into English reduces readability. Aim for one main idea per sentence.
- **Articles (a, an, the):** Often omitted because Turkish has no equivalent. Check them separately in the final read-through.
- **Overly certain language:** Instead of "prove" or "always", use cautious wording that matches the strength of the evidence, such as "suggest", "indicate" or "may".
- **Informal language:** Choose academic equivalents instead of "don't", "a lot of" or "thing".
- **Tense consistency:** Use the tense you choose for reporting sources (for example "argues" or "found") consistently throughout the text.

## Translation and AI Tools

Writing the text in Turkish and converting it into English with machine translation bypasses the writing skill that many courses assess. Whether it is allowed depends on the course rule; if it is not allowed, a translation tool should only be used to check individual words or phrases. For the framework of AI use, see our guide on [using AI ethically and transparently in assignments](/en/blog/yapay-zeka-ile-odev-yaptirma); for thesis-level English writing, see our [academic language guide for writing a thesis in English](/en/blog/ingilizce-tez-yazma).`,
      steps: ['Identify the task verbs and assessment criteria.', 'Create a short thesis statement and section plan.', 'Read reliable sources and summarize each contribution in your own notes.', 'Write the first draft in your own words and add citations.', 'Review language, flow, references, and compliance in separate passes.'],
      checks: ['The central claim answers the question.', 'Each paragraph has one function.', 'Sources are attributed correctly.', 'The student can explain every sentence.'],
      mistakes: ['Submitting ready-made text or concealing authorship through translation.', 'Using AI output without reading the sources.', 'Confusing language correction with content production.'],
      faq: [
        { question: 'Will you prepare my English assignment?', answer: 'No. No submission-ready assignment is prepared on behalf of a student; teaching-focused feedback is provided on the student’s own draft.' },
        { question: 'What support is available?', answer: 'Support can cover understanding the brief, planning, academic language, source use, and feedback on a draft.' },
        { question: 'Can I have the language of my assignment checked?', answer: 'If your institution allows it, language problems in your own text are shown with examples and their causes are explained. The text is not rewritten on your behalf; you make the corrections yourself.' },
        { question: 'Is it plagiarism to use phrases from the Academic Phrasebank?', answer: 'Generic, content-neutral phrases such as "This study aims to..." can be used. If you use an author’s original idea or distinctive sentence, a citation is required.' },
      ],
    },
  },
  {
    slug: 'biyoistatistik-odevi-yapma',
    keywords: 'biyoistatistik veri analizi, biyoistatistik nedir, biyoistatistik kongresi, biyoistatistik yüksek lisans, biyoistatistik regresyon analizi, biyoistatistik ders notları, SAMPL, biostatistics data analysis',
    lastModified: '2026-12-22T12:00:00.000Z',
    coverImage: 'biyoistatistik-veri-analizi-kapak-tr.webp',
    coverImageEn: 'biostatistics-data-analysis-cover-en.webp',
    tr: {
      title: 'Biyoistatistik Veri Analizi: Akademik Yayınlar, Tezler ve Klinik Araştırmalar İçin Rehber',
      description: 'Biyoistatistik veri analizi ile SCI/TR Dizin makale, uzmanlık tezi ve klinik çalışmalarınızda test seçimi, regresyon ve SAMPL raporlama desteği alın.',
      summary: '- Biyoistatistik veri analizi SCI/TR Dizin makaleler, doçentlik dosyaları ve tıpta uzmanlık/doktora tezlerinde yöntemsel savunulabilirliği belirler.\n- Yalnızca p değeri değil; dağılıma uygun özet istatistik, etki büyüklüğü ve %95 güven aralığı SAMPL/APA 7 ile raporlanmalıdır.\n- SPSS, R, Jamovi ve JASP arasında doğru test ve yazılım seçimi klinik sorunun desenine göre yapılır.',
      coverAlt: 'Biyoistatistik veri analizi kapsamında akademik makale, uzmanlık tezi, güç analizi, regresyon ve SAMPL APA 7 raporlama kapak görseli',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Biyoistatistik Veri Analizi: Akademik Yayınlar, Tezler ve Klinik Araştırmalar İçin Rehber

**Biyoistatistik veri analizi**, tıp, hemşirelik, diş hekimliği, eczacılık, fizyoterapi ve halk sağlığı alanlarında toplanan klinik veya epidemiyolojik verilerin bilimsel hipotezlere uygun biçimde modellenmesi, varsayımların sınanması ve bulguların uluslararası raporlama standartlarına (SAMPL, CONSORT, STROBE, APA 7) göre yorumlanması sürecidir. Hakemli dergilere makale sunan akademisyenler, doçentlik dosyası hazırlayan araştırmacılar ile tıpta uzmanlık ve doktora tezleri için yöntemsel kesinlik doğrudan yayın kabulünü ve bilimsel savunulabilirliği belirler.

## 1. Biyoistatistik Nedir ve Hangi Akademik Alanlarda Kullanılır?

**Biyoistatistik nedir** sorusunun en net yanıtı; biyolojik, klinik ve toplum sağlığı araştırmalarında belirsizliği ölçen, tedavi etkilerini değerlendiren ve örneklem verisinden evrene güvenilir çıkarım yapılmasını sağlayan uygulamalı istatistik disiplinidir. Günümüzde biyoistatistik yalnızca laboratuvar verileriyle sınırlı değildir; randomize kontrollü klinik deneylerden retrospektif hasta dosyası taramalarına, tanı testi performansından (ROC / AUC) toplum sağlığı taramalarına kadar geniş bir yelpazede kullanılır.

- **Akademisyenler ve doçentlik adayları:** SCI-Expanded, SSCI, Scopus ve TR Dizin dergilerinde hakem revizyonlarını karşılamak, çok değişkenli karıştırıcı (confounder) kontrolü yapmak ve güçlü etki büyüklükleri raporlamak için kullanılır.
- **Tıpta uzmanlık, doktora ve yüksek lisans araştırmacıları:** Etik kurul öncesi örneklem büyüklüğü gerekçelendirme, tez bulguları oluşturma ve jüri savunması için kritik rol oynar.
- **Sağlık bilimleri öğrencileri:** Klinik veri okuryazarlığı kazanmak ve uygulamalı ders ödevlerini hatasız tamamlamak için temel çerçeve sunar.

## 2. Akademik Yayın, Doçentlik Makaleleri ve Biyoistatistik Kongresi Bildirileri İçin Standartlar

Uluslararası dergi hakemlerinin ve ulusal **biyoistatistik kongresi** (ör. 2026 dönemindeki sözlü/poster bildiri kurulları) değerlendiricilerinin bir çalışmada ilk denetlediği nokta, istatistiksel yöntemin araştırma deseniyle tutarlılığıdır. Yalnızca p < .05 yazmak artık hakem incelemesinden geçmek için yeterli görülmemektedir.

Biyomedikal dergiler için geliştirilen **SAMPL Kılavuzu** (Lang ve Altman, 2015) ile [EQUATOR Network](https://www.equator-network.org/) yönergeleri şu beş kuralı öne çıkarır:

1. **Kesin *p* değerleri raporlayın:** AD veya p < .05 yerine p = .018 ya da p < .001 biçimini kullanın.
2. **Dağılıma uygun özet istatistik seçin:** Normal dağılımda Ort. ± SS, çarpık dağılımda Ortanca (IQR) sunun; ikisini aynı tabloda gerekçesiz karıştırmayın.
3. **Klinik önemi etki büyüklüğü ve %95 güven aralığı ile gösterin:** Wilkinson ve APA İstatistiksel Çıkarım Görev Gücü (1999) ile Lakens (2013), *p* değerinin tek başına klinik etki büyüklüğünü yansıtmadığını vurgular; Cohen *d*, kısmi η², Odds Oranı (OR) veya Hazard Oranı (HR) mutlaka %95 GA ile verilmelidir.
4. **Pay ve paydayı birlikte yazın:** Yüzdelerin yanında mutlaka gözlem sayısını belirtin (ör. %24,0 [12/50]).
5. **Çoklu karşılaştırma ve eksik veri şeffaflığı:** Post-hoc düzeltmelerini (Bonferroni, Tukey, Games-Howell) ve eksik veri stratejisini Yöntem bölümünde açıkça tanımlayın.

## 3. Tıp ve Sağlık Araştırmalarında Temel Biyoistatistik Analiz Yöntemleri

Klinik bir çalışmada **biyoistatistik veri analizi** ve temel **biyoistatistik analiz yöntemleri**, bağımlı değişkenin ölçüm düzeyine, grupların bağımsız/bağımlı oluşuna ve normallik varsayımına göre seçilir:

| Klinik Araştırma Sorusu | Parametrik Yöntem | Parametrik Olmayan / Alternatif | Raporlanacak Temel Ölçütler |
| :--- | :--- | :--- | :--- |
| İki bağımsız grubun sürekli değişken karşılaştırması | Bağımsız örneklem t testi (veya Welch) | Mann-Whitney U testi | *t* veya *U*, *p*, Cohen *d* / *r*, %95 GA |
| Aynı hasta grubunda tedavi öncesi–sonrası fark | Bağımlı örneklem t testi | Wilcoxon işaretli sıralar testi | Fark ortalaması/ortancası, *p*, *d* |
| Üç ve üzeri bağımsız grup karşılaştırması | Tek yönlü ANOVA (+ post-hoc) | Kruskal-Wallis H testi | *F* veya *H*, *p*, kısmi η², düzeltilmiş *p* |
| İki kategorik değişken arasında ilişki | Pearson Ki-kare (χ²) | Fisher kesin olasılık testi | *n* (%), χ², *p*, OR ve %95 GA |
| İkili klinik sonlanımı yordama (hasta/sağlıklı) | İkili **biyoistatistik regresyon analizi** (Lojistik) | — | Düzeltilmiş OR, %95 GA, Wald *p*, Nagelkerke *R²* |
| Tanı testinin ayırt ediciliği (biyobelirteç kesme değeri) | ROC eğrisi analizi | — | AUC, %95 GA, duyarlılık, özgüllük, Youden indeksi |
| Zamana bağlı olay / sağkalım incelemesi | Cox orantılı hazard regresyonu | Kaplan-Meier + Log-Rank | Medyan sağkalım, HR, %95 GA, Log-Rank *p* |

Çok değişkenli modellerde (**biyoistatistik regresyon analizi** ve Cox modelleri) yaş, cinsiyet veya komorbidite gibi karıştırıcı değişkenlerin modele birlikte alınması, tek değişkenli analizlerde görülen yanıltıcı ilişkileri ayıklar ve makalenizin bilimsel ağırlığını belirgin biçimde artırır.

## 4. Biyoistatistik Analiz Yazılımları Karşılaştırması (Ücretsiz ve Ticari Seçenekler)

Araştırmacıların en sık sorduğu sorulardan biri hangi yazılımın hakemli dergilerde kabul gördüğüdür. Dergiler yazılım markasından çok yöntemin doğruluğunu ve tekrarlanabilirliğini denetler:

| Yazılım | Lisans | Güçlü Yönü | Hangi Çalışmalarda Öne Çıkar? |
| :--- | :--- | :--- | :--- |
| **IBM SPSS Statistics** | Ticari | Hızlı arayüz, yaygın klinik testler, yaygın Türkçe kaynak | Uzmanlık tezleri, hemşirelik/sağlık makaleleri, temel–orta düzey modeller |
| **R (RStudio)** | Ücretsiz | Sınırsız paket ekosistemi, tam tekrarlanabilir kod (reproducibility) | İleri sağkalım, karma etkili modeller, meta-analiz, yüksek etki faktörlü SCI yayınlar |
| **Jamovi / JASP** | Ücretsiz | R tabanlı modern arayüz, anlık etki büyüklüğü ve varsayım grafikleri | Hızlı akademik analiz, Bayesyen istatistik, öğretim ve ders uygulamaları |
| **MedCalc** | Ticari | Tanı testi, ROC karşılaştırması ve Bland-Altman uyumu | Radyoloji, biyokimya ve klinik tanı testi doğrulama makaleleri |

## 5. Tıp Uzmanlık, Doktora ve Biyoistatistik Yüksek Lisans Tezlerinde Analiz Planı

Tıpta uzmanlık, doktora veya **biyoistatistik yüksek lisans** tezlerinde veri toplama tamamlanmadan önce sağlam bir analiz protokolü kurmak aylar süren revizyonları önler:

1. **Etik kurul öncesi güç analizi:** Beklenen etki büyüklüğü, α = .05 ve en az %80 güç (1 − β ≥ 0,80) hedefiyle gerekli örneklem sayısını hesaplayın. Adım adım uygulama için [G Power ile Örneklem Büyüklüğü Hesaplama](/g-power-ile-orneklem-buyuklugu-hesaplama-analizi) rehberimize bakabilirsiniz.
2. **Değişken kodlama defteri hazırlayın:** Excel veya .sav dosyanızda birimleri (mg/dL, mmHg), kategorik kodları ve eksik değer tanımlamalarını baştan sabitleyin.
3. **Varsayım ve duyarlılık kontrollerini belgeleyin:** Shapiro-Wilk testini mutlaka histogram, Q-Q grafiği ve çarpıklık-basıklık ile destekleyin.
4. **Ham çıktıyı değil, yayına hazır tabloları kurgulayın:** Bulgular bölümünü SAMPL/APA 7 uyumlu özet tablolarla sunun; tartışma bölümünde istatistiksel anlamlılık ile klinik anlamlılığı ayrı değerlendirin.

## 6. Biyoistatistik Ders Notları Özeti ve Ödev Kontrol Listesi

Lisans veya lisansüstü ders aşamasında **biyoistatistik ders notları** çalışırken ya da uygulamalı bir ödev teslim ederken puan kaybını önleyen pratik kontrol listesi şudur:

- Her değişkenin tipini (sürekli, sıralı, nominal) test seçmeden önce yazılı olarak belirleyin.
- Küçük örneklemlerde beklenen frekansı 5'ten küçük hücre oranı %20'yi aşıyorsa Ki-kare yerine Fisher kesin testini uygulayın.
- Tablo başlıklarına birim (yıl, kg/m², mmHg) ve gözlem sayısını (*n*) ekleyin; yazılım ekran görüntüsünü doğrudan rapora yapıştırmayın.
- Kendi uygulamanızı öğrenmek için [SPSS Eğitimi ile Veri Analizi](/spss-egitimi-ile-veri-analizi), ders ödevlerinde adım adım koçluk için [SPSS Ödevi Rehberliği](/spss-odevi-yaptirma) sayfamızdan yararlanabilirsiniz.

## 7. Sık Sorulan Sorular (SSS)

### Sağlık bilimleri araştırmaları için biyoistatistik danışmanlık hizmeti seçerken nelere dikkat edilmelidir?

Danışman ekibin klinik araştırma tasarımları, çok değişkenli regresyon, sağkalım analizi ve SAMPL/CONSORT raporlama ilkelerinde deneyimli olması gerekir. Yalnızca ham çıktı vermek yerine test gerekçelerini, varsayım grafiklerini ve hakem sorularına yönelik açıklamaları şeffaf biçimde paylaşan akademik ekipler tercih edilmelidir.

### Tıp fakültesi tezi veya hakemli makale analizi için hangi dosyalarla başvurulur?

Anonimleştirilmiş veri dosyası (Excel veya .sav), araştırma soruları/hipotez listesi, değişken kodlama açıklamaları ve varsa hedef derginin ya da enstitünün raporlama yönergesi yeterlidir.

### Ücretsiz biyoistatistik programları (R, Jamovi, JASP) hakemli dergilerde kabul görür mü?

Evet. R, Jamovi ve JASP uluslararası SCI/SSCI ve TR Dizin dergilerinde yaygın biçimde kabul görür; önemli olan kullanılan yazılımın sürümünü, paket adlarını ve istatistiksel varsayımları Yöntem bölümünde doğru raporlamaktır.

### Sadece *p* değeri raporlamak neden hakem revizyonuna yol açar?

Tek başına *p* değeri örneklemin büyüklüğüne duyarlıdır; farkın klinik büyüklüğünü ve tahmin kesinliğini göstermez. Güven aralığı (%95 GA) ve etki büyüklüğü olmadan klinik karar değerlendirilemez.

## Sonuç: Biyoistatistik Veri Analizi Sürecinde Uzman Destek

SCI/SSCI veya TR Dizin makalelerinizde, doçentlik çalışmalarınızda, tıpta uzmanlık/doktora tezlerinizde ya da lisansüstü araştırmalarınızda doğru planlanmış bir **biyoistatistik veri analizi**, çalışmanızın bilimsel gücünü doğrudan ortaya koyar. Kutup Akademi olarak akademik standartlara, veri gizliliğine ve şeffaf raporlamaya dayalı uzman rehberliğiyle yanınızdayız; uçtan uca analiz hizmeti için [SPSS Analizi Yaptırma](/spss-analizi-yaptirma), 7 adımlı iş akışı için [SPSS Veri Analizi Rehberi](/spss-veri-analizi-yaptirma-2) veya yalnızca yöntem ve çıktı kontrolü için [SPSS Danışmanlık Hizmeti](/spss-danismanlik-hizmeti) sayfalarımızı inceleyebilirsiniz.

Araştırmanızın desenini, veri yapısını ve hedef takviminizi paylaşarak size özel kapsamı öğrenmek için [ücretsiz fiyat talebi formunu](/fiyat-talebi) doldurabilir veya hızlı ön değerlendirme için doğrudan [WhatsApp hattımızdan](https://wa.me/905078334417) bize ulaşabilirsiniz.

## Kaynakça

- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863
- Lang, T. A., & Altman, D. G. (2015). Basic statistical reporting for articles published in biomedical journals: The "Statistical Analyses and Methods in the Published Literature" or the SAMPL Guidelines. *International Journal of Nursing Studies*, 52(1), 5–9. https://doi.org/10.1016/j.ijnurstu.2014.09.006
- Wilkinson, L., & Task Force on Statistical Inference. (1999). Statistical methods in psychology journals: Guidelines and explanations. *American Psychologist*, 54(8), 594–604. https://doi.org/10.1037/0003-066X.54.8.594`,
    },
    en: {
      title: 'Biostatistics Data Analysis: Practical Guide for Academic Articles, Medical Theses, and Clinical Studies',
      description: 'Master biostatistics data analysis for peer-reviewed clinical articles, medical theses, and coursework: test selection, regression, and SAMPL reporting.',
      summary: '- Biostatistics data analysis drives peer-review defensibility across SCI/SSCI manuscripts, medical specialty theses, and clinical cohorts.\n- Report exact p-values, distribution-matched summaries, effect sizes, and 95% confidence intervals under SAMPL and APA 7 guidelines.\n- Choose SPSS, R, Jamovi, or JASP around your clinical study design and reproducibility goals.',
      coverAlt: 'Biostatistics data analysis cover showing clinical test selection, 95% confidence intervals, power analysis, and SAMPL APA 7 reporting',
      introduction: '',
      goal: '',
      steps: [],
      checks: [],
      mistakes: [],
      faq: [],
      customContent: `# Biostatistics Data Analysis: Practical Guide for Academic Articles, Medical Theses, and Clinical Studies

**Biostatistics data analysis** is the structured process of modeling clinical and epidemiological datasets in medicine, nursing, dentistry, pharmacy, physiotherapy, and public health, verifying statistical assumptions, and reporting results under international guidelines (SAMPL, CONSORT, STROBE, APA 7). For faculty preparing SCI/SSCI manuscripts, promotion dossiers, specialty theses, or doctoral dissertations, analytical rigor directly governs peer-review defensibility and scientific credibility.

## 1. What Is Biostatistics and Where Is It Applied?

Biostatistics is the branch of applied statistics that quantifies clinical uncertainty, evaluates treatment efficacy, and enables valid inference from biological or patient samples to target populations. Its scope spans randomized clinical trials, retrospective hospital cohorts, diagnostic test accuracy (ROC / AUC), and population epidemiology.

- **Faculty and journal authors:** Essential for satisfying SCI-Expanded, Scopus, and indexed-journal peer reviewers, adjusting for confounders, and reporting clinically meaningful effect sizes.
- **Medical specialty, PhD, and master's thesis researchers:** Critical for justifying sample sizes before ethics-board submission, structuring results chapters, and defending findings before committees.
- **Health sciences students:** Provides a reliable methodological foundation for coursework assignments and clinical data literacy.

## 2. Reporting Standards for Journal Articles and Biostatistics Congress Presentations

Journal reviewers and scientific congress committees evaluate first whether the chosen statistical procedure aligns with the study design and measurement scale. Reporting p < .05 alone is no longer sufficient in peer-reviewed biomedical publishing.

Both the **SAMPL Guidelines** (Lang & Altman, 2015) and [EQUATOR Network](https://www.equator-network.org/) checklists highlight five core standards:

1. **Report exact *p*-values:** Write p = .018 or p < .001 instead of vague NS or p < .05 cutoffs.
2. **Match descriptive summaries to distribution:** Present Mean ± SD for symmetric variables and Median (IQR) for skewed clinical variables without mixing conventions arbitrarily.
3. **Pair *p*-values with effect sizes and 95% confidence intervals:** Wilkinson and the APA Task Force on Statistical Inference (1999) and Lakens (2013) stress that *p*-values do not measure clinical magnitude; report Cohen's *d*, partial η², Odds Ratios (OR), or Hazard Ratios (HR) with 95% CIs.
4. **Always report numerators and denominators:** Present actual counts alongside percentages (e.g., 24.0% [12/50]).
5. **Document multiplicity and missing data:** Specify post-hoc adjustments (Bonferroni, Tukey, Games-Howell) and missing-data rules explicitly in the Methods section.

## 3. Core Statistical Methods in Clinical and Health Research

Sound **biostatistics data analysis** matches the outcome scale, group independence, and distributional assumptions to the appropriate model:

| Clinical Research Question | Parametric Procedure | Non-Parametric / Alternative | Key Statistics to Report |
| :--- | :--- | :--- | :--- |
| Compare continuous outcome across two independent groups | Independent t-test (or Welch) | Mann-Whitney U test | *t* or *U*, *p*, Cohen's *d* / *r*, 95% CI |
| Compare paired pre-treatment vs. post-treatment values | Paired-samples t-test | Wilcoxon signed-rank test | Mean/median change, *p*, *d* |
| Compare three or more independent groups | One-way ANOVA (+ post-hoc) | Kruskal-Wallis H test | *F* or *H*, *p*, partial η², adjusted *p* |
| Test association between two categorical variables | Pearson Chi-square (χ²) | Fisher's exact test | *n* (%), χ², *p*, OR and 95% CI |
| Predict binary clinical outcome (event vs. non-event) | Binary logistic regression | — | Adjusted OR, 95% CI, Wald *p*, Nagelkerke *R²* |
| Evaluate diagnostic test discrimination (biomarker cutoff) | ROC curve analysis | — | AUC, 95% CI, sensitivity, specificity, Youden index |
| Analyze time-to-event / survival outcomes | Cox proportional hazards | Kaplan-Meier + Log-Rank | Median survival, HR, 95% CI, Log-Rank *p* |

In multivariable regression and survival analysis (Cox proportional hazards models), adjusting simultaneously for clinical confounders such as age, sex, or comorbidities eliminates spurious univariate associations and strengthens manuscript quality.

## 4. Comparing Biostatistics Software (Free vs. Commercial)

Peer-reviewed journals care about analytical validity and reproducibility rather than commercial licenses:

| Software | License | Key Strengths | Best Suited For |
| :--- | :--- | :--- | :--- |
| **IBM SPSS Statistics** | Commercial | Intuitive menus, rapid clinical testing, broad institutional access | Specialty theses, nursing/medical articles, core–intermediate models |
| **R (RStudio)** | Free / Open-Source | Vast package ecosystem, scripted full reproducibility | Survival models, mixed-effects modeling, meta-analysis, top-tier SCI papers |
| **Jamovi / JASP** | Free / Open-Source | Clean R-backed GUI, instant effect sizes and assumption plots | Fast academic workflows, Bayesian inference, coursework & teaching |
| **MedCalc** | Commercial | Diagnostic accuracy, ROC curve comparisons, Bland-Altman plots | Radiology, clinical biochemistry, diagnostic validation papers |

## 5. Analysis Planning for Medical Specialty, PhD, and Master's Theses

Building a clear statistical analysis plan before data collection prevents months of avoidable committee revisions:

1. **Run a priori power analysis before ethics submission:** Justify sample size using expected effect size, α = .05, and power ≥ 0.80. See our [Sample Size Calculation with G Power](/en/g-power-ile-orneklem-buyuklugu-hesaplama-analizi) page for step-by-step details.
2. **Maintain a clean codebook:** Standardize measurement units (mg/dL, mmHg), category labels, and missing-value codes in Excel or .sav from day one.
3. **Document assumption checks visually and formally:** Pair Shapiro-Wilk tests with histograms, Q-Q plots, and skewness/kurtosis metrics.
4. **Build publication-ready tables:** Present SAMPL/APA 7 summary tables rather than raw output dumps, distinguishing statistical significance from clinical impact in your Discussion.

## 6. Study Notes Summary and Coursework Assignment Checklist

For graduate or undergraduate students reviewing biostatistics lecture notes or preparing applied coursework assignments, this final checklist prevents common grading deductions:

- Classify every variable type (continuous, ordinal, nominal) explicitly before choosing a test.
- Switch from Pearson's chi-square to Fisher's exact test whenever more than 20% of expected cell counts fall below 5.
- Include units (years, kg/m², mmHg) and sample sizes (*n*) in table headers; never paste raw software screenshots into reports.
- Build independent skills via [Data Analysis with SPSS Training](/en/spss-egitimi-ile-veri-analizi), or get targeted coursework coaching through [SPSS Assignment Guidance](/en/spss-odevi-yaptirma).

## 7. Frequently Asked Questions (FAQ)

### What should researchers look for when choosing biostatistics consulting support?

Look for academic specialists experienced in clinical designs, multivariable regression, survival modeling, and SAMPL/CONSORT standards who explain assumptions, share reproducible outputs, and support reviewer responses transparently rather than handing over unexplained tables.

### Which files are needed to start a thesis or manuscript analysis review?

An anonymized dataset (Excel or .sav), your research questions or hypotheses, a brief variable codebook, and any target journal or institutional reporting guidelines are sufficient.

### Do peer-reviewed biomedical journals accept free software like R, Jamovi, or JASP?

Yes. R, Jamovi, and JASP are widely accepted across SCI/SSCI and indexed journals as long as you cite software versions, packages, and statistical assumptions clearly in Methods.

### Why does reporting only a *p*-value trigger reviewer revisions?

A *p*-value depends heavily on sample size and conveys neither effect magnitude nor estimate precision. Without 95% confidence intervals and effect sizes, clinical significance cannot be judged.

## Conclusion: Expert Support for Biostatistics Data Analysis

Whether you are submitting an SCI/SSCI manuscript, preparing a promotion dossier, finalizing a medical specialty or PhD thesis, or strengthening graduate coursework, rigorous **biostatistics data analysis** elevates the credibility of your findings. At Kutup Akademi, we combine methodological accuracy, strict data confidentiality, and transparent reporting—explore our [SPSS Analysis Service](/en/spss-analizi-yaptirma) for end-to-end execution, our [SPSS Data Analysis Guide](/en/spss-veri-analizi-yaptirma-2) for the 7-step workflow, or [SPSS Consulting Service](/en/spss-danismanlik-hizmeti) for targeted test selection and reviewer-response feedback.

Share your study design, dataset overview, and deadline via our [free price quote form](/en/fiyat-talebi), or message us directly on [WhatsApp](https://wa.me/905078334417) for a quick initial assessment.

## References

- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863
- Lang, T. A., & Altman, D. G. (2015). Basic statistical reporting for articles published in biomedical journals: The "Statistical Analyses and Methods in the Published Literature" or the SAMPL Guidelines. *International Journal of Nursing Studies*, 52(1), 5–9. https://doi.org/10.1016/j.ijnurstu.2014.09.006
- Wilkinson, L., & Task Force on Statistical Inference. (1999). Statistical methods in psychology journals: Guidelines and explanations. *American Psychologist*, 54(8), 594–604. https://doi.org/10.1037/0003-066X.54.8.594`,
    },
  },
  {
    slug: 'seminer-odevi-yaptirma',
    keywords: 'seminer çalışması, literatür taraması, akademik sunum, seminer ödevi planlama, seminar paper',
    lastModified: '2026-12-04T00:00:00.000Z',
    tr: {
      title: 'Seminer Çalışmasını Planlama ve Geliştirme Rehberi',
      description: 'Kendi seminer çalışmanızı araştırma sorusu, literatür taraması, bölüm yapısı ve sunum bakımından geliştirin.',
      summary: '- Seminer metni ve sunumu öğrenci tarafından hazırlanır.\n- Danışmanlık plan, kaynak stratejisi ve taslak geri bildirimi sağlar.\n- Hazır çalışma veya teslim garantisi sunulmaz.',
      introduction: 'Seminer çalışması, bir konuyu özetlemekten çok literatürdeki yaklaşımları karşılaştırmayı, tutarlı bir soru etrafında sentez yapmayı ve sonucu sözlü olarak savunmayı gerektirir.',
      goal: 'Amaç, öğrencinin kendi literatür taramasını yürütebilmesi, kaynakları eleştirel biçimde sentezleyebilmesi ve çalışmasını açıkça sunabilmesidir. Literatür taraması stratejiniz ve çalışma planınız için geri bildirim almak isterseniz [akademik danışmanlık](/akademik-danismanlik) sayfasına bakabilirsiniz.',
      steps: ['Konuyu tek bir yönetilebilir soruya daraltın.', 'Anahtar kavramlar, eş anlamlılar ve veri tabanları için tarama planı oluşturun.', 'Kaynakları yöntem, bulgu, güçlü yön ve sınırlılık bakımından notlayın.', 'Kaynakları listelemek yerine ortak temalar ve ayrımlar etrafında sentezleyin.', 'Metin ile sunumun aynı ana mesajı taşıdığını prova ederek doğrulayın.'],
      checks: ['Kapsam ve dışlama ölçütleri açık.', 'Kaynaklar güvenilir ve izlenebilir.', 'Her bölüm araştırma sorusuna katkı sağlıyor.', 'Öğrenci kaynak seçimlerini ve yorumlarını açıklayabiliyor.'],
      mistakes: ['Kaynak özetlerini arka arkaya dizmek.', 'Doğrulanmamış veya okunmamış kaynak kullanmak.', 'Başkasının hazırladığı metni veya sunumu teslim etmek.'],
      faq: [
        { question: 'Seminer ödevi benim adıma hazırlanır mı?', answer: 'Hayır. Öğrenci adına seminer metni veya sunumu hazırlanmaz; öğrencinin kendi çalışmasına planlama ve geri bildirim desteği verilir.' },
        { question: 'Literatür desteği nasıl sunulur?', answer: 'Arama stratejisi, kaynak değerlendirme ölçütleri ve sentez tablosu oluşturma yöntemi öğretilebilir.' },
      ],
    },
    en: {
      title: 'Guide to Planning and Developing a Seminar Paper',
      description: 'Develop your own seminar paper through a clear question, literature strategy, structure, and presentation plan.',
      summary: '- The student prepares the paper and presentation.\n- Consulting supports planning, source strategy, and draft feedback.\n- No ready-made work or delivery guarantee is offered.',
      introduction: 'A seminar paper requires more than summarizing a topic. It compares approaches in the literature, synthesizes them around a coherent question, and presents the conclusion orally.',
      goal: 'The goal is for students to run their own literature review, synthesize sources critically, and present their work clearly. If you would like feedback on your literature search strategy and work plan, see [academic consulting](/en/akademik-danismanlik).',
      steps: ['Narrow the topic to one manageable question.', 'Build a search plan using concepts, synonyms, and databases.', 'Record each source’s method, findings, strengths, and limitations.', 'Synthesize around themes and differences instead of listing summaries.', 'Rehearse to ensure the paper and presentation carry the same message.'],
      checks: ['Scope and exclusion criteria are explicit.', 'Sources are reliable and traceable.', 'Every section contributes to the question.', 'The student can explain source choices and interpretations.'],
      mistakes: ['Placing source summaries one after another.', 'Using unverified or unread references.', 'Submitting a paper or presentation prepared by someone else.'],
      faq: [
        { question: 'Will you prepare my seminar paper?', answer: 'No. No seminar paper or presentation is prepared on behalf of a student; planning and feedback support is provided on the student’s own work.' },
        { question: 'How is literature support provided?', answer: 'The process can teach search strategies, source evaluation criteria, and synthesis-table methods.' },
      ],
    },
  },
  {
    slug: 'yapay-zeka-ile-odev-yaptirma',
    keywords: 'ödevlerde yapay zeka, etik yapay zeka kullanımı, AI beyanı, akademik dürüstlük, AI in assignments',
    lastModified: '2026-12-04T12:00:00.000Z',
    tr: {
      title: 'Ödevlerde Yapay Zekâyı Etik ve Şeffaf Kullanma',
      description: 'Yapay zekâ araçlarını ödevin yazarlığını devretmeden, kurum kurallarına uygun ve doğrulanabilir biçimde kullanın.',
      summary: '- Yapay zekâ ödevi öğrenci yerine üretmemelidir.\n- Kullanım sınırı kurum politikasına göre belirlenir.\n- Çıktılar doğrulanır ve gerekiyorsa açıkça beyan edilir.',
      introduction: 'Yapay zekâ; kavram açıklama, çalışma planı ve dil kontrolünde yardımcı olabilir. Ancak aracın ürettiği metni kendi çalışmasıymış gibi teslim etmek akademik sorumluluğu ortadan kaldırmaz.',
      goal: 'Amaç, öğrencinin kendi düşünme ve yazma sürecini koruyarak yapay zekâyı sınırlı, doğrulanabilir ve şeffaf bir öğrenme aracı olarak kullanmasıdır. Ödev veya projenizi planlarken gerekçeli geri bildirim almak isterseniz [akademik danışmanlık](/akademik-danismanlik) sayfasına bakabilirsiniz.',
      extraSections: `## Hangi Kullanım Nereye Düşer?

Aynı araç, kullanım biçimine göre öğrenmeyi destekleyebilir ya da yazarlığı başkasına devretmeye dönüşebilir. Aşağıdaki tablo genel bir çerçevedir; son karar her zaman dersin ve kurumun kuralıdır.

| Kullanım biçimi | Ne zaman işe yarar | Dikkat edilecek nokta |
| --- | --- | --- |
| Kavram açıklatma | Derste anlaşılmayan bir terimi farklı bir anlatımla görmek | Açıklamayı ders notu veya ders kitabıyla karşılaştırın |
| Çalışma takvimi çıkarma | Büyük bir ödevi haftalık adımlara bölmek | Takvim ve öncelikler sizin kararınızdır |
| Kendi taslağınızı sorgulatma | "Bu iddiaya hangi itirazlar getirilebilir?" gibi sorularla eksikleri görmek | Gelen önerileri kendi gerekçenizle kabul ya da reddedin |
| Yazım ve noktalama kontrolü | Son okumada dil hatalarını yakalamak | Anlamı değiştiren önerileri almayın; kurum bu kullanımı beyan konusu sayabilir |
| Kaynak önerisi isteme | Arama için anahtar kelime fikri almak | Araçlar gerçekte olmayan kaynak üretebilir; her kaynağı veri tabanında bulup okuyun |
| Paragraf veya bölüm yazdırıp teslim etme | Ödevin amacıyla bağdaşmaz | Yazarlığın devridir; çoğu kurumda akademik dürüstlük ihlali sayılır |

## Kurum Kuralını Okurken Nelere Bakılır?

Ödevler için asıl kural, dersin izlencesi ve öğretim elemanının duyurusudur. Bunlarda bir hüküm yoksa fakülte veya enstitü yönergesine bakılır. Türkiye'de [YÖK'ün üretken yapay zekâ etik rehberi](https://www.yok.gov.tr/Sayfalar/Haberler/2024/yuksekogretim-kurumlari-bilimsel-arastirma-ve-yayin-faaliyetlerinde-uretken-yapay-zeka-kullanimina-dair-etik-rehber.aspx), bilimsel araştırma ve yayın faaliyetleri için şeffaflık, dürüstlük, özen, gizlilik ve hesap verebilirlik gibi ilkeleri öne çıkarır. Bu ilkeler ders ödevleri için de iyi bir başlangıç noktasıdır.

Kuralı okurken şu dört soruya yanıt arayın:

- Yapay zekâ kullanımına izin veriliyor mu, hangi aşamalarda?
- Kullanım beyan edilmeli mi, hangi biçimde?
- Hangi kullanımlar açıkça yasak (örneğin metin üretimi veya çeviri)?
- Kuraldan emin değilseniz kime, nasıl soracaksınız?

Kural belirsizse öğretim elemanına yazılı olarak sormak ve yanıtı saklamak en güvenli yoldur.

## Örnek Senaryo: Rapor Ödevinde Sınırlı Kullanım

Bu senaryo gerçek bir danışan öyküsü değildir; yöntemi göstermek için kurgulanmıştır.

Bir öğrenci, "Üniversite öğrencilerinde sosyal medya kullanımı ve uyku" konulu 1.500 kelimelik bir rapor hazırlıyor. Ders izlencesi yapay zekâyı yalnızca fikir geliştirme ve dil kontrolü için serbest bırakıyor ve kullanımın beyan edilmesini istiyor.

1. Öğrenci önce aracı açmadan kendi planını yazar: giriş, üç alt başlık ve sonuç.
2. Araca planı verip "Bu plana bir öğretim elemanı hangi itirazları getirebilir?" diye sorar. Gelen beş itirazdan ikisini gerekçesiyle planına ekler, diğerlerini neden almadığını not eder.
3. Kaynakları kütüphane veri tabanında kendisi tarar. Aracın önerdiği iki kaynak hiçbir veri tabanında çıkmadığı için kullanılmaz.
4. Metni kendisi yazar. Son okumada aracı yalnızca yazım ve noktalama için kullanır; cümlenin anlamını değiştiren önerileri reddeder.
5. Ödevin sonuna kısa bir beyan ekler ve kullandığı istemleri bir dosyada saklar.

Örnek beyan metni (kurumunuzun istediği biçime göre uyarlayın):

"Bu ödevde ChatGPT (OpenAI), [tarih] tarihinde yalnızca taslak planıma yönelik olası itirazları listelemek ve son metnin yazım denetimi için kullanılmıştır. Ödevin içeriği, kaynak seçimi ve yorumları bana aittir."

Beyanın ayrıntıları için [yapay zekâ kullanımını şeffaf beyan etme](/blog/yapay-zeka-bypass) yazımıza bakabilirsiniz. APA biçimini kullanıyorsanız [APA Style'ın üretken yapay zekâ atıf rehberi](https://apastyle.apa.org/blog/cite-generative-ai-references) güncel örnekleri gösterir.

## Çıktıyı Doğrulamanın Üç Yolu

- **Kaynak kontrolü:** Her kaynağı DOI, dergi adı veya kütüphane kaydıyla bulun. Atfettiğiniz bilginin gerçekten o kaynakta geçtiğini okuyarak görün.
- **Hesap kontrolü:** Sayısal sonuçları elle ya da istatistik programıyla yeniden hesaplayın.
- **Anlam kontrolü:** Aracın açıklamasını ders kitabındaki tanımla karşılaştırın. Farklıysa ders kaynağını esas alın.

## Gizlilik: Araca Ne Yazılmamalı?

Katılımcı verileri, kimlik bilgileri, yayımlanmamış araştırma verisi, sınav soruları ve başkasına ait taslaklar araca girilmemelidir. Girilen metnin nasıl saklandığı ve kullanıldığı araçtan araca değişir. Bu nedenle emin olmadığınız durumda paylaşmamak en güvenli seçenektir. Benzerlik raporuyla ilgili sorularınız varsa [benzerlik raporunu etik biçimde yorumlama](/blog/intihal-dusurme) yazımız yardımcı olabilir.`,
      steps: ['Dersin ve kurumun yapay zekâ politikasını okuyun.', 'İzin verilen kullanım amacını önceden yazın.', 'Aracı cevap üretmek yerine kavramı açıklama veya kendi taslağınızı sorgulama için kullanın.', 'Her iddia, hesaplama ve kaynağı bağımsız olarak doğrulayın.', 'Gerekliyse araç, tarih, amaç ve kullanılan yöntemi beyan edin.'],
      checks: ['Ana fikir, analiz ve nihai metin öğrenciye ait.', 'Hiçbir kişisel veya gizli veri paylaşılmadı.', 'Kaynaklar öğrenci tarafından okunup doğrulandı.', 'Öğrenci teslim ettiği her bölümü açıklayabiliyor.'],
      mistakes: ['Tam ödevi üretip olduğu gibi teslim etmek.', 'Sahte veya okunmamış kaynakları kullanmak.', 'Kullanımı gizlemek ya da tespit sistemini aşmaya çalışmak.'],
      faq: [
        { question: 'Yapay zekâyla ödev hazırlama hizmeti veriliyor mu?', answer: 'Hayır. Öğrenci adına ödev üretilmez; etik kullanım planı ve öğrencinin kendi taslağı hakkında öğretici geri bildirim sunulabilir.' },
        { question: 'Her yapay zekâ kullanımı beyan edilmeli mi?', answer: 'Kesin kural kurumunuza bağlıdır. Dersin veya kurumun güncel politikasını izlemelisiniz.' },
        { question: 'Yapay zekânın önerdiği kaynakları kullanabilir miyim?', answer: 'Ancak kaynağı veri tabanında bulup okuduktan sonra. Araçlar gerçekte olmayan yazar, başlık veya DOI üretebilir. Okunmamış bir kaynağı kaynakçaya eklemek akademik dürüstlük sorunudur.' },
        { question: 'Yapay zekâ tespit aracına takılmamak için ne yapmalıyım?', answer: 'Amaç tespit aracını aşmak değil, kurala uymaktır. Kullanımı kuralın izin verdiği sınırda tutar, açıkça beyan eder ve her bölümü açıklayabilirseniz, olası bir soruyu öğretim elemanıyla şeffaf biçimde konuşabilirsiniz.' },
        { question: 'Danışmanlıkta yapay zekâ konusu nasıl ele alınır?', answer: 'Kurumunuzun kuralı birlikte okunur, ödeviniz için izinli kullanım listesi çıkarılır ve kendi taslağınıza geri bildirim verilir. Ödev metni sizin adınıza yazılmaz.' },
      ],
    },
    en: {
      title: 'Using AI Ethically and Transparently in Assignments',
      description: 'Use AI tools under institutional rules without transferring authorship of your assignment and with verifiable, transparent practice.',
      summary: '- AI must not produce the assignment in place of the student.\n- Institutional policy defines the permitted scope.\n- Outputs are verified and disclosed when required.',
      introduction: 'AI can support concept explanation, study planning, and language checks. Submitting generated text as one’s own does not remove academic responsibility.',
      goal: 'The goal is to preserve the student’s own thinking and writing while using AI as a limited, verifiable, and transparent learning tool. If you would like reasoned feedback while planning your assignment or project, see [academic consulting](/en/akademik-danismanlik).',
      extraSections: `## Which Use Falls Where?

The same tool can either support learning or turn into handing authorship to someone else, depending on how it is used. The table below is a general framework; the final word always belongs to the course and institutional rules.

| Type of use | When it helps | What to watch |
| --- | --- | --- |
| Explaining a concept | Seeing a term you did not understand in class explained in another way | Compare the explanation with your lecture notes or textbook |
| Drafting a study schedule | Breaking a large assignment into weekly steps | The schedule and priorities are your decision |
| Questioning your own draft | Spotting gaps with questions such as "What objections could be raised against this claim?" | Accept or reject suggestions with your own reasoning |
| Spelling and punctuation check | Catching language errors in the final read-through | Do not accept suggestions that change the meaning; your institution may treat this use as something to disclose |
| Asking for source suggestions | Getting keyword ideas for a search | Tools can produce sources that do not exist; find and read every source in a database |
| Generating a paragraph or section and submitting it | Incompatible with the purpose of the assignment | This transfers authorship; most institutions treat it as an academic integrity violation |

## What to Look for in the Institutional Rules

For assignments, the main rule is the course syllabus and the instructor’s announcements. If these say nothing, check the faculty or graduate school regulations. In Turkey, the [Council of Higher Education (YÖK) ethical guide on generative AI](https://www.yok.gov.tr/Sayfalar/Haberler/2024/yuksekogretim-kurumlari-bilimsel-arastirma-ve-yayin-faaliyetlerinde-uretken-yapay-zeka-kullanimina-dair-etik-rehber.aspx) highlights principles such as transparency, honesty, diligence, confidentiality and accountability for scientific research and publication. These principles are also a good starting point for coursework.

When reading the rules, look for answers to these four questions:

- Is AI use permitted, and at which stages?
- Must the use be disclosed, and in what form?
- Which uses are explicitly prohibited (for example, text generation or translation)?
- If you are unsure about the rule, whom will you ask, and how?

If the rule is unclear, the safest route is to ask the instructor in writing and keep the reply.

## Example Scenario: Limited Use in a Report Assignment

This scenario is not a real client story; it was constructed to illustrate the method.

A student is preparing a 1,500-word report on "Social media use and sleep among university students". The syllabus allows AI only for developing ideas and checking language, and it requires the use to be disclosed.

1. The student first writes their own plan without opening the tool: an introduction, three subheadings and a conclusion.
2. They give the plan to the tool and ask, "What objections might an instructor raise against this plan?" Of the five objections returned, they add two to the plan with their reasons and note why they did not take the others.
3. They search for sources in the library database themselves. Two sources suggested by the tool do not appear in any database, so they are not used.
4. They write the text themselves. In the final read-through, they use the tool only for spelling and punctuation and reject suggestions that change the meaning of a sentence.
5. They add a short disclosure at the end of the assignment and keep the prompts they used in a file.

Example disclosure (adapt it to the format your institution requires):

"In this assignment, ChatGPT (OpenAI) was used on [date] only to list possible objections to my draft plan and to check the spelling of the final text. The content, choice of sources and interpretations in the assignment are my own."

For details on disclosure, see our guide on [disclosing AI use transparently](/en/blog/yapay-zeka-bypass). If you use APA style, [APA Style’s guidance on citing generative AI](https://apastyle.apa.org/blog/cite-generative-ai-references) shows current examples.

## Three Ways to Verify the Output

- **Source check:** Find every source through its DOI, journal title or library record. Read it to confirm that the information you attribute to it actually appears there.
- **Calculation check:** Recalculate numerical results by hand or with statistical software.
- **Meaning check:** Compare the tool’s explanation with the definition in your textbook. If they differ, rely on the course source.

## Privacy: What Should Not Be Entered into the Tool?

Participant data, personal identification details, unpublished research data, exam questions and drafts that belong to others should not be entered into the tool. How entered text is stored and used varies from tool to tool, so when in doubt, not sharing is the safest option. If you have questions about a similarity report, our guide on [interpreting a similarity report ethically](/en/blog/intihal-dusurme) may help.`,
      steps: ['Read the course and institutional AI policy.', 'Write down the permitted purpose before using the tool.', 'Use it to explain concepts or question your own draft rather than generate an answer.', 'Verify every claim, calculation, and reference independently.', 'Disclose the tool, date, purpose, and method when required.'],
      checks: ['The central idea, analysis, and final text belong to the student.', 'No personal or confidential data was shared.', 'Sources were read and verified by the student.', 'The student can explain every submitted section.'],
      mistakes: ['Generating the entire assignment and submitting it unchanged.', 'Using fabricated or unread references.', 'Concealing use or attempting to bypass detection.'],
      faq: [
        { question: 'Do you provide AI-generated assignments?', answer: 'No. No assignment is produced on behalf of a student; ethical-use planning and teaching-focused feedback on the student’s own draft may be provided.' },
        { question: 'Must every use of AI be disclosed?', answer: 'The exact rule depends on your institution. Follow the current course or institutional policy.' },
        { question: 'Can I use sources suggested by AI?', answer: 'Only after you have found and read the source in a database. Tools can produce authors, titles or DOIs that do not exist. Adding an unread source to your reference list is an academic integrity problem.' },
        { question: 'What should I do to avoid being flagged by an AI detector?', answer: 'The aim is not to get past the detector but to follow the rule. If you keep your use within what the rule allows, disclose it openly and can explain every section, you can discuss any question transparently with your instructor.' },
        { question: 'How is AI addressed in consulting?', answer: 'Your institution’s rule is read together, a list of permitted uses for your assignment is drawn up, and feedback is given on your own draft. The assignment text is not written on your behalf.' },
      ],
    },
  },
  {
    slug: 'yuksek-lisans-odev-yaptirma',
    keywords: 'yüksek lisans ödevi, lisansüstü çalışma planı, akademik yazım, literatür sentezi, graduate assignment',
    lastModified: '2026-12-04T00:00:00.000Z',
    tr: {
      title: 'Yüksek Lisans Ödevlerini Planlama ve Geliştirme Rehberi',
      description: 'Kendi yüksek lisans ödevinizi araştırma sorusu, literatür, yöntem ve akademik yazım bakımından sistemli biçimde geliştirin.',
      summary: '- Yüksek lisans ödevi öğrenci tarafından hazırlanır.\n- Danışmanlık planlama, yöntem öğrenimi ve taslak geri bildirimi sağlar.\n- Hazır metin, teslim veya özgünlük garantisi sunulmaz.',
      introduction: 'Yüksek lisans ödevi, öğrencinin bir problemi tanımlama, bilimsel kaynakları eleştirel biçimde değerlendirme ve gerekçeli bir sonuç oluşturma becerisini göstermelidir.',
      goal: 'Amaç, öğrencinin kendi akademik çalışmasını planlaması, kaynak kararlarını açıklaması ve yazdığı metni savunabilecek düzeyde konuya hâkim olmasıdır. Lisansüstü çalışmanızın planı ve kaynak kararları için geri bildirim almak isterseniz [akademik danışmanlık](/akademik-danismanlik) sayfasına bakabilirsiniz.',
      steps: ['Ödev yönergesini değerlendirme ölçütleriyle birlikte çözümleyin.', 'Kapsamı yönetilebilir bir araştırma sorusuna daraltın.', 'Kaynak tarama ve eleme ölçütlerini önceden belirleyin.', 'İddia, kanıt ve yorum ilişkisini gösteren ayrıntılı bir taslak oluşturun.', 'Metni içerik, kaynak kullanımı, yöntem, dil ve biçim bakımından ayrı ayrı gözden geçirin.'],
      checks: ['Araştırma sorusu açık ve yönetilebilir.', 'Kaynak seçimi izlenebilir ölçütlere dayanıyor.', 'Her iddia uygun kanıt ve atıfla destekleniyor.', 'Öğrenci tüm kararları ve metni kendi sözleriyle açıklayabiliyor.'],
      mistakes: ['Başkasının hazırladığı metni kendi çalışması olarak teslim etmek.', 'Kaynakları yalnızca özetleyip eleştirel sentez yapmamak.', 'Teslim tarihini planlamadan son anda hazır içerik aramak.'],
      faq: [
        { question: 'Yüksek lisans ödevim veya tezim benim adıma hazırlanır mı?', answer: 'Hayır. Öğrenci adına ödev, tez, makale veya proje hazırlanmaz. Danışmanlık öğrencinin kendi çalışmasını geliştirmesine yöneliktir.' },
        { question: 'Danışmanlık hangi aşamalarda yardımcı olabilir?', answer: 'Soruyu daraltma, kaynak stratejisi, yöntem seçeneklerini anlama, çalışma planı ve öğrencinin kendi taslağına geri bildirim aşamalarında destek sunulabilir.' },
        { question: 'Teslim veya not garantisi var mı?', answer: 'Hayır. Hazır çalışma, belirli not, benzerlik oranı veya teslim sonucu garantisi verilmez.' },
      ],
    },
    en: {
      title: 'Guide to Planning and Developing Graduate Assignments',
      description: 'Develop your own graduate assignment systematically through a clear question, literature strategy, method, and academic writing process.',
      summary: '- The graduate assignment is prepared by the student.\n- Consulting supports planning, method learning, and draft feedback.\n- No ready-made text, delivery, or originality guarantee is offered.',
      introduction: 'A graduate assignment should demonstrate the student’s ability to define a problem, evaluate scientific sources critically, and form a reasoned conclusion.',
      goal: 'The goal is for students to plan their own academic work, explain source decisions, and understand the topic well enough to defend the text they wrote. If you would like feedback on the plan and source decisions of your graduate work, see [academic consulting](/en/akademik-danismanlik).',
      steps: ['Analyze the brief together with the assessment criteria.', 'Narrow the scope to one manageable research question.', 'Define search and screening criteria in advance.', 'Create a detailed outline linking claims, evidence, and interpretation.', 'Review content, sources, methods, language, and formatting in separate passes.'],
      checks: ['The research question is clear and manageable.', 'Source selection follows traceable criteria.', 'Each claim is supported by appropriate evidence and citation.', 'The student can explain every decision and passage in their own words.'],
      mistakes: ['Submitting text prepared by someone else as one’s own.', 'Listing source summaries without critical synthesis.', 'Seeking ready-made content at the last moment instead of planning.'],
      faq: [
        { question: 'Will you prepare my graduate assignment or thesis?', answer: 'No. No assignment, thesis, article, or project is prepared on behalf of a student. Consulting helps students develop their own work.' },
        { question: 'Which stages can consulting support?', answer: 'Support may cover narrowing the question, source strategy, understanding method options, planning, and feedback on the student’s own draft.' },
        { question: 'Is a delivery or grade guaranteed?', answer: 'No. There is no guarantee of ready-made work, a particular grade, similarity rate, or submission result.' },
      ],
    },
  },
]

const revisions: GuidanceBlogRevision[] = [...baseRevisions, ...measurementGuideRevisions]

function buildContent(article: LocalizedGuidanceArticle, locale: 'tr' | 'en'): string {
  if (article.customContent) return article.customContent

  const labels = locale === 'tr'
    ? {
        goal: 'Bu Çalışmanın Amacı',
        steps: 'Uygulanabilir Çalışma Adımları',
        checks: 'Nitelik Kontrol Listesi',
        mistakes: 'Kaçınılması Gereken Yaklaşımlar',
        consulting: 'Danışmanlık Kapsamı',
        consultingText: 'Danışmanlık; yönergeyi veya kurum kılavuzunu anlamlandırma, çalışma planı oluşturma, yöntem seçeneklerini açıklama, araştırmacının kendi taslağına gerekçeli geri bildirim verme ve öğrenme sürecini destekleme biçiminde yürütülür. Yeni bir akademik çalışma üretilmez; veri, kaynak, analiz kararları, yorumlar ve nihai metin araştırmacının sorumluluğundadır.',
        faq: 'Sık Sorulan Sorular',
      }
    : {
        goal: 'Purpose of This Guide',
        steps: 'Practical Working Steps',
        checks: 'Quality Checklist',
        mistakes: 'Approaches to Avoid',
        consulting: 'Scope of Consulting',
        consultingText: 'Consulting may explain a brief or institutional guide, help create a work plan, teach method alternatives, and provide reasoned feedback on the researcher’s own draft. It does not produce a new academic submission; data, sources, analytical decisions, interpretations, and the final text remain the researcher’s responsibility.',
        faq: 'Frequently Asked Questions',
      }

  const numberedSteps = article.steps.map((step, index) => `${index + 1}. ${step}`).join('\n')
  const checkItems = article.checks.map((item) => `- ${item}`).join('\n')
  const mistakeItems = article.mistakes.map((item) => `- ${item}`).join('\n')
  const extraSections = article.extraSections ? `${article.extraSections.trim()}\n\n` : ''
  const faqItems = article.faq
    .map(({ question, answer }) => `### ${question}\n\n${answer}`)
    .join('\n\n')

  return `# ${article.title}\n\n${article.introduction}\n\n## ${labels.goal}\n\n${article.goal}\n\n${extraSections}## ${labels.steps}\n\n${numberedSteps}\n\n## ${labels.checks}\n\n${checkItems}\n\n## ${labels.mistakes}\n\n${mistakeItems}\n\n## ${labels.consulting}\n\n${labels.consultingText}\n\n## ${labels.faq}\n\n${faqItems}`
}

export function getGuidanceBlogRevision(slug: string) {
  const revision = revisions.find((item) => item.slug === slug)
  if (!revision) return null

  return {
    ...revision,
    tr: { ...revision.tr, content: buildContent(revision.tr, 'tr') },
    en: { ...revision.en, content: buildContent(revision.en, 'en') },
  }
}

export function getAllGuidanceBlogRevisions() {
  return revisions.map((revision) => getGuidanceBlogRevision(revision.slug)!)
}

# G*Power Örneklem Büyüklüğü Hesaplama: Adım Adım Güç Analizi Rehberi

**G\*Power örneklem büyüklüğü hesaplama**, Heinrich Heine Üniversitesi Düsseldorf tarafından ücretsiz sunulan istatistiksel güç analizi (*power analysis*) yazılımıyla veri toplamadan önce gereken minimum katılımcı sayısını bilimsel temelde belirleme sürecidir ([Faul, Erdfelder, Lang, & Buchner, 2007](https://doi.org/10.3758/BF03193146)). Akademik makaleler, doçentlik araştırmaları, etik kurul dosyaları ve tez önerilerinde t-testi, ANOVA, regresyon, korelasyon ve ki-kare desenleri için savunulabilir örneklem gerekçesi sunar.

**Güç analizi ne zaman kullanılır?**

- Etik kurul başvurusu, tez önerisi veya fon projesinde örneklem büyüklüğünü sayısal gerekçeyle sunmanız istendiğinde (*a priori* analiz)
- Mevcut katılımcı sayınızla hangi büyüklükteki etkiyi saptayabileceğinizi görmek istediğinizde (duyarlılık / *sensitivity* analizi)
- Tip I (yanlış pozitif) ve Tip II (yanlış negatif) hata risklerini dengede tutarak zaman ve maliyet israfını önlemek istediğinizde
- Deneysel, yarı-deneysel veya ilişkisel tarama desenlerinde gruplar arası minimum gözlem sayısını planlarken

Doğru test ailesini seçmek ve temel hipotez analizlerini kurgulamak için [SPSS danışmanlık hizmeti](/spss-danismanlik-hizmeti) sayfamızı; gizil değişkenli yapısal modellerde örneklem planlaması için ise [yapısal eşitlik modellemesi](/yapisal-esitlik-modellemesi-analizi) rehberimizi de inceleyebilirsiniz.

## 1. G Power ve İstatistiksel Güç Analizi Nedir?

İstatistiksel güç (*statistical power*), evrende gerçekte var olan bir farkı veya ilişkiyi örneklem verisiyle anlamlı biçimde saptayabilme olasılığıdır ([Cohen, 1992](https://doi.org/10.1037/0033-2909.112.1.155)). Yetersiz örneklem gerçek etkileri kaçırmaya (Tip II hata), gereğinden büyük örneklem ise kaynak israfına ve pratikte önemsiz küçük farkların anlamlı çıkmasına yol açar.

Resmî [G\*Power indirme ve dokümantasyon sayfasından](https://www.psychologie.hhu.de/arbeitsgruppen/allgemeine-psychologie-und-arbeitspsychologie/gpower) ücretsiz edinilebilen yazılım; dört temel parametreden üçü girildiğinde dördüncüsünü otomatik hesaplar:

| Parametre | Anlamı | Yaygın Referans Değeri | Yorumlama ve Dikkat Noktası |
| :--- | :--- | :--- | :--- |
| **Etki Büyüklüğü** (*Effect Size*) | Beklenen farkın veya ilişkinin şiddeti (d, f, f², r, w) | Küçük / Orta / Büyük (ör. d = 0,20 / 0,50 / 0,80) | Mümkünse önceki makalelerden veya pilot veriden gerekçelendirilmelidir |
| **Alfa Düzeyi (α)** | Tip I hata (yanlış pozitif) olasılığı | Genellikle 0,05 (veya çoklu testte 0,01) | Küçüldükçe gereken örneklem büyür |
| **İstatistiksel Güç (1 − β)** | Gerçek etkiyi yakalama olasılığı | Genellikle ≥ 0,80 (klinik/deneyselde 0,90–0,95) | 0,80 düzeyi %20 Tip II hata payını ifade eder |
| **Örneklem Büyüklüğü (N)** | Çalışmaya dahil edilecek minimum katılımcı sayısı | Yazılım tarafından hesaplanır | Olası veri kaybı için sonuca %10–15 ek pay eklenmesi önerilir |

![G Power ile örneklem büyüklüğü ve istatistiksel güç analizi neden gereklidir şeması](./image-1.webp)

## 2. G*Power Örneklem Büyüklüğü Hesaplama Adımları (Uygulama)

Tez önerisi veya etik kurul dosyasına eksiksiz bir güç analizi çıktısı eklemek için şu beş adımı izleyin ([Faul, Erdfelder, Buchner, & Lang, 2009](https://doi.org/10.3758/BRM.41.4.1149)):

### 2.1 Test Ailesi ve İstatistiksel Test Seçimi

1. **Test family** açılır menüsünden araştırma hipotezinizin temel analiz ailesini seçin (`t tests`, `F tests`, `χ² tests`, `z tests` veya `Exact`).
2. **Statistical test** listesinden kullanacağınız spesifik testi belirleyin (ör. iki bağımsız grup için *Means: Difference between two independent means [two groups]* veya çoklu regresyon için *Linear multiple regression: Fixed model, R² deviation from zero*).

### 2.2 Analiz Türü, Parametre Girişi ve Çıktı Alma

1. **Type of power analysis** alanında veri toplama öncesi planlama için **A priori: Compute required sample size** seçeneğini işaretleyin.
2. **Input Parameters** bölümünde kuyruk yönünü (*One* / *Two-tailed*), etki büyüklüğünü (*Determine* penceresiyle grup ortalamaları/SS veya korelasyondan doğrudan hesaplanabilir), α (`0.05`), güç (`0.80` veya `0.95`) ve grup oranını (`Allocation ratio N2/N1 = 1`) girin.
3. **Calculate** düğmesine basın; sağ paneldeki **Total sample size** ve **Actual power** değerlerini not alıp **Protocol of power analyses** sekmesinden tüm çıktıyı raporunuza kopyalayın.

![G Power ile adım adım istatistiksel güç analizi ve örneklem büyüklüğü hesaplama arayüzü](./image-2.webp)

## 3. Hangi Test İçin Hangi Menü Seçilir?

| Araştırma Deseni | Test Family | Statistical Test Seçeneği | Etki Büyüklüğü Ölçütü |
| :--- | :--- | :--- | :--- |
| İki bağımsız grup karşılaştırması | `t tests` | Means: Difference between two independent means | Cohen's **d** (0,20 / 0,50 / 0,80) |
| Ön test – son test (bağımlı gruplar) | `t tests` | Means: Difference between two dependent means | Cohen's **dz** |
| Üç veya daha fazla grup (Tek yönlü ANOVA) | `F tests` | ANOVA: Fixed effects, omnibus, one-way | Cohen's **f** (0,10 / 0,25 / 0,40) |
| Tekrarlı ölçümler ANOVA (Grup × Zaman) | `F tests` | ANOVA: Repeated measures, within-between interaction | Cohen's **f** |
| Çoklu doğrusal regresyon | `F tests` | Linear multiple regression: Fixed model, R² deviation from zero | Cohen's **f²** (0,02 / 0,15 / 0,35) |
| İki değişken arası korelasyon | `Exact` | Correlation: Bivariate normal model | Korelasyon **r** (0,10 / 0,30 / 0,50) |
| Kategorik değişkenler (Ki-kare) | `χ² tests` | Goodness-of-fit / Contingency tables | Cohen's **w** (0,10 / 0,30 / 0,50) |

## 4. 4 Yaygın Analiz İçin Somut G*Power Örneklem Hesaplama Senaryoları

Etik kurul ve tez önerilerinde en sık karşılaşılan dört tasarım için standart parametrelerle (`α = 0,05`, `1 − β = 0,80`) elde edilen minimum örneklem sayıları ve `%15` kayıp payı eklenmiş hedef katılımcı sayıları aşağıdadır *(G\*Power 3.1.9.7 çıktıları)*:

| Analiz Senaryosu | Girilen Parametreler | Minimum N (G\*Power) | %15 Kayıp Payı ile Hedef N |
| :--- | :--- | :---: | :---: |
| **Bağımsız Örneklemler t-Testi** *(2 grup)* | Çift yönlü, `d = 0,50`, `α = 0,05`, güç `0,80`, oran `1:1` | **128** *(64 + 64)* | **151** *(76 + 75)* |
| **Tek Yönlü ANOVA** *(3 bağımsız grup)* | Sabit etkiler, `f = 0,25`, `α = 0,05`, güç `0,80`, 3 grup | **159** *(53 × 3)* | **188** *(63 × 3)* |
| **Çoklu Doğrusal Regresyon** *(4 yordayıcı)* | `f² = 0,15`, `α = 0,05`, güç `0,80`, 4 yordayıcı değişken | **85** | **100** |
| **Ki-Kare Bağımsızlık Testi** *(df = 2)* | `w = 0,30`, `α = 0,05`, güç `0,80`, `df = 2` | **108** | **128** |

## 5. Hesaplanan Örnekleme Kayıp Payı (%10–%20) Nasıl Eklenir?

Sahada anketi yarım bırakan katılımcılar, eksik yanıtlar veya çok değişkenli uç değerler nedeniyle analiz öncesi örneklem küçülür. Yazılımdan çıkan minimum `N` sayısını koruyabilmek için şu formülle yedek örneklem eklenir:

> **Hedef Örneklem = Minimum N / (1 − Beklenen Kayıp Oranı)**

Örneğin bağımsız t-testi için hesaplanan minimum sayı `N = 128` ise ve `%15` veri kaybı öngörülüyorsa: `128 / (1 − 0,15) = 128 / 0,85 ≈ 151` katılımcı hedeflenir. Kesitsel anketlerde genellikle `%10–%15`, boylamsal ön-test/son-test veya klinik takip çalışmalarında ise `%15–%25` kayıp payı önerilir.

## 6. Etik Kurul ve Tez Yöntem Bölümü İçin Hazır APA 7 Raporlama Şablonu

Aşağıdaki şablonu kendi test ailenize, etki büyüklüğünüze ve referans çalışmanıza göre uyarlayarak etik kurul başvurusuna veya tezinizin Yöntem bölümüne doğrudan ekleyebilirsiniz:

> *"Araştırmanın minimum örneklem büyüklüğü, G\*Power 3.1.9.7 yazılımı kullanılarak a priori istatistiksel güç analiziyle hesaplanmıştır (Faul vd., 2007, 2009). İki bağımsız grubun karşılaştırılması (çift yönlü bağımsız örneklemler t-testi) için orta düzey etki büyüklüğü (Cohen's d = 0,50), α = 0,05 anlamlılık düzeyi ve %80 istatistiksel güç (1 − β = 0,80) parametreleriyle gereken minimum örneklem büyüklüğü 128 katılımcı (her grupta 64) olarak belirlenmiştir. Olası veri kayıpları ve uç değerler dikkate alınarak %15 yedek pay eklenmiş ve araştırmanın en az 151 katılımcı ile yürütülmesi planlanmıştır."*

**Ücretsiz Yazdırılabilir Başvuru Kartı:** 5 temel testin menü yollarını, kayıp payı formülünü ve kopyala-yapıştır TR/EN etik kurul şablonlarını tek sayfada saklamak için [G\*Power Örneklem & Etik Kurul Raporlama Kartı (PDF)](/resources/gpower-etik-kurul-orneklem-sablonu.pdf) dosyasını ücretsiz indirebilirsiniz.

## 7. Etik Kurul ve Tez Raporlaması İçin Kritik Noktalar

- **Rastgele etki büyüklüğü girmeyin:** Yalnızca *"orta etki büyüklüğü alındı"* yazmak yerine, benzer bir çalışmanın ortalama/standart sapma değerlerinden veya pilot uygulamadan hesaplanan etki büyüklüğünü kaynak göstererek raporlayın.
- **Kuyruk yönünü gerekçelendirin:** Hipotezinizin yönü kuramsal olarak kesin değilse **two-tailed (çift yönlü)** test seçin; tek yönlü seçim yapıldığında jüriler güçlü kuramsal gerekçe bekler.
- **Kayıp ve uç değer payı ekleyin:** Hesaplanan minimum N değerine anket kayıpları, eksik yanıtlar ve çok değişkenli uç değerler için %10–20 güvenlik payı eklemek sahada elinizi rahatlatır.
- **Model sınırlarını bilin:** Standart menülerde aracılık, düzenleyici etki veya çok düzeyli/gizil YEM modelleri için doğrudan modül bulunmaz; bu durumlarda Monte Carlo simülasyonu veya [doğrulayıcı faktör analizi](/blog/dogrulayici-faktor-analizi) rehberimizdeki SEM örneklem hesaplayıcısı tercih edilir.

## 8. Sık Sorulan Sorular (SSS)

### G*Power örneklem büyüklüğü hesaplama sonuçları nasıl raporlanır?

Yöntem bölümünde yazılım sürümü (ör. G\*Power 3.1.9.7), seçilen test ailesi, spesifik istatistiksel test, analiz türü (*a priori*), kuyruk yönü, etki büyüklüğü ve gerekçesi, alfa düzeyi (`α = 0,05`), hedeflenen güç (`1 − β = 0,80` veya `0,95`) ve hesaplanan minimum katılımcı sayısı birlikte yazılmalıdır.

### Etki büyüklüğü (effect size) nereden bulunur?

En sağlıklı yol, konunuzla doğrudan ilişkili hakemli bir makaledeki grup ortalamaları ve standart sapmaları (veya R² / korelasyon değerlerini) yazılımın **Determine** düğmesine girerek etki büyüklüğünü hesaplatmaktır. Öncül çalışma yoksa alan literatüründeki pratik anlamlı en küçük etki veya [Cohen'in (1992)](https://doi.org/10.1037/0033-2909.112.1.155) referans değerleri gerekçesiyle kullanılır.

### İstatistiksel güç (power) %80 mi yoksa %95 mi alınmalıdır?

Sosyal ve eğitim bilimlerinde **0,80 (%80)** standart alt sınır olarak yaygın kabul görür. Klinik deneyler, sağlık bilimleri ve yüksek maliyetli müdahale çalışmalarında ise etik kurullar ve hakemler çoğunlukla **0,90 veya 0,95** güç düzeyi talep eder.

### Non-parametrik testler (Mann-Whitney U, Kruskal-Wallis) için hesaplama yapılır mı?

Evet. `t tests` menüsü altında *Means: Wilcoxon-Mann-Whitney test (two groups)* seçeneği doğrudan mevcuttur. Kruskal-Wallis veya Friedman gibi diğer non-parametrik testlerde ise parametrik karşılığından elde edilen örneklem sayısına asemptotik göreli etkinlik düzeltmesi (yaklaşık %15 ek pay) uygulanabilir.

### Veri toplandıktan sonra post-hoc güç analizi yapmak doğru mudur?

Güncel metodoloji literatürü, gözlenen p değerinin basit bir yansıması olduğu için yalnızca anlamlı çıkmayan sonuçlara *post-hoc* güç hesaplanmasını önermez. Mevcut örneklemle analiz yaparken bunun yerine hangi minimum etki büyüklüğünün saptanabildiğini gösteren **duyarlılık (sensitivity) analizi** raporlamak çok daha savunulabilirdir.

## 9. G*Power Uygulama Danışmanlığı ve Destek

Yanlış test ailesi seçmek, tek yönlü testi gerekçesiz kullanmak veya literatüre dayanmayan bir etki büyüklüğü girmek, etik kurul ve tez önerisi jürilerinde en sık düzeltme istenen teknik eksiklerdir. Kutup Akademi'de tamamı doktora derecesine sahip biyoistatistik ve araştırma yöntemleri uzmanlarımızla **G\*Power örneklem büyüklüğü hesaplama** sürecinizde test seçiminden literatür temelli etki büyüklüğü hesabına, çıktı protokolü ve grafiğinden APA 7 yöntem paragrafına kadar tüm adımları hızlı, şeffaf ve pürüzsüz biçimde tamamlıyoruz.

Araştırma tasarımınız, temel hipotezleriniz ve hedef teslim tarihiniz hazırsa 24 saat içinde teklif almak için hemen [ücretsiz fiyat teklifi alın](/fiyat-talebi). Etik kurul başvurunuz, test seçimi veya etki büyüklüğü kaynağı hakkında hızlı ön bilgi almak isterseniz [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize doğrudan ulaşabilirsiniz.

## Kaynakça

- Cohen, J. (1992). A power primer. *Psychological Bulletin*, 112(1), 155–159. https://doi.org/10.1037/0033-2909.112.1.155
- Faul, F., Erdfelder, E., Buchner, A., & Lang, A.-G. (2009). Statistical power analyses using G*Power 3.1: Tests for correlation and regression analyses. *Behavior Research Methods*, 41(4), 1149–1160. https://doi.org/10.3758/BRM.41.4.1149
- Faul, F., Erdfelder, E., Lang, A.-G., & Buchner, A. (2007). G*Power 3: A flexible statistical power analysis program for the social, behavioral, and biomedical sciences. *Behavior Research Methods*, 39(2), 175–191. https://doi.org/10.3758/BF03193146

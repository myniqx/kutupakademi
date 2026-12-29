# Meta-Analiz Yöntem ve Uygulama Danışmanlığı

**Meta-analiz**, aynı araştırma sorusunu inceleyen iki veya daha fazla bağımsız nicel çalışmanın bulgularını istatistiksel olarak birleştirerek ortak bir etki büyüklüğü tahmin eden nicel sentez yöntemidir ([Borenstein, Hedges, Higgins, & Rothstein, 2010](https://doi.org/10.1002/jrsm.12)). Tekil çalışmaların örneklem sınırlarını aşarak yüksek istatistiksel güçte, genellenebilir kanıt özetleri sunar.

**Bu yöntem ne zaman kullanılır?**

- Aynı müdahale veya ilişkiyi inceleyen çok sayıda nicel çalışma varsa ve bulguları birbiriyle çelişiyorsa
- Bir uygulamanın genel etkisini tek bir ağırlıklı ortalama etki büyüklüğü ve güven aralığıyla özetlemek istediğinizde
- Çalışmalar arasındaki sonuç farklılığının (heterojenlik) kaynağını alt grup veya meta-regresyon analiziyle araştırmak istediğinizde
- Sistematik derlemenizi [PRISMA 2020](https://www.prisma-statement.org/) standartlarına uygun nicel kanıtla güçlendirmek istediğinizde

Amacınız sayısal etki büyüklüklerini birleştirmek değil, yayın ve atıf ağlarını haritalamaksa [VOSviewer ile bibliyometrik analiz](/vosviewer-ile-bibliyometrik-analiz-yaptirma) sayfamız daha uygun bir başlangıç noktasıdır.

## 1. Sistematik Derleme ile Meta-Analiz Farkı ve Protokol

İki kavram sıkça birlikte kullanılsa da görevleri farklıdır: **sistematik derleme**, önceden tanımlanan açık ölçütlerle literatürü tarar ve seçilen çalışmaları eleştirel biçimde sentezler; **meta-analiz** ise bu çalışmaların istatistiksel çıktılarını (ortalama, SS, korelasyon, odds oranı vb.) birleştirerek ortak etki büyüklüğünü hesaplar.

| Ölçüt | Sistematik Derleme | Meta-Analiz |
| :--- | :--- | :--- |
| **Temel amaç** | Belirli soru etrafındaki tüm çalışmaları şeffaf biçimde derlemek | Uygun nicel çalışmaların etki büyüklüklerini istatistiksel olarak birleştirmek |
| **Gerekli veri** | Nitel veya nicel birincil çalışmalar | Etki büyüklüğü ve varyans hesaplanabilen sayısal istatistikler |
| **Standart kılavuz** | PRISMA 2020 tarama ve akış şeması | PRISMA 2020 + model seçimi, heterojenlik ve yayın yanlılığı testleri |
| **Temel görseller** | PRISMA akış şeması ve çalışma özet tablosu | Forest plot (orman grafiği), funnel plot (huni grafiği), moderatör tabloları |

### Dahil Etme ve Dışlama Ölçütleri

Tarama öncesi PICOS/PECO çerçevesine göre yayın dili, zaman aralığı, örneklem özellikleri, araştırma deseni ve asgari istatistiksel veri koşulları netleştirilir. Ölçütlerin baştan belgelenmesi (tercihen PROSPERO veya OSF kaydıyla), seçim yanlılığını önler ve [PRISMA 2020](https://doi.org/10.1136/bmj.n71) raporlamasını güçlendirir.

## 2. Temel Meta-Analiz Çıktıları ve Yorumlama

Çıktıların doğru yorumlanması yalnızca genel p değerine değil; model varsayımlarına, heterojenliğe ve yayın yanlılığı testlerine birlikte bakmayı gerektirir:

![Meta-analiz yorumlama teknikleri: forest plot, heterojenlik I² ve funnel plot yayın yanlılığı özeti](./image-1.webp)

### 2.1 Sabit Etkiler vs. Rastgele Etkiler Modeli

[Borenstein ve arkadaşları (2010)](https://doi.org/10.1002/jrsm.12), model seçiminin yalnızca heterojenlik testine değil, çalışmaların doğasına dayanması gerektiğini vurgular:

- **Sabit etkiler modeli (*Fixed-effect*):** Tüm çalışmaların tek bir ortak gerçek etkiyi ölçtüğünü, farkların yalnızca örnekleme hatasından kaynaklandığını varsayar.
- **Rastgele etkiler modeli (*Random-effects*):** Çalışmaların farklı örneklem, kültür veya uygulama koşulları nedeniyle gerçek etkilerinin dağılım gösterdiğini kabul eder; sosyal, eğitim ve sağlık bilimlerinde çoğunlukla tercih edilen yaklaşımdır.

### 2.2 Forest Plot (Orman Grafiği) ve Etki Büyüklükleri

Forest plot her çalışmanın etki büyüklüğünü (Cohen's *d*, Hedges' *g*, Fisher's *z* veya Odds Ratio) ve %95 güven aralığını yatay çizgiyle, ağırlığını ise kare boyutuyla gösterir. Grafiğin altındaki elmas (*diamond*) şekli birleştirilmiş genel etkiyi ve güven aralığını özetler; güven aralığı "etki yok" çizgisini (d = 0 veya OR = 1) kesmiyorsa genel etki istatistiksel olarak anlamlıdır.

### 2.3 Heterojenlik (Q, I², τ²) ve Moderatör Analizi

Çalışmalar arası gerçek değişkenlik Cochran's Q testi, **I²** yüzdesi ve **τ²** (tau-kare) ile değerlendirilir. [Higgins, Thompson, Deeks ve Altman (2003)](https://doi.org/10.1136/bmj.327.7414.557) tarafından önerilen referanslara göre I² ≈ %25 düşük, %50 orta ve %75 üzeri yüksek heterojenlik sinyalidir. Yüksek heterojenlik saptandığında farklılığın kaynağını açıklamak için **alt grup analizi** (kategorik moderatörler) veya **meta-regresyon** (sürekli moderatörler) yürütülür.

### 2.4 Yayın Yanlılığı (*Publication Bias*) ve Duyarlılık Analizi

Anlamlı sonuç bulan çalışmaların daha kolay yayımlanması genel etkiyi şişirebilir. Bu risk; **Funnel Plot** (huni grafiği) simetrisi, [Egger'in doğrusal regresyon testi (1997)](https://doi.org/10.1136/bmj.315.7109.629), Begg-Mazumdar sıra korelasyonu, Duval & Tweedie *Trim-and-Fill* düzeltmesi ve tek tek çalışma çıkarma (*leave-one-out* duyarlılık analizi) ile çok yönlü sınanır.

## 3. Uygulamalı Senaryo ve PRISMA 2020 Raporlama

Örneğin *"dijital oyun tabanlı öğrenmenin akademik başarıya etkisi"* başlığında 20 deneysel çalışmadan elde edilen Hedges' *g* değerleri rastgele etkiler modeliyle birleştirildiğinde şu özet elde edilir *(gösterim amaçlı örnek)*:

- **Genel etki:** Hedges' *g* = 0,48 (%95 GA [0,35, 0,60], *p* < .001) — orta düzeyde anlamlı pozitif etki.
- **Heterojenlik:** Q(19) = 32,8, *p* = .025, I² = %42 — orta düzey değişkenlik (yaş düzeyi ve uygulama süresi moderatör olarak incelenir).
- **Yayın yanlılığı:** Funnel plot simetrik, Egger testi anlamlı değil (*p* = .34) — belirgin yayın yanlılığı riski saptanmadı.

![PRISMA 2020 akış şeması ile meta-analiz makalesi yazım ve raporlama aşamaları](./image-2.webp)

### PRISMA 2020 4 Aşamalı Raporlama ve Hakem Kontrol Tablosu

Hakemli dergilerde meta-analiz makalelerinin yöntem değerlendirmesi [PRISMA 2020](https://doi.org/10.1136/bmj.n71) akışına dayanır. Aşağıdaki dört aşamalı kontrol tablosu, hakemlerin en sık sorguladığı 6 kritik maddeyi tek bakışta özetler:

| PRISMA Aşaması | Temel İşlem | Hakemlerin Denetlediği Kritik Kanıt |
| :--- | :--- | :--- |
| **1. Tanımlama (*Identification*)** | Veri tabanları (WoS, Scopus, PubMed, ERIC) ve gri literatür taraması | PROSPERO/OSF protokol kaydı + kopyalanabilir tam Boolean arama dizisi ve tarih |
| **2. Tarama (*Screening*)** | Yinelenen kayıtların temizlenmesi, başlık/özet elemesi | En az iki bağımsız kodlayıcı ve kodlayıcılar arası uyum (Cohen's κ) |
| **3. Uygunluk (*Eligibility*)** | Tam metin incelemesi ve istatistiksel veri çıkarımı | Dışlanan her tam metnin gerekçeli sayısal dökümü + yanlılık riski (RoB 2 / NOS) |
| **4. Dahil Etme (*Included*)** | Ortak etki büyüklüğü kestirimi, heterojenlik ve yanlılık testleri | Rastgele etkiler modeli, forest/funnel grafikleri, alt grup/meta-regresyon ve duyarlılık (*leave-one-out*) kontrolü |

### Kullanılan Yaygın Yazılımlar

Meta-analiz hesaplamaları **R (`metafor` / `meta` paketleri)**, **CMA (Comprehensive Meta-Analysis)**, **Jamovi (`MAJOR`)**, **JASP** ve **RevMan** ile yürütülür. Hangi yazılım seçilirse seçilsin veri çıkarım tablosu, PRISMA akış şeması, forest/funnel grafikleri ve kodlar tekrar üretilebilir biçimde belgelenir (genel araştırma planlaması için [akademik danışmanlık](/akademik-danismanlik) ve birincil nicel analizler için [SPSS danışmanlık hizmeti](/spss-danismanlik-hizmeti) sayfalarımızı inceleyebilirsiniz).

![Meta-analiz danışmanlık kapsamı: tarama protokolü, veri çıkarımı, model seçimi ve PRISMA raporlama](./image-3.webp)

## 4. Sık Sorulan Sorular (SSS)

### Meta-analiz yapmak için en az kaç çalışma gerekir?

Matematiksel olarak iki çalışmayla dahi birleştirme yapılabilir; ancak güvenilir heterojenlik kestirimi, alt grup karşılaştırması ve Egger yayın yanlılığı testi (genellikle en az 10 çalışma önerilir) için **10–15 ve üzeri** bağımsız çalışmadan oluşan veri setleri hakemli dergilerde çok daha güçlü kabul görür.

### Cohen's d ile Hedges' g arasındaki fark nedir?

Her ikisi de standartlaştırılmış ortalama farkını ölçer; ancak Cohen's *d* küçük örneklemli çalışmalarda etki büyüklüğünü hafifçe yüksek tahmin edebilir. **Hedges' *g*** bu küçük örneklem yanlılığını düzeltme faktörüyle giderdiği için güncel meta-analiz raporlarında standart olarak tercih edilir.

### Heterojenlik (I²) yüksek çıkarsa analiz geçersiz mi olur?

Hayır. Yüksek I², çalışmalar arasında gerçek metodolojik veya örneklemsel farklılıklar bulunduğunu gösterir. Bu durumda rastgele etkiler modeli kullanılır, genel etki tek başına mutlak gerçek gibi sunulmaz ve farklılığın nedenini açıklayan alt grup/meta-regresyon bulguları raporlanır.

### Bir çalışmada birden fazla etki büyüklüğü varsa nasıl birleştirilir?

Aynı örneklemden gelen bağımlı etki büyüklüklerini bağımsızmış gibi analize katmak standart hataları yapay olarak küçültür. Bu durumda çok düzeyli (*three-level*) meta-analiz veya dirençli varyans kestirimi (RVE) kullanılmalıdır.

### Yayın yanlılığı saptanırsa raporda ne yapılmalıdır?

Çalışmayı gizlemek yerine Funnel plot, Egger testi ve *Trim-and-Fill* düzeltilmiş etki tahmini şeffaf biçimde birlikte raporlanır; etkinin yayın yanlılığı nedeniyle olduğundan yüksek tahmin edilmiş olabileceği tartışma bölümünde açık sınırlılık olarak belirtilir.

### Meta-analiz için hangi yazılımlar ücretsizdir ve hakemli dergilerde kabul görür?

**R (`metafor` ve `meta` paketleri)**, **Jamovi (`MAJOR` modülü)**, **JASP** ve **RevMan** tamamen ücretsizdir ve uluslararası SCI/SSCI dergilerinde yaygın biçimde kabul görür. Önemli olan yazılım sürümünün, tahmin edici yönteminin (ör. REML) ve kodların yöntem bölümünde şeffaf biçimde raporlanmasıdır.

## 5. Meta-Analiz Danışmanlığı ve Destek

Eksik veya hatalı veri çıkarımı, bağımlı etki büyüklüklerinin yanlış birleştirilmesi, gerekçesiz sabit etki modeli seçimi ya da PRISMA 2020 maddelerinin atlanması, meta-analiz makalelerinde en sık ret veya majör revizyon getiren noktalardır. Kutup Akademi'de tamamı doktora derecesine sahip biyoistatistik ve araştırma yöntemleri uzmanlarımızla tarama stratejisinden veri çıkarım formuna, R (`metafor`) / CMA / Jamovi hesaplamalarından yayın kalitesinde forest-funnel grafiklerine ve PRISMA 2020 uyumlu raporlamaya kadar her adımı hızlı, şeffaf ve pürüzsüz biçimde yürütüyoruz.

Araştırma sorunuz, kodlama tablonuz veya çalışma takviminiz hazırsa 24 saat içinde teklif almak için hemen [ücretsiz fiyat teklifi alın](/fiyat-talebi). Veri çıkarım uygunluğu, yazılım seçimi veya protokol planlaması hakkında hızlı bilgi almak isterseniz [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize doğrudan yazabilirsiniz.

## Kaynakça

- Borenstein, M., Hedges, L. V., Higgins, J. P. T., & Rothstein, H. R. (2010). A basic introduction to fixed-effect and random-effects models for meta-analysis. *Research Synthesis Methods*, 1(2), 97–111. https://doi.org/10.1002/jrsm.12
- Egger, M., Smith, G. D., Schneider, M., & Minder, C. (1997). Bias in meta-analysis detected by a simple, graphical test. *BMJ*, 315(7109), 629–634. https://doi.org/10.1136/bmj.315.7109.629
- Higgins, J. P. T., Thompson, S. G., Deeks, J. J., & Altman, D. G. (2003). Measuring inconsistency in meta-analyses. *BMJ*, 327(7414), 557–560. https://doi.org/10.1136/bmj.327.7414.557
- Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., ... & Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. *BMJ*, 372, n71. https://doi.org/10.1136/bmj.n71

# Yapısal Eşitlik Modellemesi (YEM / SEM) Nedir? AMOS ve SmartPLS Rehberi

**Yapısal eşitlik modellemesi** (yapısal eşitlik modeli, YEM; İng. *structural equation modeling*, SEM), gözlenen ve gizil (*latent*) değişkenler arasındaki ilişkileri tek bir model içinde test eden çok değişkenli bir istatistik yöntemidir. Doğrulayıcı faktör analizine dayanan ölçüm modelini ve yol analizine dayanan yapısal modeli birleştirir. Sosyal bilimler, psikometri, pazarlama ve sağlık bilimlerinde yaygın olarak kullanılır.

**Yapısal eşitlik modellemesi ne zaman kullanılır?**

- Doğrudan ölçülemeyen kavramlar (ör. tutum, motivasyon, doyum) arasındaki ilişkileri test etmek istediğinizde
- Kuramsal bir modelin veriyle uyumunu uyum indeksleriyle değerlendirmek istediğinizde
- Aracı ve düzenleyici değişkenler içeren birden çok ilişkiyi aynı anda incelemek istediğinizde
- Bir ölçeğin yapı geçerliğini doğrulayıcı faktör analiziyle sınamak istediğinizde

Bu rehberde yapısal eşitlik modellemesi kavramını, SEM'in geleneksel yöntemlerden farklarını, hangi alanlarda neden tercih edildiğini, analiz adımlarını ve kullanılan yazılımları inceleyeceğiz.

## Yapısal Eşitlik Modellemesi Neden Kullanılır?

### SEM hangi alanlarda kullanılır?

Araştırmanızda tek bir gözlenen ölçümden fazlası varsa —yani birden çok anket maddesiyle ölçülen soyut yapılar birbiriyle zincirleme ilişki içindeyse— geleneksel analizler yetersiz kalır ve YEM'e ihtiyaç duyulur. Başlıca uygulama alanları ve somut örnekleri:

- **Sosyal Bilimler ve Psikoloji:** Örneğin bir araştırmacı, üniversite öğrencilerinde *algılanan sosyal desteğin* (8 madde) *akademik öz-yeterlik* (10 madde) üzerinden *psikolojik iyi oluşu* (12 madde) nasıl etkilediğini incelemek isteyebilir. Bu kavramların hiçbiri cetvelle ölçülemez; anket maddelerinden oluşan gizil yapılardır. Ayrıca [ölçek geliştirme](/spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti) ve uyarlama çalışmalarında maddelerin kuramsal faktör yapısını doğrulamak için de YEM (özellikle DFA) gerekir; çünkü geleneksel regresyon ölçek maddelerindeki ölçüm hatasını ayrıştıramaz.
- **Pazarlama ve İşletme:** Bir e-ticaret markası; *algılanan hizmet kalitesinin*, *müşteri memnuniyeti* ve *marka güveni* üzerinden *tekrar satın alma niyeti* ve *ağızdan ağıza tavsiye eğilimine* etkisini tek bir modelde test etmek isteyebilir (ör. Fornell vd., 1996). Bu senaryoda hem iki bağımlı değişken hem birden çok aracı yol aynı anda devrededir. Standart regresyonla bu ilişkileri parça parça test etmek yerine YEM, tüm tüketici davranışı modelini eşzamanlı çözer ve modelin bütün olarak veriye uyup uymadığını gösterir.
- **Sağlık Bilimleri:** Kronik hastalığı olan bireylerde *sağlık okuryazarlığı* ve *hekim iletişimi memnuniyetinin*, *tedaviye uyum* üzerinden *yaşam kalitesine* etkisi incelenirken her yapı çok boyutlu ölçeklerle ölçülür. Sağlık araştırmalarında ölçek maddelerinin farklı hasta gruplarında (ör. yaş veya tanı grubu) aynı anlamı taşıyıp taşımadığını test etmek kritik olduğundan, ölçüm hatasını kontrol edebilen ve çoklu grup karşılaştırması sunan YEM tercih edilir.
- **Finans, Ekonomi ve Bilgi Sistemleri:** Bireysel yatırımcıların *finansal okuryazarlık* ve *risk algısının*, *finansal kaygı* üzerinden *yatırım niyetine* etkisi veya yeni bir dijital bankacılık uygulamasında *algılanan fayda* ve *kullanım kolaylığının* *kullanım niyetini* nasıl şekillendirdiği (Davis, 1989; Ajzen, 1991) bu alandaki klasik örneklerdir. Gözlenen finansal göstergeler ile algısal/davranışsal gizil değişkenleri aynı modelde birleştirebilmesi, YEM'i klasik ekonometrik regresyondan ayırır ve kuramsal modellerin bütüncül testini mümkün kılar.

## SEM'in geleneksel istatistiksel yöntemlerden farkları

Çalışmanızda standart çoklu regresyon, korelasyon veya ANOVA yerine YEM kullanmanız gerekip gerekmediğini şu dört temel fark belirler:

- **Gizil (latent) değişkenler ve ölçüm hatasının modellenmesi:** Geleneksel regresyon, anket maddelerinin toplam veya ortalama puanını "hatasız ölçülmüş" varsayarak analize sokar. Oysa sosyal ve sağlık bilimlerindeki her ölçek belirli bir ölçüm hatası içerir. SEM, her maddenin kendi hata varyansını modele dahil ederek gizil yapılar arasındaki ilişkileri ölçüm hatasından arındırılmış biçimde kestirir (Cole & Preacher, 2014).
- **Birden çok bağımlı değişkeni ve karmaşık yolları aynı anda test etmesi:** Klasik regresyonda tek bir bağımlı değişken (Y) vardır; aracı zincirler veya çoklu sonuçlar için ayrı ayrı regresyon modelleri kurmak gerekir. SEM'de bir değişken bir denklemde bağımlı değişkenken aynı modeldeki bir sonraki denklemde bağımsız değişken (aracı) rolü üstlenebilir; tüm doğrudan, dolaylı ve toplam etkiler tek seferde eşzamanlı hesaplanır.
- **Bütüncül model uyumu değerlendirmesi (Uyum İndeksleri):** Regresyon yalnızca tek bir denklemin açıkladığı varyansa (R²) odaklanır. SEM ise kuramsal modelinizin tamamının gözlenen veri matrisini ne ölçüde temsil ettiğini CFI, TLI, RMSEA ve SRMR gibi küresel uyum indeksleriyle test eder; böylece kuramın veriyi bütünsel olarak destekleyip desteklemediğini görmenizi sağlar.
- **Ölçüm modeli ve yapısal modelin bütünleşik sınanması:** YEM, önce kullandığınız ölçeklerin geçerli bir ölçüm yapısı oluşturduğunu (ölçüm modeli / DFA), ardından bu yapılar arasındaki kuramsal ilişkilerin çalıştığını (yapısal model) iki aşamalı bir sistem içinde doğrular (Anderson & Gerbing, 1988). Ayrıca çoklu grup analiziyle modelin farklı demografik gruplarda (ör. kadın ve erkek) aynı biçimde işleyip işlemediğini istatistiksel olarak karşılaştırabilir.

## Yapısal Eşitlik Analizi Süreci Nasıl İşler?

### Ölçüm modeli ve yapısal model nedir?

**Ölçüm Modeli:** Gizil değişkenleri gözlenen değişkenlerle (maddelerle) ilişkilendirir ve doğrulayıcı faktör analizini kapsar.

**Yapısal Model:** Gizil değişkenler arasındaki, kuramın öngördüğü yönlü ilişkileri test eder. Kesitsel veride bu ilişkiler tek başına nedensellik kanıtı sayılmaz.

![Yapısal eşitlik modellemesi birinci aşama ölçüm modeli DFA ve ikinci aşama yapısal model yol analizi karşılaştırma diyagramı](./yapisal-esitlik-modellemesi-olcum-ve-yapisal-model.webp)

## SEM analizinde temel adımlar

1. **Hipotezlerin oluşturulması**
2. **Veri toplama ve veri temizleme**
3. **Ölçüm modeli oluşturma**
4. **Yapısal modeli belirleme ve test etme**
5. **Model uyum indekslerini değerlendirme**
6. **Sonuçların yorumlanması ve raporlanması**

## SEM model uyum indeksleri ve yorumlanması

Uyum indeksleri, kuramsal modelin gözlenen kovaryans matrisine ne ölçüde uyduğunu gösterir ve tek bir eşik yerine birlikte değerlendirilir. Alanyazında sık referans verilen aralıklar yol gösterici niteliktedir:

| Uyum İndeksi | İyi Uyum Referansı | Kabul Edilebilir Referans | Raporlama ve Yorumlama Notu |
| :--- | :---: | :---: | :--- |
| **χ² / sd (CMIN/DF)** | ≤ 2,00 – 3,00 | ≤ 5,00 | Örneklem büyüklüğüne duyarlıdır; χ², sd ve p değeriyle birlikte verilir |
| **CFI** (*Comparative Fit Index*) | ≥ 0,95 | ≥ 0,90 | Bağımsızlık modeline kıyasla artımlı uyumu ölçer |
| **TLI** (*Tucker-Lewis Index*) | ≥ 0,95 | ≥ 0,90 | Model karmaşıklığına (serbestlik derecesine) duyarlı ceza uygular |
| **RMSEA** | ≤ 0,05 – 0,06 | ≤ 0,08 | Mutlaka %90 güven aralığıyla birlikte raporlanır |
| **SRMR** | ≤ 0,05 | ≤ 0,08 | Gözlenen ve tahmin edilen korelasyonlar arası ortalama kalıntıyı gösterir |

![Yapısal eşitlik modellemesi AMOS Model Fit Summary çıktısında CFI, TLI, RMSEA ve SRMR uyum indeksleri yorumlama tablosu](./yapisal-esitlik-modellemesi-uyum-indeksleri-yorumlama.webp)

[Hu ve Bentler (1999)](https://doi.org/10.1080/10705519909540118) bu ölçütleri önermiş, [Marsh, Hau ve Wen (2004)](https://doi.org/10.1207/s15328007sem1103_2) ise bunların her model için "altın kural" gibi kullanılmaması gerektiğini vurgulamıştır. Örneklem büyüklüğü, model karmaşıklığı ve kuramsal gerekçe de karara dahil edilir.

## Yapısal Eşitlik Modeli Analizi Yöntemleri ve Teknikleri

Yapısal eşitlik modellemesi ile analiz yaparken en çok kullanılan teknikler şunlardır:

- **[Doğrulayıcı Faktör Analizi (DFA)](/blog/dogrulayici-faktor-analizi):** Bir ölçeğin kuramsal faktör yapısının veriyle uyumunu test eder.
- **Yol Analizi (Path Analysis):** Gözlenen değişkenler arasındaki yönlü ilişkileri test eder.
- **Aracı Değişken Analizi:** Bir değişkenin bağımsız değişken ile bağımlı değişken arasındaki dolaylı etkisini ölçer. Ayrıntı için [aracılık etkisi analizi](/blog/aracilik-etkisi-analizi-yaptirma) yazımızı inceleyebilirsiniz.
- **Düzenleyici Değişken Analizi:** Bir değişkenin iki değişken arasındaki ilişkinin gücünü veya yönünü nasıl değiştirdiğini belirler. Ayrıntı için [düzenleyici değişken analizi](/blog/duzenleyici-degisken-analizi) yazımızı inceleyebilirsiniz.
- **Çoklu Grup Analizi:** Modelin farklı gruplarda (örneğin kadın ve erkek) aynı biçimde işleyip işlemediğini karşılaştırır.

## SEM Analizi İçin Kullanılan Yazılımlar: AMOS vs. SmartPLS

Araştırmacıların en sık karşılaştığı karar, kovaryans temelli **SPSS AMOS (CB-SEM)** ile kısmi en küçük kareler temelli **SmartPLS (PLS-SEM)** arasında doğru aracı seçmektir:

| Ölçüt | SPSS AMOS / LISREL / R `lavaan` (CB-SEM) | SmartPLS (PLS-SEM) |
| :--- | :--- | :--- |
| **Temel araştırma amacı** | Kuramsal modeli doğrulama ve küresel uyum testi | Varyans açıklama (R²) ve tahmin odaklı modelleme |
| **Normallik varsayımı** | Çok değişkenli normallik (veya WLSMV / bootstrap) arar | Dağılım serbesttir; çarpık veride esnektir |
| **Örneklem gereksinimi** | Genellikle orta ve büyük örneklemler (N ≥ 200 önerilir) | Daha küçük örneklemler ve çok karmaşık modellerde çalışabilir |
| **Ölçüm yapısı** | Ağırlıklı olarak reflektif (yansıtıcı) ölçekler | Hem reflektif hem formatif (biçimlendirici) yapıları kolayca destekler |
| **Model değerlendirmesi** | CFI, TLI, RMSEA, SRMR küresel uyum indeksleri | R², Q², f², HTMT ve SRMR değerlendirmesi |

- **SPSS AMOS:** Görsel yol diyagramlarıyla grafiksel modelleme sunan en yaygın CB-SEM yazılımıdır.
- **LISREL ve Mplus:** Köklü kovaryans temelli analizler, kategorik/sıralı göstergeler ve çok düzeyli modeller için güçlü alternatiflerdir.
- **SmartPLS:** Özellikle işletme, pazarlama ve yönetim bilişim sistemlerinde tahmin odaklı PLS-SEM modellerinde öne çıkar.
- **R (`lavaan` paketi):** Açık kaynaklı, ücretsiz ve tekrar üretilebilir SEM analizleri için yaygın olarak tercih edilir (Rosseel, 2012).

## SEM Hakkında Sıkça Sorulan Sorular (SSS)

### Yapısal eşitlik modellemesi hangi araştırmalar için uygundur?

Sosyal bilimler, işletme, ekonomi ve sağlık bilimlerinde, özellikle doğrudan ölçülemeyen kavramlar arasındaki çoklu ilişkilerin incelendiği araştırmalarda kullanılır.

### Hangi yazılım SEM analizleri için daha uygundur?

Tek bir en iyi yazılım yoktur. SPSS AMOS, LISREL, Mplus, SmartPLS ve R (`lavaan`) en çok tercih edilen yazılımlardır; seçim kuram testi mi yoksa tahmin odaklı modelleme mi yapıldığına, veri dağılımına ve hedef dergi beklentisine göre belirlenir.

### SEM analizinde veri seti büyük olmalı mı?

Yeterli örneklem gerekir, ancak tek bir sabit sayı yoktur. Gereken örneklem; faktör ve madde sayısına, faktör yüklerinin büyüklüğüne ve eksik veriye göre değişir. [Wolf ve arkadaşları (2013)](https://doi.org/10.1177/0013164413495237), basit modellerde 30 ile karmaşık modellerde 460 arasında değişen örneklem gereksinimleri bildirmiştir.

### Yapısal modelleme ile regresyon analizi arasındaki fark nedir?

SEM, yalnızca gözlenen değişkenleri değil **gizil değişkenleri** de analiz edebilir, ölçüm hatasını modele katar ve model uyumunu raporlar. Modelinizde gizil değişken veya uyum indeksi gerekmiyor, yalnızca gözlenen ölçek puanlarıyla regresyon temelli aracılık/düzenleyicilik testi hedefliyorsanız [SPSS PROCESS makro](/blog/spss-process-makro-odev) daha pratik bir alternatif olabilir.

### SEM uyum indeksleri nasıl yorumlanır?

CFI, TLI, RMSEA ve SRMR birlikte değerlendirilir. Değerler kesin kural değil yol gösterici referans aralıklarıdır; ayrıntılı eşikler yukarıdaki uyum indeksleri tablosunda yer almaktadır.

## Sonuç: SEM Analizinizde Hata Riskini Azaltın, Yayın Şansınızı Artırın

Yapısal eşitlik modellemesi doğru uygulandığında araştırmanıza güçlü ve savunulabilir bir yöntemsel temel kazandırır; ancak küçük bir teknik hata bile modelinizin ciddi biçimde eleştirilmesine yol açabilir. Hatalı tanımlanan bir ölçüm modeli, gerekçesiz yapılan modifikasyon indeksleri, yanlış yorumlanan uyum değerleri ya da göz ardı edilen çoklu grup varsayımları; tez savunması ve hakem değerlendirme süreçlerinde zorlu düzeltme taleplerine neden olabilir.

Birçok çalışma verinin kendisinden değil, analiz sürecindeki teknik eksiklerden dolayı değer kaybeder. Bu nedenle SEM analizini başından itibaren uzman ekiple yürütmek yalnızca zaman kazandırmaz; aynı zamanda her istatistiksel adımı bilimsel gerekçesiyle savunabilmenizi ve pürüzsüz bir teslim süreci yaşamanızı sağlar.

Kutup Akademi'de tamamı doktora derecesine sahip, psikometri ve istatistik alanında uzman ekibimizle SEM analizlerinizi AMOS, LISREL, Mplus, SmartPLS veya R (lavaan) üzerinden yalnızca çalıştırmakla kalmıyor; ölçüm modelinden yapısal modele, diyagramların hazırlanmasından APA 7 standartlarında raporlamaya kadar her aşamayı sizinle birlikte şeffaf biçimde yürütüyoruz. Böylece siz araştırmanızın kuramsal tartışmasına odaklanırken, analiz süreciniz hızlı, güvenilir ve eksiksiz ilerler.

Modelinizin akademik olarak güçlü, tutarlı ve raporlamaya hazır biçimde tamamlanması için kapsamınızı paylaşarak 24 saat içinde [ücretsiz fiyat teklifi alın](/fiyat-talebi). Veri setiniz, yazılım tercihiniz veya teslim süresi hakkında uzman ekibimizle hızlıca görüşmek için [WhatsApp hattımızdan](https://wa.me/905078334417) bize doğrudan yazabilirsiniz.

## Kaynakça

- Ajzen, I. (1991). The theory of planned behavior. *Organizational Behavior and Human Decision Processes*, 50(2), 179–211. https://doi.org/10.1016/0749-5978(91)90020-T
- Anderson, J. C., & Gerbing, D. W. (1988). Structural equation modeling in practice: A review and recommended two-step approach. *Psychological Bulletin*, 103(3), 411–423. https://doi.org/10.1037/0033-2909.103.3.411
- Cole, D. A., & Preacher, K. J. (2014). Manifest variable path analysis: Potentially serious and misleading consequences due to uncorrected measurement error. *Psychological Methods*, 19(2), 300–315. https://doi.org/10.1037/a0033805
- Davis, F. D. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. *MIS Quarterly*, 13(3), 319–340. https://doi.org/10.2307/249008
- Fornell, C., Johnson, M. D., Anderson, E. W., Cha, J., & Bryant, B. E. (1996). The American Customer Satisfaction Index: Nature, purpose, and findings. *Journal of Marketing*, 60(4), 7–18. https://doi.org/10.1177/002224299606000403
- Hu, L., & Bentler, P. M. (1999). Cutoff criteria for fit indexes in covariance structure analysis: Conventional criteria versus new alternatives. *Structural Equation Modeling*, 6(1), 1–55. https://doi.org/10.1080/10705519909540118
- Marsh, H. W., Hau, K.-T., & Wen, Z. (2004). In search of golden rules: Comment on hypothesis-testing approaches to setting cutoff values for fit indexes and dangers in overgeneralizing Hu and Bentler's (1999) findings. *Structural Equation Modeling*, 11(3), 320–341. https://doi.org/10.1207/s15328007sem1103_2
- Rosseel, Y. (2012). lavaan: An R package for structural equation modeling. *Journal of Statistical Software*, 48(2), 1–36. https://doi.org/10.18637/jss.v048.i02
- Wolf, E. J., Harrington, K. M., Clark, S. L., & Miller, M. W. (2013). Sample size requirements for structural equation models: An evaluation of power, bias, and solution propriety. *Educational and Psychological Measurement*, 73(6), 913–934. https://doi.org/10.1177/0013164413495237

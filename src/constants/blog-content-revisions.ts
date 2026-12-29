/**
 * Veritabanındaki blog yazılarının yalnız gövde metnini değiştiren revizyonlar.
 *
 * - Başlık, açıklama, özet, kapak görseli ve anahtar kelimeler veritabanından
 *   gelmeye devam eder; bu dosya yalnız yazı gövdesini ve son güncelleme
 *   tarihini değiştirir.
 * - İngilizce metin yoksa İngilizce sayfa veritabanındaki metni kullanır.
 * - Veritabanındaki kayıtlar değişmez.
 */

export type BlogContentRevision = {
  slug: string
  lastModified: string
  coverImage?: string
  coverImageEn?: string
  coverAltTr?: string
  coverAltEn?: string
  tr: string
  en?: string
}

const revisions: BlogContentRevision[] = [
  {
    slug: 'aracilik-etkisi-analizi-yaptirma',
    lastModified: '2026-12-29T14:00:00.000Z',
    tr: `**Aracılık etkisi analizi**, bağımsız bir değişkenin (X) bağımlı değişken (Y) üzerindeki etkisinin ne kadarının üçüncü bir değişken (M, aracı değişken) üzerinden aktarıldığını test eden bir analizdir. Temel soru "X, Y'yi etkiliyor mu?" değil, "X, Y ile M aracılığıyla nasıl ilişkili?" sorusudur. Bugün en yaygın test yolu, dolaylı etkiyi (a × b) bootstrap güven aralığıyla değerlendirmektir.

Bu yazıda aracılık etkisi analizi modelinin mantığını, SPSS PROCESS ve AMOS ile test adımlarını, gösterim amaçlı bir örnek üzerinden sonuçların nasıl okunup raporlanacağını ve analiz desteği alırken nelerin hazırlanması gerektiğini bulabilirsiniz.

## Aracı Değişken Nedir?

Aracı değişken, X'in Y üzerindeki etkisini taşıyan ara mekanizmadır. Örneğin algılanan sosyal desteğin (X) akademik başarıyla (Y) ilişkisi, kısmen öğrencinin öz-yeterlik algısı (M) üzerinden açıklanabilir. Bu durumda öz-yeterlik, "sosyal destek neden başarıyla ilişkili?" sorusuna verilen yanıttır.

Basit aracılık modelinde şu etkiler bulunur:

| Etki | Anlamı |
| --- | --- |
| a | X'in M üzerindeki etkisi |
| b | X sabit tutulduğunda M'nin Y üzerindeki etkisi |
| c' | M kontrol edildiğinde X'in Y üzerindeki doğrudan etkisi |
| a × b | Dolaylı etki: X'in M üzerinden Y'ye aktarılan etkisi |
| c = c' + a × b | Toplam etki |

## Aracı ve Düzenleyici Değişken Farkı

| Ölçüt | Aracı Değişken (M — Mediasyon) | Düzenleyici Değişken (W — Moderasyon) |
| --- | --- | --- |
| Yanıtladığı soru | X'in Y üzerindeki etkisi **nasıl / neden** oluşur? | X ile Y ilişkisi **kimde / hangi koşulda** değişir? |
| Kavramsal yol | X → M → Y | X × W → Y |
| Test edilen parametre | Dolaylı etki (a × b) ve %95 Bootstrap GA | Etkileşim terimi (Int_1: X × W) ve ΔR² |
| SPSS PROCESS modeli | Model 4 (paralel) / Model 6 (seri) | Model 1 (basit moderasyon) |

Bu ayrım [Baron ve Kenny'nin (1986) makalesinde](https://doi.org/10.1037/0022-3514.51.6.1173) ayrıntılı biçimde ele alınır. Düzenleyici değişkenler için [düzenleyici değişken analizi](/blog/duzenleyici-degisken-analizi) yazımıza bakabilirsiniz.

![Aracılık etkisi analizi PROCESS Model 4 kavramsal yol diyagramı: a, b, c üssü yolları ve bootstrap dolaylı etki özeti](/blogs/aracilik-etkisi-analizi-yaptirma/aracilik-etkisi-analizi-model-4-yol-diyagrami.webp)

## Baron ve Kenny Adımlarından Dolaylı Etki Testine

Uzun yıllar aracılık, Baron ve Kenny'nin adım adım yaklaşımıyla test edildi. Önce X'in Y'yi anlamlı biçimde yordaması, sonra X'in M'yi yordaması, ardından M modele eklendiğinde X'in etkisinin azalması aranıyordu.

[Zhao, Lynch ve Chen (2010)](https://doi.org/10.1086/651257) bu yaklaşımın bazı varsayımlarını sorguladı. Yazarlara göre aracılık için gerekli tek koşul dolaylı etkinin (a × b) anlamlı olmasıdır ve bu etki Sobel testi yerine bootstrap ile sınanmalıdır. Bu nedenle bugün X ile Y arasında anlamlı bir toplam etki bulunmasa bile aracılık test edilebilir.

Zhao ve arkadaşları, sonuçları "tam" ve "kısmi" aracılık yerine şu türlerle sınıflandırmayı önerir:

| Dolaylı etki (a × b) | Doğrudan etki (c') | Tür |
| --- | --- | --- |
| Anlamlı | Anlamlı değil | Yalnızca dolaylı aracılık (eski adıyla tam aracılık) |
| Anlamlı | Anlamlı, a × b ile aynı yönde | Tamamlayıcı aracılık (kısmi aracılığa karşılık gelir) |
| Anlamlı | Anlamlı, a × b ile ters yönde | Rakip aracılık |
| Anlamlı değil | Anlamlı | Yalnızca doğrudan etki, aracılık yok |
| Anlamlı değil | Anlamlı değil | Etki yok |

Danışmanınız veya hedef dergi "tam" ve "kısmi" aracılık terimlerini bekliyorsa, bu eşleştirme raporda açıkça belirtilebilir.

## Analize Başlamadan Önce Kontrol Edilecekler

- **Kuramsal gerekçe:** X → M → Y sıralaması literatürle desteklenmelidir. Aracılık, istatistikten önce bir kuram iddiasıdır.
- **Desen ve zaman sırası:** Tüm değişkenler aynı anda ölçüldüyse (kesitsel anket), bulgu nedensellik kanıtı sayılmaz. Bu durum sınırlılık olarak yazılmalıdır.
- **Ölçüm kalitesi:** Ölçek puanları hesaplanmadan önce ters maddeler ve güvenirlik kontrol edilmelidir. Aracı değişkendeki ölçüm hatası, dolaylı etkiyi olduğundan küçük gösterebilir.
- **Varsayımlar:** Regresyon temelli modelde doğrusallık, uç değerler, artıkların dağılımı ve çoklu bağlantı incelenmelidir.
- **Örneklem büyüklüğü:** Gereken örneklem, a ve b etkilerinin beklenen büyüklüğüne ve kullanılan teste göre değişir. [Fritz ve MacKinnon (2007)](https://doi.org/10.1111/j.1467-9280.2007.01882.x), farklı testler ve etki büyüklükleri için gereken örneklemleri tablolar hâlinde verir. G*Power'ın standart menülerinde aracılık için doğrudan bir seçenek yoktur; güç analizi mantığı için [G*Power ile örneklem büyüklüğü hesaplama](/g-power-ile-orneklem-buyuklugu-hesaplama-analizi) sayfamıza bakabilirsiniz.

## SPSS PROCESS ile Aracılık Etkisi Analizi

PROCESS, Andrew F. Hayes'in geliştirdiği ve [kendi sitesinden](https://www.afhayes.com/) indirilen ücretsiz bir eklentidir. Basit aracılık etkisi analizi için Model 4 kullanılır.

1. PROCESS'i SPSS'e kurun ve Analyze > Regression > PROCESS v4.x menüsünden açın.
2. **8 karakter değişken adı kontrolü:** SPSS veri dosyanızdaki değişken adları 8 karakterden uzunsa PROCESS uyarı verir; ya değişkenleri kısaltın (ör. Istek, Tatmin) ya da sağ üstteki Long variable names düğmesinden onay verin.
3. Bağımlı değişkeni Y, bağımsız değişkeni X, aracıyı Mediator(s) M alanına yerleştirin. Kontrol değişkenleri varsa Covariate(s) alanına ekleyin.
4. Model number olarak 4'ü seçin; Confidence intervals 95 ve Number of bootstrap samples 5000 (varsayılan yüzdelik bootstrap güven aralığı, [PROCESS ek belgesi](https://www.afhayes.com/public/RaLM2appS1.pdf)) olarak kalsın.
5. Options penceresinde Show total effect model (Model 4, 6, 80, 81, 82) ve Standardized effects seçeneklerini işaretleyin; tekrar üretilebilirlik için Seed değerini sabitleyip not alın.
6. OK düğmesine basarak çıktıyı üretin (Do not use PASTE button uyarısına dikkat edin).

### BootLLCI ve BootULCI Sıfır Kontrolü Karar Tablosu

PROCESS çıktısının en altındaki Indirect effect(s) of X on Y tablosunda anlamlılık p değeriyle değil, BootLLCI (alt sınır) ve BootULCI (üst sınır) değerlerinin sıfırı içerip içermemesiyle değerlendirilir:

| BootLLCI | BootULCI | Sıfırı İçeriyor mu? | Karar |
| --- | --- | --- | --- |
| Pozitif (+) | Pozitif (+) | Hayır | Anlamlı pozitif dolaylı etki (aracılık var) |
| Negatif (−) | Negatif (−) | Hayır | Anlamlı negatif dolaylı etki (aracılık var) |
| Negatif (−) | Pozitif (+) | Evet (0 aralıkta) | Dolaylı etki anlamlı değil (aracılık yok) |

Menü adları PROCESS sürümüne göre küçük farklılıklar gösterebilir. Kurulum ve diğer modellerin tam rehberi için [SPSS PROCESS makro rehberimize](/blog/spss-process-makro-odev) bakabilirsiniz.

## AMOS veya Diğer YEM Programlarıyla Aracılık Etkisi Analizi

Gizil değişkenler, ölçüm modeli veya karmaşık yol yapıları olduğunda [yapısal eşitlik modellemesi](/yapisal-esitlik-modellemesi-analizi) ile aracılık etkisi analizi tercih edilebilir. AMOS, lavaan veya Mplus gibi programlarda dolaylı etkiler yine bootstrap ile test edilir; ayrıca modelin veriye uyumu raporlanır. Uyum indeksleri (CFI, TLI, RMSEA, SRMR) birlikte değerlendirilmeli, tek bir eşik değere göre karar verilmemelidir.

| Durum | PROCESS (regresyon) | YEM (AMOS, lavaan, Mplus) |
| --- | --- | --- |
| Gözlenen ölçek puanlarıyla tek aracı | Uygun ve yaygın | Uygun |
| Birden çok aracı | Paralel (Model 4) ve seri (Model 6) modeller hazır | Esnek; farklı yapılar tanımlanabilir |
| Gizil değişkenler ve ölçüm modeli | Uygun değil | Uygun |
| Model uyumu raporlama | Yok | Var |

## Birden Çok Aracı ve Düzenleyicili Aracılık

Bazı modellerde X'in Y ile ilişkisi birden fazla aracı üzerinden açıklanır. Aracılar birbirinden bağımsız çalışıyorsa paralel aracılık, biri diğerini etkiliyorsa (X → M₁ → M₂ → Y) seri aracılık söz konusudur. Her aracının dolaylı etkisi ayrı ayrı raporlanır; ayrıca dolaylı etkiler arasındaki fark test edilebilir.

Dolaylı etkinin büyüklüğü üçüncü bir değişkene göre değişiyorsa düzenleyicili aracılıktan söz edilir. Örneğin desteğin iş tatmini üzerinden ayrılma niyetine aktarılan etkisi, kıdeme göre farklılaşabilir. Bu durumda karar, [Hayes (2015)](https://doi.org/10.1080/00273171.2014.962683) tarafından önerilen düzenleyicili aracılık indeksine ve bu indeksin bootstrap güven aralığına göre verilir.

![SPSS PROCESS makro aracılık ve düzenleyicili aracılık modelleri yol diyagramları: Model 1, 4, 6, 7, 8, 14, 58 ve 59](/blogs/aracilik-etkisi-analizi-yaptirma/spss-process-makro-aracilik-duzenleyicili-modeller.webp)

## Örnek Senaryo: Sonuçları Okumak

Bu senaryo gerçek bir çalışma değildir; değerler yalnızca gösterim amaçlıdır.

240 çalışanla yürütülen kesitsel bir ankette, işyerinde algılanan desteğin (X) işten ayrılma niyetiyle (Y) ilişkisinin iş tatmini (M) üzerinden açıklanıp açıklanmadığı test ediliyor. Analiz PROCESS Model 4 ve 5.000 bootstrap örneğiyle yapılıyor.

| Etki | b | SE | p | %95 GA |
| --- | --- | --- | --- | --- |
| a (destek → tatmin) | 0.42 | 0.06 | < .001 | |
| b (tatmin → ayrılma niyeti) | -0.35 | 0.07 | < .001 | |
| c' (doğrudan etki) | -0.10 | 0.06 | .096 | |
| a × b (dolaylı etki) | -0.15 | | | [-0.22, -0.08] |
| c (toplam etki) | -0.25 | 0.06 | < .001 | |

Okuma adımları:

1. Dolaylı etkinin güven aralığı sıfırı içermiyor. Yani iş tatmini üzerinden anlamlı bir dolaylı etki var: desteği yüksek algılayanların iş tatmini daha yüksek, iş tatmini yüksek olanların ayrılma niyeti daha düşük.
2. Doğrudan etki anlamlı değil. Zhao ve arkadaşlarının sınıflamasıyla bu sonuç "yalnızca dolaylı aracılık" olarak adlandırılır.
3. Toplam etki, doğrudan ve dolaylı etkinin toplamıdır: -0.10 + (-0.15) ≈ -0.25.
4. Veri kesitsel olduğu için yorum "yordar" ve "ilişkilidir" diliyle yapılır; nedensellik iddiası sınırlılık olarak belirtilir.

### Kopyala-Yapıştır APA 7 Raporlama Şablonu (Model 4)

> *"İşyerinde algılanan desteğin (X) işten ayrılma niyeti (Y) üzerindeki etkisinde iş tatmininin (M) aracı rolü, SPSS PROCESS makrosu (Model 4; 5.000 bootstrap örneği, %95 güven aralığı) ile incelenmiştir (Hayes, 2022). Algılanan destek iş tatminini pozitif yönde (b = 0.42, SE = 0.06, p < .001), iş tatmini ise ayrılma niyetini negatif yönde yordamıştır (b = -0.35, SE = 0.07, p < .001). Bootstrap analizi iş tatmini üzerinden anlamlı bir dolaylı etki ortaya koymuştur, ab = -0.15, %95 bootstrap GA [-0.22, -0.08]. İş tatmini kontrol edildiğinde doğrudan etki anlamlı kalmamış (c' = -0.10, SE = 0.06, p = .096), bu durum yalnızca dolaylı aracılık örüntüsüne işaret etmiştir."*

## Sık Yapılan Hatalar

- Yalnızca Sobel testini raporlayıp dolaylı etkinin bootstrap güven aralığını vermemek.
- Toplam etki anlamlı çıkmadığı için aracılık analizini hiç yapmamak.
- Kesitsel veride "neden olur" veya "yol açar" gibi nedensel ifadeler kullanmak.
- Standartlaştırılmış ve standartlaştırılmamış katsayıları aynı tabloda karıştırmak.
- Bootstrap örnek sayısını ve seed değerini raporlamamak.
- Aracı değişkeni, veri toplandıktan sonra kuramsal gerekçe olmadan seçmek.
- Düzenleyici değişken hipotezini aracılık modeliyle test etmek.

## Aracılık Analizi Desteği Neleri Kapsar?

Analizler, psikometri ve biyoistatistik alanlarında doktora derecesine sahip uzmanlarımız tarafından yürütülür. Destek şu adımları kapsar:

- Model ve hipotezlerin analiz açısından gözden geçirilmesi; X, M, Y ve kontrol değişkenlerinin netleştirilmesi.
- Veri temizleme, ters kodlama ve ölçek puanlarının hesaplanması.
- Varsayım kontrolleri ve PROCESS ya da YEM tercihinin gerekçelendirilmesi.
- Analizin yürütülmesi; doğrudan, dolaylı ve toplam etkilerin APA 7 biçiminde tablolaştırılması ve yol diyagramı.
- Çıktının ne anlama geldiğinin, kendiniz yorumlayabileceğiniz biçimde açıklanması.
- Danışman veya hakem notlarına göre gerekebilecek ek analizlerin değerlendirilmesi.

Hazırlamanız önerilenler: veri dosyası (.sav, Excel veya CSV), kullanılan ölçekler ve puanlama bilgisi, model şeması veya hipotez listesi, kontrol değişkenleri, kurumun ya da derginin raporlama kuralları ve varsa danışman notları.

Analiz desteği alırken nelere bakmanız gerektiğini [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamızda, veri hazırlığından raporlamaya kadar süreci [SPSS veri analizi rehberinde](/spss-veri-analizi-yaptirma-2), ücreti belirleyen etkenleri [SPSS analiz ücretleri](/blog/spss-analiz-ucretleri) yazımızda bulabilirsiniz. Veri dosyanız ve modeliniz hazırsa kapsamı [fiyat talebi formu](/fiyat-talebi) üzerinden paylaşabilir veya hızlı iletişim için [WhatsApp hattımızdan](https://wa.me/905078334417) bize yazabilirsiniz.

## Sık Sorulan Sorular

### Aracılık analizi için hangi program kullanılmalı?

Gözlenen ölçek puanlarıyla basit veya paralel aracılık için SPSS PROCESS yeterlidir. Gizil değişkenler, ölçüm modeli veya model uyumu gerekiyorsa AMOS, lavaan ya da Mplus gibi YEM programları tercih edilir.

### Toplam etki anlamlı değilse aracılık olabilir mi?

Evet. Zhao, Lynch ve Chen (2010), aracılık için gerekli koşulun dolaylı etkinin anlamlılığı olduğunu vurgular. Doğrudan ve dolaylı etkiler ters yönlü olduğunda toplam etki sıfıra yakın çıkabilir.

### Sobel testi hâlâ kullanılıyor mu?

Bazı çalışmalarda raporlanıyor. Ancak dolaylı etkinin örneklem dağılımı genellikle normal olmadığı için bootstrap güven aralığı daha güçlü bir seçenek olarak önerilir.

### Kaç katılımcı gerekir?

Tek bir sayı yoktur. Gereken örneklem, a ve b etkilerinin beklenen büyüklüğüne ve kullanılan teste göre değişir; küçük etkiler için yüzlerce katılımcı gerekebilir. Fritz ve MacKinnon (2007) bu konuda yol gösteren tablolar sunar.

### Analiz ne kadar sürer?

Süre; veri hazırlığına, model sayısına ve ek analiz ihtiyacına göre değişir. Teklif aşamasında kapsamla birlikte netleşir.

### Sonuçları tezime kendim yazabilir miyim?

Evet, yazmalısınız. Tablolar ve açıklamalar, bulguları kendi cümlelerinizle yorumlayabilmeniz için hazırlanır. Nihai metin ve akademik yorum size aittir.`,
    en: `**Mediation analysis** tests how much of the effect of an independent variable (X) on a dependent variable (Y) is transmitted through a third variable (M, the mediator). The core question is not "Does X affect Y?" but "How is X related to Y through M?" Today, the most common way to test this is to evaluate the indirect effect (a × b) with a bootstrap confidence interval.

In this article, you will find the logic of the mediation model, the steps for testing it with SPSS PROCESS and AMOS, how to read and report the results through an illustrative example, and what to prepare when seeking analysis support.

## What Is a Mediator Variable?

A mediator is the intermediate mechanism that carries the effect of X on Y. For example, the relationship between perceived social support (X) and academic achievement (Y) may be partly explained through the student’s self-efficacy (M). In that case, self-efficacy is the answer to the question "Why is social support related to achievement?"

A simple mediation model contains the following effects:

| Effect | Meaning |
| --- | --- |
| a | Effect of X on M |
| b | Effect of M on Y, holding X constant |
| c' | Direct effect of X on Y, controlling for M |
| a × b | Indirect effect: the part of the effect of X transmitted to Y through M |
| c = c' + a × b | Total effect |

## Mediator vs. Moderator Variables

| Criterion | Mediator (M — Mediation) | Moderator (W — Moderation) |
| --- | --- | --- |
| Core question | **How / why** does X affect Y? | **For whom / under what condition** does X → Y change? |
| Conceptual path | X → M → Y | X × W → Y |
| Parameter tested | Indirect effect (a × b) & 95% Bootstrap CI | Interaction term (Int_1: X × W) & ΔR² |
| SPSS PROCESS model | Model 4 (parallel) / Model 6 (serial) | Model 1 (simple moderation) |

This distinction is discussed in detail in [Baron and Kenny’s (1986) article](https://doi.org/10.1037/0022-3514.51.6.1173). For moderators, see our article on [moderator variable analysis](/en/blog/duzenleyici-degisken-analizi).

![Mediation analysis PROCESS Model 4 conceptual path diagram showing paths a, b, c prime, and bootstrap indirect effect](/blogs/aracilik-etkisi-analizi-yaptirma/mediation-analysis-model-4-path-diagram-en.webp)

## From Baron and Kenny’s Steps to Testing the Indirect Effect

For many years, mediation was tested with Baron and Kenny’s step-by-step approach. It first required X to predict Y significantly, then X to predict M, and finally the effect of X to decrease when M was added to the model.

[Zhao, Lynch and Chen (2010)](https://doi.org/10.1086/651257) questioned some of the assumptions behind this approach. According to the authors, the only requirement for mediation is a significant indirect effect (a × b), and this effect should be tested with bootstrapping rather than the Sobel test. For this reason, mediation can be tested today even when there is no significant total effect between X and Y.

Zhao and colleagues suggest classifying results into the following types instead of "full" and "partial" mediation:

| Indirect effect (a × b) | Direct effect (c') | Type |
| --- | --- | --- |
| Significant | Not significant | Indirect-only mediation (formerly called full mediation) |
| Significant | Significant, same direction as a × b | Complementary mediation (corresponds to partial mediation) |
| Significant | Significant, opposite direction to a × b | Competitive mediation |
| Not significant | Significant | Direct-only effect, no mediation |
| Not significant | Not significant | No effect |

If your supervisor or target journal expects the terms "full" and "partial" mediation, this mapping can be stated clearly in the report.

## What to Check Before the Analysis

- **Theoretical rationale:** The X → M → Y order should be supported by the literature. Mediation is a theoretical claim before it is a statistical one.
- **Design and temporal order:** If all variables were measured at the same time (a cross-sectional survey), the finding is not evidence of causation. This should be written up as a limitation.
- **Measurement quality:** Reverse-coded items and reliability should be checked before scale scores are computed. Measurement error in the mediator can make the indirect effect look smaller than it is.
- **Assumptions:** In a regression-based model, linearity, outliers, the distribution of residuals and multicollinearity should be examined.
- **Sample size:** The required sample depends on the expected size of the a and b effects and on the test used. [Fritz and MacKinnon (2007)](https://doi.org/10.1111/j.1467-9280.2007.01882.x) provide tables of required sample sizes for different tests and effect sizes. G*Power’s standard menus have no direct option for mediation; for the logic of power analysis, see our page on [sample size calculation with G*Power](/en/g-power-ile-orneklem-buyuklugu-hesaplama-analizi).

## Mediation Analysis with SPSS PROCESS

PROCESS is a free add-on developed by Andrew F. Hayes and downloaded from [his website](https://www.afhayes.com/). Model 4 is used for simple mediation.

1. Install PROCESS in SPSS and open it from Analyze > Regression > PROCESS v4.x.
2. **8-character variable name check:** If any variable name exceeds 8 characters, PROCESS flags a warning—either shorten names (e.g., Support, JobSat) or enable confirmation via the Long variable names button.
3. Place the dependent variable in Y, independent variable in X, and mediator in Mediator(s) M. Add control variables under Covariate(s).
4. Set Model number to 4; keep Confidence intervals at 95 and Number of bootstrap samples at 5,000 (default percentile bootstrap CI, [PROCESS appendix](https://www.afhayes.com/public/RaLM2appS1.pdf)).
5. In Options, check Show total effect model and Standardized effects, and fix the random seed so results remain reproducible.
6. Click OK to execute (avoid the PASTE button as noted inside the dialog).

### BootLLCI & BootULCI Zero-Exclusion Decision Table

In the Indirect effect(s) of X on Y table at the bottom of the PROCESS output, significance is evaluated by whether the 95% interval between BootLLCI and BootULCI excludes zero:

| BootLLCI | BootULCI | Includes Zero? | Conclusion |
| --- | --- | --- | --- |
| Positive (+) | Positive (+) | No | Significant positive indirect effect (mediation supported) |
| Negative (−) | Negative (−) | No | Significant negative indirect effect (mediation supported) |
| Negative (−) | Positive (+) | Yes (crosses 0) | Non-significant indirect effect (no mediation) |

Menu names may differ slightly between PROCESS versions. For installation and additional models, see our [SPSS PROCESS macro guide](/en/blog/spss-process-makro-odev).

## Mediation Analysis with AMOS or Other SEM Software

When there are latent variables, a measurement model or complex path structures, [structural equation modeling](/en/yapisal-esitlik-modellemesi-analizi) may be preferred for mediation analysis. In software such as AMOS, lavaan or Mplus, indirect effects are again tested with bootstrapping, and model fit is reported as well. Fit indices (CFI, TLI, RMSEA, SRMR) should be evaluated together rather than relying on a single cut-off value.

| Situation | PROCESS (regression) | SEM (AMOS, lavaan, Mplus) |
| --- | --- | --- |
| Single mediator with observed scale scores | Suitable and common | Suitable |
| Multiple mediators | Parallel (Model 4) and serial (Model 6) models ready to use | Flexible; different structures can be specified |
| Latent variables and a measurement model | Not suitable | Suitable |
| Reporting model fit | Not available | Available |

## Multiple Mediators and Moderated Mediation

In some models, the relationship between X and Y operates through more than one mediator. When mediators work independently, the model is parallel mediation; when one mediator predicts the next (X → M₁ → M₂ → Y), it is serial mediation. Each indirect effect is reported separately, and contrasts between indirect effects can also be tested.

When the size of an indirect effect depends on a third variable, the model is moderated mediation. For example, the indirect effect of workplace support on turnover intention through job satisfaction may differ by tenure. In such cases, the decision is based on the index of moderated mediation proposed by [Hayes (2015)](https://doi.org/10.1080/00273171.2014.962683) and its bootstrap confidence interval.

![Andrew F. Hayes SPSS PROCESS macro mediation and moderated mediation path diagrams covering Models 1, 4, 6, 7, 8, 14, 58, and 59](/blogs/aracilik-etkisi-analizi-yaptirma/spss-process-makro-aracilik-duzenleyicili-modeller.webp)

## Example Scenario: Reading Mediation Analysis Results

This scenario is not a real study; the values are for illustration only.

In a cross-sectional survey of 240 employees, mediation analysis tests whether the relationship between perceived workplace support (X) and turnover intention (Y) is explained through job satisfaction (M). The analysis is run with PROCESS Model 4 and 5,000 bootstrap samples.

| Effect | b | SE | p | 95% CI |
| --- | --- | --- | --- | --- |
| a (support → satisfaction) | 0.42 | 0.06 | < .001 | |
| b (satisfaction → turnover intention) | -0.35 | 0.07 | < .001 | |
| c' (direct effect) | -0.10 | 0.06 | .096 | |
| a × b (indirect effect) | -0.15 | | | [-0.22, -0.08] |
| c (total effect) | -0.25 | 0.06 | < .001 | |

How to read it:

1. The confidence interval for the indirect effect does not include zero, so there is a significant indirect effect through job satisfaction: employees who perceive more support report higher job satisfaction, and those with higher job satisfaction report lower turnover intention.
2. The direct effect is not significant. In Zhao and colleagues’ classification, this result is called "indirect-only mediation".
3. The total effect is the sum of the direct and indirect effects: -0.10 + (-0.15) ≈ -0.25.
4. Because the data are cross-sectional, the interpretation uses wording such as "predicts" and "is associated with"; any causal claim is noted as a limitation.

### Copy-and-Paste APA 7 Reporting Template (Model 4)

> *"The mediating role of job satisfaction (M) in the relationship between perceived workplace support (X) and turnover intention (Y) was tested using the SPSS PROCESS macro (Model 4; 5,000 bootstrap samples, 95% CI). Workplace support positively predicted job satisfaction (b = 0.42, SE = 0.06, p < .001), which in turn negatively predicted turnover intention (b = -0.35, SE = 0.07, p < .001). Bootstrap testing revealed a significant indirect effect, ab = -0.15, 95% bootstrap CI [-0.22, -0.08]. Controlling for job satisfaction, the direct effect was non-significant (c' = -0.10, SE = 0.06, p = .096), indicating indirect-only mediation."*

## Common Mistakes

- Reporting only the Sobel test without the bootstrap confidence interval for the indirect effect.
- Skipping the mediation analysis altogether because the total effect was not significant.
- Using causal wording such as "causes" or "leads to" with cross-sectional data.
- Mixing standardized and unstandardized coefficients in the same table.
- Not reporting the number of bootstrap samples and the seed.
- Choosing the mediator after data collection without a theoretical rationale.
- Testing a moderation hypothesis with a mediation model.

## What Does Mediation Analysis Support Include?

Analyses are carried out by our experts who hold doctoral degrees in psychometrics and biostatistics. Support covers the following steps:

- Reviewing the model and hypotheses from an analytical perspective and clarifying X, M, Y and the control variables.
- Data cleaning, reverse coding and computing scale scores.
- Assumption checks and a rationale for choosing PROCESS or SEM.
- Running the analysis and presenting the direct, indirect and total effects in APA 7 tables, with a path diagram.
- Explaining what the output means so that you can interpret it yourself.
- Assessing additional analyses that may be needed after supervisor or reviewer comments.

We recommend preparing: the data file (.sav, Excel or CSV), the scales used and their scoring information, a model diagram or list of hypotheses, the control variables, the reporting rules of your institution or journal, and any supervisor notes.

You can review full-service support on our [SPSS analysis service](/en/spss-analizi-yaptirma) page, follow the workflow from data preparation to reporting in our [SPSS data analysis guide](/en/spss-veri-analizi-yaptirma-2), and check cost drivers in our [SPSS analysis pricing](/en/blog/spss-analiz-ucretleri) guide. If your data file and model are ready, you can share the scope through the [price request form](/en/fiyat-talebi) or reach us directly on [WhatsApp](https://wa.me/905078334417) for faster communication.

## Frequently Asked Questions

### Which software should be used for mediation analysis?

SPSS PROCESS is sufficient for simple or parallel mediation with observed scale scores. If latent variables, a measurement model or model fit are needed, SEM software such as AMOS, lavaan or Mplus is preferred.

### Can there be mediation if the total effect is not significant?

Yes. Zhao, Lynch and Chen (2010) emphasize that the requirement for mediation is a significant indirect effect. When the direct and indirect effects have opposite signs, the total effect can be close to zero.

### Is the Sobel test still used?

Some studies still report it. However, because the sampling distribution of the indirect effect is usually not normal, the bootstrap confidence interval is recommended as a stronger option.

### How many participants are needed?

There is no single number. The required sample depends on the expected size of the a and b effects and on the test used; small effects may require hundreds of participants. Fritz and MacKinnon (2007) provide tables that offer guidance on this.

### How long does the analysis take?

It depends on data preparation, the number of models and the need for additional analyses. The timeline is clarified together with the scope at the quotation stage.

### Can I write up the results in my thesis myself?

Yes, you should. The tables and explanations are prepared so that you can interpret the findings in your own words. The final text and the academic interpretation are yours.`,
  },
  {
    slug: 'duzenleyici-degisken-analizi',
    lastModified: '2026-12-29T14:00:00.000Z',
    tr: `**Düzenleyici değişken analizi** (moderasyon analizi), bağımsız değişken (X) ile bağımlı değişken (Y) arasındaki ilişkinin gücünün veya yönünün üçüncü bir değişkenin (W, düzenleyici değişken) düzeyine göre değişip değişmediğini test eder. Temel soru "X ile Y arasındaki ilişki hangi koşulda veya kimde daha güçlü?" sorusudur. Analiz genellikle regresyon modeline X × W etkileşim teriminin eklenmesiyle yapılır.

Bu yazıda düzenleyici değişken analizi mantığını, etkileşimin nasıl test edildiğini, SPSS PROCESS Model 1 adımlarını, gösterim amaçlı bir örnek üzerinden sonuçların nasıl okunup raporlanacağını ve sık yapılan hataları bulabilirsiniz.

## Düzenleyici Değişken Nedir?

Örneğin iş stresi (X) ile tükenmişlik (Y) arasındaki ilişki, algılanan sosyal desteği (W) yüksek olan çalışanlarda daha zayıf olabilir. Bu durumda sosyal destek, stresin etkisini hafifleten bir düzenleyicidir. Düzenleyici değişken sürekli (ölçek puanı, yaş) veya kategorik (cinsiyet, sektör, grup) olabilir.

## Düzenleyici ve Aracı Değişken Farkı

| Ölçüt | Düzenleyici değişken (W) | Aracı değişken (M) |
| --- | --- | --- |
| Yanıtladığı soru | Etki hangi koşulda veya kimde değişir? | Etki nasıl veya neden oluşur? |
| Model | X × W → Y | X → M → Y |
| Test edilen | Etkileşim terimi (X × W) | Dolaylı etki (a × b) |
| Örnek | Sosyal destek, stres ile tükenmişlik ilişkisini zayıflatır | İş tatmini, destek ile ayrılma niyeti ilişkisini taşır |

Bu ayrım, [Baron ve Kenny'nin (1986) makalesinin](https://doi.org/10.1037/0022-3514.51.6.1173) ana konusudur. Aracılık için [aracılık etkisi analizi](/blog/aracilik-etkisi-analizi-yaptirma) yazımıza bakabilirsiniz. Aynı modelde hem aracı hem düzenleyici değişken varsa düzenleyicili aracılık modeli kurulur; bu modellerin mantığı aracılık etkisi analizi yazımızda ele alınmıştır.

## Düzenleyici Etki Nasıl Test Edilir?

Basit moderasyon modeli şöyledir:

Y = b₀ + b₁X + b₂W + b₃(X × W) + hata

- b₃ anlamlıysa X'in Y üzerindeki etkisi W'nin düzeyine göre değişiyor demektir.
- b₁, W = 0 iken X'in etkisidir; b₂ ise X = 0 iken W'nin etkisidir. Değişkenlerin 0 değeri anlamsızsa bu iki katsayının yorumu zorlaşır.
- Etkileşim teriminin modele eklenmesiyle açıklanan varyanstaki artış (ΔR²) da raporlanır.

### Ortalamaya Göre Merkezleme Gerekli mi?

X ve W'yi ortalamaya göre merkezlemek etkileşim testini değiştirmez: b₃, standart hatası ve p değeri aynı kalır. Merkezlemenin yararı yorumdadır; b₁ ve b₂, diğer değişkenin ortalamasındaki etkiler hâline gelir. [Hayes ve Rockwood (2017)](https://doi.org/10.1016/j.brat.2016.11.001), merkezlemenin etkileşim testini çoklu bağlantı sorunundan kurtardığı inancının yaygın bir yanlış olduğunu açıklar.

### Basit Eğimler ve Johnson-Neyman Tekniği

Etkileşim anlamlı çıktığında sonraki soru şudur: X'in etkisi W'nin hangi düzeylerinde anlamlı?

- **Basit eğimler:** X'in etkisi, W'nin seçilen düzeylerinde hesaplanır. Genellikle ortalamanın bir standart sapma altı, ortalama ve bir standart sapma üstü kullanılır.
- **Johnson-Neyman tekniği:** Değer seçmeden, X'in etkisinin anlamlı olduğu ve olmadığı W aralığını (anlamlılık bölgesi) bulur. Sürekli düzenleyiciler için kullanılır.
- **Etkileşim grafiği:** X ile Y ilişkisini W'nin düşük, orta ve yüksek düzeyleri için ayrı çizgilerle gösterir. Okur için en açık özettir.

## SPSS PROCESS Model 1 ile Düzenleyici Değişken Analizi Uygulaması

PROCESS, Andrew F. Hayes'in geliştirdiği ve [kendi sitesinden](https://www.afhayes.com/) indirilen ücretsiz bir eklentidir. Basit moderasyon için Model 1 kullanılır.

1. PROCESS'i Analyze > Regression > PROCESS v4.x menüsünden açın.
2. **8 karakter değişken adı kontrolü:** Değişken adlarınız 8 karakterden uzunsa kısaltın (ör. Stres, Destek, Tuken) veya sağ üstteki Long variable names sekmesinden onaylayın.
3. Y, X ve Moderator variable W alanlarını doldurup Model number olarak 1'i seçin.
4. **Options penceresinde şu üç kritik ayarı işaretleyin:** (a) Generate code for visualizing interactions (etkileşim grafiği verisi), (b) Mean center for construction of products > Only continuous variables that define products (sürekli değişkenleri merkezleme), (c) Conditioning values > -1SD, Mean, +1SD ve sürekli düzenleyicide Johnson-Neyman output kutucuğu.
5. Continue ve ardından OK düğmesine basarak çıktıyı üretin.

![SPSS PROCESS Model 1 Options penceresinde etkileşim grafiği kodu, sürekli değişkenleri ortalamaya merkezleme, -1SD Mean +1SD ve Johnson-Neyman ayarları](/blogs/duzenleyici-degisken-analizi/spss-process-model-1-options-merkezleme-ekrani.webp)

### Çıktıda Int_1 ve ΔR² Nasıl Okunur?

PROCESS Model 1 çıktısında düzenleyici etkinin varlığını doğrulayan iki temel tablo satırı vardır:

| Çıktı Bölümü | Kontrol Edilen Satır | Anlamlılık Ölçütü |
| --- | --- | --- |
| **Model Summary & Model Tablosu** | Int_1 (X × W etkileşim katsayısı b₃) | p < .05 ve %95 GA (LLCI–ULCI) sıfırı içermiyorsa düzenleyici etki anlamlıdır |
| **Test(s) of highest order unconditional interaction(s)** | X*W satırındaki R2-chng (ΔR²), F ve p | Etkileşim teriminin modele kattığı ek açıklanan varyans anlamlı mı? |
| **Conditional effects of the focal predictor** | -1 SS, Ortalama ve +1 SS satırları | X'in Y üzerindeki etkisinin W'nin hangi düzeylerinde anlamlı olduğunu gösterir |

Basit moderasyonda etkileşim katsayısı olağan regresyon testleriyle değerlendirilir. Bootstrap, esas olarak dolaylı etkiler gibi örneklem dağılımı normal olmayan büyüklükler için gerekir. Menü ayrıntıları ve diğer modeller için [SPSS PROCESS makro rehberimize](/blog/spss-process-makro-odev) bakabilirsiniz.

**Kategorik düzenleyici:** İki gruplu bir düzenleyici (örneğin kamu ve özel sektör) 0 ve 1 olarak kodlanır. Üç veya daha fazla grupta PROCESS kukla kodlamayı kendisi yapabilir. Yapısal eşitlik modellemesinde çoklu grup analizi de bir seçenektir.

## Etkileşim Grafiği Nasıl Okunur?

Etkileşim grafiğinde yatay eksende X, dikey eksende Y yer alır ve W'nin düşük, ortalama ve yüksek düzeyleri için ayrı çizgiler çizilir. Çizgiler paralelse düzenleyici etki yoktur. Çizgilerin eğimi farklılaşıyorsa X'in etkisi W'ye göre değişiyor demektir. Çizgiler gözlenen veri aralığı içinde kesişiyorsa etkinin yönü de değişebilir. Grafik, okura etkileşimin anlamını tablodan daha hızlı anlatır; ancak hangi düzeylerde etkinin anlamlı olduğu basit eğimler veya Johnson-Neyman çıktısıyla gösterilmelidir.

![Düzenleyici değişken analizi PROCESS Model 1 kavramsal etkileşim diyagramı ve düşük, ortalama, yüksek sosyal destek düzeylerinde basit eğimler grafiği](/blogs/duzenleyici-degisken-analizi/duzenleyici-degisken-analizi-model-1-etkilesim-diyagrami.webp)

## Örnek Senaryo: Sonuçları Okumak

Bu senaryo gerçek bir çalışma değildir; değerler yalnızca gösterim amaçlıdır.

240 çalışanla yürütülen kesitsel bir ankette iş stresi (X), tükenmişlik (Y) ve sosyal destek (W) ölçülüyor. X ve W ortalamaya göre merkezlenmiş; W'nin standart sapması 1.00.

| Terim | b | SE | t | p |
| --- | --- | --- | --- | --- |
| İş stresi (X) | 0.48 | 0.06 | 8.00 | < .001 |
| Sosyal destek (W) | -0.30 | 0.06 | -5.00 | < .001 |
| X × W | -0.15 | 0.05 | -3.00 | .003 |

Etkileşim teriminin eklenmesiyle ΔR² = .03, F(1, 236) = 9.00, p = .003.

İş stresinin tükenmişlik üzerindeki koşullu etkisi:

| Sosyal destek düzeyi | Koşullu etki (b) |
| --- | --- |
| Düşük (-1 SS) | 0.63 |
| Ortalama | 0.48 |
| Yüksek (+1 SS) | 0.33 |

Okuma adımları:

1. Etkileşim anlamlı ve negatif: sosyal destek arttıkça stres ile tükenmişlik arasındaki ilişki zayıflıyor.
2. Stresin tükenmişlikle ilişkisi, desteği düşük çalışanlarda en güçlü (0.63), desteği yüksek çalışanlarda daha zayıf (0.33).
3. Johnson-Neyman çıktısı, etkinin anlamlılığını yitirdiği bir destek düzeyi olup olmadığını gösterir. Bu değer örneklemde gözlenen aralık içinde yorumlanmalıdır.
4. Veri kesitsel olduğu için nedensel dil kullanılmaz.

### Kopyala-Yapıştır APA 7 Raporlama Şablonu (Model 1)

> *"İş stresi (X) ile tükenmişlik (Y) arasındaki ilişkide algılanan sosyal desteğin (W) düzenleyici rolü, SPSS PROCESS makrosu (Model 1; sürekli değişkenler ortalamaya göre merkezlenmiş) ile sınanmıştır. Etkileşim terimi istatistiksel olarak anlamlı bulunmuş (Int_1: b = -0.15, SE = 0.05, t(236) = -3.00, p = .003) ve açıklanan varyansa anlamlı katkı sağlamıştır (ΔR² = .03, F(1, 236) = 9.00, p = .003). Basit eğimler analizi, iş stresinin tükenmişlik üzerindeki pozitif etkisinin düşük sosyal destek düzeyinde (-1 SS; b = 0.63) daha güçlü, yüksek sosyal destek düzeyinde (+1 SS; b = 0.33) ise belirgin biçimde zayıfladığını göstermiştir."*

## Sık Yapılan Hatalar

- Etkileşim terimi kullanmadan grupları ayrı ayrı analiz edip "bir grupta anlamlı, diğerinde değil" diyerek moderasyon sonucuna varmak.
- Değişkenler merkezlenmemişken b₁ ve b₂'yi "ana etki" gibi yorumlamak.
- Etkileşim anlamlıyken basit eğimleri veya grafiği vermemek.
- Koşullu etkileri, örneklemde gözlenmeyen W değerlerinde yorumlamak.
- Aracılık hipotezini moderasyon modeliyle test etmek ya da tersini yapmak.
- Kesitsel veride nedensel dil kullanmak.

## Düzenleyici Değişken Analizi Desteği Neleri Kapsar?

Analizler, psikometri ve biyoistatistik alanlarında doktora derecesine sahip uzmanlarımız tarafından yürütülür. Destek şu adımları kapsar:

- Hipotezin moderasyon olarak doğru kurulup kurulmadığının kontrolü.
- Veri hazırlığı, merkezleme ve kategorik düzenleyicilerin kodlanması.
- PROCESS Model 1 veya yapısal eşitlik modellemesi içinde etkileşim modelinin yürütülmesi.
- Etkileşim tablosu, koşullu etkiler, Johnson-Neyman çıktısı ve etkileşim grafiğinin APA 7 biçiminde hazırlanması.
- Çıktının ne anlama geldiğinin, kendiniz yorumlayabileceğiniz biçimde açıklanması.

Moderasyon ile aracılığı birlikte içeren modeller (örneğin düzenleyicili aracılık) için PROCESS'in birleşik modelleri veya [yapısal eşitlik modellemesi](/yapisal-esitlik-modellemesi-analizi) değerlendirilir.

Analiz desteği alırken nelere bakmanız gerektiğini [SPSS analizi yaptırma](/spss-analizi-yaptirma) sayfamızda, 7 adımlı iş akışını [SPSS veri analizi rehberinde](/spss-veri-analizi-yaptirma-2), ücreti belirleyen etkenleri [SPSS analiz ücretleri](/blog/spss-analiz-ucretleri) yazımızda bulabilirsiniz. Veri dosyanız ve hipotezleriniz hazırsa kapsamı [fiyat talebi formu](/fiyat-talebi) üzerinden paylaşabilir veya hızlı iletişim için [WhatsApp hattımızdan](https://wa.me/905078334417) bize yazabilirsiniz.

## Sık Sorulan Sorular

### Düzenleyici değişken analizi hangi alanlarda kullanılır?

Psikoloji, eğitim, işletme, pazarlama ve sağlık bilimlerinde, bir etkinin kişiye, gruba veya koşula göre değişip değişmediği sorulduğunda kullanılır. Örneğin bir eğitim programının etkisinin öğrencilerin ön bilgi düzeyine göre değişip değişmediği bu analizle test edilebilir.

### Etkileşim anlamlı değilse ne yapılır?

Bu sonuç da bir bulgudur ve raporlanır. Etkileşim anlamlı değilken basit eğimlere bakıp "etki bir grupta var, diğerinde yok" sonucu çıkarılmamalıdır. Etkileşim etkilerini saptamak çoğu zaman ana etkilere göre daha büyük örneklem gerektirir; bu durum sınırlılık olarak belirtilebilir.

### Merkezleme yapmazsam sonuç yanlış olur mu?

Hayır. Etkileşim testi değişmez; yalnızca b₁ ve b₂'nin anlamı değişir. Merkezleme yapıldıysa raporda belirtilmelidir.

### Düzenleyici değişken kategorik olabilir mi?

Evet. Cinsiyet veya sektör gibi kategorik değişkenler kodlanarak modele eklenir. Üç veya daha fazla grup varsa kukla kodlama veya çoklu grup analizi kullanılır.

### AMOS ile moderasyon yapılabilir mi?

Gözlenen değişkenlerle etkileşim terimi veya çoklu grup analizi yapılabilir. Gizil değişkenler arasındaki etkileşim daha ileri yöntemler gerektirir ve genellikle Mplus veya R gibi programlarda yürütülür.`,
    en: `**Moderator variable analysis** (moderation analysis) tests whether the strength or direction of the relationship between an independent variable (X) and a dependent variable (Y) changes depending on the level of a third variable (W, the moderator). The core question is "Under which conditions, or for whom, is the relationship between X and Y stronger?" The analysis is usually done by adding an X × W interaction term to a regression model.

In this article, you will find the logic of moderator variables, how the interaction is tested, the steps in SPSS PROCESS Model 1, how to read and report the results through an illustrative example, and common mistakes.

## What Is a Moderator Variable?

For example, the relationship between job stress (X) and burnout (Y) may be weaker among employees with high perceived social support (W). In that case, social support is a moderator that buffers the effect of stress. A moderator can be continuous (a scale score, age) or categorical (gender, sector, group).

## Moderator vs. Mediator Variables

| Criterion | Moderator (W) | Mediator (M) |
| --- | --- | --- |
| Question it answers | Under which conditions, or for whom, does the effect change? | How or why does the effect occur? |
| Model | X × W → Y | X → M → Y |
| What is tested | Interaction term (X × W) | Indirect effect (a × b) |
| Example | Social support weakens the relationship between stress and burnout | Job satisfaction carries the relationship between support and turnover intention |

This distinction is the main topic of [Baron and Kenny’s (1986) article](https://doi.org/10.1037/0022-3514.51.6.1173). For mediation, see our article on [mediation analysis](/en/blog/aracilik-etkisi-analizi-yaptirma). When a model includes both a mediator and a moderator, a moderated mediation model is specified; the logic of these models is covered in our mediation analysis guide.

## How Is a Moderation Effect Tested?

The simple moderation model is:

Y = b₀ + b₁X + b₂W + b₃(X × W) + error

- If b₃ is significant, the effect of X on Y changes depending on the level of W.
- b₁ is the effect of X when W = 0, and b₂ is the effect of W when X = 0. If a value of 0 is not meaningful for the variables, these two coefficients are harder to interpret.
- The increase in explained variance (ΔR²) when the interaction term is added to the model is also reported.

### Is Mean Centering Necessary?

Mean centering X and W does not change the interaction test: b₃, its standard error and its p value stay the same. The benefit of centering lies in interpretation, because b₁ and b₂ become effects at the mean of the other variable. [Hayes and Rockwood (2017)](https://doi.org/10.1016/j.brat.2016.11.001) explain that the belief that centering rescues the interaction test from a multicollinearity problem is a common misconception.

### Simple Slopes and the Johnson-Neyman Technique

When the interaction is significant, the next question is: at which levels of W is the effect of X significant?

- **Simple slopes:** The effect of X is calculated at selected levels of W. One standard deviation below the mean, the mean and one standard deviation above the mean are commonly used.
- **Johnson-Neyman technique:** Without choosing values in advance, it finds the range of W in which the effect of X is and is not significant (the region of significance). It is used for continuous moderators.
- **Interaction plot:** Shows the relationship between X and Y with separate lines for low, medium and high levels of W. It is the clearest summary for the reader.

## Applying SPSS PROCESS Model 1 for Moderator Variable Analysis

PROCESS is a free add-on developed by Andrew F. Hayes and downloaded from [his website](https://www.afhayes.com/). Model 1 is used for simple moderation.

1. Open PROCESS from Analyze > Regression > PROCESS v4.x.
2. **8-character variable name check:** If any variable name exceeds 8 characters, shorten it (e.g., Stress, Support, Burnout) or confirm via the Long variable names button.
3. Assign Y, X, and Moderator variable W, then set Model number to 1.
4. **Configure three key settings inside Options:** (a) check Generate code for visualizing interactions, (b) under Mean center for construction of products choose Only continuous variables that define products, and (c) under Conditioning values choose -1SD, Mean, +1SD plus Johnson-Neyman output for continuous moderators.
5. Click Continue and then OK to generate the output.

![SPSS PROCESS Model 1 Options dialog showing visualization code, mean centering for continuous predictors, -1SD Mean +1SD conditioning, and Johnson-Neyman settings](/blogs/duzenleyici-degisken-analizi/spss-process-model-1-options-merkezleme-ekrani.webp)

### How to Read Int_1 and ΔR² in PROCESS Model 1 Output

Two core output lines confirm whether moderation holds:

| Output Section | Key Row to Inspect | Significance Criterion |
| --- | --- | --- |
| **Model Table** | Int_1 (X × W interaction slope b₃) | Significant moderation when p < .05 and 95% CI (LLCI–ULCI) excludes zero |
| **Test(s) of highest order unconditional interaction(s)** | X*W row: R2-chng (ΔR²), F, and p | Tests whether adding the interaction increases explained variance significantly |
| **Conditional effects of the focal predictor** | -1 SD, Mean, and +1 SD rows | Shows the exact slope and significance of X → Y at each level of W |

In simple moderation, the interaction coefficient is evaluated with ordinary regression tests. Bootstrapping is mainly needed for quantities whose sampling distribution is not normal, such as indirect effects. For menu details and other models, see our [SPSS PROCESS macro guide](/en/blog/spss-process-makro-odev).

**Categorical moderator:** A two-group moderator (for example, public and private sector) is coded as 0 and 1. With three or more groups, PROCESS can do the dummy coding itself. Multi-group analysis in structural equation modeling is another option.

## How to Read an Interaction Plot

In an interaction plot, X is placed on the horizontal axis, Y on the vertical axis, and separate lines are drawn for low, mean, and high levels of W. Parallel lines indicate no moderation effect. When the slopes diverge, the effect of X changes across levels of W; if the lines cross within the observed range of the data, the direction of the effect may also change. An interaction plot communicates the pattern faster than a table alone, but simple slopes or Johnson-Neyman output should still be reported to show at which levels of W the effect is statistically significant.

![Moderator variable analysis PROCESS Model 1 conceptual interaction diagram and simple slopes across low, mean, and high social support](/blogs/duzenleyici-degisken-analizi/moderation-analysis-model-1-interaction-diagram-en.webp)

## Example Scenario: Reading the Results

This scenario is not a real study; the values are for illustration only.

In a cross-sectional survey of 240 employees, job stress (X), burnout (Y) and social support (W) are measured. X and W are mean-centered, and the standard deviation of W is 1.00.

| Term | b | SE | t | p |
| --- | --- | --- | --- | --- |
| Job stress (X) | 0.48 | 0.06 | 8.00 | < .001 |
| Social support (W) | -0.30 | 0.06 | -5.00 | < .001 |
| X × W | -0.15 | 0.05 | -3.00 | .003 |

Adding the interaction term gave ΔR² = .03, F(1, 236) = 9.00, p = .003.

Conditional effect of job stress on burnout:

| Level of social support | Conditional effect (b) |
| --- | --- |
| Low (-1 SD) | 0.63 |
| Mean | 0.48 |
| High (+1 SD) | 0.33 |

How to read it:

1. The interaction is significant and negative: as social support increases, the relationship between stress and burnout weakens.
2. The relationship between stress and burnout is strongest among employees with low support (0.63) and weaker among those with high support (0.33).
3. The Johnson-Neyman output shows whether there is a level of support at which the effect loses significance. This value should be interpreted within the range observed in the sample.
4. Because the data are cross-sectional, causal language is not used.

### Copy-and-Paste APA 7 Reporting Template (Model 1)

> *"The moderating role of perceived social support (W) in the relationship between job stress (X) and burnout (Y) was tested using the SPSS PROCESS macro (Model 1; continuous predictors mean-centered). The interaction term was statistically significant (Int_1: b = -0.15, SE = 0.05, t(236) = -3.00, p = .003), accounting for a significant increase in explained variance (ΔR² = .03, F(1, 236) = 9.00, p = .003). Simple slopes analysis revealed that the positive effect of job stress on burnout was stronger at low social support (-1 SD; b = 0.63) and attenuated noticeably at high social support (+1 SD; b = 0.33)."*

## Common Mistakes

- Analysing groups separately without an interaction term and concluding moderation because the effect is "significant in one group but not in the other".
- Interpreting b₁ and b₂ as "main effects" when the variables have not been centered.
- Not providing simple slopes or a plot when the interaction is significant.
- Interpreting conditional effects at W values that were not observed in the sample.
- Testing a mediation hypothesis with a moderation model, or the reverse.
- Using causal language with cross-sectional data.

## What Does Moderator Variable Analysis Support Include?

Our doctoral specialists in psychometrics and biostatistics deliver end-to-end moderator variable analysis support covering the following steps:

- Checking whether the hypothesis is correctly framed as moderation.
- Data preparation, centering and coding of categorical moderators.
- Running the interaction model with PROCESS Model 1 or within structural equation modeling.
- Preparing the interaction table, conditional effects, Johnson-Neyman output and interaction plot in APA 7 format.
- Explaining what the output means so that you can interpret it yourself.

For models that combine moderation and mediation (for example, moderated mediation), the combined models in PROCESS or [structural equation modeling](/en/yapisal-esitlik-modellemesi-analizi) are considered.

You can review full-service support on our [SPSS analysis service](/en/spss-analizi-yaptirma) page, follow the 7-step workflow in our [SPSS data analysis guide](/en/spss-veri-analizi-yaptirma-2), and check cost drivers in our [SPSS analysis pricing](/en/blog/spss-analiz-ucretleri) guide. If your data file and hypotheses are ready, you can share the scope through the [price request form](/en/fiyat-talebi) or reach us directly on [WhatsApp](https://wa.me/905078334417) for faster communication.

## Frequently Asked Questions

### In which fields is moderator variable analysis used?

It is used in psychology, education, business, marketing and the health sciences whenever the question is whether an effect differs by person, group or condition. For example, this analysis can test whether the effect of a training program differs according to students’ prior knowledge.

### What if the interaction is not significant?

This result is also a finding and is reported. When the interaction is not significant, you should not look at simple slopes and conclude that "the effect exists in one group but not in the other". Detecting interaction effects often requires a larger sample than detecting main effects; this can be noted as a limitation.

### Will my results be wrong if I do not center the variables?

No. The interaction test does not change; only the meaning of b₁ and b₂ changes. If centering was applied, it should be stated in the report.

### Can a moderator be categorical?

Yes. Categorical variables such as gender or sector are coded and added to the model. If there are three or more groups, dummy coding or multi-group analysis is used.

### Can moderation be tested with AMOS?

With observed variables, an interaction term or multi-group analysis can be used. Interactions between latent variables require more advanced methods and are usually run in software such as Mplus or R.`,
  },
  {
    slug: 'spss-process-makro-odev',
    lastModified: '2026-12-14T20:00:00.000Z',
    coverImage: 'spss-process-makro-aracilik-duzenleyici-kapak.webp',
    coverImageEn: 'spss-process-makro-aracilik-duzenleyici-kapak.webp',
    coverAltTr: 'SPSS PROCESS makro aracılık ve düzenleyici etki analizi rehberi kapak görseli',
    coverAltEn: 'SPSS PROCESS macro mediation and moderation analysis guide cover image',
    tr: `Sosyal bilimler, psikoloji, eğitim ve işletme gibi birçok disiplinde değişkenler arasındaki ilişkileri anlamak önemlidir. SPSS PROCESS makro, araştırmacılara bağımsız ve bağımlı değişkenler arasındaki ilişkileri incelerken aracılık (mediasyon) ve düzenleyicilik (moderasyon) modellerini test etme imkânı sunar. Bu makro Andrew F. Hayes tarafından geliştirilmiştir ve SPSS içinde menüden kolayca kullanılabilir.

Bu yazıda PROCESS makronun ne olduğu, kurulumu, model seçimi, aracılık (Model 4) ve düzenleyicilik (Model 1) analizlerinin adım adım yapılışı, çıktının okunması ve raporlanması ele alınmaktadır. Doğru modeli seçmekten karmaşık çıktı tablolarını APA 7 standartlarında hatasız yorumlamaya kadar tüm kritik adımları burada net biçimde görebilirsiniz; sürecin teknik ayrıntılarıyla zaman kaybetmeden çalışmanızı doğrudan doktora düzeyindeki istatistik uzmanlarımızla tamamlamak isterseniz, yazının sonunda size özel hızlı destek seçeneklerimizi de bulacaksınız.

## 1. PROCESS Makro Nedir?

PROCESS makro, SPSS için geliştirilmiş ücretsiz bir eklentidir. Gözlenen değişkenlerle (örneğin ölçek toplam veya ortalama puanlarıyla) regresyon temelli yol analizi yapar. Aracılık, düzenleyicilik ve bu ikisinin birlikte yer aldığı düzenleyicili aracılık modelleri tek bir menüden test edilebilir.

PROCESS makronun öne çıkan özellikleri:

- SPSS menüsüne eklenir, sözdizimi (syntax) yazmadan kullanılabilir.
- Dolaylı etkileri bootstrap güven aralığıyla test eder.
- Numaralandırılmış çok sayıda hazır model sunar (örneğin Model 1, 4, 6, 7, 8, 14, 58, 59).
- Gizil (latent) değişken ve ölçüm modeli içermez. Bu tür modeller için yapısal eşitlik modellemesi gerekir.

## 2. Temel Kavramlar

### 2.1 Bağımlı ve Bağımsız Değişkenler

- **Bağımsız değişken (X):** Etkide bulunması beklenen değişkendir.
- **Bağımlı değişken (Y):** Etkilenmesi beklenen değişkendir.

### 2.2 Aracı Değişken (M)

Aracı değişken, X'in Y ile ilişkisini taşıyan ara mekanizmadır (X → M → Y). PROCESS'te aracılık, dolaylı etkinin (a × b) bootstrap güven aralığıyla test edilir.

### 2.3 Düzenleyici Değişken (W)

Düzenleyici değişken, X ile Y arasındaki ilişkinin gücünü veya yönünü değiştiren değişkendir (X × W → Y). PROCESS'te düzenleyicilik, X × W etkileşim teriminin anlamlılığıyla test edilir.

## 3. PROCESS Makro Kurulumu

### 3.1 İndirme

PROCESS makro, Andrew F. Hayes'in resmi indirme sayfası olan [afhayes.com/download.html](https://www.afhayes.com/download.html) adresinden ücretsiz olarak indirilebilir. İndirilen klasörde SPSS için özel iletişim kutusu dosyası (.spd) ve kullanım belgeleri bulunur.

### 3.2 Kurulum Adımları

- SPSS'i açın ve **Extensions > Utilities > Install Custom Dialog** adımlarını izleyin. SPSS sürümüne göre menü adı küçük farklılıklar gösterebilir.
- İndirilen .spd dosyasını seçin ve kurulumu tamamlayın.
- Kurulum tamamlandığında PROCESS artık **Analyze > Regression** menüsünde görünür.

![SPSS Analyze Regression menüsünde Andrew F. Hayes PROCESS makro kurulum görünümü](./spss-process-makro-kurulum-menusu.webp)

## 4. PROCESS Modelleri: Hangi Model Ne İçin?

Hayes'in tanımladığı modeller, farklı araştırma sorularına karşılık gelir. Ödev ve tezlerde en sık kullanılanlar:

| Model No | Model | Araştırma sorusu örneği |
| --- | --- | --- |
| Model 1 | Basit düzenleyicilik | X ile Y ilişkisi W'ye göre değişiyor mu? |
| Model 4 | Basit veya paralel aracılık | X, Y ile M (veya birden çok M) üzerinden mi ilişkili? |
| Model 6 | Seri aracılık | X → M₁ → M₂ → Y zinciri var mı? |
| Model 7 | Düzenleyicili aracılık (1. aşama: X → M) | X'in M üzerindeki etkisi ve buna bağlı dolaylı etki W'ye göre değişiyor mu? |
| Model 8 | Düzenleyicili aracılık (1. aşama ve doğrudan yol) | W hem X → M yolunu hem X → Y doğrudan yolunu düzenliyor mu? |
| Model 14 | Düzenleyicili aracılık (2. aşama: M → Y) | M'nin Y üzerindeki etkisi ve dolaylı etki W'ye göre değişiyor mu? |
| Model 58 | Çift aşamalı düzenleyicili aracılık | Aynı W hem X → M hem M → Y yolunu düzenliyor mu? |
| Model 59 | Tüm yollarda düzenleyicili aracılık | W; a, b ve c' yollarının tamamını düzenliyor mu? |

![SPSS PROCESS makro Model 1, 4, 6, 7, 8, 14, 58 ve 59 aracılık ve düzenleyici etki kavramsal yol diyagramları](./spss-process-makro-modelleri-yol-diyagrami.webp)

## 5. Örnek Uygulama: Model 4 ile Aracılık Analizi

**Araştırma sorusu:** İş tatmininin (X) örgütsel bağlılık (Y) ile ilişkisinde lider desteği (M) aracı rol oynar mı?

**Analiz adımları:**

1. **Analyze > Regression > PROCESS** menüsünü açın.
2. **Y variable** alanına Örgütsel Bağlılık, **X variable** alanına İş Tatmini, **Mediator(s) M** alanına Lider Desteği değişkenini yerleştirin. Kontrol değişkenleri varsa **Covariates** alanına ekleyin.
3. **Model number** olarak **4**'ü seçin.
4. **Number of bootstrap samples** değerini **5000** olarak bırakın ve **Confidence intervals** düzeyini **95** seçin.
5. Sonuçların tekrar üretilebilmesi için **Seed** değerini sabitleyin.
6. **Options** bölümünden toplam etkiyi (total effect) ve gerekiyorsa standartlaştırılmış etkileri isteyin.

![SPSS PROCESS makro Model 4 basit aracılık analizi değişken yerleşimi ve 5000 bootstrap ayarı ekran görüntüsü](./spss-process-model-4-aracilik-analizi-ekrani.webp)

**Çıktıda bakılacak yerler:**

- **İlk OUTCOME VARIABLE bloğu (M):** X'in M üzerindeki etkisi, yani a yolu.
- **İkinci OUTCOME VARIABLE bloğu (Y):** X sabitken M'nin Y üzerindeki etkisi (b yolu) ve X'in doğrudan etkisi (c').
- **TOTAL, DIRECT, AND INDIRECT EFFECTS bölümü:** Indirect effect satırında Effect, BootSE, BootLLCI ve BootULCI değerleri yer alır. BootLLCI ile BootULCI arasında sıfır yoksa dolaylı etki anlamlıdır.

Birden çok aracı varsa aynı Model 4'te M alanına birden çok değişken eklenerek paralel aracılık test edilir. Aracılar birbirini sırayla etkiliyorsa Model 6 kullanılır.

## 6. Örnek Uygulama: Model 1 ile Düzenleyicilik Analizi

**Araştırma sorusu:** İş tatmini ile örgütsel bağlılık arasındaki ilişki cinsiyete (W) göre değişir mi?

**Analiz adımları:**

1. PROCESS menüsünde **Model number** olarak **1**'i seçin.
2. **Y variable** alanına Örgütsel Bağlılık, **X variable** alanına İş Tatmini, **Moderators W** alanına Cinsiyet değişkenini yerleştirin. Eski PROCESS sürümlerinde düzenleyici M alanına konur.
3. Cinsiyeti 0 ve 1 olarak kodlayın. Sürekli bir düzenleyici kullanıyorsanız **Options** bölümünden ortalamaya göre merkezleme (mean centering) seçeneğini işaretleyin.
4. Koşullu etkiler (conditional effects) ve grafik verisi için ilgili seçenekleri işaretleyin. Sürekli düzenleyicide **Johnson-Neyman** çıktısını da isteyin.

![SPSS PROCESS makro Model 1 düzenleyici değişken analizi değişken seçimi ve güven aralığı ekran görüntüsü](./spss-process-model-1-duzenleyici-degisken-ekrani.webp)

**Çıktıda bakılacak yerler:**

- **Int_1 satırı (X × W):** Anlamlıysa düzenleyici etki vardır.
- **Test(s) of highest order unconditional interaction(s) bölümü:** Etkileşimin eklenmesiyle açıklanan varyanstaki artış (R2-chng).
- **Conditional effects of the focal predictor bölümü:** X'in Y üzerindeki etkisinin kadın ve erkek grubunda ayrı ayrı değeri.

## 7. Çıktıyı Yorumlama ve Raporlama

PROCESS çıktısında genellikle şu bölümler yer alır:

- **Model Summary:** Her sonuç değişkeni için R² ve F değerleri.
- **Model katsayıları:** Varsayılan olarak standartlaştırılmamış regresyon katsayıları (coeff), standart hata (se), t ve p değerleri.
- **Indirect effect(s):** Dolaylı etki ve bootstrap güven aralığı (BootLLCI – BootULCI).
- **Conditional effects:** Düzenleyici modellerde X'in, W'nin farklı düzeylerindeki etkisi.

![SPSS PROCESS makro Model 4 aracılık analizi doğrudan ve dolaylı etki bootstrap güven aralığı çıktı ekranı](./spss-process-model-4-cikti-yorumlama-tablosu.webp)

**APA 7 biçiminde raporlama örneği (değerler gösterim amaçlıdır):**

> İş tatmininin örgütsel bağlılık üzerindeki dolaylı etkisi lider desteği üzerinden anlamlı bulunmuştur, ab = 0.15, %95 bootstrap GA [0.08, 0.23] (5.000 yeniden örnekleme).

## 8. PROCESS mi, YEM mi? Hangi Yolu Seçmeliyim?

Aracılık ve düzenleyici etki analizleri hem SPSS PROCESS makro hem de Yapısal Eşitlik Modellemesi (YEM / SEM) ile yapılabilir; ancak iki yöntem veriyi farklı biçimlerde ele alır ve farklı soruları yanıtlar.

**PROCESS makro**, ölçeklerin toplam veya ortalama puanlarını (gözlenen değişkenleri) kullanarak sıradan en küçük kareler (OLS) regresyonuyla çalışır. Her sonuç değişkeni için ayrı bir regresyon denklemi kurar; dolaylı etkileri ise binlerce yeniden örnekleme (bootstrap) ile test eder (Preacher & Hayes, 2008). Tek bir menüden hızlıca uygulanabildiği için gözlenen puanlarla kurulan modellerde büyük pratiklik sağlar; ayrıca büyük örneklem gerektirmeden düzenleyici etkileşimleri ve Johnson-Neyman eşiklerini doğrudan verir (Hayes, Montoya & Rockwood, 2017).

**Yapısal Eşitlik Modellemesi (YEM)** ise ölçek maddelerini doğrudan modele dahil ederek gizil (latent) değişkenler oluşturur ve ölçüm hatasını ayrıştırır. Tüm yolları (doğrudan, dolaylı ve toplam etkileri) aynı anda tek bir denklem sisteminde kestirir ve kuramsal modelin bütün olarak veriye ne kadar uyduğunu uyum indeksleriyle (CFI, TLI, RMSEA, SRMR) değerlendirir. Araştırmanızda birden fazla bağımlı değişken varsa, ölçüm hatasının kontrol edilmesi kritikse veya dergi/jüri model uyum indekslerini görmek istiyorsa YEM daha uygun bir yoldur (Cole & Preacher, 2014).

Yöntem seçiminize göre ayrıntılı uygulama adımlarına şu rehberlerimizden ulaşabilirsiniz:

- YEM ve regresyon yaklaşımıyla aracılık modelinin nasıl kurulduğunu, dolaylı etki yorumunu ve örnek raporlamayı görmek için [aracılık etkisi analizi](/blog/aracilik-etkisi-analizi-yaptirma) yazımızı inceleyebilirsiniz.
- YEM ve etkileşim analizinde basit eğimler, grafik okuma ve düzenleyici rolün test edilmesini görmek için [düzenleyici değişken analizi](/blog/duzenleyici-degisken-analizi) rehberimize bakabilirsiniz.
- Ölçüm modeli, gizil değişkenler, uyum indeksleri ve kullanılan yazılımlar hakkında kapsamlı bilgi almak için [yapısal eşitlik modellemesi analizi](/yapisal-esitlik-modellemesi-analizi) sayfamızı ziyaret edebilirsiniz.

| Yöntem | Avantajları | Dezavantajları |
| --- | --- | --- |
| **SPSS PROCESS Makro** | • SPSS menüsünden kod yazmadan hızlıca uygulanır.<br />• Hazır model şablonları (Model 1, 4, 6, 7, 14, 58 vb.) ile kurulumu kolaydır.<br />• Sürekli veya kategorik düzenleyicilerde etkileşim, basit eğimler ve Johnson-Neyman çıktılarını otomatik üretir.<br />• Görece küçük ve orta örneklemlerde yakınsama (convergence) sorunu yaşatmaz.<br />• Değişen varyansa dirençli standart hataları (HC3/HC4) tek tıkla destekler. | • Yalnızca gözlenen (toplam/ortalama) puanlarla çalışır; ölçüm hatasını modele katmaz.<br />• Ölçüm hatası düzeltilmediği için yol katsayıları ve etkileşim gücü zayıflayabilir.<br />• Modelin bütünü için uyum indeksleri (CFI, TLI, RMSEA, SRMR) üretmez.<br />• Aynı modelde birden fazla bağımlı değişkeni (Y) eşzamanlı test edemez.<br />• Yalnızca tanımlı şablonlarla sınırlıdır; eksik veride varsayılan olarak liste bazlı silme yapar. |
| **Yapısal Eşitlik Modellemesi (YEM)** | • Gizil (latent) değişkenlerle çalışır ve maddelerdeki ölçüm hatasını modele katarak daha yansız kestirimler sunar.<br />• Modelin veriye genel uyumunu CFI, TLI, RMSEA ve SRMR indeksleriyle test eder.<br />• Aynı anda birden fazla bağımlı değişken, çoklu aracı ve özel kuramsal yollar tek modelde sınanabilir.<br />• Eksik veriyi FIML gibi gelişmiş yöntemlerle örneklem kaybetmeden işleyebilir.<br />• Çoklu grup karşılaştırmaları ve ölçme değişmezliği testlerine olanak tanır. | • Kurulumu ve yorumlanması daha fazla istatistiksel uzmanlık ile özel yazılım (AMOS, Mplus, lavaan vb.) gerektirir.<br />• Model karmaşıklığı arttıkça daha büyük örneklem büyüklüğüne ihtiyaç duyar.<br />• Gizil değişkenli düzenleyici (etkileşim) modellerin kurulması ve kestirilmesi teknik olarak daha zordur (LMS veya çarpım göstergesi yaklaşımı gerekir).<br />• Karmaşık modellerde yakınsama veya negatif hata varyansı gibi teknik sorunlar çıkabilir. |

*Tablo notu: Karşılaştırma; gözlenen değişken yol analizi ile gizil değişkenli YEM arasındaki yöntemsel farkları inceleyen Hayes, Montoya ve Rockwood (2017), ölçüm hatasının etkisini gösteren Cole ve Preacher (2014) ile gizil etkileşim yaklaşımlarını ele alan Klein ve Moosbrugger (2000) ve Marsh, Wen ve Hau (2004) çalışmalarına dayanmaktadır.*

## 9. PROCESS Makro Kullanmanın Sınırlılıkları ve Teknik Öneriler

PROCESS makro pratik bir araç olsa da yöntem yapısından kaynaklanan belirli teknik sınırlılıkları vardır. Analizi planlarken ve raporlarken bu sınırlılıkları bilmek, tez savunmasında veya hakem değerlendirmesinde gelebilecek eleştirilerin önüne geçer:

**PROCESS'e özgü sınırlılıklar:**

- **Ölçüm hatasını dikkate almaz:** PROCESS, ölçek maddelerinin tek tek hata varyanslarını modellemek yerine toplam veya ortalama puanları hatasız kabul eder. Ölçek güvenirliği düşük olduğunda bu durum aracılık katsayılarında yanlılığa, düzenleyici analizlerde ise etkileşim etkisini yakalama gücünde ciddi düşüşe yol açabilir (Cole & Preacher, 2014; Busemeyer & Jones, 1983).
- **Genel model uyumu üretmez:** YEM yazılımlarının aksine CFI, TLI, RMSEA veya SRMR gibi model uyum indeksleri vermez; yalnızca kurulan her regresyon denkleminin R² değerini raporlar.
- **Tek bağımlı değişken (Y) ile sınırlıdır:** Bir çalışmada iki veya daha fazla bağımlı değişkenin eşzamanlı olarak modellenmesi gerekiyorsa PROCESS her Y için ayrı analiz yürütür; bağımlı değişkenler arasındaki hata kovaryanslarını hesaba katamaz.
- **Hazır şablonlara bağlıdır ve eksik veriyi siler:** Tanımlı model numaralarının dışına çıkan özel yol yapıları (örneğin döngüsel ilişkiler veya gizil ölçüm modeli) kurulamaz. Ayrıca analizdeki herhangi bir değişkende eksik değeri bulunan katılımcılar varsayılan olarak analiz dışı bırakılır (listwise deletion), bu da istatistiksel gücü azaltabilir.
- **Çok düzeyli (hiyerarşik) veri desteği yoktur:** Öğrencilerin sınıflar içinde veya çalışanların kurumlar içinde kümelendiği çok düzeyli veri yapılarında standart hatalar yanlı çıkabilir; bu durumlarda çok düzeyli modelleme (MLM / MSEM) gerekir.

**PROCESS kullanırken teknik öneriler:**

- **Ölçek psikometrisini önceden doğrulayın:** PROCESS'e geçmeden önce her ölçeğin geçerlik (AFA/DFA) ve güvenirlik (Cronbach alfa / McDonald omega) düzeylerinin yeterli olduğundan emin olun.
- **Dirençli standart hataları kullanın:** Regresyon varsayımlarından değişen varyans (heteroskedastisite) şüphesi varsa Options menüsünden **HC3 (Davidson-MacKinnon)** veya **HC4 (Cribari-Neto)** seçeneğini işaretleyin (Hayes & Cai, 2007).
- **Seed değerini sabitleyin ve en az 5.000 bootstrap kullanın:** Raporladığınız güven aralıklarının başka bir araştırmacı veya hakem tarafından birebir yeniden üretilebilmesi için sabit bir seed numarası girin ve en az 5.000 yeniden örnekleme tercih edin.
- **Eksik veriyi ve uç değerleri önceden inceleyin:** Liste bazlı silme nedeniyle örneklem kaybı yaşamamak için eksik veri örüntüsünü analiz öncesinde değerlendirin.
- **Gerekli durumda YEM'e geçin:** Ölçek güvenirlikleri sınırda kalıyorsa, birden fazla bağımlı değişkeniniz varsa veya hedef dergi/enstitü model uyum indekslerini zorunlu tutuyorsa analizi YEM ile yürütmeyi tercih edin.

## 10. Sonuç

Bu rehberde SPSS PROCESS makronun kurulumundan doğru model seçimine, Model 4 aracılık ve Model 1 düzenleyici etki analizlerinin menü adımlarından çıktı yorumlamaya ve YEM ile farklarına kadar tüm temel süreci adım adım ele aldık. Ancak teorik adımları bilmek ile kendi veri setinizde varsayımları kontrol ederek doğru modeli kurmak, olası hatalı kodlama veya yanlış model numarası riskini önlemek ve bulguları akademik standartlarda savunulabilir biçimde raporlamak arasında önemli bir fark vardır.

Yanlış seçilmiş bir model numarası, gözden kaçan bir kontrol değişkeni, eksik bırakılmış Johnson-Neyman/basit eğim yorumu ya da APA 7'ye uymayan bir tablo; tez savunmasında veya makale hakem sürecinde gereksiz düzeltmelere ve zaman kaybına yol açabilir. Kutup Akademi'de tamamı doktora derecesine sahip, nicel veri analizi ve psikometri alanında uzman ekibimizle PROCESS analizlerinizi yalnızca çalıştırmakla kalmıyor; veri temizliğinden doğru model seçimine, grafiklerin hazırlanmasından APA 7 uyumlu raporlamaya kadar tüm süreci hızlı, şeffaf ve pürüzsüz bir deneyimle yürütüyoruz.

Veri setiniz ve araştırma hipotezleriniz hazırsa, analizinizin en güvenilir yöntemle (PROCESS veya YEM) eksiksiz tamamlanması ve 24 saat içinde çalışmanıza özel şeffaf ücretlendirme almanız için hemen [ücretsiz fiyat teklifi alın](/fiyat-talebi). Model seçimi, teslim süresi veya veri setinizin uygunluğu hakkında uzman ekibimizle doğrudan ve hızlı görüşmek isterseniz [WhatsApp hattımızdan](https://wa.me/905078334417) bize hemen yazabilirsiniz.

## Kaynakça

- Busemeyer, J. R., & Jones, L. E. (1983). Analysis of multiplicative combination rules when the causal variables are measured with error. *Psychological Bulletin*, 93(3), 549–562. https://doi.org/10.1037/0033-2909.93.3.549
- Cole, D. A., & Preacher, K. J. (2014). Manifest variable path analysis: Potentially serious and misleading consequences due to uncorrected measurement error. *Psychological Methods*, 19(2), 300–315. https://doi.org/10.1037/a0033805
- Hayes, A. F. (2015). An index and test of linear moderated mediation. *Multivariate Behavioral Research*, 50(1), 1–22. https://doi.org/10.1080/00273171.2014.962683
- Hayes, A. F., & Cai, L. (2007). Using heteroskedasticity-consistent standard error estimators in OLS regression: An introduction and software implementation. *Behavior Research Methods*, 39(4), 709–722. https://doi.org/10.3758/BF03192961
- Hayes, A. F., Montoya, A. K., & Rockwood, N. J. (2017). The analysis of mechanisms and their contingencies: PROCESS versus structural equation modeling. *Australasian Marketing Journal*, 25(1), 76–81. https://doi.org/10.1016/j.ausmj.2017.02.001
- Klein, A., & Moosbrugger, H. (2000). Maximum likelihood estimation of latent interaction effects with the LMS method. *Psychometrika*, 65(4), 457–474. https://doi.org/10.1007/BF02296338
- Marsh, H. W., Wen, Z., & Hau, K.-T. (2004). Structural equation models of latent interactions: Evaluation of alternative estimation strategies and indicator construction. *Psychological Methods*, 9(3), 275–300. https://doi.org/10.1037/1082-989X.9.3.275
- Preacher, K. J., & Hayes, A. F. (2008). Asymptotic and resampling strategies for assessing and comparing indirect effects in multiple mediator models. *Behavior Research Methods*, 40(3), 879–891. https://doi.org/10.3758/BRM.40.3.879`,
    en: `Understanding the relationships among variables is central across social sciences, psychology, education, and business research. The SPSS PROCESS macro enables researchers to test mediation and moderation models easily when examining how an independent variable relates to a dependent variable. Developed by Andrew F. Hayes, the macro integrates directly into SPSS menus for straightforward use.

This guide covers what the PROCESS macro is, how to install it, how to select the right model, step-by-step instructions for mediation (Model 4) and moderation (Model 1), and how to interpret and report outputs in APA 7 format. From choosing the right template to interpreting bootstrap intervals without errors, every critical step is explained clearly here—and if you prefer to save time and complete your analysis with doctoral-level statisticians, you will also find fast, tailored support options at the end of this guide.

## 1. What Is the PROCESS Macro?

The PROCESS macro is a free add-on for SPSS that performs regression-based path analysis with observed variables (such as scale total or mean scores). Mediation, moderation, and conditional process (moderated mediation) models can all be tested through a single menu interface.

Key features of the PROCESS macro:

- Integrates directly into the SPSS menu, requiring no syntax coding.
- Tests indirect effects using bootstrap confidence intervals.
- Provides a broad library of numbered model templates (such as Models 1, 4, 6, 7, 8, 14, 58, and 59).
- Does not estimate latent variables or measurement models; structural equation modeling is required for those designs.

## 2. Core Concepts

### 2.1 Independent and Dependent Variables

- **Independent variable (X):** The predictor expected to relate to or influence the outcome.
- **Dependent variable (Y):** The outcome variable being predicted.

### 2.2 Mediator Variable (M)

A mediator is the intermediate mechanism carrying the relationship between X and Y (X → M → Y). In PROCESS, mediation is evaluated by testing the indirect effect (a × b) with a bootstrap confidence interval.

### 2.3 Moderator Variable (W)

A moderator alters the strength or direction of the relationship between X and Y (X × W → Y). In PROCESS, moderation is tested via the statistical significance of the X × W interaction term.

## 3. Installing the PROCESS Macro

### 3.1 Download

You can download the PROCESS macro free of charge from Andrew F. Hayes's official download page at [afhayes.com/download.html](https://www.afhayes.com/download.html). The downloaded folder contains the SPSS custom dialog file (.spd) along with documentation.

### 3.2 Installation Steps

- Open SPSS and navigate to **Extensions > Utilities > Install Custom Dialog** (menu labels may vary slightly by SPSS version).
- Select the downloaded .spd file and complete the installation.
- Once installed, PROCESS appears under **Analyze > Regression**.

![Andrew F. Hayes PROCESS macro installed under the SPSS Analyze Regression menu](./spss-process-makro-kurulum-menusu.webp)

## 4. PROCESS Models: Which Model Fits Your Study?

Each numbered template corresponds to a distinct theoretical model. The most frequently used templates in theses and empirical papers are:

| Model No | Model Type | Example Research Question |
| --- | --- | --- |
| Model 1 | Simple moderation | Does the X → Y relationship vary by W? |
| Model 4 | Simple or parallel mediation | Is X related to Y through M (or multiple parallel mediators)? |
| Model 6 | Serial mediation | Does an X → M₁ → M₂ → Y chain hold? |
| Model 7 | Moderated mediation (Stage 1: X → M) | Does W moderate the X → M path and the resulting indirect effect? |
| Model 8 | Moderated mediation (Stage 1 & direct path) | Does W moderate both X → M and the direct X → Y path? |
| Model 14 | Moderated mediation (Stage 2: M → Y) | Does W moderate the M → Y path and the indirect effect? |
| Model 58 | Dual-stage moderated mediation | Does the same W moderate both X → M and M → Y? |
| Model 59 | Full moderation of all paths | Does W moderate all three paths (a, b, and c')? |

![SPSS PROCESS macro conceptual statistical path diagrams for Models 1, 4, 6, 7, 8, 14, 58, and 59](./spss-process-makro-modelleri-yol-diyagrami.webp)

## 5. Worked Example: Mediation Analysis with Model 4

**Research question:** Does leader support (M) mediate the relationship between job satisfaction (X) and organizational commitment (Y)?

**Steps in SPSS:**

1. Open **Analyze > Regression > PROCESS**.
2. Place Organizational Commitment in **Y variable**, Job Satisfaction in **X variable**, and Leader Support in **Mediator(s) M**. Add any control variables under **Covariates**.
3. Set **Model number** to **4**.
4. Leave **Number of bootstrap samples** at **5000** and set **Confidence intervals** to **95**.
5. Fix the **Seed** value so that the bootstrap results can be reproduced exactly.
6. In **Options**, request the total effect and, if needed, standardized effects.

![SPSS PROCESS macro Model 4 simple mediation analysis dialog setup with 5000 bootstrap samples](./spss-process-model-4-aracilik-analizi-ekrani.webp)

**What to read in the output:**

- **First OUTCOME VARIABLE block (M):** The effect of X on M (path a).
- **Second OUTCOME VARIABLE block (Y):** The effect of M on Y holding X constant (path b) and the direct effect of X (path c').
- **TOTAL, DIRECT, AND INDIRECT EFFECTS section:** The Indirect effect row displays Effect, BootSE, BootLLCI, and BootULCI. If the interval between BootLLCI and BootULCI does not include zero, the indirect effect is statistically significant.

If your model includes multiple parallel mediators, place all of them in the M box under Model 4. When mediators operate sequentially, use Model 6.

## 6. Worked Example: Moderation Analysis with Model 1

**Research question:** Does the relationship between job satisfaction (X) and organizational commitment (Y) differ by gender (W)?

**Steps in SPSS:**

1. In the PROCESS dialog, set **Model number** to **1**.
2. Place Organizational Commitment in **Y variable**, Job Satisfaction in **X variable**, and Gender in **Moderators W** (older PROCESS versions use the M box for moderators).
3. Code binary gender as 0 and 1. For a continuous moderator, tick mean centering in **Options** to simplify interpretation.
4. Request conditional effects and data for visualizing interactions. For continuous moderators, also request the **Johnson-Neyman** output.

![SPSS PROCESS macro Model 1 simple moderation analysis variable setup and confidence interval screen](./spss-process-model-1-duzenleyici-degisken-ekrani.webp)

**What to read in the output:**

- **Int_1 row (X × W):** A significant interaction indicates a moderation effect.
- **Test(s) of highest order unconditional interaction(s):** Reports the increase in explained variance attributable to the interaction (R2-chng).
- **Conditional effects of the focal predictor:** Displays the slope of X on Y separately for each gender group (or level of W).

## 7. Interpreting and Reporting the Output

A standard PROCESS output contains the following sections:

- **Model Summary:** R² and F statistics for each outcome regression equation.
- **Model coefficients:** Unstandardized regression weights (coeff) by default, along with standard errors (se), t values, and p values.
- **Indirect effect(s):** Indirect effect estimate and its bootstrap confidence interval (BootLLCI – BootULCI).
- **Conditional effects:** The effect of X on Y across levels of W in moderation models.

![SPSS PROCESS macro Model 4 output viewer showing direct and indirect effects with bootstrap confidence intervals](./spss-process-model-4-cikti-yorumlama-tablosu.webp)

**APA 7 reporting example (illustrative values):**

> The indirect effect of job satisfaction on organizational commitment through leader support was statistically significant, ab = 0.15, 95% bootstrap CI [0.08, 0.23] (5,000 bootstrap samples).

## 8. PROCESS vs. SEM: Which Approach Should You Choose?

Both the SPSS PROCESS macro and Structural Equation Modeling (SEM) can test mediation and moderation, yet they handle data differently and serve distinct analytical goals.

**The PROCESS macro** uses ordinary least squares (OLS) regression on observed scale scores (totals or averages). It estimates separate regression equations for each outcome and tests indirect effects via thousands of bootstrap resamples (Preacher & Hayes, 2008). Because it runs from a single dialog without writing code, it is highly practical for observed-variable models and automatically produces simple slopes and Johnson-Neyman regions without requiring very large samples (Hayes, Montoya, & Rockwood, 2017).

**Structural Equation Modeling (SEM)** incorporates individual scale items directly into the model to form latent variables, separating true construct variance from measurement error. It estimates all direct, indirect, and total paths simultaneously and evaluates overall theoretical alignment using global model fit indices (CFI, TLI, RMSEA, SRMR). When your study involves multiple dependent variables, when accounting for measurement error is critical, or when reviewers expect global fit indices, SEM is the stronger choice (Cole & Preacher, 2014).

Depending on the approach that fits your study, explore our dedicated guides:

- For theoretical background, SEM and regression mediation steps, and APA 7 reporting examples, see our [mediation analysis guide](/en/blog/aracilik-etkisi-analizi-yaptirma).
- For simple slopes, interaction plots, and testing conditional effects, see our [moderator variable analysis guide](/en/blog/duzenleyici-degisken-analizi).
- For measurement models, latent variables, fit indices, and SEM software options, visit our [structural equation modeling analysis](/en/yapisal-esitlik-modellemesi-analizi) page.

| Method | Advantages | Disadvantages |
| --- | --- | --- |
| **SPSS PROCESS Macro** | • Runs quickly from SPSS menus without writing code.<br />• Ready-made templates (Models 1, 4, 6, 7, 14, 58, etc.) make setup straightforward.<br />• Automatically generates interaction tests, simple slopes, and Johnson-Neyman thresholds for continuous or categorical moderators.<br />• Rarely encounters convergence issues in small to moderate samples.<br />• Built-in support for heteroskedasticity-consistent standard errors (HC3/HC4). | • Uses observed (sum/mean) scores only and does not model measurement error.<br />• Uncorrected measurement error can bias path estimates and weaken power for interaction effects.<br />• Produces no global model fit indices (CFI, TLI, RMSEA, SRMR).<br />• Restricted to a single dependent variable (Y) per analysis.<br />• Limited to predefined templates and uses listwise deletion for missing data by default. |
| **Structural Equation Modeling (SEM)** | • Models latent variables and separates item-level measurement error for less biased estimates.<br />• Evaluates overall model fit with CFI, TLI, RMSEA, and SRMR.<br />• Tests multiple dependent variables, complex mediator chains, and custom theoretical structures simultaneously.<br />• Handles missing data cleanly through full information maximum likelihood (FIML).<br />• Supports multi-group comparisons and measurement invariance testing. | • Requires deeper statistical expertise and specialized software (AMOS, Mplus, lavaan, etc.).<br />• Demands larger sample sizes as model complexity increases.<br />• Latent interaction (moderation) estimation is technically demanding (requiring LMS or product-indicator approaches).<br />• Complex models may face non-convergence or improper estimates (e.g., negative error variances). |

*Table note: Adapted from methodological comparisons of observed-variable path analysis and latent-variable SEM by Hayes, Montoya, and Rockwood (2017), Cole and Preacher (2014), Klein and Moosbrugger (2000), and Marsh, Wen, and Hau (2004).*

## 9. Specific Limitations of PROCESS and Technical Recommendations

While PROCESS is convenient, its underlying regression framework carries specific methodological boundaries. Knowing them before running your analysis helps prevent avoidable reviewer or committee critiques:

**PROCESS-specific limitations:**

- **No correction for measurement error:** PROCESS treats composite scale scores as perfectly reliable. When scale reliability is modest, ignoring measurement error can bias mediation estimates and sharply reduce statistical power to detect moderation interactions (Cole & Preacher, 2014; Busemeyer & Jones, 1983).
- **No global model fit indices:** Unlike SEM packages, PROCESS does not compute CFI, TLI, RMSEA, or SRMR; it reports only equation-specific R² values.
- **Single dependent variable (Y) limit:** If your study models two or more correlated outcomes simultaneously, PROCESS must run separate models and cannot account for residual covariances across outcomes.
- **Template boundaries and listwise deletion:** Custom structures outside numbered templates (such as non-recursive loops or latent measurement structures) cannot be estimated. Moreover, cases with missing data on any included variable are dropped via listwise deletion by default, reducing statistical power.
- **No multilevel data support:** In nested designs (e.g., students nested in classrooms or employees in organizations), standard errors may be biased; multilevel modeling (MLM/MSEM) is required instead.

**Technical recommendations when using PROCESS:**

- **Verify scale psychometrics beforehand:** Confirm adequate construct validity (EFA/CFA) and reliability (Cronbach's alpha / McDonald's omega) before computing composite scores.
- **Use robust standard errors:** If heteroskedasticity is suspected, enable **HC3 (Davidson-MacKinnon)** or **HC4 (Cribari-Neto)** in Options (Hayes & Cai, 2007).
- **Fix the random seed and use at least 5,000 bootstrap samples:** Specifying a fixed seed ensures that reviewers or colleagues can reproduce your exact confidence intervals.
- **Screen missing data and outliers first:** Evaluate missing-data patterns beforehand to avoid unexpected sample shrinkage from listwise deletion.
- **Switch to SEM when warranted:** If scale reliability is borderline, multiple dependent variables exist, or your target journal/university requires model fit indices, run the model in SEM instead.

## 10. Conclusion

In this guide, we walked step by step through installing the SPSS PROCESS macro, choosing the right template, running Model 4 mediation and Model 1 moderation, interpreting outputs, and weighing PROCESS against SEM. Yet knowing the menu steps is very different from checking assumptions on your own dataset, preventing subtle coding or template errors, and delivering findings that stand up cleanly to thesis defense or peer review.

An incorrect model number, an omitted covariate, an incomplete Johnson-Neyman interpretation, or non-compliant APA 7 tables can trigger avoidable revisions and delays. At Kutup Akademi, our all-doctoral team specializing in quantitative data analysis and psychometrics does more than click through menus: from data cleaning and model selection to interaction plots and APA 7 reporting, we deliver a fast, reliable, and seamless analytical experience.

If your dataset and hypotheses are ready, share your scope to receive a tailored, transparent quote within 24 hours via our [free price quote form](/en/fiyat-talebi). For quick guidance on model choice, timelines, or dataset readiness, [message our experts directly on WhatsApp](https://wa.me/905078334417).

## References

- Busemeyer, J. R., & Jones, L. E. (1983). Analysis of multiplicative combination rules when the causal variables are measured with error. *Psychological Bulletin*, 93(3), 549–562. https://doi.org/10.1037/0033-2909.93.3.549
- Cole, D. A., & Preacher, K. J. (2014). Manifest variable path analysis: Potentially serious and misleading consequences due to uncorrected measurement error. *Psychological Methods*, 19(2), 300–315. https://doi.org/10.1037/a0033805
- Hayes, A. F. (2015). An index and test of linear moderated mediation. *Multivariate Behavioral Research*, 50(1), 1–22. https://doi.org/10.1080/00273171.2014.962683
- Hayes, A. F., & Cai, L. (2007). Using heteroskedasticity-consistent standard error estimators in OLS regression: An introduction and software implementation. *Behavior Research Methods*, 39(4), 709–722. https://doi.org/10.3758/BF03192961
- Hayes, A. F., Montoya, A. K., & Rockwood, N. J. (2017). The analysis of mechanisms and their contingencies: PROCESS versus structural equation modeling. *Australasian Marketing Journal*, 25(1), 76–81. https://doi.org/10.1016/j.ausmj.2017.02.001
- Klein, A., & Moosbrugger, H. (2000). Maximum likelihood estimation of latent interaction effects with the LMS method. *Psychometrika*, 65(4), 457–474. https://doi.org/10.1007/BF02296338
- Marsh, H. W., Wen, Z., & Hau, K.-T. (2004). Structural equation models of latent interactions: Evaluation of alternative estimation strategies and indicator construction. *Psychological Methods*, 9(3), 275–300. https://doi.org/10.1037/1082-989X.9.3.275
- Preacher, K. J., & Hayes, A. F. (2008). Asymptotic and resampling strategies for assessing and comparing indirect effects in multiple mediator models. *Behavior Research Methods*, 40(3), 879–891. https://doi.org/10.3758/BRM.40.3.879`,
  },
]

export function getBlogContentRevision(slug: string): BlogContentRevision | null {
  return revisions.find((item) => item.slug === slug) ?? null
}

export function getAllBlogContentRevisions(): readonly BlogContentRevision[] {
  return revisions
}

export function getBlogContentRevisionContent(slug: string, locale: string): string | undefined {
  const revision = getBlogContentRevision(slug)
  if (!revision) return undefined
  return locale === 'en' ? revision.en : revision.tr
}

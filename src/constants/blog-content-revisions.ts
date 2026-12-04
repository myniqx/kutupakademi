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
  tr: string
  en?: string
}

const revisions: BlogContentRevision[] = [
  {
    slug: 'aracilik-etkisi-analizi-yaptirma',
    lastModified: '2026-12-04T12:00:00.000Z',
    tr: `**Aracılık etkisi analizi**, bağımsız bir değişkenin (X) bağımlı değişken (Y) üzerindeki etkisinin ne kadarının üçüncü bir değişken (M, aracı değişken) üzerinden aktarıldığını test eden bir analizdir. Temel soru "X, Y'yi etkiliyor mu?" değil, "X, Y ile M aracılığıyla nasıl ilişkili?" sorusudur. Bugün en yaygın test yolu, dolaylı etkiyi (a × b) bootstrap güven aralığıyla değerlendirmektir.

Bu yazıda aracılık modelinin mantığını, SPSS PROCESS ve AMOS ile test adımlarını, gösterim amaçlı bir örnek üzerinden sonuçların nasıl okunup raporlanacağını ve analiz desteği alırken nelerin hazırlanması gerektiğini bulabilirsiniz.

> **Hizmet sınırı:** Araştırma modeli, hipotezler, sonuçların akademik yorumu ve nihai metin araştırmacıya aittir. Analiz desteği, araştırmacı adına tez veya makale yazımını kapsamaz.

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

Aracı değişken, etkinin nasıl veya neden ortaya çıktığını açıklar (X → M → Y). Düzenleyici değişken ise etkinin kimde veya hangi koşulda güçlendiğini ya da zayıfladığını gösterir (X × W → Y). Bu ayrım [Baron ve Kenny'nin (1986) makalesinde](https://doi.org/10.1037/0022-3514.51.6.1173) ayrıntılı biçimde ele alınır. Düzenleyici değişkenler için [düzenleyici değişken analizi](/blog/duzenleyici-degisken-analizi) yazımıza bakabilirsiniz.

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

## SPSS PROCESS ile Aracılık Analizi

PROCESS, Andrew F. Hayes'in geliştirdiği ve [kendi sitesinden](https://www.afhayes.com/) indirilen ücretsiz bir eklentidir. Basit aracılık için Model 4 kullanılır.

1. PROCESS'i SPSS'e kurun ve Analyze > Regression menüsünden açın.
2. Bağımlı değişkeni Y, bağımsız değişkeni X, aracıyı M alanına yerleştirin. Kontrol değişkenleri varsa ilgili alana ekleyin.
3. Model numarası olarak 4'ü seçin.
4. Bootstrap örnek sayısını kontrol edin. Hayes'in belgelerine göre PROCESS dolaylı etki için varsayılan olarak 5.000 örnekli yüzdelik bootstrap güven aralığı üretir ([PROCESS ek belgesi](https://www.afhayes.com/public/RaLM2appS1.pdf)).
5. Sonuçların tekrar üretilebilmesi için rastgele sayı çekirdeğini (seed) sabitleyin ve raporlayın.
6. Gerekirse toplam etki ve standartlaştırılmış etki çıktılarını isteyin.

Dolaylı etkinin %95 bootstrap güven aralığı sıfırı içermiyorsa dolaylı etki anlamlı kabul edilir. Menü adları PROCESS sürümüne göre küçük farklılıklar gösterebilir. Diğer modeller ve menü ayrıntıları için [SPSS PROCESS makro rehberimize](/blog/spss-process-makro-odev) bakabilirsiniz.

## AMOS veya Diğer YEM Programlarıyla Aracılık

Gizil değişkenler, ölçüm modeli veya karmaşık yol yapıları olduğunda [yapısal eşitlik modellemesi](/yapisal-esitlik-modellemesi-analizi) tercih edilebilir. AMOS, lavaan veya Mplus gibi programlarda dolaylı etkiler yine bootstrap ile test edilir; ayrıca modelin veriye uyumu raporlanır. Uyum indeksleri (CFI, TLI, RMSEA, SRMR) birlikte değerlendirilmeli, tek bir eşik değere göre karar verilmemelidir.

| Durum | PROCESS (regresyon) | YEM (AMOS, lavaan, Mplus) |
| --- | --- | --- |
| Gözlenen ölçek puanlarıyla tek aracı | Uygun ve yaygın | Uygun |
| Birden çok aracı | Paralel (Model 4) ve seri (Model 6) modeller hazır | Esnek; farklı yapılar tanımlanabilir |
| Gizil değişkenler ve ölçüm modeli | Uygun değil | Uygun |
| Model uyumu raporlama | Yok | Var |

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

Örnek raporlama cümlesi: "İşyerinde algılanan desteğin işten ayrılma niyeti üzerindeki dolaylı etkisi iş tatmini üzerinden anlamlıydı, ab = -0.15, %95 bootstrap GA [-0.22, -0.08] (5.000 örnek). Doğrudan etki anlamlı değildi, c' = -0.10, SE = 0.06, p = .096."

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

Analiz desteği alırken nelere bakmanız gerektiğini [SPSS analizi yaptırma rehberimizde](/spss-analizi-yaptirma), veri hazırlığından raporlamaya kadar süreci [SPSS veri analizi yaptırma](/spss-veri-analizi-yaptirma-2) sayfamızda, ücreti belirleyen etkenleri [SPSS analiz ücretleri](/blog/spss-analiz-ucretleri) yazımızda bulabilirsiniz. Veri dosyanız ve modeliniz hazırsa kapsamı [fiyat talebi formu](/fiyat-talebi) üzerinden paylaşabilirsiniz.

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

> **Service boundary:** The research model, hypotheses, academic interpretation of the results and the final text belong to the researcher. Analysis support does not include writing a thesis or article on the researcher’s behalf.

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

A mediator explains how or why an effect occurs (X → M → Y). A moderator shows for whom or under which conditions an effect becomes stronger or weaker (X × W → Y). This distinction is discussed in detail in [Baron and Kenny’s (1986) article](https://doi.org/10.1037/0022-3514.51.6.1173). For moderators, see our article on [moderator variable analysis](/en/blog/duzenleyici-degisken-analizi).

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

1. Install PROCESS in SPSS and open it from the Analyze > Regression menu.
2. Place the dependent variable in the Y field, the independent variable in the X field and the mediator in the M field. If there are control variables, add them to the relevant field.
3. Choose 4 as the model number.
4. Check the number of bootstrap samples. According to Hayes’s documentation, PROCESS produces a percentile bootstrap confidence interval based on 5,000 samples for the indirect effect by default ([PROCESS appendix](https://www.afhayes.com/public/RaLM2appS1.pdf)).
5. Fix the random number seed and report it so that the results can be reproduced.
6. If needed, request the total effect and standardized effect output.

If the 95% bootstrap confidence interval for the indirect effect does not include zero, the indirect effect is considered significant. Menu names may differ slightly between PROCESS versions. For other models and menu details, see our [SPSS PROCESS macro guide](/en/blog/spss-process-makro-odev).

## Mediation with AMOS or Other SEM Software

When there are latent variables, a measurement model or complex path structures, [structural equation modeling](/en/yapisal-esitlik-modellemesi-analizi) may be preferred. In software such as AMOS, lavaan or Mplus, indirect effects are again tested with bootstrapping, and model fit is reported as well. Fit indices (CFI, TLI, RMSEA, SRMR) should be evaluated together rather than relying on a single cut-off value.

| Situation | PROCESS (regression) | SEM (AMOS, lavaan, Mplus) |
| --- | --- | --- |
| Single mediator with observed scale scores | Suitable and common | Suitable |
| Multiple mediators | Parallel (Model 4) and serial (Model 6) models ready to use | Flexible; different structures can be specified |
| Latent variables and a measurement model | Not suitable | Suitable |
| Reporting model fit | Not available | Available |

## Example Scenario: Reading the Results

This scenario is not a real study; the values are for illustration only.

In a cross-sectional survey of 240 employees, the question is whether the relationship between perceived workplace support (X) and turnover intention (Y) is explained through job satisfaction (M). The analysis is run with PROCESS Model 4 and 5,000 bootstrap samples.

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

Example reporting sentence: "The indirect effect of perceived workplace support on turnover intention through job satisfaction was significant, ab = -0.15, 95% bootstrap CI [-0.22, -0.08] (5,000 samples). The direct effect was not significant, c' = -0.10, SE = 0.06, p = .096."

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

You can find what to look for when seeking analysis support in our [guide to getting SPSS analysis done](/en/spss-analizi-yaptirma), the process from data preparation to reporting on our [SPSS data analysis](/en/spss-veri-analizi-yaptirma-2) page, and the factors that determine the fee in our article on [SPSS analysis pricing](/en/blog/spss-analiz-ucretleri). If your data file and model are ready, you can share the scope through the [price request form](/en/fiyat-talebi).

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
    lastModified: '2026-12-04T12:00:00.000Z',
    tr: `**Düzenleyici değişken analizi** (moderasyon analizi), bağımsız değişken (X) ile bağımlı değişken (Y) arasındaki ilişkinin gücünün veya yönünün üçüncü bir değişkenin (W, düzenleyici değişken) düzeyine göre değişip değişmediğini test eder. Temel soru "X ile Y arasındaki ilişki hangi koşulda veya kimde daha güçlü?" sorusudur. Analiz genellikle regresyon modeline X × W etkileşim teriminin eklenmesiyle yapılır.

Bu yazıda düzenleyici değişkenin mantığını, etkileşimin nasıl test edildiğini, SPSS PROCESS Model 1 adımlarını, gösterim amaçlı bir örnek üzerinden sonuçların nasıl okunup raporlanacağını ve sık yapılan hataları bulabilirsiniz.

> **Hizmet sınırı:** Araştırma modeli, hipotezler, sonuçların akademik yorumu ve nihai metin araştırmacıya aittir. Analiz desteği, araştırmacı adına tez veya makale yazımını kapsamaz.

## Düzenleyici Değişken Nedir?

Örneğin iş stresi (X) ile tükenmişlik (Y) arasındaki ilişki, algılanan sosyal desteği (W) yüksek olan çalışanlarda daha zayıf olabilir. Bu durumda sosyal destek, stresin etkisini hafifleten bir düzenleyicidir. Düzenleyici değişken sürekli (ölçek puanı, yaş) veya kategorik (cinsiyet, sektör, grup) olabilir.

## Düzenleyici ve Aracı Değişken Farkı

| Ölçüt | Düzenleyici değişken (W) | Aracı değişken (M) |
| --- | --- | --- |
| Yanıtladığı soru | Etki hangi koşulda veya kimde değişir? | Etki nasıl veya neden oluşur? |
| Model | X × W → Y | X → M → Y |
| Test edilen | Etkileşim terimi (X × W) | Dolaylı etki (a × b) |
| Örnek | Sosyal destek, stres ile tükenmişlik ilişkisini zayıflatır | İş tatmini, destek ile ayrılma niyeti ilişkisini taşır |

Bu ayrım, [Baron ve Kenny'nin (1986) makalesinin](https://doi.org/10.1037/0022-3514.51.6.1173) ana konusudur. Aracılık için [aracılık etkisi analizi](/blog/aracilik-etkisi-analizi-yaptirma) yazımıza bakabilirsiniz.

## Düzenleyici Etki Nasıl Test Edilir?

Basit moderasyon modeli şöyledir:

Y = b₀ + b₁X + b₂W + b₃(X × W) + hata

- b₃ anlamlıysa X'in Y üzerindeki etkisi W'nin düzeyine göre değişiyor demektir.
- b₁, W = 0 iken X'in etkisidir; b₂ ise X = 0 iken W'nin etkisidir. Değişkenlerin 0 değeri anlamsızsa bu iki katsayının yorumu zorlaşır.
- Etkileşim teriminin modele eklenmesiyle açıklanan varyanstaki artış (ΔR²) da raporlanır.

### Ortalamaya Göre Merkezleme Gerekli mi?

X ve W'yi ortalamaya göre merkezlemek etkileşim testini değiştirmez: b₃, standart hatası ve p değeri aynı kalır. Merkezlemenin yararı yorumdadır; b₁ ve b₂, diğer değişkenin ortalamasındaki etkiler hâline gelir. [Hayes ve Rockwood (2017)](https://www.uio.no/studier/emner/matnat/math/STK9200/h21/hayes-2017-regression-based-statistical-mediation.pdf), merkezlemenin etkileşim testini çoklu bağlantı sorunundan kurtardığı inancının yaygın bir yanlış olduğunu açıklar.

### Basit Eğimler ve Johnson-Neyman Tekniği

Etkileşim anlamlı çıktığında sonraki soru şudur: X'in etkisi W'nin hangi düzeylerinde anlamlı?

- **Basit eğimler:** X'in etkisi, W'nin seçilen düzeylerinde hesaplanır. Genellikle ortalamanın bir standart sapma altı, ortalama ve bir standart sapma üstü kullanılır.
- **Johnson-Neyman tekniği:** Değer seçmeden, X'in etkisinin anlamlı olduğu ve olmadığı W aralığını (anlamlılık bölgesi) bulur. Sürekli düzenleyiciler için kullanılır.
- **Etkileşim grafiği:** X ile Y ilişkisini W'nin düşük, orta ve yüksek düzeyleri için ayrı çizgilerle gösterir. Okur için en açık özettir.

## SPSS PROCESS Model 1 ile Uygulama

PROCESS, Andrew F. Hayes'in geliştirdiği ve [kendi sitesinden](https://www.afhayes.com/) indirilen ücretsiz bir eklentidir. Basit moderasyon için Model 1 kullanılır.

1. PROCESS'i Analyze > Regression menüsünden açın.
2. Y ve X değişkenlerini yerleştirin. Düzenleyiciyi, PROCESS sürümüne göre W veya M alanına koyun. Model 1'i seçin.
3. Sürekli değişkenler için ortalamaya göre merkezleme seçeneğini işaretleyin. Bu seçenek yorumu kolaylaştırır.
4. Koşullu etkiler için -1 SS, ortalama ve +1 SS ya da yüzdelik değerleri seçin. Sürekli düzenleyicide Johnson-Neyman çıktısını isteyin.
5. Grafik çizmek için PROCESS'in ürettiği görselleştirme verisini isteyin.

Basit moderasyonda etkileşim katsayısı olağan regresyon testleriyle değerlendirilir. Bootstrap, esas olarak dolaylı etkiler gibi örneklem dağılımı normal olmayan büyüklükler için gerekir. Menü ayrıntıları ve diğer modeller için [SPSS PROCESS makro rehberimize](/blog/spss-process-makro-odev) bakabilirsiniz.

**Kategorik düzenleyici:** İki gruplu bir düzenleyici (örneğin kamu ve özel sektör) 0 ve 1 olarak kodlanır. Üç veya daha fazla grupta PROCESS kukla kodlamayı kendisi yapabilir. Yapısal eşitlik modellemesinde çoklu grup analizi de bir seçenektir.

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

Örnek raporlama cümlesi: "Sosyal desteğin iş stresi ile tükenmişlik arasındaki ilişkiyi düzenlediği görüldü, b = -0.15, SE = 0.05, t(236) = -3.00, p = .003, ΔR² = .03. İş stresinin tükenmişlik üzerindeki koşullu etkisi, sosyal desteğin düşük düzeyinde (-1 SS) b = 0.63, yüksek düzeyinde (+1 SS) b = 0.33 idi."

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

Analiz desteği alırken nelere bakmanız gerektiğini [SPSS analizi yaptırma rehberimizde](/spss-analizi-yaptirma), süreci [SPSS veri analizi yaptırma](/spss-veri-analizi-yaptirma-2) sayfamızda, ücreti belirleyen etkenleri [SPSS analiz ücretleri](/blog/spss-analiz-ucretleri) yazımızda bulabilirsiniz. Veri dosyanız ve hipotezleriniz hazırsa kapsamı [fiyat talebi formu](/fiyat-talebi) üzerinden paylaşabilirsiniz.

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

> **Service boundary:** The research model, hypotheses, academic interpretation of the results and the final text belong to the researcher. Analysis support does not include writing a thesis or article on the researcher’s behalf.

## What Is a Moderator Variable?

For example, the relationship between job stress (X) and burnout (Y) may be weaker among employees with high perceived social support (W). In that case, social support is a moderator that buffers the effect of stress. A moderator can be continuous (a scale score, age) or categorical (gender, sector, group).

## Moderator vs. Mediator Variables

| Criterion | Moderator (W) | Mediator (M) |
| --- | --- | --- |
| Question it answers | Under which conditions, or for whom, does the effect change? | How or why does the effect occur? |
| Model | X × W → Y | X → M → Y |
| What is tested | Interaction term (X × W) | Indirect effect (a × b) |
| Example | Social support weakens the relationship between stress and burnout | Job satisfaction carries the relationship between support and turnover intention |

This distinction is the main topic of [Baron and Kenny’s (1986) article](https://doi.org/10.1037/0022-3514.51.6.1173). For mediation, see our article on [mediation analysis](/en/blog/aracilik-etkisi-analizi-yaptirma).

## How Is a Moderation Effect Tested?

The simple moderation model is:

Y = b₀ + b₁X + b₂W + b₃(X × W) + error

- If b₃ is significant, the effect of X on Y changes depending on the level of W.
- b₁ is the effect of X when W = 0, and b₂ is the effect of W when X = 0. If a value of 0 is not meaningful for the variables, these two coefficients are harder to interpret.
- The increase in explained variance (ΔR²) when the interaction term is added to the model is also reported.

### Is Mean Centering Necessary?

Mean centering X and W does not change the interaction test: b₃, its standard error and its p value stay the same. The benefit of centering lies in interpretation, because b₁ and b₂ become effects at the mean of the other variable. [Hayes and Rockwood (2017)](https://www.uio.no/studier/emner/matnat/math/STK9200/h21/hayes-2017-regression-based-statistical-mediation.pdf) explain that the belief that centering rescues the interaction test from a multicollinearity problem is a common misconception.

### Simple Slopes and the Johnson-Neyman Technique

When the interaction is significant, the next question is: at which levels of W is the effect of X significant?

- **Simple slopes:** The effect of X is calculated at selected levels of W. One standard deviation below the mean, the mean and one standard deviation above the mean are commonly used.
- **Johnson-Neyman technique:** Without choosing values in advance, it finds the range of W in which the effect of X is and is not significant (the region of significance). It is used for continuous moderators.
- **Interaction plot:** Shows the relationship between X and Y with separate lines for low, medium and high levels of W. It is the clearest summary for the reader.

## Applying SPSS PROCESS Model 1

PROCESS is a free add-on developed by Andrew F. Hayes and downloaded from [his website](https://www.afhayes.com/). Model 1 is used for simple moderation.

1. Open PROCESS from the Analyze > Regression menu.
2. Place the Y and X variables. Depending on your PROCESS version, put the moderator in the W or M field. Choose Model 1.
3. For continuous variables, tick the mean-centering option. This option makes interpretation easier.
4. For conditional effects, choose -1 SD, the mean and +1 SD, or percentile values. For a continuous moderator, request the Johnson-Neyman output.
5. To draw a plot, request the visualization data that PROCESS produces.

In simple moderation, the interaction coefficient is evaluated with ordinary regression tests. Bootstrapping is mainly needed for quantities whose sampling distribution is not normal, such as indirect effects. For menu details and other models, see our [SPSS PROCESS macro guide](/en/blog/spss-process-makro-odev).

**Categorical moderator:** A two-group moderator (for example, public and private sector) is coded as 0 and 1. With three or more groups, PROCESS can do the dummy coding itself. Multi-group analysis in structural equation modeling is another option.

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

Example reporting sentence: "Social support moderated the relationship between job stress and burnout, b = -0.15, SE = 0.05, t(236) = -3.00, p = .003, ΔR² = .03. The conditional effect of job stress on burnout was b = 0.63 at a low level of social support (-1 SD) and b = 0.33 at a high level (+1 SD)."

## Common Mistakes

- Analysing groups separately without an interaction term and concluding moderation because the effect is "significant in one group but not in the other".
- Interpreting b₁ and b₂ as "main effects" when the variables have not been centered.
- Not providing simple slopes or a plot when the interaction is significant.
- Interpreting conditional effects at W values that were not observed in the sample.
- Testing a mediation hypothesis with a moderation model, or the reverse.
- Using causal language with cross-sectional data.

## What Does Moderator Variable Analysis Support Include?

Analyses are carried out by our experts who hold doctoral degrees in psychometrics and biostatistics. Support covers the following steps:

- Checking whether the hypothesis is correctly framed as moderation.
- Data preparation, centering and coding of categorical moderators.
- Running the interaction model with PROCESS Model 1 or within structural equation modeling.
- Preparing the interaction table, conditional effects, Johnson-Neyman output and interaction plot in APA 7 format.
- Explaining what the output means so that you can interpret it yourself.

For models that combine moderation and mediation (for example, moderated mediation), the combined models in PROCESS or [structural equation modeling](/en/yapisal-esitlik-modellemesi-analizi) are considered.

You can find what to look for when seeking analysis support in our [guide to getting SPSS analysis done](/en/spss-analizi-yaptirma), the process on our [SPSS data analysis](/en/spss-veri-analizi-yaptirma-2) page, and the factors that determine the fee in our article on [SPSS analysis pricing](/en/blog/spss-analiz-ucretleri). If your data file and hypotheses are ready, you can share the scope through the [price request form](/en/fiyat-talebi).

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
]

export function getBlogContentRevision(slug: string): BlogContentRevision | null {
  return revisions.find((item) => item.slug === slug) ?? null
}

export function getBlogContentRevisionContent(slug: string, locale: string): string | undefined {
  const revision = getBlogContentRevision(slug)
  if (!revision) return undefined
  return locale === 'en' ? revision.en : revision.tr
}

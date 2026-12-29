# VOSviewer ile Bibliyometrik Analiz Danışmanlığı

**Bibliyometrik analiz**, bir araştırma alanındaki akademik yayınları yayın sayısı, atıf, ortak atıf, ortak yazarlık ve anahtar kelime birlikteliği gibi nicel göstergeler üzerinden haritalayan bilimsel bir yöntemdir. **VOSviewer** ise Leiden Üniversitesi CWTS tarafından geliştirilen, geniş literatür ağlarını yüksek çözünürlüklü küme, zaman ve yoğunluk haritalarına dönüştüren ücretsiz bir analiz yazılımıdır.

**Bu yöntem ne zaman kullanılır?**

- Bir disiplinin yıllara göre yayın eğilimlerini, yükselen temalarını ve araştırma boşluklarını nicel olarak göstermek istediğinizde
- Alanın en etkili yazarlarını, dergilerini, kurumlarını ve ülkelerini atıf verileriyle belirlemek istediğinizde
- Atıf, ortak atıf, bibliyografik eşleşme veya ortak yazarlık ağlarını görselleştirmek istediğinizde
- Tez literatür taraması veya sistematik derleme makalenizi veri temelli ağ haritalarıyla güçlendirmek istediğinizde

Amacınız yayın ağlarını haritalamak değil, bağımsız çalışmaların sayısal etki büyüklüklerini istatistiksel olarak birleştirmekse [meta-analiz](/meta-analiz-yaptirma) daha uygun bir yaklaşımdır. Metin içi tematik örüntüleri derinlemesine kodlamak istediğinizde ise [nitel veri analizi](/nitel-veri-analizi-yaptirma) yöntemlerinden yararlanabilirsiniz.

## 1. Bibliyometrik Analiz Nedir ve Hangi Soruları Yanıtlar?

Literatürdeki yüzlerce hatta binlerce yayını tek tek özetlemek yerine bütüncül bir harita çıkarmak isteyen araştırmacılar için bibliyometrik analiz güçlü bir karar aracıdır ([Donthu, Kumar, Mukherjee, Pandey, & Lim, 2021](https://doi.org/10.1016/j.jbusres.2021.04.070)). Bilimsel üretimin yapısını iki tamamlayıcı eksende çözümler:

- **Performans analizi:** Yıllık yayın sayıları, toplam ve ortalama atıf dağılımları, en üretken yazarlar, dergiler, kurumlar ve ülkeler üzerinden alanın betimsel profilini çıkarır.
- **Bilim haritalaması (*science mapping*):** Yayınlar, yazarlar ve terimler arasındaki yapısal ilişkileri ağ düğümleri ve renkli kümeler hâlinde görselleştirerek alanın entelektüel ve kavramsal mimarisini görünür kılar ([Zupic & Čater, 2015](https://doi.org/10.1177/1094428114562629)).

### Araştırmacılara Sağladığı Temel Kazanımlar

- **Konu yoğunluğu ve araştırma boşlukları:** Hangi alt temaların doygunluğa ulaştığını, hangilerinin son yıllarda yükselişe geçtiğini net biçimde gösterir.
- **İş birliği dinamikleri:** Ulusal ve uluslararası ortak yazarlık ağlarını haritalayarak bilimsel toplulukların nasıl kümelendiğini ortaya koyar.
- **Yayın stratejisi:** Hedef dergi seçimi, kuramsal çerçeve kurma ve proje gerekçelendirme aşamalarında somut sayısal kanıt sunar.

## 2. VOSviewer ile Adım Adım Uygulama Süreci

Güvenilir ve hakem sürecinden sorunsuz geçecek haritalar üretmek, veriyi programa yüklemeden önce kurgulanan şeffaf bir iş akışına dayanır ([van Eck & Waltman, 2010](https://doi.org/10.1007/s11192-009-0146-3)):

### 2.1 Arama Stratejisi ve Veri Tabanı Dışa Aktarımı

Önce araştırma sorusuna uygun anahtar kavramlar Boolean operatörleriyle (`AND`, `OR`, tırnak işaretleri) tanımlanır. Web of Science Core Collection (*Full Record and Cited References*, düz metin `.txt`) veya Scopus (`.csv` formatında tüm atıf ve anahtar kelime alanları seçili) veri tabanlarından kayıtlar dışa aktarılır. Arama tarihi, belge türü (makale, derleme vb.) ve dil filtreleri yöntem bölümünde eksiksiz raporlanmak üzere not edilir.

### 2.2 Veri Temizleme, Örnek Arama Dizisi ve Eş Anlamlılar Dosyası (`thesaurus_terms.txt`)

Hakemli dergilerde tekrarlanabilirlik için tam Boolean arama dizisinin Yöntem bölümünde açıkça paylaşılması gerekir. Örneğin eğitim teknolojilerinde yapay zekâ temalı bir tarama için örnek sözdizimi:

- **Web of Science (Topic):** `TS=(("artificial intelligence" OR "generative AI") AND ("higher education" OR "university students"))`
- **Scopus (Title-Abs-Key):** `TITLE-ABS-KEY(("artificial intelligence" OR "generative AI") AND ("higher education" OR "university students"))`

Ham veri tabanı çıktıları doğrudan haritalandığında aynı kavramın tekil-çoğul biçimleri (*"artificial intelligence"* vs. *"AI"*), farklı yazımlar veya yazar adı kısaltmaları ağı böler. VOSviewer'ın desteklediği iki sütunlu (`tab` ile ayrılmış) `thesaurus_terms.txt` şablonuyla eş anlamlılar tek düğümde birleştirilir:

| `label` (Ham Terim) | `replace by` (Birleştirilecek Standart Terim) |
| :--- | :--- |
| `ai` | `artificial intelligence` |
| `artificial intelligences` | `artificial intelligence` |
| `e-learning` | `online learning` |
| `higher-education` | `higher education` |

### 2.3 Ağ Kurulumu, Sayım Yöntemi ve Eşik Değerleri

VOSviewer'da **Create a map based on bibliographic data** adımıyla temizlenmiş dosya yüklenir. Analiz birimi (yazar, kaynak, belge veya anahtar kelime) seçildikten sonra **Full counting** (tam sayım) yerine çok yazarlı yayınların ağı aşırı şişirmesini önlemek için çoğunlukla **Fractional counting** (kesirli sayım) tercih edilir. Düğüm sayısını okunaklı tutacak minimum görülme veya atıf eşiği belirlenir.

### 2.4 Haritalama ve Akademik Raporlama

Program üç temel görselleştirme katmanı üretir: tematik kümeleri gösteren **Network Visualization** (Ağ Haritası), kavramların yıllara göre evrimini renklendiren **Overlay Visualization** (Zaman Katmanı) ve yoğunluk odaklarını öne çıkaran **Density Visualization** (Yoğunluk Haritası). Her harita; küme sayısı, bağlantı gücü (*Total Link Strength*), eşik gerekçesi ve alanyazın yorumuyla birlikte raporlanır.

![VOSviewer ile bibliyometrik analiz adımları: veri toplama, temizleme, ağ haritalama ve raporlama iş akışı](./image-3.webp)

## 3. Başlıca Bibliyometrik Analiz Yöntemleri

VOSviewer üzerinde en sık uygulanan beş temel haritalama tekniği ve araştırma amaçlarına göre karşılaştırması aşağıdadır:

| Yöntem | Analiz Birimi | Temel Soru | En Uygun Kullanım Alanı |
| :--- | :--- | :--- | :--- |
| **Atıf Analizi** (*Citation*) | Belge, yazar, dergi | Hangi yayınlar veya yazarlar en çok referans alınıyor? | Alanın öncü çalışmalarını ve çekirdek dergilerini belirleme |
| **Ortak Atıf Analizi** (*Co-citation*) | Atıf yapılan kaynaklar | Hangi iki klasik çalışma birlikte sıkça anılıyor? | Disiplinin tarihsel ve entelektüel temellerini haritalama |
| **Bibliyografik Eşleşme** (*Bibliographic Coupling*) | Güncel yayınlar | Hangi yeni makaleler aynı kaynakçayı paylaşıyor? | Güncel araştırma cephelerini ve yeni alt alanları saptama |
| **Anahtar Kelime Eşleşmesi** (*Co-occurrence*) | Yazar / dizin kelimeleri | Hangi kavramlar aynı yayınlarda birlikte geçiyor? | Kavramsal yapıyı, tematik kümeleri ve trendleri izleme |
| **Ortak Yazarlık** (*Co-authorship*) | Yazar, kurum, ülke | Kimler kimlerle birlikte yayın üretiyor? | Akademik iş birliği ağlarını ve uluslararası ortaklıkları inceleme |

![VOSviewer ile bibliyometrik analiz yöntemleri: atıf, ortak atıf, anahtar kelime eşleşmesi ve ortak yazarlık ağları](./image-5.webp)

### Atıf Analizi ve Ortak Atıf Ayrımı

Atıf analizi bir çalışmanın doğrudan aldığı referans sayısını ölçer; bu nedenle daha eski yayınlar doğal olarak avantajlıdır. Ortak atıf analizi ise iki farklı kaynağın üçüncü bir çalışmanın kaynakçasında birlikte geçme sıklığına bakar ve alanın kuramsal sütunlarını ortaya çıkarır.

### Anahtar Kelime Eşleşmesi ve Bibliyografik Eşleşme

Anahtar kelime eşleşmesi (co-occurrence), bir alanın kavramsal odaklarını ve zaman içindeki tema kaymalarını en doğrudan gösteren tekniktir. Bibliyografik eşleşme ise henüz yüksek atıf biriktirmemiş güncel makalelerin ortak referans üzerinden nasıl kümelendiğini saptayarak yükselen araştırma başlıklarını yakalar.

## 4. VOSviewer ve Diğer Bibliyometrik Yazılımların Karşılaştırması

Araştırmanızın kapsamına göre yalnızca [**VOSviewer**](https://www.vosviewer.com/) kullanabilir veya ek istatistiksel grafikler için tamamlayıcı araçlarla birlikte çalışabilirsiniz ([Aria & Cuccurullo, 2017](https://doi.org/10.1016/j.joi.2017.08.007)):

| Yazılım | Güçlü Yönü | Sınırlılığı | Ne Zaman Tercih Edilir? |
| :--- | :--- | :--- | :--- |
| **VOSviewer** | Ücretsiz, sezgisel arayüz, çok temiz ağ/zaman/yoğunluk haritaları | Betimsel performans tabloları ve trend grafikleri sınırlı | Yüksek kaliteli ağ haritası, kümeleme ve tez/makale görselleri |
| **R (`bibliometrix` / Biblioshiny)** | Kapsamlı performans metrikleri, tema evrimi, Lotka/Bradford yasaları | Büyük ağ görsellerinde düzenleme esnekliği VOSviewer kadar akıcı değil | Çok yönlü nicel özet tabloları + VOSviewer ile birlikte raporlama |
| **CiteSpace** | Atıf patlamaları (*citation bursts*) ve zaman çizelgesi analizleri | Arayüzü karmaşıktır; parametre hassasiyeti yüksektir | Tarihsel kırılma noktalarını ve ani atıf sıçramalarını incelerken |
| **Gephi** | İleri düzey ağ metrikleri (merkezilik, modülerlik) ve özel görsel tasarım | WoS/Scopus ham dosyalarını doğrudan okumaz; ön dönüşüm ister | Özelleştirilmiş büyük ağ grafikleri ve sosyal ağ metrikleri |

## 5. Kimler İçin Uygundur ve Danışmanlık Kapsamı

Bu hizmet; tez literatür taramasını nicel haritalarla güçlendirmek isteyen **yüksek lisans ve doktora öğrencileri**, uluslararası dergilere derleme makalesi hazırlayan **akademisyenler** ve araştırma fonlarına kanıta dayalı alan analizi sunan **proje ekipleri** için tasarlanmıştır.

**Danışmanlık sürecinde birlikte yürüttüğümüz adımlar:**

- Web of Science, Scopus, Dimensions veya PubMed için tekrarlanabilir arama sorgusunun ve dışlama ölçütlerinin netleştirilmesi
- Ham kayıtların temizlenmesi ve özel `thesaurus` eş anlamlılar dosyasının hazırlanması
- Ağ türü, sayım yöntemi (*full* / *fractional*) ve minimum eşik değerlerinin metodolojik gerekçelendirilmesi
- Baskı kalitesinde ağ, zaman katmanı ve yoğunluk görsellerinin üretimi ile bulguların alanyazınla ilişkilendirilerek APA 7 düzeninde raporlanması (geniş tez planlaması için [akademik danışmanlık](/akademik-danismanlik) sayfamızı da inceleyebilirsiniz)

## 6. Sık Sorulan Sorular (SSS)

### Bibliyometrik analiz nitel mi yoksa nicel bir yöntem midir?

Temelde **nicel bir araştırma yöntemidir**; yayın sayıları, atıf frekansları, bağlantı güçleri ve anahtar kelime sıklıkları sayısal olarak modellenir. Ancak ortaya çıkan kümelerin adlandırılması ve tematik yorumlanması aşamasında araştırmacının nitel alan bilgisi belirleyici rol oynar.

### VOSviewer için Web of Science mı yoksa Scopus verisi mi tercih edilmelidir?

Her iki veri tabanı da VOSviewer tarafından doğrudan desteklenir. Sosyal bilimler, eğitim, işletme ve sağlık alanlarında genellikle kapsam genişliği nedeniyle Scopus, etki faktörü ve seçici indeks ölçütleri nedeniyle Web of Science tercih edilir; iki veri tabanı birleştirilecekse ortak alan standardizasyonu ve yinelenen kayıt temizliği (ör. R `bibliometrix` üzerinden) mutlaka yapılmalıdır.

### VOSviewer haritalarında eş anlamlılar (thesaurus) dosyası neden önemlidir?

Veri temizliği yapılmadan çizilen haritalarda örneğin *"machine learning"*, *"Machine Learning"* ve *"ML"* ayrı düğümler olarak görünür; bu durum küme yapısını ve bağlantı gücünü bozar. İyi hazırlanmış bir `thesaurus` dosyası, haritanın hem görsel okunabilirliğini hem de bilimsel tutarlılığını doğrudan artırır.

### Kaç yayınla güvenilir bir haritalama yapılabilir?

Sabit bir alt sınır olmamakla birlikte, anlamlı kümeleme ve ağ yapısı görmek için genellikle en az **150–200 yayınlık** bir korpus önerilir ([Donthu vd., 2021](https://doi.org/10.1016/j.jbusres.2021.04.070)). Çok dar ve yeni konularda 50–100 yayınlık setler de incelenebilir; ancak bu durumda düşük eşik değerlerinin sınırlılığı yöntem bölümünde açıkça belirtilmelidir.

### VOSviewer sonuçları hakemli dergi makalesinde nasıl raporlanır?

Yöntem bölümünde kullanılan veri tabanı, tam arama dizesi, tarama tarihi, dahil etme-dışlama ölçütleri (tercihen akış şemasıyla), temizlenen kayıt sayısı, kullanılan VOSviewer sürümü, sayım yöntemi ve eşik değerleri şeffaf biçimde yazılmalıdır. Bulgular bölümünde ise yalnızca harita görselini koymak yerine her kümenin teması, toplam bağlantı gücü ve alan için anlamı yorumlanmalıdır.

### VOSviewer ücretsiz mi ve hangi işletim sistemlerinde çalışır?

Evet, **VOSviewer** tamamen ücretsiz ve açık erişimlidir; Leiden Üniversitesi CWTS resmî sitesinden indirilebilir. Java tabanlı olduğu için Windows, macOS ve Linux işletim sistemlerinin tamamında sorunsuz çalışır.

## 7. VOSviewer ile Bibliyometrik Analiz Danışmanlığı ve Destek

Arama sorgusundaki küçük bir yazım hatası, eksik bırakılmış bir `thesaurus` temizliği veya gerekçesiz seçilmiş eşik değerleri, dergi hakemlerinin en hızlı reddettiği teknik sorunlar arasındadır. Kutup Akademi'de tamamı doktora derecesine sahip araştırma yöntemleri ve veri analizi uzmanlarımızla bibliyometrik analiz sürecinizde veri dışa aktarımından temizlemeye, yüksek çözünürlüklü VOSviewer haritalarından R `bibliometrix` destekli performans tablolarına ve şeffaf yöntem-bulgular raporlamasına kadar tüm süreci hızlı, güvenilir ve pürüzsüz biçimde yürütüyoruz.

Araştırma konunuz, hedef veri tabanınız ve teslim tarihiniz hazırsa 24 saat içinde size özel teklif almak için hemen [ücretsiz fiyat teklifi alın](/fiyat-talebi). Veri setinizin uygunluğu, veri tabanı seçimi veya çalışma takvimi hakkında hızlı ön bilgi almak isterseniz [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize doğrudan ulaşabilirsiniz.

## Kaynakça

- Aria, M., & Cuccurullo, C. (2017). bibliometrix: An R-tool for comprehensive science mapping analysis. *Journal of Informetrics*, 11(4), 959–975. https://doi.org/10.1016/j.joi.2017.08.007
- Donthu, N., Kumar, S., Mukherjee, D., Pandey, N., & Lim, W. M. (2021). How to conduct a bibliometric analysis: An overview and guidelines. *Journal of Business Research*, 133, 285–296. https://doi.org/10.1016/j.jbusres.2021.04.070
- van Eck, N. J., & Waltman, L. (2010). Software survey: VOSviewer, a computer program for bibliometric mapping. *Scientometrics*, 84(2), 523–538. https://doi.org/10.1007/s11192-009-0146-3
- Zupic, I., & Čater, T. (2015). Bibliometric methods in management and organization. *Organizational Research Methods*, 18(3), 429–472. https://doi.org/10.1177/1094428114562629

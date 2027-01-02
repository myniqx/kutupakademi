# SPSS Veri Analizi Nasıl Yapılır? 7 Adımlık Uygulama Rehberi

**SPSS veri analizi**, araştırma verilerinin [IBM SPSS Statistics](https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=values-introduction-missing) ortamında temizlenmesi, dağılım ve varsayım kontrollerinin yapılması, hipotezlere uygun testlerin çalıştırılması ve bulguların tez ya da makale için APA 7 düzeninde raporlanması sürecidir. Güvenilir sonuç, menüden test seçmeden önce kurulan doğru hazırlık ve varsayım zincirine dayanır.

Anketiniz tamamlandığında veri setinde eksik yanıtlar, ters kodlanacak maddeler, alt boyut hesapları ve birden fazla hipotez bir aradaysa yalnızca bir test komutuna basmak yeterli değildir. Aşağıdaki 7 adımlı iş akışında her aşamanın nasıl yürütüldüğünü ve hangi dosyaları hazırlamanız gerektiğini bulabilirsiniz.

## 1. Adım Adım 7 Aşamalı SPSS Veri Analizi Süreci

Tez jürilerinde ve hakemli dergilerde savunulabilir bulgular üretmek için her veri seti şu yedi sistematik aşamadan geçirilir ([Büyüköztürk, 2018](https://doi.org/10.14527/9789756802748)):

### 1.1 Araştırma Sorusu, Hipotezler ve Değişken Haritası

Analiz veri dosyasından değil, doğrudan araştırma probleminden başlar. Bağımlı, bağımsız, kontrol ve demografik değişkenler ile ölçek alt boyutları hipotezlerle eşleştirilir; böylece grup karşılaştırması, korelasyon veya yordama testleri rastgele değil kuramsal amaca göre planlanır.

### 1.2 Veri Kodlama ve SPSS Dosyasına Hazırlık

Excel, CSV veya Google Sheets kayıtları her satır bir katılımcı, her sütun bir değişken olacak biçimde `.sav` yapısına aktarılır. Değer etiketleri (`1 = Kadın`, `2 = Erkek`), ölçüm düzeyleri (*Nominal, Ordinal, Scale*) ve ters kodlu maddeler kontrol edilir.

### 1.3 Veri Temizleme, Eksik Değerler ve Uç Değerler

Yinelenen satırlar, aralık dışı hatalı girişler (ör. 1–5 ölçekte `55` değeri), eksik veri örüntüsü (MCAR/MAR) ve tek/çok değişkenli uç değerler (z-puanı, kutu grafiği, Mahalanobis uzaklığı) taranır. Ters maddeler dönüştürüldükten sonra ölçek toplam/ortalama puanları ve alt boyut güvenirlikleri ([Cronbach alfa](/blog/cronbach-alfa) veya omega) hesaplanır.

### 1.4 Tanımlayıcı İstatistikler

Hipotez testlerine geçmeden önce demografik frekans-yüzde dağılımları ile sürekli değişkenlere ait ortalama, standart sapma, medyan, çeyrekler arası aralık, çarpıklık ve basıklık değerleri tablolaştırılır.

### 1.5 Varsayım Kontrolleri ve Parametrik / Non-Parametrik Kararı

Her testin geçerliliği kendi ön koşullarına bağlıdır: dağılım normalliği (Shapiro-Wilk / Kolmogorov-Smirnov, çarpıklık-basıklık, Q-Q plot), varyans homojenliği (Levene testi), doğrusallık ve çoklu bağlantı (VIF / Tolerans) incelenir. Test seçimi stratejisinde yöntemsel rehberlik için [SPSS danışmanlık hizmeti](/spss-danismanlik-hizmeti) sayfamızı da inceleyebilirsiniz.

### 1.6 Hipotez Testlerinin Uygulanması

| Araştırma Amacı | Parametrik Test (Varsayımlar Sağlanırsa) | Non-Parametrik Karşılık | Raporlanacak Temel Ek Gösterge |
| :--- | :--- | :--- | :--- |
| İki bağımsız grubun karşılaştırılması | Bağımsız Örneklemler t Testi | Mann-Whitney U Testi | Cohen's *d* veya r etki büyüklüğü |
| Aynı grubun iki ölçümü (ön–son test) | Eşleştirilmiş Örneklemler t Testi | Wilcoxon İşaretli Sıralar Testi | Cohen's *dz* ve %95 GA |
| Üç veya daha fazla bağımsız grup | Tek Yönlü ANOVA (+ Tukey/Games-Howell) | Kruskal-Wallis H (+ Dunn-Bonferroni) | Eta-kare (η²) veya Omega-kare (ω²) |
| Tekrarlı ölçümler (3+ zaman noktası) | Tekrarlı Ölçümler ANOVA | Friedman Testi | Kısmi eta-kare (η²p) |
| İki sürekli değişken arası ilişki | Pearson Korelasyon (r) | Spearman Sıra Korelasyonu (ρ) | Korelasyon katsayısı ve %95 GA |
| Yordama ve çoklu etki modelleri | Doğrusal / Lojistik Regresyon | Bootstrap / Dirençli Regresyon | R², Düzeltilmiş R², β, VIF |

### 1.7 Etki Büyüklüğü ve APA 7 Raporlama

Yalnızca *"p < .05"* yazmak güncel akademik standartlarda yeterli değildir ([Cohen, 1992](https://doi.org/10.1037/0033-2909.112.1.155); [Lakens, 2013](https://doi.org/10.3389/fpsyg.2013.00863)). Her bulgu; betimsel istatistikler, test istatistiği, serbestlik derecesi, kesin p değeri, etki büyüklüğü (Cohen's *d*, η², R²) ve kuramsal yorumuyla birlikte temiz APA 7 tablolarına dönüştürülür.

## 2. Analize Başlamadan Önce Hazırlanacak Dosya ve Bilgiler

Sürecin hızlı ve pürüzsüz ilerlemesi için şu dokümanları paylaşmanız yeterlidir:

- Ham veri dosyası (`.sav`, `.xlsx`, `.csv` veya Google Sheets)
- Kullanılan anket/ölçek formu, ters madde listesi ve alt boyut puanlama anahtarı
- Araştırma soruları, hipotezler ve varsa danışman/hakem notları
- Üniversitenizin tez yazım kılavuzu veya hedef derginin formatı ve teslim tarihi

Doğrudan uzman ekiple çalışma kapsamı ve teslimat detayları için [SPSS analizi yaptırma](/spss-analizi-yaptirma) hizmet sayfamıza, maliyet ölçütleri için [SPSS analiz ücretleri](/blog/spss-analiz-ucretleri) rehberimize göz atabilirsiniz.

## 3. Sık Sorulan Sorular (SSS)

### Analiz tesliminde hangi dosyalar paylaşılır?

Düzenlenmiş ve temizlenmiş `.sav` veri dosyası, tüm testlerin eksiksiz SPSS çıktı dosyası (`.spv`), tekrar üretilebilir syntax kayıtları ve APA 7 formatında düzenlenmiş Word bulgular tabloları ile yorum metni birlikte sunulur.

### Normallik testi anlamlı çıkarsa hemen non-parametrik teste mi geçilmelidir?

Hayır. Büyük örneklemlerde Shapiro-Wilk veya Kolmogorov-Smirnov testleri önemsiz küçük sapmalarda bile anlamlı çıkabilir. Bu nedenle normallik kararında yalnızca p değerine değil; çarpıklık-basıklık katsayılarına, histograma, Q-Q grafiğine ve uç değerlere birlikte bakılır.

### Eksik verilerim varsa analiz yapılabilir mi?

Evet. Önce eksik veri yüzdesi ve örüntüsü (rastgele mi yoksa sistematik mi) incelenir; orana ve desen yapısına göre çiftli/listeli silme, beklenti-maksimizasyon (EM) veya çoklu atama (*multiple imputation*) yöntemlerinden uygun olanı gerekçesiyle uygulanır.

### Tez savunmasında veya hakem sürecinde revizyon istenirse destek veriyor musunuz?

Evet. Analiz sonrası jüri veya dergi hakemlerinden gelen ek tablo, etki büyüklüğü veya duyarlılık kontrolü taleplerinde bulgularınızı şeffaf biçimde açıklayabilmeniz için teknik destek sağlıyoruz.

### Aracılık, düzenleyici etki veya yapısal eşitlik analizi de yapılabilir mi?

Evet. Gözlenen değişkenlerle aracılık/moderasyon için [SPSS PROCESS makro rehberimizde](/blog/spss-process-makro-odev) detaylandırılan modeller, gizil değişkenli ölçüm ve yapısal modeller için ise AMOS, Mplus, SmartPLS veya R (`lavaan`) üzerinden analiz yürütülür.

## 4. Uzman Ekiple SPSS Veri Analizi Desteği

**Ücretsiz Yazdırılabilir Karar Kartı:** Parametrik ve non-parametrik test matrisini, 4 varsayım kapısını ve hazır APA 7 örneklerini masanızda saklamak için [SPSS, Jamovi & JASP Test Seçim Karar Ağacı (PDF)](/resources/spss-test-secim-karar-agaci-apa7.pdf) kartını ve [açık erişim örnek veri / sentaks deposunu](https://github.com/kutupakademi34-coder/academic-stats-cheatsheets) ücretsiz inceleyebilirsiniz.

Ters kodlanmamış tek bir madde, gözden kaçan bir varyans homojenliği ihlali veya etki büyüklüğü eklenmemiş bir ANOVA tablosu, tez savunmasında ağır düzeltmelere ve zaman kaybına yol açabilir. Kutup Akademi'de tamamı doktora derecesine sahip istatistik, biyoistatistik ve psikometri uzmanlarımızla nicel analiz sürecinizi — veri temizleme ve varsayım testlerinden hipotez analizlerine, grafiklerden APA 7 tablolarına kadar — hızlı, şeffaf ve savunulabilir biçimde tamamlıyoruz.

Veri setiniz, hipotezleriniz ve teslim tarihiniz hazırsa 24 saat içinde size özel teklif almak için hemen [ücretsiz fiyat teklifi alın](/fiyat-talebi). Veri dosyanızın durumu, uygulanacak testler veya teslim süresi hakkında hızlı bilgi almak isterseniz [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize doğrudan yazabilirsiniz.

## Kaynakça

- Büyüköztürk, Ş. (2018). *Sosyal bilimler için veri analizi el kitabı: İstatistik, araştırma deseni, SPSS uygulamaları ve yorum* (24. baskı). Pegem Akademi. https://doi.org/10.14527/9789756802748
- Cohen, J. (1992). A power primer. *Psychological Bulletin*, 112(1), 155–159. https://doi.org/10.1037/0033-2909.112.1.155
- Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology*, 4, 863. https://doi.org/10.3389/fpsyg.2013.00863

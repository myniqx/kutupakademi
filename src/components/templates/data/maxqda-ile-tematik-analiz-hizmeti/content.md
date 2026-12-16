# MAXQDA ile Tematik Analiz Danışmanlığı

**Tematik analiz**, görüşme dökümü, odak grup, açık uçlu anket ve belge gibi nitel verilerdeki anlam örüntülerini sistematik biçimde kodlama, tema geliştirme ve yorumlama yöntemidir ([Braun & Clarke, 2006](https://doi.org/10.1191/1478088706qp063oa)). **[MAXQDA](https://www.maxqda.com/tr)** ise metin, PDF, görsel ve ses-video kayıtlarını tek projede kodlayıp görselleştirmeye olanak tanıyan güçlü bir nitel ve karma yöntem yazılımıdır ([Kuckartz & Rädiker, 2019](https://doi.org/10.1007/978-3-030-15671-8)).

**Bu yöntem ne zaman tercih edilir?**

- Görüşme, odak grup veya açık uçlu yanıtlardaki ortak katılımcı deneyimlerini sistematik biçimde ortaya çıkarmak istediğinizde
- Araştırma sorunuz *"katılımcılar bu süreci nasıl anlamlandırıyor ve deneyimliyor?"* odağındaysa
- Tek bir katı kurama bağlı kalmadan esnek ancak şeffaf bir nitel çözümleme çerçevesine ihtiyaç duyduğunuzda
- Çok sayıda belgeyi tek projede kodlayıp kod matrisleri ve görsel haritalarla savunulabilir biçimde raporlamak istediğinizde

Geniş nitel araştırma desenlerini (içerik analizi, fenomenoloji, söylem analizi, COREQ/SRQR raporlama) karşılaştırmak için [nitel veri analizi danışmanlığı](/nitel-veri-analizi-yaptirma) sayfamızı da inceleyebilirsiniz.

## 1. MAXQDA ile Kodlama ve Veri Hazırlama İş Akışı

Güvenilir ve hakem sürecine hazır bir nitel proje, verileri programa yüklemeden önce kurgulanan düzenli bir dosya ve kodlama mimarisine dayanır:

### 1.1 Veri Setinin Hazırlanması ve İçe Aktarılması

- **Anonimleştirme ve format kontrolü:** Görüşme dökümlerinden kişisel tanımlayıcıları (ad, kurum, şehir) çıkarıp katılımcı kodları (`K1, K2...`) verin; belgeleri `.docx` veya `.pdf` formatında temizleyin.
- **Belge grupları (*Document Groups*):** Katılımcıları yaş, meslek, kurum türü veya veri toplama yöntemi gibi özniteliklere göre klasörleyip **Document System** penceresine aktarın; ses/video kayıtlarında zaman damgası kullanın.
- **Analitik notlar (*Memos*):** İlk okuma sırasında dikkatinizi çeken örüntüleri ve araştırmacı yansıtmalarını belge notları (*document memos*) olarak kaydederek denetim izini baştan kurun.

### 1.2 Kodlama Yaklaşımları ve MAXQDA Araçları

Kodlama, ham metindeki anlamlı ifadeleri araştırma sorularıyla ilişkili kavramsal etiketler altında toplama sürecidir. MAXQDA bu aşamada üç temel çalışma biçimini destekler:

- **Serbest ve *in-vivo* kodlama:** Katılımcının kendi ifadelerinden doğrudan kod türeterek (*in-vivo*) veya betimsel etiketler atayarak esnek biçimde ilerlemenizi sağlar.
- **Hiyerarşik kod sistemi (*Code System*):** Ana kodlar, alt kodlar ve renk etiketleriyle çok katmanlı tema ağacı kurar; her koda **Code Memo** içinde açık tanım ve dahil etme-dışlama kuralı yazılır.
- **Sözlüksel arama ve otomatik kodlama (*Lexical Search & Autocode*):** Büyük veri setlerinde belirli anahtar kavramları hızla tarar; otomatik atanan her bölüm araştırmacı tarafından bağlam kontrolünden geçirilir.

### 1.3 MAXQDA Görselleştirme ve Çözümleme Araçları

MAXQDA'nın görsel araçları, yalnızca metin alıntıları sıralamak yerine örüntüleri okura tek bakışta göstererek bulgular bölümünü güçlendirir:

| MAXQDA Aracı | Ne İşe Yarar? | Raporlamada Kullanım Örneği |
| :--- | :--- | :--- |
| **Code Matrix Browser** | Kodların belge veya katılımcı gruplarına göre sıklık dağılımını matris hâlinde gösterir | Farklı meslek gruplarında hangi alt temaların öne çıktığını karşılaştırma |
| **Code Relations Browser** | Hangi iki kodun aynı paragrafta veya yakın bölümlerde birlikte geçtiğini ortaya çıkarır | İki tema arasındaki örtüşme ve kavramsal ilişkileri kanıtlama |
| **MAXMaps** | Kodları, temaları ve ilişkileri hiyerarşik ağ veya kavram haritası olarak çizer | Ana tema – alt tema yapısını tez/makale figürü olarak sunma |
| **Summary Grid & Tables** | Her katılımcının belirli bir koddaki ifadelerini tek tabloda özetler | Çoklu vaka karşılaştırması ve tematik özet matrisi oluşturma |
| **Intercoder Agreement** | Birden fazla kodlayıcının aynı metindeki uyum düzeyini (Kappa vb.) hesaplar | Kod kitabı tutarlılığı gerektiren ekip projelerinde güvenirlik belgesi |

## 2. Alanyazındaki İki Temel Yöntem ve MAXQDA Uygulaması

Nitel araştırmalarda tematik çözümleme yürütürken en sık başvurulan iki metodolojik çerçeve **Braun ve Clarke'ın (2006) 6 aşamalı yaklaşımı** ile **Attride-Stirling'in (2001) tematik ağ yöntemidir**.

## 2.1 Braun ve Clarke (2006) 6 Aşamalı Tematik Analiz Süreci (Somut Örneklerle)

Psikoloji, eğitim, sağlık ve sosyal bilimlerde en çok atıf alan bu tematik analiz çerçevesi, yinelemeli ve refleksif bir çözümleme mantığına dayanır ([Braun & Clarke, 2006](https://doi.org/10.1191/1478088706qp063oa); [Braun & Clarke, 2021](https://doi.org/10.1080/14780887.2020.1769238)). Aşağıda her bir aşama, *"uzaktan çalışan öğretmenlerin iş-yaşam dengesi deneyimleri"* üzerine yürütülen 15 kişilik örnek bir görüşme çalışması üzerinden MAXQDA karşılığıyla açıklanmıştır:

### Adım 1: Veriye Aşinalık Kazanma (*Familiarizing Yourself with Your Data*)

Bu aşamada hemen kodlamaya geçilmez; ses kayıtları deşifre edilir, tüm dökümler baştan sona en az iki kez dikkatlice okunur ve ilk analitik izlenimler not alınır. Amaç, verinin bütünündeki tonu, tekrar eden gerilimleri ve bağlamı kavramaktır.

* **Somut Örnek:** 15 öğretmenin görüşme dökümü MAXQDA'nın **Document System** alanına aktarılır. Araştırmacı, dökümleri okurken katılımcıların çoğunun akşam saatlerinde gelen veli mesajlarından yakındığını fark eder ve bunu bir **Document Memo** içine *"mesai sonrası erişilebilirlik baskısı — birçok katılımcıda yineleniyor"* şeklinde kaydeder; yoğun paragrafları **Paraphrase** aracıyla özetler.

### Adım 2: İlk Kodların Üretilmesi (*Generating Initial Codes*)

Veri setindeki araştırma sorusuyla ilişkili en küçük anlamlı ifadeler sistematik biçimde kısa etiketlere (kodlara) dönüştürülür. Kodlar henüz tema değildir; veriyi yapılandıran ham tuğlalardır ve her kodun tanımı **Code Memo** içinde belgelenir.

* **Somut Örnek:** Katılımcı K4'ün *"Saat 22.00'de WhatsApp'tan ödev soran veliye cevap vermeyince suçluluk hissediyorum"* ifadesi MAXQDA **Code System** altında `mesai_sonrasi_mesaj_baskisi` ve `duygusal_sucluluk` kodlarıyla işaretlenir. Benzer şekilde ev içi gürültüden söz eden bölümler `fiziksel_calisma_alani_eksikligi` olarak kodlanır.

### Adım 3: Aday Temaların Belirlenmesi (*Searching for Themes*)

Üretilen onlarca ilk kod bir arada incelenir; ortak bir anlam ekseni etrafında toplanabilen kodlar üst aday temalar ve alt temalar altında kümelenir. Bu aşamada henüz hiçbir kod silinmez; kararsız kalınan kodlar geçici bir *"diğer / incelenecek"* grubunda tutulur.

* **Somut Örnek:** `mesai_sonrasi_mesaj_baskisi`, `hafta_sonu_ders_hazirligi` ve `ekran_yorgunlugu` kodları **MAXMaps** üzerinde birleştirilerek **"Sınırların Bulanıklaşması"** aday teması altında toplanır. `fiziksel_calisma_alani_eksikligi` ve `internet_kesintisi` ise **"Ev İçi Altyapı Engelleri"** aday teması olarak gruplanır.

### Adım 4: Temaların Gözden Geçirilmesi (*Reviewing Themes*)

Aday temalar iki düzeyde test edilir: (1) Her temanın altındaki tüm alıntılar gerçekten tutarlı bir örüntü oluşturuyor mu? (2) Temalar bütün olarak tüm veri setini doğru temsil ediyor mu? Aşırı örtüşen temalar birleştirilir, zayıf kanıtlı olanlar elenir veya alt tema yapılır.

* **Somut Örnek:** Araştırmacı MAXQDA'daki **Code Relations Browser** ile inceleme yaptığında, *"Ekran Yorgunluğu"* aday temasının yalnızca 2 katılımcıda geçtiğini ve aslında *"Sınırların Bulanıklaşması"* ile neredeyse birebir örtüştüğünü görür. Bu nedenle iki ayrı tema yerine **"Sınırların Bulanıklaşması"** ana teması altında *"Dijital Tükenmişlik"* alt temasına dönüştürülür.

### Adım 5: Temaların Tanımlanması ve Adlandırılması (*Defining and Naming Themes*)

Her temanın "özü" birkaç net cümleyle tanımlanır; temanın neyi kapsadığı, neyi kapsamadığı ve araştırma sorusunun hangi boyutunu yanıtladığı yazılır. Kısa, çarpıcı ve katılımcı deneyimini yansıtan nihai başlıklar belirlenir.

* **Somut Örnek:** *"Sınırların Bulanıklaşması"* başlığı daha analitik hâle getirilerek **"Sürekli Çevrim İçi Olma Baskısı: Ev ile Okulun İç İçe Geçmesi"** olarak adlandırılır; **Summary Grid** tablosundan bu temayı en güçlü yansıtan 3 farklı katılımcı alıntısı (`K2`, `K4`, `K11`) seçilir.

### Adım 6: Raporun Üretilmesi (*Producing the Report*)

Son aşamada tematik analiz bulguları yalnızca alıntı listesi olarak sunulmaz; temalar, doğrudan katılımcı ifadeleri, MAXQDA görselleri ve alanyazın tartışması tek bir analitik anlatı içinde örülür.

* **Somut Örnek:** Bulgular bölümünde **"Sürekli Çevrim İçi Olma Baskısı"** teması önce kuramsal çerçeveyle tanıtılır, ardından *Code Matrix Browser* tablosuyla temanın devlet ve özel okul öğretmenlerindeki dağılımı gösterilir ve `K4`'ün doğrudan alıntısı üzerinden iş-yaşam dengesi alanyazınıyla ilişkilendirilir.

![MAXQDA ile tematik analiz için Braun ve Clarke 2006 altı adımlı süreç akış şeması](./image-1.webp)

## 2.2 Attride-Stirling (2001) Tematik Ağ (Thematic Network) Yöntemi (Somut Örneklerle)

[Attride-Stirling (2001)](https://doi.org/10.1177/146879410100100307), metinsel veriyi üç hiyerarşik katmanda (**Temel Temalar → Örgütleyici Temalar → Ana Tema**) şematik bir ağa dönüştüren sistematik bir 6 adımlı tematik analiz yöntemi önerir. Aşağıda bu 6 adım, *"yüksek lisans öğrencilerinin tez yazım sürecinde yaşadığı zorluklar"* konulu örnek bir çalışma üzerinden somutlaştırılmıştır:

### Adım 1: Metni Kodlama (*Coding the Material*)

Önce araştırma sorularına veya kuramsal çerçeveye göre net bir **kodlama çerçevesi (*coding framework*)** oluşturulur; ardından tüm dökümler bu çerçeveye göre anlamlı metin parçalarına bölünerek MAXQDA'da kodlanır.

* **Somut Örnek:** 18 yüksek lisans öğrencisinin dökümlerinde *"Danışmanımla ayda bir kez bile 15 dakika görüşemiyorum"* cümlesi `danisman_erisim_sorunu`, *"SPSS çıktılarını yorumlarken nereden başlayacağımı bilemedim"* cümlesi ise `analiz_bilgi_eksikligi` olarak kodlanır.

### Adım 2: Temaları Belirleme (*Identifying Themes*)

Kodlanmış tüm metin kesitleri yeniden okunur; her kod grubunun altındaki ortak ve belirgin ifadeler süzülerek birbirinden yeterince ayrışan ama veriyi özetleyecek kadar kapsayıcı **temel tema adayları** çıkarılır.

* **Somut Örnek:** `danisman_erisim_sorunu` ve `gec_donus_alma` kodlarındaki 24 alıntı incelenerek *"Danışman geri bildiriminin gecikmesi süreci tıkıyor"* şeklinde somut bir tema ifadesine dönüştürülür.

### Adım 3: Tematik Ağı Oluşturma (*Constructing the Networks*)

Çıkarılan temalar üç hiyerarşik düzeye yerleştirilerek **MAXMaps** üzerinde görsel ağ çizilir:

- **Temel Temalar (*Basic Themes*):** Ham kodlardan türetilen en alt düzeydeki somut anlam birimleridir (*Örnek:* *"Danışmana erişim güçlüğü"*, *"Yazım kılavuzu karmaşası"*, *"İstatistiksel analiz kaygısı"*).
- **Örgütleyici Temalar (*Organizing Themes*):** Benzer temel temaları ortak bir orta düzey başlıkta toplayan kümelerdir (*Örnek:* İlk iki temel tema **"Kurumsal ve Danışmanlık Engelleri"**, üçüncüsü ise **"Yöntemsel Yeterlik İhtiyacı"** örgütleyici teması altında birleştirilir).
- **Ana Tema (*Global Theme*):** Tüm örgütleyici temaları araştırma sorusunun merkezinde birleştiren üst kavramsal iddiadır (*Örnek:* **"Tez Sürecinde Akademik Tükenmişliği Tetikleyen Yapısal Dinamikler"**).

### Adım 4: Tematik Ağı Betimleme ve Keşfetme (*Describing and Exploring Thematic Networks*)

Çizilen ağ rehber olarak kullanılarak ham metne geri dönülür; her örgütleyici tema ve bağlı temel temalar, doğrudan katılımcı alıntılarıyla desteklenerek okura ayrıntılı biçimde betimlenir.

* **Somut Örnek:** Araştırmacı, **"Kurumsal ve Danışmanlık Engelleri"** kümesini anlatırken yalnızca başlıkları saymaz; `K7` ve `K14`'ün danışman geri bildirim süresine dair alıntılarını MAXQDA **Retrieved Segments** ekranından çekip ağdaki bağlantıları kanıtlar.

### Adım 5: Tematik Ağı Özetleme (*Summarizing the Thematic Network*)

Her ağın sonunda ortaya çıkan temel örüntüler kısa, net ve bütünlüklü bir özet paragrafına indirgenir; böylece okur karmaşık alt detaylar içinde ana mesajı kaybetmez.

* **Somut Örnek:** Ağın özeti tek paragrafta *"Tez sürecindeki gecikmeler yalnızca bireysel motivasyon eksikliğinden değil; düzensiz danışman geri bildirimi, belirsiz enstitü yazım kuralları ve yöntem eğitimi açığının birleşiminden kaynaklanmaktadır"* biçiminde sunulur.

### Adım 6: Örüntüleri Yorumlama (*Interpreting Patterns*)

Son adımda tematik analiz ağlarından elde edilen özetler, araştırmanın başlangıç soruları ve mevcut alanyazındaki kuramsal tartışmalarla birleştirilerek üst düzey bilimsel çıkarımlar ve öneriler geliştirilir.

* **Somut Örnek:** Elde edilen **"Akademik Tükenmişliği Tetikleyen Yapısal Dinamikler"** ana teması, lisansüstü eğitimde danışmanlık kalitesi ve araştırma yöntemleri desteği üzerine uluslararası literatürle karşılaştırılarak üniversite enstitülerine yönelik somut yapılandırma önerilerine dönüştürülür.

![MAXQDA ile tematik analiz kapsamında Attride-Stirling 2001 tematik ağ hiyerarşisi diyagramı](./image-2.webp)

### 2.3 Braun & Clarke vs. Attride-Stirling Karşılaştırması

| Ölçüt | Braun & Clarke (2006 / 2021) | Attride-Stirling (2001) |
| :--- | :--- | :--- |
| **Yapısal mantık** | 6 aşamalı, esnek ve yinelemeli (refleksif) analiz süreci | 3 katmanlı hiyerarşik ağ (*Basic → Organizing → Global*) |
| **Odak noktası** | Araştırmacının yorumlayıcı anlatısı ve anlam örüntüleri | Temalar arası yapısal ilişkilerin şematik haritalanması |
| **MAXQDA'da öne çıkan araç** | *Code System*, *Memos*, *Summary Grid*, *Code Matrix* | *MAXMaps* hiyerarşik ağ diyagramı ve *Code Relations* |
| **En uygun kullanım** | Derinlemesine deneyim, algı ve süreç çalışmaları | Çok katmanlı bulguları görsel ağ şemasıyla özetleyen çalışmalar |

## 3. Danışmanlık Kapsamı ve Kalite Standartları

Tez ve makale çalışmalarında yöntemsel şeffaflık, yazılımı kullanmak kadar kritiktir. Kutup Akademi'nin sunduğu uygulamalı MAXQDA danışmanlığı şu adımları kapsar:

- Araştırma sorusuna en uygun çözümleme çerçevesinin (Braun & Clarke, Attride-Stirling veya içerik analizi) gerekçeli seçimi
- MAXQDA proje mimarisinin, belge gruplarının, değişken tablolarının (*Document Variables*) ve kod kitabının kurulması
- Kodlama kararlarının denetim iziyle belgelenmesi ve yüksek çözünürlüklü *MAXMaps* / *Code Matrix* görsellerinin hazırlanması
- Bulguların COREQ / SRQR ilkelerine ve APA 7 standartlarına uyumlu biçimde raporlanması (literatür haritalama tarafında nicel ağlara ihtiyaç duyarsanız [VOSviewer ile bibliyometrik analiz](/vosviewer-ile-bibliyometrik-analiz-yaptirma) sayfamıza, genel tez planlaması için [akademik danışmanlık](/akademik-danismanlik) sayfamıza göz atabilirsiniz)

## 4. Sık Sorulan Sorular (SSS)

### MAXQDA ile tematik analiz nasıl yapılır?

Temizlenmiş ve anonimleştirilmiş dökümler MAXQDA'ya aktarılır, *Code System* içinde kodlama ve kod kitabı oluşturulur, ardından kodlar aday temalar altında gruplanarak *Code Matrix Browser* ve *MAXMaps* ile görselleştirilip katılımcı alıntılarıyla raporlanır.

### MAXQDA projesi için kaç görüşme veya belge gerekir?

Nitel çalışmalarda tek bir sabit katılımcı sayısı yoktur; örneklem büyüklüğü araştırma sorusunun genişliğine, veri zenginliğine ve tematik doygunluğa (*saturation*) göre belirlenir. Çoğu tezde 10–25 derinlemesine görüşme yaygın olmakla birlikte, dar odaklı olgubilim çalışmalarında daha az, çok gruplu karşılaştırmalarda daha fazla katılımcı yer alabilir.

### Refleksif tematik analizde kodlayıcılar arası uyum (Kappa) zorunlu mudur?

Hayır. [Braun ve Clarke (2021)](https://doi.org/10.1080/14780887.2020.1769238), refleksif yaklaşımda araştırmacı öznelliğinin bir kaynak olduğunu vurgular ve Kappa katsayısını zorunlu tutmaz. Ancak yapılandırılmış kod kitabı (*codebook*) kullanan veya dergi hakemlerinin kodlayıcı uyumu talep ettiği çalışmalarda MAXQDA'nın *Intercoder Agreement* aracıyla uyum raporu üretilebilir.

### MAXQDA ile hangi diğer nitel analiz yöntemleri uygulanabilir?

Tematik çözümlemenin yanı sıra nitel içerik analizi, gömülü kuram (*grounded theory*), fenomenolojik analiz, söylem analizi, anlatı analizi ve nicel değişkenlerle bütünleştirilen karma yöntem (*mixed methods*) tasarımları MAXQDA üzerinde yürütülebilir.

### MAXQDA çıktıları tez ve makale hakem sürecinde nasıl savunulur?

Sadece kod listesi veya kelime bulutu koymak yetersizdir. Hakemler; kod kitabındaki tanımları, koddan temaya geçiş gerekçesini, araştırmacı notlarını (denetim izi), temaları destekleyen doğrudan alıntıları ve aykırı örneklerin nasıl ele alındığını görmek ister.

## 5. MAXQDA ile Tematik Analiz Desteği ve Sonuç

Nitel veride rastgele etiketleme yapmak, kod kitabı tutmamak veya yalnızca kelime bulutu paylaşarak tema oluşturduğunu varsaymak, tez jürilerinde ve hakemli dergilerde en sık düzeltme istenen zayıflıklardır. Kutup Akademi'de tamamı doktora derecesine sahip nitel araştırma ve veri analizi uzmanlarımızla MAXQDA proje kurulumundan kod kitabı tasarımına, *MAXMaps* ve *Code Matrix* görsellerinden şeffaf, savunulabilir yöntem-bulgular raporlamasına kadar tüm süreci hızlı, titiz ve pürüzsüz biçimde yürütüyoruz.

Veri setiniz, döküm sayınız ve teslim tarihiniz hazırsa 24 saat içinde size özel teklif almak için hemen [ücretsiz fiyat teklifi alın](/fiyat-talebi). Dökümlerinizin MAXQDA'ya uygunluğu, kodlama stratejisi veya çalışma takvimi hakkında hızlı bilgi almak isterseniz [WhatsApp hattımızdan](https://wa.me/905078334417) uzman ekibimize doğrudan yazabilirsiniz.

## Kaynakça

- Attride-Stirling, J. (2001). Thematic networks: An analytic tool for qualitative research. *Qualitative Research*, 1(3), 385–405. https://doi.org/10.1177/146879410100100307
- Braun, V., & Clarke, V. (2006). Using thematic analysis in psychology. *Qualitative Research in Psychology*, 3(2), 77–101. https://doi.org/10.1191/1478088706qp063oa
- Braun, V., & Clarke, V. (2021). One size fits all? What counts as quality practice in (reflexive) thematic analysis? *Qualitative Research in Psychology*, 18(3), 328–352. https://doi.org/10.1080/14780887.2020.1769238
- Kuckartz, U., & Rädiker, S. (2019). *Analyzing qualitative data with MAXQDA: Text, audio, and video*. Springer. https://doi.org/10.1007/978-3-030-15671-8

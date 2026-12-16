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

### 2.1 Braun ve Clarke (2006) 6 Aşamalı Tematik Analiz Süreci

Psikoloji, eğitim, sağlık ve sosyal bilimlerde en çok atıf alan bu çerçeve, MAXQDA'da şu altı sistematik adımda uygulanır ([Braun & Clarke, 2006](https://doi.org/10.1191/1478088706qp063oa); [Braun & Clarke, 2021](https://doi.org/10.1080/14780887.2020.1769238)):

1. **Veriye aşinalık kazanma:** Dökümleri bütüncül olarak okuyun; ilk izlenimleri *Document Memos* ve *Paraphrase* aracıyla kaydedin.
2. **İlk kodların üretilmesi:** Anlamlı metin kesitlerini *Code System* altında etiketleyin; her kodun sınırını tanımlayan bir kod kitabı oluşturun.
3. **Aday temaların belirlenmesi:** İlişkili kodları üst kümelerde toplayın; *MAXMaps* ve *Code Matrix Browser* ile ilk örüntüleri gözden geçirin.
4. **Temaların gözden geçirilmesi:** Önce alıntı düzeyinde iç tutarlılığı, ardından tüm veri seti düzeyinde kapsayıcılığı kontrol edin; *Code Relations Browser* ile aşırı örtüşen temaları sadeleştirin.
5. **Temaların tanımlanması ve adlandırılması:** Her temanın çekirdek anlamını, alt boyutlarını ve sınırlarını yazıp 2–3 güçlü katılımcı alıntısı seçin.
6. **Raporun üretilmesi:** Bulguları yalnızca alıntı listesi olarak değil, araştırma soruları ve alanyazınla bütünleşen analitik bir anlatı ve görsel haritalarla sunun.

![MAXQDA ile tematik analiz için Braun ve Clarke 2006 altı adımlı süreç akış şeması](./image-1.webp)

### 2.2 Attride-Stirling (2001) Tematik Ağ (Thematic Network) Yöntemi

[Attride-Stirling (2001)](https://doi.org/10.1177/146879410100100307), metinsel veriyi üç hiyerarşik katmanda şematik bir ağa dönüştürür:

- **Temel temalar (*Basic Themes*):** Ham kodlardan türetilen en alt düzeydeki somut anlam birimleridir (ör. *"zaman baskısı"*, *"geri bildirim eksikliği"*).
- **Örgütleyici temalar (*Organizing Themes*):** Benzer temel temaları ortak bir orta düzey başlık altında toplayan kümelerdir (ör. *"kurumsal engeller"*).
- **Ana temalar (*Global Themes*):** Örgütleyici temaları araştırma sorusunun merkezinde birleştiren üst kavramsal yapılardır (ör. *"akademik tükenmişliğin belirleyicileri"*).

MAXQDA'daki **MAXMaps** aracında merkeze ana tema, etrafına örgütleyici temalar ve dış halkaya temel temalar yerleştirilerek okunaklı ağ diyagramları üretilir.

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

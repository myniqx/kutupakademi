<img src="https://frontend-cdn.perplexity.ai/_agi_assets/marketing/hub/brand/logos/2026-10-21/perplexity-horizontal-lockup-offblack.png" style="height:48px;margin-right:32px"/>

# 

Bu haftanın dizin kontrolü bitti. Türkçe ticari sayfaların hepsi Google dizininde; sorunlar Türkçe blogda, İngilizce sayfalarda ve birkaç site içi linkte. Bu ilk haftalık kontrol olduğu için tüm URL'ler karşılaştırma bazı olarak kaydedildi; yeni, kaybolan ve değişen URL'ler 7 Aralık'tan itibaren raporlanacak. Hiçbir yerde değişiklik yapmadım, dizine ekleme de istemedim.

## Kapsam

| Ölçüt | Sayı |
| :-- | :-- |
| Bulunan farklı URL | 400 (www: 157, www'siz: 243) |
| Google'da durumu kontrol edilen | 399 |
| Hata | 0 |
| Kontrol edilemeyen | 1 (`http://kutupakademi.com/`; bu adres için Search Console'da kayıt yok) |
| Dizinde / dizin dışında | 45 / 354 |
| Dizinde olması gereken sayfa | 106; bunların 37'si dizinde (Türkçe 29/53, İngilizce 8/53) |

Search Console'un günlük kontrol sınırına takılmadım; eksik kalan tek URL yukarıdaki.

## Öncelikli bulgular

1. **Türkçe ticari sayfalar sağlam:** Ana sayfa, 14 hizmet sayfası, fiyat talebi ve iletişim dizinde. Google'ın seçtiği ana adres (canonical) sizin belirttiğinizle aynı.
2. **İki SPSS sayfası birbiriyle çakışmaya devam ediyor:** `/spss-analizi-yaptirma` sayfası Google'a ana adres olarak blog yazısını gösteriyor. Google tersini seçmiş: sayfayı dizine almış, blog yazısını kopya saymış. Menüdeki iki SPSS linki de ana adresi başka sayfa olan URL'lere gidiyor.
3. **İngilizce sayfaların çoğu dizin dışında:** `/en` ana sayfa ve `/en/fiyat-talebi` "Tarandı, dizinde değil" durumunda. 14 İngilizce hizmet sayfasından sadece 2'si dizinde. 7 İngilizce sayfada Google ana adres olarak hâlâ eski www'siz adresi kullanıyor; bu sayfaların çoğu Temmuz-Ağustos'tan beri yeniden taranmamış. www'siz adres www'ye hâlâ geçici (307) yönlendirmeyle gidiyor.
4. **Site içi kırık linkler:** Şu 3 adres doğrudan 404 veriyor: `/contact`, `/en/spss-consulting-service` ve `/en/blog/instagram.com/kutupakademi`. Instagram linki göreli yazıldığı için blog adresinin altına ekleniyor. 4 link de yönlendirildikten sonra 404'e düşüyor. Ayrıca blog yazılarında eski www'siz adreslere giden 18 link yönlendirmeyle açılıyor.
5. **Blog:** 32 Türkçe yazının 8'i dizinde.
    - 16 yazı "Tarandı, dizinde değil"; bunların 12'si en son Ağustos'ta taranmış.
    - 4 yazıyı Google hiç bilmiyor; bu yazılar sitemap'te var ve 8-11 sayfadan link alıyor.
6. **Eski adresler:** 150 eski URL 404'e düşüyor. Son 28 günde hiç gösterim almadılar, ama son 16 ayda toplam 441 tık getirmişlerdi (en çok `yapay-zeka-ile-odev-yaptirma`).
7. **Sitemap temiz:** 102 adresin (51 Türkçe, 51 İngilizce) hepsi açılıyor, Google'a kendini ana adres olarak gösteriyor ve dizin engeli içermiyor. Search Console'da 404 veren eski WordPress sitemap kayıtları duruyor; silme kararı sizde.

Bağlam için (müşteri talebi sayısı değildir): www adresinde son 28 günde 35 tık ve 6.832 gösterim var; önceki 28 günde 42 tık ve 5.073 gösterimdi.

## Kimin ne yapması gerekiyor

- **Geliştirici arkadaşınız:** Vercel'de www'siz adresten www'ye yönlendirmeyi kalıcı (308 veya 301) yapması gerekiyor.
- **Kod düzeltmeleri:** SPSS sayfalarını tek adrese yönlendirmek, eski adres yönlendirmeleri ve kırık linkler için 27 Kasım raporundaki GitHub PR planı geçerli. Bu kontrol sadece tespit yaptı.


## Otomasyonda yaptığım değişiklik

Talimata bu haftanın kayıtlarının nerede durduğunu ekledim: `kutupakademi-dizin-kontrol/son-basarili-envanter.json`. Her çalışma tarihli bir klasöre kayıt açıp bu dosyayı güncelleyecek. Böylece gelecek haftaki kontrol bu haftayla karşılaştırma yapabilecek.

Ekte iki dosya var: "Kutup Akademi Haftalık Dizin Kontrolü" raporu (tüm 400 URL'nin listesi dahil) ve "Kutup Akademi Dizin Envanteri" tablosu (CSV). Bir sonraki kontrol 7 Aralık 2026, saat 10:00'da (Türkiye saati).

---

# Choose approval scope: Always allow in thread

get_project

---

# Choose approval scope: Always allow in thread

Ubersuggest'te yarım kalmış bir anahtar kelime ekleme yok, bu yüzden tekrar ekleme yapmadım. Kutup Akademi projesinde 27 Kasım'da eklenen 84 odak anahtar kelimenin hepsi duruyor; bunu proje kaydından az önce kontrol ettim. Verdiğiniz izin bu konuşma boyunca geçerli; sonradan yeni kelime eklemek gerekirse ayrıca onay istemem gerekmeyecek.

Yeni eklenen 59 kelimenin ilk sıralama ölçümü 4 Aralık'ta gelecek.

---

# Choose approval scope: Always allow in thread

Bu izinle tamamlanacak bir iş kalmamış, bu yüzden PageSpeed testini tekrar çalıştırmadım. Test 27 Kasım'da yapıldı ve sonuçları "Kutup Akademi SEO ve GEO Denetim Raporu"nda kullanıldı.

Testin öne çıkan bulgusu: www'siz adresten www'ye yapılan geçici (307) yönlendirme mobilde yaklaşık 1,5 saniye, masaüstünde 402 milisaniye kaybettiriyor. Çözüm, geliştirici arkadaşınızın Vercel'de bu yönlendirmeyi kalıcı (308 veya 301) yapması.

İzin bu konuşma boyunca geçerli; düzeltmeden sonra hızı yeniden ölçmek isterseniz testi tekrar onay istemeden çalıştırabilirim.

---

# Choose approval scope: Always allow in thread

Bu onay daha önce gelen anahtar kelime ekleme izniyle aynı, bu yüzden bir şey yapmadım. Kutup Akademi projesindeki 84 odak anahtar kelimenin hepsinin yerinde olduğunu bu konuşmada zaten kontrol etmiştim; eksik kelime yok. Yeni eklenen 59 kelimenin ilk sıralama ölçümü 4 Aralık'ta gelecek.

---

# Choose approval scope: Always allow in thread

Bu aynı onay tekrar gelmiş. Yarım kalmış bir ekleme olmadığı için bir şey yapmadım; Kutup Akademi projesindeki 84 anahtar kelimenin hepsi yerinde.

Bu onay mesajı tekrar gelirse göz ardı edebilirsiniz. Yeni kelime eklemek isterseniz listeyi yazmanız yeterli; izniniz bu konuşma boyunca geçerli.

---

# Choose approval scope: Always allow in thread

SERP analizinde tamamlanacak bir iş kalmamış, bu yüzden tekrar çalıştırmadım. 57 anahtar kelimenin arama sonucu analizi 27 Kasım'da yapıldı ve "Kutup Akademi SEO ve GEO Denetim Raporu"nda kullanıldı; "spss ödevi yaptırma", "spss veri analizi" ve "spss danışmanlık" da bu kelimeler arasında.

İzniniz bu konuşma boyunca geçerli. Sıralamaları yeniden karşılaştırmak isterseniz 4 Aralık'taki ilk sıralama ölçümünden sonra yeni bir analiz yapabilirim.

---

# Şimdi bu denetim raporundan sonra sen hangi hataları giderebilirsin? Bunları nasıl yapabilrsin? Ekstra ihtiyacın olan bir yetki var mı, varsa nasıl verebilrim sana?

Rapordaki hataların çoğunu kod tarafında ben düzeltebilirim; GitHub ve Search Console için ek yetkiye gerek yok. Yalnızca Search Console arayüzünden yapılması gereken birkaç iş için Comet tarayıcınızı kullanmam gerekebilir. Sizin onayınız olmadan hiçbir şeyi değiştirmeyeceğim.

## Ek yetki olmadan yapabileceklerim

GitHub'daki site deposuna değişiklikleri yazıp PR açabiliyorum. PR'ı siz onaylamadan birleştirmem; birleşince site Vercel'de otomatik yayına girer. Vercel ayarlarına dokunmam.

**Paket 1: Teknik düzeltmeler (tek PR)**

1. **SPSS çakışması:** `/spss-analizi-yaptirma` ve `/spss-analiz-ucretleri` sayfalarını blogdaki karşılıklarına kalıcı olarak yönlendiririm. Bu sayfalar zaten Google'a ana adres olarak blogu gösteriyor, yani yönlendirme bununla uyumlu. Menüdeki linkleri de doğrudan yeni adreslere çeviririm.
2. **Eski WordPress adresleri:** Geçmişte tık almış ama şu an 404 veren yaklaşık 26 adresi en yakın güncel sayfaya yönlendiririm. Örnek: `yapay-zeka-ile-odev-yaptirma` 16 ayda 291 tık almış. Hangi eski adresin nereye gideceğini önce size listeyle gösteririm.
3. **Kırık site içi linkler:** Blog yazıları veritabanında duruyor. Yazıları tek tek düzenlemek yerine, sayfa gösterilirken linkleri otomatik düzelten küçük bir kod eklerim. Bu kod şunları düzeltir:
    - Bozuk Instagram linki,
    - `/contact` ve `/en/spss-consulting-service`,
    - 18 eski www'siz WordPress linki,
    - sonu "/" ile biten 8 link,
    - yönlendirmeden sonra 404'e düşen 4 link.
4. **Alt menüdeki `/dashboard` linki:** 63 sayfada görünüyor ama ziyaretçiye açık bir sayfa değil; kaldırırım.
5. **İngilizce sayfalar:** Dilin otomatik algılanmasını kapatırım ve menü linklerinin sayfanın HTML'inde doğrudan görünmesini sağlarım. Böylece Google İngilizce sayfaları daha kolay bulur.

**Paket 2: Müşteri talebi ölçümü**
Fiyat talebi formu gönderildiğinde ve WhatsApp ya da telefon linkine tıklandığında Google Analytics'e kayıt düşen kodu eklerim. Şu an bu kayıt olmadığı için SEO'nun kaç talep getirdiği ölçülemiyor.

**Paket 3: İçerik (önce plan, sonra onay)**
Google'ın taradığı ama dizine almadığı 16 Türkçe blog yazısı ile Google'ın hiç bilmediği 4 yazı için güçlendirme taslakları hazırlarım. Her yazıyı ayrı ayrı onayınıza sunarım.

**Yayından sonra:** Sitemap'i Google'a yeniden gönderirim ve önemli sayfaların durumunu kontrol ederim. Haftalık kontrol de değişiklikleri raporlamaya devam eder.

## Benim yapamadıklarım

- **Kalıcı www yönlendirmesi:** Bu ayar Vercel'de olduğu için geliştirici arkadaşınızın yapması gerekiyor. Adımlar: Vercel → proje → Settings → Domains → `kutupakademi.com` → Edit → Redirect to `www.kutupakademi.com` → 308 Permanent → Save. Vercel bu durum kodu seçimine [artık izin veriyor](https://vercel.com/changelog/domains-can-now-be-redirected-with-a-custom-status-code).
- **"Dizine eklenmesini iste":** Normal sayfalar için bunu yapan bir API yok; Search Console ekranından yapılması gerekiyor.
- **Backlink kazanımı:** Başka sitelerde link almak site dışı bir iş. Hedef site listesini ve e-posta taslaklarını ben hazırlayabilirim, gönderimi siz yaparsınız.


## Ek yetki: Comet (isteğe bağlı)

Şu dört iş sadece Search Console ve Google Analytics ekranlarından yapılabiliyor:

1. En önemli yaklaşık 10 sayfa için dizine ekleme isteği (Google günlük sınır koyuyor).
2. 404 veren 5 eski WordPress sitemap kaydını silmek (bunu yalnızca siz "sil" derseniz yaparım).
3. Elle İşlemler ve Güvenlik Sorunları bölümlerinin kontrolü.
4. Yeni talep kaydını Google Analytics'te "temel etkinlik" olarak işaretlemek.

İzin vermek için şunu yapmanız yeterli: Comet'te `kutupakademiads@gmail.com` hesabıyla Search Console'a, yetkili hesapla da Google Analytics'e giriş yapın, sonra bana "Comet'ten yap" deyin. Yaptığım her adımı ekranda izleyebilirsiniz. Giriş veya iki adımlı doğrulama gerekirse durup sizi beklerim. İsterseniz bu dört işi size adım adım tarif ederim, kendiniz de yapabilirsiniz.

## Önerilen sıra

1. Paket 1'in PR'ını hazırlayıp eski adres listesini size gösteririm; onaylarsanız birleştiririm.
2. Aynı anda arkadaşınız Vercel'deki 308 ayarını yapar.
3. Değişiklikler yayına girince sitemap'i yeniden gönderirim ve Comet ile dizine ekleme isterim.
4. Sonra Paket 2'ye ve içerik planına geçeriz.

Paket 1 ile başlayayım mı?

<span style="display:none">[^8_1][^8_2][^8_3][^8_4]</span>

<div align="center">⁂</div>

[^8_1]: pplx://memory/bf633a67-5037-44f8-9b96-41b88699a9ac

[^8_2]: pplx://memory/0dd4830d-cc76-49f6-a5bb-3b43a056b0c5

[^8_3]: pplx://memory/b73bdbde-f8fa-4cbb-be70-7a4c883e0530

[^8_4]: pplx://memory/1fb28503-e247-49f5-bbda-9164790d7d9c


---

# Paket 1 için karşılaşabileceğin olası teknik/taktik sorunlar neler olabilir, bunları sitenin işleyişini, güncel çalışan kodları, sayfaları bozmadan vs. nasıl yapabilirsin, bir plan çıkaralım ve bu plana göre benim başla dememle başla lütfen.

Paket 1 için planı çıkardım; ayrıntıları ekteki "Kutup Akademi Paket 1 Uygulama Planı" dosyasında. Kodu ve canlı siteyi sadece okudum, hiçbir şeyi değiştirmedim.

## Plan

Paketi üç küçük PR'a bölüyorum. Böylece her birini ayrı test edebilir, sorun çıkarsa sadece onu geri alabilirim.

1. **PR A – Yönlendirmeler (en düşük risk):** Sadece yönlendirme ayarına 29 yeni kalıcı kural eklenir.
    - 4 kural SPSS sayfaları için.
    - 16 kural, eski WordPress adreslerini aynı adla yaşayan blog yazılarına yönlendirir. Örnek: `yapay-zeka-ile-odev-yaptirma`, 16 ayda 291 tık almış.
    - 4 kural yakın karşılığı olan eski adresler için.
    - 5 kural sitedeki kırık linklerin hedefleri için.
    - 105 eski etiket ve kategori sayfası 404 olarak kalır. Bunları ana sayfaya yönlendirmek Google'da zararlı sayılır.
2. **PR B – Linkler ve alt menü:**
    - Blog yazıları veritabanında duruyor; veritabanına dokunmuyorum. Linkler sayfa gösterilirken düzeltiliyor. Bu linklerin tek bir bileşenden geçtiğini canlı sitede doğruladım.
    - Alt menüdeki `Dashboard` linki kalkar.
    - Hizmet listeleri şu an tıklanmadan sayfanın HTML'inde hiç yer almıyor. Görünümü aynı bırakıp linklerin Google'a görünmesini sağlarım.
    - Üst menüye dokunulmaz.
3. **PR C – İsteğe bağlı:** Şu an tarayıcısı İngilizce olan ziyaretçi ana sayfayı açınca otomatik olarak `/en`'e gönderiliyor (canlıda doğruladım). Bu PR o yönlendirmeyi kapatır.

## Olası sorunlar ve önlemler

- **Yönlendirme döngüsü veya canlı bir sayfayı ezme:** Bir test betiği her kuralın tek adımda çalışan bir sayfaya gittiğini ve 102 sitemap adresinden hiçbirine dokunmadığını kontrol eder.
- **Derleme hatası:** Önce bilgisayarımda derleyip test ederim. Vercel kontrolü yeşil olmadan birleştirme onayı istemem. Derleme kırılırsa canlı site eski hâliyle çalışmaya devam eder.
- **Önizlemeye giremiyorum:** Vercel önizlemeleri giriş korumalı. Bunun yerine yerel test yaparım ve yayından 10 dakika sonra 400 URL'yi canlıda yeniden tararım. İsterseniz arkadaşınızdan bir önizleme paylaşım linki alabilirsiniz.
- **SPSS adresinde geçici dalgalanma:** Google'ın dizinde tuttuğu adres değişeceği için 2-6 hafta sıralama oynayabilir. Bu sayfa şu an 28 günde 315 gösterim alıyor.
- **www'siz adresten gelen fazladan adım:** Arkadaşınız Vercel'de yönlendirmeyi 308'e çevirene kadar bu ek adım kalır.
- **Geri alma:** Sorun çıkarsa hemen bir geri alma PR'ı hazırlarım; sizin onayınızla birleşir. Daha hızlı yol: arkadaşınız Vercel'de tek tıkla önceki sürüme döner (Instant Rollback).

Sıra şöyle: önce PR A gider ve canlıda doğrulanır, sonra PR B, en son PR C. Her birleştirme için PR numarasıyla ayrıca onayınızı alacağım.

## Başlamadan önce 5 karar

"Başla" derseniz önerilen seçeneklerle ilerlerim:

1. SPSS: kök adresler blog adreslerine yönlendirilsin.
2. Yakın karşılığı olan 4 eski adres de dahil edilsin.
3. Alt menüdeki `Dashboard` linki kaldırılsın. Panel `/dashboard` adresinden açılmaya devam eder.
4. Alt menüde olmayan 3 hizmet eklensin: SPSS Danışmanlık, Nitel Veri Analizi, Akademik Danışmanlık.
5. PR C hazırlansın ama ayrıca onayınızla birleştirilsin.

Değiştirmek istediğiniz bir karar varsa numarasını yazmanız yeterli; yoksa "başla" deyin.

<span style="display:none">[^9_1][^9_2][^9_3][^9_4]</span>

<div align="center">⁂</div>

[^9_1]: pplx://memory/bf633a67-5037-44f8-9b96-41b88699a9ac

[^9_2]: pplx://memory/0dd4830d-cc76-49f6-a5bb-3b43a056b0c5

[^9_3]: pplx://memory/b73bdbde-f8fa-4cbb-be70-7a4c883e0530

[^9_4]: pplx://memory/1fb28503-e247-49f5-bbda-9164790d7d9c


---

# SPSS adresinde geçici sıralama dalgalanması, Alt menüde olmayan 3 hizmet (SPSS Danışmanlık Hizmeti, Nitel Veri Analizi Yaptırma, Akademik Danışmanlık) ilgili kategoriye eklenir (karar 4),

Menüdeki SPSS linkleri blog adreslerine çevrilir ,SPSS yönü: kök adresler blog adreslerine yönlendirilsin olaylarını anlyamadım, şuanki durum ney ve böyle yaparsak nasıl görünecek ve ne olacak?

Search Console verisine bakınca SPSS önerimi değiştirdim: "SPSS Analizi Yaptırma" Google'da şu an iyi bir sırada, bu yüzden adresini değiştirmeyi artık önermiyorum.

## SPSS sayfalarında şu an ne var

Her iki SPSS sayfası sitede iki ayrı adreste açılıyor, içerik ve görünüm aynı:


| Sayfa | Menüdeki adres | Blogdaki adres |
| :-- | :-- | :-- |
| SPSS Analizi Yaptırma | `/spss-analizi-yaptirma` | `/blog/spss-analizi-yaptirma` |
| SPSS Analiz Ücretleri | `/spss-analiz-ucretleri` | `/blog/spss-analiz-ucretleri` |

Sayfa kodu Google'a "asıl adresim blogdaki" diyor. Google iki sayfada farklı davranıyor (Search Console, 1-29 Kasım):

- **SPSS Analizi Yaptırma:** Google bu söze uymamış ve menüdeki adresi seçmiş. Bu adres 322 gösterim aldı ve "spss analizi yaptırma" aramasında ortalama 7. sırada. Blogdaki adres hiç gösterilmiyor.
- **SPSS Analiz Ücretleri:** Google söze uymuş ve blogdaki adresi seçmiş (407 gösterim). Menüdeki adres sadece 50 gösterim aldı.

Kısacası aynı içerik iki adreste duruyor ve Google'a çelişkili sinyal gidiyor.

## "Sıralama dalgalanması" ne demek

Google'ın arama sonucunda gösterdiği adres değişirse, Google yeni adresi bir süre yeniden değerlendirir. Bu sürede sıra geçici olarak düşebilir ya da oynayabilir; genelde birkaç hafta sürer. İlk önerim SPSS Analizi Yaptırma'yı bloga taşımaktı. Bu da tam olarak 7. sıradaki adresin değişmesi demekti, yani gereksiz bir risk.

## Yeni öneri: Google'ın seçtiği adres kalsın

- **SPSS Analizi Yaptırma:** Ana adres `/spss-analizi-yaptirma` olarak kalır. Blogdaki adres otomatik olarak buraya yönlenir. Sayfa kodu da Google'a artık bu adresi gösterir. Menü linki değişmez ve ziyaretçi bir fark görmez. Google'ın gösterdiği adres değişmediği için dalgalanma beklemiyorum.
- **SPSS Analiz Ücretleri:** Ana adres `/blog/spss-analiz-ucretleri` olarak kalır. Menüdeki link doğrudan bu adrese çevrilir. Eski adresi açan biri otomatik olarak blog adresine gider. Google zaten blog adresini kullandığı için etkisi çok küçük olur.

İçerik, tasarım ve menü düzeni değişmiyor; sadece her sayfanın tek bir adresi oluyor.

## Alt menüye 3 hizmet eklenmesi

Sitenin en altındaki "Hizmetler" bölümünde 4 kategori ve 11 hizmet var. Üst menüdeki 3 hizmet burada yok. Bunları ilgili kategoriye eklerim:

- SPSS Danışmanlık Hizmeti → "Nicel Veri Analizi"
- Nitel Veri Analizi Yaptırma → "Nitel Veri Analizi"
- Akademik Danışmanlık → "Tez \& Danışmanlık"

Ziyaretçi bir kategoriyi açınca listede bir satır fazla görür, başka bir şey değişmez.

Bunu yapmamın nedeni şu: üst menüdeki açılır linkler, fareyle üzerine gelinmeden sayfanın HTML'inde yer almıyor, bu yüzden Google onları her sayfada göremiyor. Alt bölümdeki liste her sayfada HTML'de bulunacağı için 14 hizmetin linki Google'a her sayfadan görünür.

Ekteki "Kutup Akademi Paket 1 Uygulama Planı"nı bu yeni öneriye göre güncelledim. Bu hâliyle uygunsa "başla" deyin, PR A ile başlarım.

<span style="display:none">[^10_1][^10_2][^10_3][^10_4]</span>

<div align="center">⁂</div>

[^10_1]: pplx://memory/bf633a67-5037-44f8-9b96-41b88699a9ac

[^10_2]: pplx://memory/0dd4830d-cc76-49f6-a5bb-3b43a056b0c5

[^10_3]: pplx://memory/b73bdbde-f8fa-4cbb-be70-7a4c883e0530

[^10_4]: pplx://memory/1fb28503-e247-49f5-bbda-9164790d7d9c


---

# Tamam, şimdi ilk etapta Kutup Akademi Paket 1 Uygulama Planını devreye sokabilirsin, başlayabilirsn, sana tam yetki veriyorum...başarılar diliyorum

for i in $(seq 1 50); do s=$(gh pr checks 21 -R myniqx/kutupakademi 2>\&1); echo "\$s" | grep -q pending || break; sleep 6 … çalıştırıldı

<span style="display:none">[^11_1][^11_2][^11_3][^11_4]</span>

<div align="center">⁂</div>

[^11_1]: pplx://memory/bf633a67-5037-44f8-9b96-41b88699a9ac

[^11_2]: pplx://memory/0dd4830d-cc76-49f6-a5bb-3b43a056b0c5

[^11_3]: pplx://memory/b73bdbde-f8fa-4cbb-be70-7a4c883e0530

[^11_4]: pplx://memory/1fb28503-e247-49f5-bbda-9164790d7d9c


---

# PR \#21 (eski ve yinelenen URL'ler için 29 yeni 308 yönlendirmesi, SPSS ana adresleri, menü bağlantısı) yerel testlerden ve Vercel kontrolünden geçti. Main'e birleştirip canlıya almamı onaylıyor musun?: Evet, PR \#21'i birleştir

Ran for i in $(seq 1 40); do s=$(gh pr checks 23 -R myniqx/kutupakademi 2>\&1); echo "\$s" | grep -q pending || break; sleep 6 …

---

# PR \#22'de blog içi bağlantılar son adreslere bağlanıyor, Dashboard linki kaldırılıyor ve alt menüde 14 hizmet linki HTML'de yer alıyor. Yerel testler ve Vercel kontrolü geçti. Main'e birleştireyim mi?: Evet, PR \#22'yi birleştir

PR \#23 tarayıcı diline göre otomatik /en yönlendirmesini kapatıyor. İngilizce tarayıcıyla gelen ziyaretçi Türkçe sayfada kalır, dil değiştirici aynen çalışır. Testler ve Vercel kontrolü geçti. Ayrıca onaylıyor musun?: Evet, PR \#23'ü birleştir

Paket 1'in üç parçası da (PR \#21, \#22, \#23) canlıda ve test edildi. Senin commit etmen gereken bir şey yok, Vercel ayarlarına da dokunmadım.

## Yapılanlar

1. **PR \#21: yönlendirmeler** ([PR \#21](https://github.com/myniqx/kutupakademi/pull/21))
    - 29 yeni kalıcı yönlendirme eklendi. Canlıda 141 kontrolün hepsi geçti.
    - Envanterdeki eski 404 adreslerden 38'i artık gerçek sayfaya gidiyor.
    - "SPSS Analizi Yaptırma" kök adreste kaldı. Search Console da Google'ın bu adresi zaten ana adres seçtiğini gösteriyor, yani karar doğru.
    - Sitemap Search Console'a yeniden gönderildi (102 URL). Google'ın okuması bekleniyor.
2. **PR \#22: blog bağlantıları ve alt menü** ([PR \#22](https://github.com/myniqx/kutupakademi/pull/22))
    - 64 blog sayfasındaki 162 bağlantı artık doğrudan son sayfaya gidiyor; site içi hedeflerin hepsi 200 dönüyor.
    - Karşılığı olmayan `/high-school-assignment-help` bağlantısı artık düz metin.
    - Alt menüden Dashboard linki kalktı. Panele `/dashboard` adresinden girmeye devam edebilirsin.
    - Alt menüdeki 14 hizmet linki artık sayfa kodunda; 3 eksik hizmet de eklendi. Görünüm ve açılıp kapanma davranışı aynı kaldı.
3. **PR \#23: otomatik /en yönlendirmesi kapatıldı** ([PR \#23](https://github.com/myniqx/kutupakademi/pull/23))
    - İngilizce tarayıcıyla gelen ziyaretçi artık Türkçe sayfada kalıyor; bu, Türkçe reklamlardan gelenler için önemli.
    - Dil değiştirici normal çalışıyor.

## Bilmen gerekenler

- **Kalan 404'ler:** Envanterde kalan 404'lerin çoğu eski WordPress etiket ve kategori sayfaları. Bunları bilerek yönlendirmedim, çünkü ana sayfaya yönlendirmek Google'da "soft 404" sayılıyor.
- **Sonda `/` olan eski adresler:** Bunlar hedefe iki yönlendirmeyle ulaşıyor. Google bunu sorunsuz takip eder.
- **Arkadaşın için tek adım:** Vercel'de www'suz adresten www'ya geçişin 307'den 308'e çevrilmesi hâlâ bekliyor. Yol: Settings → Domains → kutupakademi.com → Edit → 308.
- **Sonuçların görünmesi:** Google'ın değişiklikleri işlemesi birkaç gün ile birkaç hafta sürebilir. 7 Aralık'taki haftalık dizin kontrolü ilk etkiyi ölçecek.

Sıradaki adım Paket 2 (GA4'te form ve WhatsApp gibi müşteri adayı olaylarının ölçülmesi). İstersen onun planını hazırlayayım.

---

# \<q>

> Arkadaşın için tek adım: Vercel'de www'suz adresten www'ya geçişin 307'den 308'e çevrilmesi hâlâ bekliyor. Yol: Settings → Domains → kutupakademi.com → Edit → 308.

\</q> Bu konuda yazılımcı arkadaşa ne demeliyim? Bir mesaj metni hazırlar mısın? Ayrıca şu aşamaya kadar ki yaptığın işleri de kısaaca özetleyen bir mesaj da hazırlar mısın?

Mesajlardan önce canlı durumu kontrol ettim: `https://kutupakademi.com/...` adresi hâlâ geçici 307 ile www'ya yönleniyor. İki mesajı kopyalayıp gönderebilirsin.

## Yazılımcı arkadaşa mesaj

```text
Selam, Vercel'de 2 dakikalık küçük bir ayar rica edeceğim.

Şu an kutupakademi.com (www'suz) adresi www.kutupakademi.com'a 307 ile, yani "geçici" yönlendirmeyle gidiyor. Google bunu kalıcı taşınma olarak görmüyor ve iki adresi ayrı tutabiliyor. Bu yüzden 308'e (kalıcı) çevrilmesi gerekiyor.

Adımlar:
1. Vercel → kutupakademi projesi → Settings → Domains
2. kutupakademi.com satırında (www'ya yönlenen) Edit'e tıkla
3. Redirect status code'u 308 Permanent Redirect yap → Save

Kod değişikliği ya da yeniden deploy gerekmiyor. Ana alan adı www.kutupakademi.com olarak kalmalı, sadece yönlendirme kodu değişecek.

Kontrol için: curl -I https://kutupakademi.com/iletisim komutunun çıktısında 308 görünmeli.

Vercel duyurusu: https://vercel.com/changelog/domains-can-now-be-redirected-with-a-custom-status-code

Teşekkürler.
```


## Yapılan işlerin özeti

```text
Kutup Akademi SEO çalışmalarında şu ana kadar yapılanların kısa özeti:

1. SEO ve GEO denetimi (27 Kasım): Teknik durum, sayfa hızı, anahtar kelime sıralamaları ve AI aramalarında görünürlük incelendi, sorunlar önceliklendirildi.

2. Haftalık dizin kontrolü (30 Kasım): 400 URL'lik envanter çıkarıldı ve Google'daki dizin durumu kaydedildi. Kontrol her pazartesi otomatik tekrarlanıyor.

3. Teknik düzeltmeler (2 Aralık, Paket 1): Üç PR main'e birleştirildi. Her biri Vercel derlemesinden geçti ve canlıda test edildi.
   - PR #21: Eski ve yinelenen adresler için 29 kalıcı (308) yönlendirme eklendi. Daha önce 404 veren 38 eski adres artık doğru sayfaya gidiyor. SPSS sayfaları Google'ın kullandığı tek adrese bağlandı.
   - PR #22: Blog içindeki eski ve kırık bağlantılar doğrudan doğru sayfalara bağlandı. Alt menüdeki Dashboard linki kaldırıldı ve 14 hizmet linki Google'ın görebileceği hâle getirildi.
   - PR #23: Tarayıcı diline göre otomatik /en yönlendirmesi kapatıldı. İngilizce tarayıcıyla gelen ziyaretçi artık Türkçe sayfada kalıyor.
   - Sitemap Search Console'a yeniden gönderildi.

Bekleyenler:
- Vercel'de www yönlendirmesinin 307'den 308'e çevrilmesi
- Paket 2: GA4'te form, WhatsApp ve telefon tıklamalarının ölçülmesi
- Paket 3: İçerik iyileştirmeleri
- 7 Aralık'taki haftalık kontrolde değişikliklerin ilk etkisinin ölçülmesi
```

Arkadaşın ayarı değiştirdiğinde haber ver; 308'in canlıda doğru çalıştığını kontrol ederim.

---

# \<q>

> Selam, Vercel'de 2 dakikalık küçük bir ayar rica edeceğim.
>
> Şu an kutupakademi.com (www'suz) adresi www.kutupakademi.com'a 307 ile, yani "geçici" yönlendirmeyle gidiyor. Google bunu kalıcı taşınma olarak görmüyor ve iki adresi ayrı tutabiliyor. Bu yüzden 308'e (kalıcı) çevrilmesi gerekiyor.
>
> Adımlar:
>
> 1. Vercel → kutupakademi projesi → Settings → Domains
> 1. kutupakademi.com satırında (www'ya yönlenen) Edit'e tıkla
> 1. Redirect status code'u 308 Permanent Redirect yap → Save
>
> Kod değişikliği ya da yeniden deploy gerekmiyor. Ana alan adı www.kutupakademi.com olarak kalmalı, sadece yönlendirme kodu değişecek.
>
> Kontrol için: curl -I https://kutupakademi.com/iletisim komutunun çıktısında 308 görünmeli.
>
> Vercel duyurusu: https://vercel.com/changelog/domains-can-now-be-redirected-with-a-custom-status-code
>
> Teşekkürler.

\</q> Arkadaşa gönderdim mesajı, o da bana cevaben bu ekran görüntüsünü paylaştı? Şimdi ne yapılması lazım?

Arkadaşın ayarı doğru yapmış, senin ya da onun yapması gereken başka bir şey kalmadı. Canlı sitede de kontrol ettim:

- **www'suz adresler:** `https://kutupakademi.com/...` adresleri artık 308 ile www'ya gidiyor. Ana sayfa, iletişim, SPSS sayfası ve utm parametreli adreslerin hepsi denendi.
- **Önceki yönlendirmeler:** Eski adreslerde zincir 308 → 308 → 200 oldu. Örneğin `/yapay-zeka-ile-odev-yaptirma` adresi `/blog/yapay-zeka-ile-odev-yaptirma` sayfasına gidiyor.
- **http adresleri:** `http://` ile başlayan adresler önce https'e, sonra www'ya gidiyor. Bu Vercel'in normal davranışı ve sorun değil.


## Şimdi ne olacak

1. Arkadaşına teşekkür etmen yeterli.
2. Google www'suz adreslerin kalıcı olarak taşındığını bir sonraki taramalarında anlayacak. Bu birkaç gün ile birkaç hafta sürebilir; senin bir şey yapman gerekmiyor.
3. 7 Aralık'taki haftalık dizin kontrolü bu değişikliğin ve Paket 1'in ilk etkisini ölçecek.

Paket 1 ile ilgili açık kalan tek konu, Search Console'daki 404 veren eski WordPress sitemap kayıtları. Bunları sen "sil" demeden silmiyorum. İstersen sıradaki adım olarak Paket 2'nin planını hazırlayayım: GA4'te form, WhatsApp ve telefon tıklamalarını ölçmek.

---

# 7 aralık dizin kontrolünde yönlendirme etkisini ölç ve Paket 2 için GA4 form, whatsapp ve telefon tıklama ölçüm planını hazırla

Haftalık otomasyona Paket 1 etki ölçümünü ekledim ve Paket 2 planını hazırladım. Sitede, GTM'de, GA4'te ve Ads'te hiçbir şeyi değiştirmedim; commit edilecek bir şey de yok.

## 7 Aralık ölçümü

Haftalık dizin kontrolü 7 Aralık Pazartesi 10:00'da çalışacak. Mevcut görev metni aynen duruyor; sonuna "Paket 1 etkisi" bölümü eklendi. Bu bölüm 7, 14, 21 ve 28 Aralık'ta çalışacak; 28 Aralık'tan sonra yalnızca bir gerileme olursa raporlayacak (bu süreyi ben seçtim).

Her çalışmada şunları ölçecek:

- **Canlı kontroller:** 49 yönlendirmenin hepsi tek 308 ile 200 dönen bir sayfaya gidiyor mu, sitemap'teki 102 URL ve blog bağlantıları sorunsuz mu, footer'da 14 hizmet bağlantısı var mı, İngilizce tarayıcı ayarı ve non-www adresi doğru çalışıyor mu. Bir gerileme olursa raporun en üstünde ACİL olarak yazacak.
- **Search Console durumu:** Eski adreslerin "yönlendirmeli sayfa" durumuna geçip geçmediğine ve yeni adreslerin dizinde kalıp kalmadığına bakacak. Özellikle SPSS sayfa çiftini izleyecek.
- **Tıklama ve gösterim:** 2 Kasım–1 Aralık ile 3 Aralık sonrası, günlük ortalamalarla karşılaştırılacak. Search Console verisi 2–3 gün geç geldiği için 7 Aralık sonucu yalnızca erken sinyal olacak.
- **Sitemap durumu:** Yalnızca okunacak; kayıt silinmeyecek, yeniden gönderilmeyecek.

Karşılaştırma için bugünkü durumu kaydettim; tüm canlı kontroller geçti. 10 kilit sayfanın Search Console durumunu da kaydettim.

## Paket 2'de bulunan sorunlar

Canlı testi Google'a giden istekleri engelleyerek yaptım, yani Ads'e ve GA4'e sahte kayıt gitmedi. İki kritik sorun çıktı:

1. Bir Ads dönüşümü her sayfa yüklemesinde tetikleniyor. Bu dönüşüm Ads'te "birincil" ayarlıysa, Ads'teki dönüşüm sayıları şişkin demektir.
2. Boş ve hatalı bir form bile iki ayrı Ads dönüşümü saydırdı.

Ayrıca GA4'te bugün form, WhatsApp ve telefon için ayrı bir olay yok; telefon tıklamaları hiç ölçülmüyor.

Plan kısaca şöyle:

- Site koduna küçük bir ölçüm katmanı eklenecek: `generate_lead` (yalnızca başarılı form gönderiminde), `whatsapp_click` ve `phone_click`. Olaylara kişisel veri eklenmeyecek.
- GTM'deki Ads etiketleri bu olaylara bağlanacak, hatalı etiketler kapatılacak.
- Sonra GA4 ve Ads ayarları yapılacak ve test edilecek.

Düzeltmeden sonra Ads'teki dönüşüm sayısı büyük olasılıkla düşecek. Bu performans kaybı değil, şişkin sayının düzelmesi olacak.

Ads bağlantısı bugün Google'ın günlük kota sınırına takıldı; dönüşüm işlemlerinin adlarını yaklaşık 19:45'ten sonra okuyabilirim. Hangi işlemin birincil olduğu ise yalnızca Ads ekranında görünüyor: Hedefler > Dönüşümler > Özet.

## Senden gereken kararlar

1. **Ads'te hangi dönüşümler birincil olsun?** Önerim: form ve WhatsApp birincil, telefon ikincil. Diğer seçenek yalnızca formu birincil yapmak; sinyal daha temiz olur ama dönüşüm sayısı azalır.
2. **GTM düzenlemesini kim yapsın?**
    - sen Comet'te giriş yaparsın, ben adım adım yaparım;
    - yazılımcı arkadaş yapar;
    - GTM bağlantısını eklersin, ben yaparım ve yayından önce onayını alırım.
3. **GA4 ve Ads ayarlarını kim yapsın?** Sen mi yaparsın, Comet ile birlikte mi yapalım, yoksa GA4 bağlantısını mı ekleyelim?

Plan onaylanınca önce kod PR'ını hazırlarım; birleştirmek için yine PR numarasıyla ayrıca onayını isterim.

Dosya:

- Kutup Akademi Paket 2 GA4 Ölçüm Planı

<span style="display:none">[^16_1][^16_10][^16_11][^16_12][^16_13][^16_14][^16_15][^16_16][^16_17][^16_18][^16_19][^16_2][^16_20][^16_21][^16_22][^16_23][^16_24][^16_25][^16_26][^16_27][^16_28][^16_29][^16_3][^16_30][^16_31][^16_32][^16_33][^16_34][^16_35][^16_36][^16_37][^16_38][^16_39][^16_4][^16_40][^16_41][^16_42][^16_43][^16_44][^16_45][^16_46][^16_47][^16_48][^16_49][^16_5][^16_50][^16_51][^16_52][^16_53][^16_54][^16_55][^16_56][^16_57][^16_58][^16_59][^16_6][^16_60][^16_61][^16_62][^16_63][^16_7][^16_8][^16_9]</span>

<div align="center">⁂</div>

[^16_1]: https://support.google.com/analytics/answer/13366706

[^16_2]: https://support.google.com/analytics/answer/13366706?sjid=5908937103675147897-EU

[^16_3]: https://support.google.com/analytics/answer/13672281?hl=en

[^16_4]: https://support.google.com/analytics/answer/13881741

[^16_5]: https://support.google.com/analytics/answer/13128484?hl=en

[^16_6]: https://support.google.com/analytics/answer/13366706?hl=es-419

[^16_7]: https://support.google.com/analytics/answer/13366706?hl=pt-BR

[^16_8]: https://support.google.com/analytics/answer/13366706?hl=fr-CM

[^16_9]: https://support.google.com/analytics/answer/12966437?hl=en

[^16_10]: https://support.google.com/analytics/thread/414451334/how-google-analytics-tracking-works-for-thank-you-page-it-shows-different-numbers-in-google-ads?hl=en

[^16_11]: https://developers.google.com/analytics/devguides/collection/ga4/reference/events

[^16_12]: https://support.google.com/analytics/answer/9267735/

[^16_13]: https://developers.google.com/data-manager/api/reference/analytics/recommended-events

[^16_14]: https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference/events

[^16_15]: https://developers.google.com/analytics/devguides/collection/ga4/reference/recommended-events

[^16_16]: https://support.google.com/analytics/answer/12966437?hl=en\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

[^16_17]: https://support.google.com/analytics/thread/301162595/generate-leads-data-not-visible?hl=en

[^16_18]: https://developers.google.com/tag-platform/gtagjs/reference/events

[^16_19]: https://support.google.com/analytics/thread/393978850/lead-traking-setup?hl=en

[^16_20]: https://developers.google.com/analytics/devguides/collection/ga4/events

[^16_21]: https://support.google.com/google-ads/answer/3438531?hl=en

[^16_22]: https://support.google.com/google-ads/answer/6270625

[^16_23]: https://support.google.com/google-ads/answer/12676738?hl=en

[^16_24]: https://support.google.com/sa360/answer/9256389?hl=en-GB

[^16_25]: https://support.google.com/google-ads/thread/467568461/google-ads-says-i-had-15-conversions-yesterday-but-i-only-got-2-actual-sales-what-am-i-measuring-wr

[^16_26]: https://support.google.com/google-ads/thread/138665870/i-got-3-conversion-from-my-lead-form-but-when-i-download-only-1-leads-appear-how-is-this-possible?hl=en

[^16_27]: https://support.google.com/google-ads/thread/42748974/the-issue-with-lead-form-conversion-tracking?hl=en

[^16_28]: https://support.google.com/google-ads/answer/3438531?hl=pt-BR

[^16_29]: https://support.google.com/google-ads/answer/2679221?hl=en-GB

[^16_30]: https://support.google.com/google-ads/answer/2684489?hl=en

[^16_31]: https://www.support.google.com/google-ads/answer/11461796

[^16_32]: https://support.google.com/google-ads/faq/10286469

[^16_33]: https://support.google.com/google-ads/answer/10995103?hl=en

[^16_34]: https://support.google.com/google-ads/answer/10993988?hl=en

[^16_35]: https://support.google.com/sa360/answer/13448677?hl=en

[^16_36]: https://support.google.com/google-ads/answer/3419678?hl=en

[^16_37]: https://support.google.com/sa360/answer/9455412?hl=en

[^16_38]: https://support.google.com/google-ads/answer/18867814?hl=en

[^16_39]: https://support.google.com/google-ads/answer/9143218?hl=en

[^16_40]: https://support.google.com/google-ads/thread/273601521/understanding-conversion-tracking?hl=en

[^16_41]: https://support.google.com/tagmanager/answer/7679217

[^16_42]: https://support.google.com/tagmanager/answer/6106716

[^16_43]: https://support.google.com/google-ads/answer/11347292?hl=en

[^16_44]: https://support.google.com/profile/235137481?hl=en

[^16_45]: https://support.google.com/tagmanager/thread/4798594/how-do-i-enable-a-trigger-on-successful-form-validation?hl=en

[^16_46]: https://support.google.com/tagmanager/answer/7679316

[^16_47]: https://support.google.com/tagmanager/thread/13324304/form-submission-tags-with-enabled-check-validation-are-not-working?hl=en

[^16_48]: https://support.google.com/tagmanager/answer/6106716?visit_id=0-636359723918367093-2178303671\&rd=1

[^16_49]: https://support.google.com/tagmanager/answer/7679217?hl=pt-BR

[^16_50]: https://support.google.com/tagmanager/answer/7679217?hl=es

[^16_51]: pplx://memory/89c7fc6c-62dd-48b5-b12a-0984a53222bd

[^16_52]: pplx://memory/13970e5b-244e-4621-9c7c-5d0811d0253e

[^16_53]: pplx://memory/32ab3f8d-3846-4796-8303-44911bce97a5

[^16_54]: pplx://memory/56e33319-0048-4186-aa4c-8241cefc930e

[^16_55]: pplx://memory/924532f1-6eb4-4bb3-be6e-7ae6a251889b

[^16_56]: pplx://memory/6a04bdc1-f3d2-4b42-98e9-1eac75679562

[^16_57]: pplx://memory/56837a6a-e044-4df7-8b62-8d87ddb7a6dd

[^16_58]: pplx://memory/37219e86-3ea7-4b15-a95e-9049028aa91e

[^16_59]: pplx://memory/0860f605-1e8e-4274-a3d2-34165988c3bd

[^16_60]: pplx://memory/37c55ba0-a525-4b1e-8c12-72b6f6a9a027

[^16_61]: pplx://memory/3e8d9d0c-75db-469f-be82-8ffac1b07695

[^16_62]: pplx://memory/61244344-320c-49eb-ae13-e94363b5c8b0

[^16_63]: pplx://memory/ee9b7a69-bca8-4d56-bd65-2c58d809a691


---

# Şimdi bu plan bi beklesin, ben başka bişey isteyeceğim çünkü, Ubersuggest te yendien site audit yaptırdım; skorum 77 çıktı, bi yığın düzenleme yaptık, site auidit skorum yükseleceğine bi öncekine göre düşük çıktı, 87'den 77'ye...şimdi seninle tespit edilen hataları paylaşacağım; öncelikle bunları gidermek üzerine bir plan belirleyelim.... .csv dosyalarında ilgili linkler mevcut...readme.txt dosyasında tüm sorunlar mevcut durumda; ama oradaki beliritlen herşeye bakmayacağız, sadece:

8 pages with duplicate meta descriptions
2 pages with duplicate \<title> tags
54 pages with a poorly formatted URL for SEO
40 pages with a \<title> tag that is too short
6 pages with a \<title> tag that is too long
14 pages have a low word count

şimdi bunlardan bazıları zaten gereksiz sayfalar, o sayfalar ile ilgli bişeyler yapmaya gerek yok; ama bildiğimiz hizmet ve blog sayflarımız ile ilgiili ekisklikleri gidermek lazım...

[https://neilpatel.com/blog/seo-urls/](https://neilpatel.com/blog/seo-urls/)
[https://neilpatel.com/blog/meta-description-magic/](https://neilpatel.com/blog/meta-description-magic/)
https://neilpatel.com/blog/title-tags-seo/?\_gl=1*1h07q27*\_gcl_au*MjI3OTc4NDc4LjE3OTUzMjE1NTE.*\_ga*NjAwMTM3NjczLjE3OTUzMjE1NTI.*\_ga_PE1RZ8MRZD*czE3OTYyODc2ODIkbzckZzEkdDE3OTYyODg1NDkkajEyJGwwJGgw
https://neilpatel.com/blog/title-tags-seo/?\_gl=1*t2mt6b\*\_gcl_au*MjI3OTc4NDc4LjE3OTUzMjE1NTE.*\_ga*NjAwMTM3NjczLjE3OTUzMjE1NTI.*\_ga_PE1RZ8MRZD\*czE3OTYyODc2ODIkbzckZzEkdDE3OTYyODg1ODckajM2JGwwJGgw

bunlar da bu hataları nasıl en iyi şekilde giderebileceğine yönelik bilgi sayfları, buralardaki bilgilerden mutlaka yararlan...önce yine bir plan hazırlayalım, bu kapsamda neler yapılabilri diye...zaten senle 5 ayrı .csv dosyası paylaştım, dolayısyla o dosya kapsamındaki hataların giderilebilmesi için neler yapılmalı önce onlara dair bir plan belirleyelim

Plan hazır, ekte. Henüz sitede hiçbir şeyi değiştirmedim. Planı canlı sitedeki 112 adresi tek tek okuyarak hazırladım.

## Ana bulgular

- **Asıl neden:** Sayfaların çoğunda arama sonucunda görünen başlık (title) ile sayfanın kendi ana başlığı (H1) koddaki aynı alandan geliyor. H1 kısa olan sayfada title da kısa, uzun olanda uzun kalıyor.
- **Çözüm:** Yalnızca title için ayrı bir "SEO başlığı" alanı eklemek. Sayfanın görünümü değişmez. Bu, yinelenen title (2), uzun title (6) ve yasal sayfalar dışındaki kısa title sorunlarını (40'ın 36'sı) çözer.
- **Yinelenen açıklamalar (8):** Hepsi blog liste ve sayfalama adreslerinden geliyor, tek dosyada düzeltilir.
- **URL uyarısı (54):** 44 tanesi İngilizce sayfalardaki Türkçe adreslerden geliyor. 6 tanesi `?page=` sayfalama adresleri; bu biçimi Google özellikle öneriyor. İngilizce adreslere geçmek 40'tan fazla yeni yönlendirme demek, o yüzden şimdilik dokunmamayı öneriyorum. Açıkçası bu uyarı büyük ölçüde kalacak.[^17_4]
- **Düşük kelime sayısı (14):** Ubersuggest 200 kelimenin altını işaretliyor.[^17_40]
    - Gerçek eksik şu üç hizmet sayfasında: akademik danışmanlık, tez danışmanlığı ve nitel veri analizi. Bunlar 270-410 kelime, diğer hizmet sayfaları ise 700-2.000 kelime.
    - Yasal sayfalara dediğin gibi dokunmuyorum.
- **Ciddi hata:** `/en/blog/aracilik-etkisi-analizi-yaptirma` sayfasının içeriği aracılık analizi, ama başlığı "Order to Cash (O2C)...". Skordan bağımsız olarak düzeltilmeli.
- **Skor düşüşü:** Olası neden, Paket 1'den sonra Ubersuggest'in daha çok sayfaya ulaşmış olması. Önceki tarama verisi elimde olmadığı için bunu kesin söyleyemem.


## Kararların

1. İletişim, fiyat talebi ve hakkımızda sayfaları da kapsama girsin mi? (Önerim: evet.)
2. Ek A'daki ve CSV'deki 39 title önerisi uygun mu?
3. Her sayfada tekrar eden genel anahtar kelime etiketi (meta keywords) kaldırılsın mı? Google bu etiketi kullanmıyor, yani yalnızca temizlik. (Önerim: evet.)
4. İngilizce adres taşıması ertelensin mi? (Önerim: evet.)
5. Önce başlık ve açıklama paketi (U1), sonra içerik paketi (U2) mi? (Önerim: evet.)

## Senden gerekenler

- `low_word_count.csv` dosyası. Gelmemiş; 14 sayfanın kesin listesi için lazım.
- İsteğe bağlı: önceki ve yeni Ubersuggest taramasındaki "Pages crawled" sayıları. Skor düşüşünün nedenini doğrulamak için yeterli.

Onay verirsen önce U1 için PR hazırlarım. Merge yine senin ayrı onayınla olur; Vercel'e ve Search Console'a dokunmam.

Dosyalar:

- Kutup Akademi Ubersuggest Düzeltme Planı
- Kutup Akademi Title Önerileri Taslağı

<span style="display:none">[^17_1][^17_10][^17_100][^17_101][^17_102][^17_103][^17_104][^17_105][^17_106][^17_107][^17_108][^17_109][^17_11][^17_110][^17_111][^17_112][^17_113][^17_114][^17_12][^17_13][^17_14][^17_15][^17_16][^17_17][^17_18][^17_19][^17_2][^17_20][^17_21][^17_22][^17_23][^17_24][^17_25][^17_26][^17_27][^17_28][^17_29][^17_3][^17_30][^17_31][^17_32][^17_33][^17_34][^17_35][^17_36][^17_37][^17_38][^17_39][^17_41][^17_42][^17_43][^17_44][^17_45][^17_46][^17_47][^17_48][^17_49][^17_5][^17_50][^17_51][^17_52][^17_53][^17_54][^17_55][^17_56][^17_57][^17_58][^17_59][^17_6][^17_60][^17_61][^17_62][^17_63][^17_64][^17_65][^17_66][^17_67][^17_68][^17_69][^17_7][^17_70][^17_71][^17_72][^17_73][^17_74][^17_75][^17_76][^17_77][^17_78][^17_79][^17_8][^17_80][^17_81][^17_82][^17_83][^17_84][^17_85][^17_86][^17_87][^17_88][^17_89][^17_9][^17_90][^17_91][^17_92][^17_93][^17_94][^17_95][^17_96][^17_97][^17_98][^17_99]</span>

<div align="center">⁂</div>

[^17_1]: https://neilpatel.com/blog/title-tags-seo/

[^17_2]: https://neilpatel.com/blog/meta-description-magic/

[^17_3]: https://neilpatel.com/blog/seo-urls/

[^17_4]: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading/

[^17_5]: https://developers.google.com/search/docs/appearance/title-link/

[^17_6]: https://developers.google.com/search/docs/appearance/snippet

[^17_7]: https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites

[^17_8]: https://www.unblind.ai/guides/pagination-seo-ecommerce/

[^17_9]: https://icampeg.com/en/ecommerce-pagination-load-more-infinite-scroll/

[^17_10]: https://usegravitate.com/blog/ecommerce-pagination-seo/

[^17_11]: https://wiszniewsky.pl/en/blog/ecommerce-pagination-seo-best-practices

[^17_12]: https://wisepim-frontend-production.up.railway.app/blog/pagination-seo

[^17_13]: https://www.w3era.com/blog/seo/pagination-in-seo/

[^17_14]: https://ecomptimize.com/en/blog/ecommerce-canonical-variants-filters

[^17_15]: https://developers.google.com/search/docs/crawling-indexing/links-crawlable

[^17_16]: https://support.google.com/webmasters/thread/270115173/impact-of-pagination-on-google-crawling-and-indexing-for-a-large-ecommerce-site?hl=en

[^17_17]: https://ecommerce.hexaintel.com/insights/pagination-seo/

[^17_18]: https://crawlraven.com/blog/technical-seo-for-ecommerce

[^17_19]: https://www.performetic.com/en/blog/ecommerce-technical-seo-filters-canonical-pagination

[^17_20]: https://findseo.net/articles/how-to-do-seo-for-an-online-store/

[^17_21]: https://growthpulsemedia.co.uk/pagination-seo/

[^17_22]: https://seorecheck.com/blog/pagination-seo-best-practices

[^17_23]: https://adlab.ee/en/blog/pagination-seo-how-to-set-it-up

[^17_24]: https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation

[^17_25]: https://www.seoninja.com/blog/seo/pagination-seo/

[^17_26]: https://support.google.com/webmasters/thread/317829295/filter-pages-and-canonical-urls-on-e-commerce-websites?hl=en

[^17_27]: https://uxkb.fuguux.com/wiki/google-2026-title-links/

[^17_28]: https://developers.google.com/search/blog/2007/09/improve-snippets-with-meta-description/

[^17_29]: https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag

[^17_30]: https://webmasters.googleblog.com/2009/09/google-does-not-use-keywords-meta-tag.html?m=1

[^17_31]: https://yoast.com/meta-keywords/

[^17_32]: https://support.google.com/webmasters/thread/170099768/does-meta-tag-keywoord-still-work?hl=en

[^17_33]: https://www.seroundtable.com/google-keyword-meta-tags-for-ranking-35970.html

[^17_34]: https://www.searchenginejournal.com/ranking-factors/meta-keywords/

[^17_35]: https://support.google.com/webmasters/thread/2416409/does-google-use-meta-keywords-for-search-retrieval?hl=en

[^17_36]: https://www.seozoom.com/blog/what-is-the-keywords-meta-tag-and-why-google-no-longer-uses-it/

[^17_37]: https://support.google.com/webmasters/thread/112138068?hl=en\&msgid=112139469

[^17_38]: https://seohandbook.co.uk/on-page-seo/meta-keywords/

[^17_39]: https://ubersuggest.zendesk.com/hc/en-us/articles/4405452107803-Ubersuggest-s-Site-Audit-Guide

[^17_40]: https://ubersuggest.zendesk.com/hc/en-us/articles/4405452050971-How-to-Fix-the-Low-Word-Count-Issue

[^17_41]: https://y10.ai/blog/ubersuggest-technical-seo-audit/

[^17_42]: https://mrkeyword.io/blog/ubersuggest-site-audit

[^17_43]: https://y10.ai/blog/ubersuggest-on-page-seo/

[^17_44]: https://indiestacklab.com/seo/ubersuggest-review/

[^17_45]: https://indiestacklab.com/seo/seo-tools-to-check-a-website/

[^17_46]: https://community.shopify.com/t/how-can-i-resolve-my-low-word-count-seo-issue/71981

[^17_47]: https://ubersuggest.com/en/analyze/site-audit

[^17_48]: https://indiestacklab.com/seo/seo-for-bloggers-guide/

[^17_49]: https://support.google.com/analytics/answer/13366706

[^17_50]: https://support.google.com/analytics/answer/13366706?sjid=5908937103675147897-EU

[^17_51]: https://support.google.com/analytics/answer/13672281?hl=en

[^17_52]: https://support.google.com/analytics/answer/13881741

[^17_53]: https://support.google.com/analytics/answer/13128484?hl=en

[^17_54]: https://support.google.com/analytics/answer/13366706?hl=es-419

[^17_55]: https://support.google.com/analytics/answer/13366706?hl=pt-BR

[^17_56]: https://support.google.com/analytics/answer/13366706?hl=fr-CM

[^17_57]: https://support.google.com/analytics/answer/12966437?hl=en

[^17_58]: https://support.google.com/analytics/thread/414451334/how-google-analytics-tracking-works-for-thank-you-page-it-shows-different-numbers-in-google-ads?hl=en

[^17_59]: https://developers.google.com/analytics/devguides/collection/ga4/reference/events

[^17_60]: https://support.google.com/analytics/answer/9267735/

[^17_61]: https://developers.google.com/data-manager/api/reference/analytics/recommended-events

[^17_62]: https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference/events

[^17_63]: https://developers.google.com/analytics/devguides/collection/ga4/reference/recommended-events

[^17_64]: https://support.google.com/analytics/answer/12966437?hl=en\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

[^17_65]: https://support.google.com/analytics/thread/301162595/generate-leads-data-not-visible?hl=en

[^17_66]: https://developers.google.com/tag-platform/gtagjs/reference/events

[^17_67]: https://support.google.com/analytics/thread/393978850/lead-traking-setup?hl=en

[^17_68]: https://developers.google.com/analytics/devguides/collection/ga4/events

[^17_69]: https://support.google.com/google-ads/answer/3438531?hl=en

[^17_70]: https://support.google.com/google-ads/answer/6270625

[^17_71]: https://support.google.com/google-ads/answer/12676738?hl=en

[^17_72]: https://support.google.com/sa360/answer/9256389?hl=en-GB

[^17_73]: https://support.google.com/google-ads/thread/467568461/google-ads-says-i-had-15-conversions-yesterday-but-i-only-got-2-actual-sales-what-am-i-measuring-wr

[^17_74]: https://support.google.com/google-ads/thread/138665870/i-got-3-conversion-from-my-lead-form-but-when-i-download-only-1-leads-appear-how-is-this-possible?hl=en

[^17_75]: https://support.google.com/google-ads/thread/42748974/the-issue-with-lead-form-conversion-tracking?hl=en

[^17_76]: https://support.google.com/google-ads/answer/3438531?hl=pt-BR

[^17_77]: https://support.google.com/google-ads/answer/2679221?hl=en-GB

[^17_78]: https://support.google.com/google-ads/answer/2684489?hl=en

[^17_79]: https://www.support.google.com/google-ads/answer/11461796

[^17_80]: https://support.google.com/google-ads/faq/10286469

[^17_81]: https://support.google.com/google-ads/answer/10995103?hl=en

[^17_82]: https://support.google.com/google-ads/answer/10993988?hl=en

[^17_83]: https://support.google.com/sa360/answer/13448677?hl=en

[^17_84]: https://support.google.com/google-ads/answer/3419678?hl=en

[^17_85]: https://support.google.com/sa360/answer/9455412?hl=en

[^17_86]: https://support.google.com/google-ads/answer/18867814?hl=en

[^17_87]: https://support.google.com/google-ads/answer/9143218?hl=en

[^17_88]: https://support.google.com/google-ads/thread/273601521/understanding-conversion-tracking?hl=en

[^17_89]: https://support.google.com/tagmanager/answer/7679217

[^17_90]: https://support.google.com/tagmanager/answer/6106716

[^17_91]: https://support.google.com/google-ads/answer/11347292?hl=en

[^17_92]: https://support.google.com/profile/235137481?hl=en

[^17_93]: https://support.google.com/tagmanager/thread/4798594/how-do-i-enable-a-trigger-on-successful-form-validation?hl=en

[^17_94]: https://support.google.com/tagmanager/answer/7679316

[^17_95]: https://support.google.com/tagmanager/thread/13324304/form-submission-tags-with-enabled-check-validation-are-not-working?hl=en

[^17_96]: https://support.google.com/tagmanager/answer/6106716?visit_id=0-636359723918367093-2178303671\&rd=1

[^17_97]: https://support.google.com/tagmanager/answer/7679217?hl=pt-BR

[^17_98]: https://support.google.com/tagmanager/answer/7679217?hl=es

[^17_99]: pplx://memory/89c7fc6c-62dd-48b5-b12a-0984a53222bd

[^17_100]: pplx://memory/13970e5b-244e-4621-9c7c-5d0811d0253e

[^17_101]: pplx://memory/32ab3f8d-3846-4796-8303-44911bce97a5

[^17_102]: pplx://memory/56e33319-0048-4186-aa4c-8241cefc930e

[^17_103]: pplx://memory/924532f1-6eb4-4bb3-be6e-7ae6a251889b

[^17_104]: pplx://memory/6a04bdc1-f3d2-4b42-98e9-1eac75679562

[^17_105]: pplx://memory/56837a6a-e044-4df7-8b62-8d87ddb7a6dd

[^17_106]: pplx://memory/37219e86-3ea7-4b15-a95e-9049028aa91e

[^17_107]: pplx://memory/0860f605-1e8e-4274-a3d2-34165988c3bd

[^17_108]: pplx://memory/37c55ba0-a525-4b1e-8c12-72b6f6a9a027

[^17_109]: pplx://memory/3e8d9d0c-75db-469f-be82-8ffac1b07695

[^17_110]: pplx://memory/61244344-320c-49eb-ae13-e94363b5c8b0

[^17_111]: pplx://memory/ee9b7a69-bca8-4d56-bd65-2c58d809a691

[^17_112]: pplx://memory/4d6f21a4-0439-4438-b7e6-6dc11a4c0ede

[^17_113]: pplx://memory/e0a4ed43-c600-4c11-b7e6-163f4211543d

[^17_114]: pplx://memory/56da784b-d9af-410b-b55d-1e8a47f7270f


---

# URL uyarısının büyük kısmı İngilizce sayfalardaki Türkçe adreslerden geliyor. Bunu düzeltmek büyük bir taşıma işi. Önerim şimdilik dokunmamak....bu ne oluyor yani?

Düşük kelime sayısı CSV'si gelmedi. Tahmini liste aşağıda; kesin liste için low_word_count.csv lazım....Buna da dokunmayalım şimdilik zaten.

Doğrulamak için tek bir bilgi yeterli: Ubersuggest'te iki taramanın "Pages crawled" (taranan sayfa) sayılarını yazman. Önceki taranan sayfa sayısını hatırlamıyurm. Neyse, önemli değil şu aşamada.

Dönüşüm sayfaları. fiyat-talebi, iletişim, hakkımızda. Öneririm; senin onayına bağlı (öncelik 2)..Hayır, bu sayfalar ile illili de mevcutta bi değişiklik yapma.

ngilizce adres taşıma/en/... altındaki Türkçe adreslerŞimdilik dokunma; ayrı proje olarak değerlendir. Bu olayı anlamadım, ne demek bu şimdi ?

1. Yinelenen meta açıklama (8 sayfa): Bununla ilgili yapılacakları onaylıyorum.
2. Yinelenen title (2 sayfa): Bununla ilgili yapılacakları onaylıyorum.
3. Uzun title (6 sayfa): Bununla iligli yapılacakları onaylıyorum.
4. Kısa title (40 sayfa):
5. Kötü biçimli URL (54 sayfa): Ancak 2 Aralık'ta canlıya çıkan yönlendirme haritası, eski İngilizce WordPress adreslerini (ör. /en/spss-consulting-service) bilerek bu Türkçe adreslere bağlıyor.
İngilizce adreslere geçmek için 40'tan fazla yeni yönlendirme gerekir. Hreflang, sitemap, iç linkler ve mevcut yönlendirmeler de güncellenmeli (yönlendirme zinciri oluşmaması için).
Öneri: şimdi dokunmamak. İngilizce trafik anlamlı hâle gelirse ayrı bir proje olarak ele almak....tamam şimdi dokunmayalımmbuna; ama bu ne anlama geliyor, ingilizce sayfalarımızla ilgili bir sorun mu var? Durum nedir tam olarka ve ne yapılması lazım biraz daha sadee ve anlaşılır bir dille anlatır mısın?

/blog/ingilizce-odev-yaptirma, /blog/intihal-dusurme, /blog/yapay-zeka-ile-odev-yaptirma: Bu yazıların başlıkları daha önce bilerek etik rehber çerçevesine çekildi; adresler eski hâliyle kaldı. Adres değiştirmek yönlendirme ve sıralama riski getirir. Öneri: kabul....kabul derken bu şekliyle mi kalsın?

Yani benim bu url ler ile ilgili ne büyük korkum şu; yeni url verilecekse yönlendirme olacak, ben daha önce bazı yönlendirme hataları yapmıştım; ondan sonra site mahvoldu, yani bu konuda çok hassas davranmalıyız, url değişikliği ile ilgili...Bu konuya ayrıca eğilelim, önce diğer hataları düzeltelim...

6. Düşük kelime sayısı (14 sayfa): akademik-danışmanlık (TR 273, EN 317 kelime içerik), nitel-veri-analizi (TR 357, EN 393) ve tez-danışmanlığı (TR 384, EN 406) sayfaları için taslak hazırla lütfen...

Veritabanından gelen blog yazıları için küçük bir düzeltme haritası eklenecek: src/constants/blog-seo-overrides.ts.
Bu harita yalnızca title ve açıklamayı değiştirir.
Aracılık yazısında H1'i de değiştirir. Onaylarsan iletişim, fiyat-talebi ve hakkımızda title'ları da değişecek. Bunlarda title zaten H1'den bağımsız.
Karar 3'e göre: genel keywords etiketi kaldırılacak....genel keywords etiketinin kaldırılması ne anlama geliyor? Bu SEO çalışması için her sayfanın odak keywordu mü oluyor?

Senden kararlar
Dönüşüm sayfaları (iletişim, fiyat-talebi, hakkımızda) kapsama alınsın mı?
Hayır
Ek A'daki title önerileri uygun mu, değiştirmek istediğin var mı?
Hepsi uygundur.
Genel keywords etiketi kaldırılsın mı? Önerim: evet. Google'a etkisi yok, temizlik amaçlı.
genel keywords etiketinin kaldırılması ne anlama geliyor? Bu SEO çalışması için her sayfanın odak keywordu mü oluyor? Bu tüm sayfaları mı etkileycek? Bununla ilgili google ve kapsamlı SEO danışmalnlığı veren uluslararası kurmlar ne diyor?

Aracılık yazısındaki İngilizce başlık hatası kodla mı düzeltilsin, panelden mi? Önerim: kodla. Tamam, hangisi en az riskli ve en az zahmetli yöntemse onu kullan.
İngilizce adres taşıması şimdilik ertelensin mi? Önerim: evet. Evet erteleyelim, bu ayrı bir konu olarak kalsın. Mutlaka hatırlat bana, Paket 2 değişiklikleri ile birlikte hatırlat bunu da bu iş bitince?

U2 içerik taslaklarına başlayayım mı? Yoksa önce U1 mi bitsin? Önerim: önce U1. Tamam önce U1 bitsin, sonra U2 içerik taslağı ile devam ederiz...

PR \#24 hazır; Vercel önizleme derlemesi de başarılı geçti. Birleştirme için onayını istiyorum.

<span style="display:none">[^18_1][^18_10][^18_100][^18_101][^18_102][^18_103][^18_104][^18_105][^18_106][^18_107][^18_108][^18_109][^18_11][^18_110][^18_111][^18_112][^18_113][^18_114][^18_115][^18_116][^18_117][^18_118][^18_119][^18_12][^18_120][^18_121][^18_122][^18_123][^18_124][^18_125][^18_126][^18_127][^18_13][^18_14][^18_15][^18_16][^18_17][^18_18][^18_19][^18_2][^18_20][^18_21][^18_22][^18_23][^18_24][^18_25][^18_26][^18_27][^18_28][^18_29][^18_3][^18_30][^18_31][^18_32][^18_33][^18_34][^18_35][^18_36][^18_37][^18_38][^18_39][^18_4][^18_40][^18_41][^18_42][^18_43][^18_44][^18_45][^18_46][^18_47][^18_48][^18_49][^18_5][^18_50][^18_51][^18_52][^18_53][^18_54][^18_55][^18_56][^18_57][^18_58][^18_59][^18_6][^18_60][^18_61][^18_62][^18_63][^18_64][^18_65][^18_66][^18_67][^18_68][^18_69][^18_7][^18_70][^18_71][^18_72][^18_73][^18_74][^18_75][^18_76][^18_77][^18_78][^18_79][^18_8][^18_80][^18_81][^18_82][^18_83][^18_84][^18_85][^18_86][^18_87][^18_88][^18_89][^18_9][^18_90][^18_91][^18_92][^18_93][^18_94][^18_95][^18_96][^18_97][^18_98][^18_99]</span>

<div align="center">⁂</div>

[^18_1]: https://developers.google.com/search/docs/crawling-indexing/special-tags/

[^18_2]: https://searchengineland.com/the-meta-keywords-tag-lives-at-bing-why-only-spammers-should-use-it-96874

[^18_3]: https://www.seroundtable.com/poll-meta-keywords-13914.html

[^18_4]: https://clickmotive.wordpress.com/

[^18_5]: https://developers.google.com/search/docs/advanced/crawling/special-tags

[^18_6]: https://www.weblator.com/blog/post/keyword-meta-tags-do-they-work/

[^18_7]: https://www.wildnettechnologies.com/blogs/does-bing-use-meta-keywords

[^18_8]: https://www.perrill.com/shouldnt-we-be-using-meta-keywords-internet-marketing-mysteries/

[^18_9]: https://www.sitepoint.com/community/t/how-many-keywords-and-phrases-should-i-put-in-my-meta-keyword/9118

[^18_10]: https://heykadima.com/learn/does-meta-keywords-tag-still-matter

[^18_11]: https://blog.theseoengine.com/meta-keywords-in-2026-the-honest-autopsy-of-seo-s-most-misunderstood-tag-and-what-actually-replaced-it

[^18_12]: https://blogs.bing.com/webmaster/October-2014/Blame-The-Meta-Keyword-Tag/

[^18_13]: https://searchengineland.com/library/platforms/microsoft/bing/bing-seo/page/7

[^18_14]: https://zuraxis.com/answers/are-meta-keywords-still-used-by-search-engines/

[^18_15]: https://blogs.bing.com/webmaster/2014/10/Blame-The-Meta-Keyword-Tag/

[^18_16]: https://www.quickonlinetips.com/archives/2009/09/keywords-meta-tag-useless-for-google-seo/

[^18_17]: https://loganix.com/what-is-meta-keywords/

[^18_18]: https://www.visilay.com/blog/meta-keywords/

[^18_19]: https://moz.com/blog/the-ultimate-guide-to-seo-meta-tags

[^18_20]: https://gauravtiwari.org/wordpress-meta-name-keywords/

[^18_21]: https://www.webyes.com/blogs/meta-tags-seo/

[^18_22]: https://blogs.bing.com/webmaster/2013/4/SEOs-With-Their-Heads-in-the-Sand/

[^18_23]: https://seobro.com/glossary/meta-keywords/

[^18_24]: https://www.mediapost.com/publications/article/160960/more-on-bing.html?edition=39471

[^18_25]: https://patrickstox.com/technical-seo/on-page/meta-tags/

[^18_26]: https://hirebalzac.ai/google-meta-tags-supported/

[^18_27]: https://support.google.com/programmable-search/answer/2595557?hl=en

[^18_28]: https://developers.google.com/search/docs/crawling-indexing/links-crawlable

[^18_29]: https://support.google.com/webmasters/thread/270115173/impact-of-pagination-on-google-crawling-and-indexing-for-a-large-ecommerce-site?hl=en

[^18_30]: https://ecommerce.hexaintel.com/insights/pagination-seo/

[^18_31]: https://crawlraven.com/blog/technical-seo-for-ecommerce

[^18_32]: https://www.performetic.com/en/blog/ecommerce-technical-seo-filters-canonical-pagination

[^18_33]: https://findseo.net/articles/how-to-do-seo-for-an-online-store/

[^18_34]: https://growthpulsemedia.co.uk/pagination-seo/

[^18_35]: https://seorecheck.com/blog/pagination-seo-best-practices

[^18_36]: https://adlab.ee/en/blog/pagination-seo-how-to-set-it-up

[^18_37]: https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation

[^18_38]: https://www.seoninja.com/blog/seo/pagination-seo/

[^18_39]: https://support.google.com/webmasters/thread/317829295/filter-pages-and-canonical-urls-on-e-commerce-websites?hl=en

[^18_40]: https://uxkb.fuguux.com/wiki/google-2026-title-links/

[^18_41]: https://developers.google.com/search/blog/2007/09/improve-snippets-with-meta-description/

[^18_42]: https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag

[^18_43]: https://webmasters.googleblog.com/2009/09/google-does-not-use-keywords-meta-tag.html?m=1

[^18_44]: https://yoast.com/meta-keywords/

[^18_45]: https://support.google.com/webmasters/thread/170099768/does-meta-tag-keywoord-still-work?hl=en

[^18_46]: https://www.seroundtable.com/google-keyword-meta-tags-for-ranking-35970.html

[^18_47]: https://www.searchenginejournal.com/ranking-factors/meta-keywords/

[^18_48]: https://support.google.com/webmasters/thread/2416409/does-google-use-meta-keywords-for-search-retrieval?hl=en

[^18_49]: https://www.seozoom.com/blog/what-is-the-keywords-meta-tag-and-why-google-no-longer-uses-it/

[^18_50]: https://support.google.com/webmasters/thread/112138068?hl=en\&msgid=112139469

[^18_51]: https://seohandbook.co.uk/on-page-seo/meta-keywords/

[^18_52]: https://ubersuggest.zendesk.com/hc/en-us/articles/4405452107803-Ubersuggest-s-Site-Audit-Guide

[^18_53]: https://ubersuggest.zendesk.com/hc/en-us/articles/4405452050971-How-to-Fix-the-Low-Word-Count-Issue

[^18_54]: https://y10.ai/blog/ubersuggest-technical-seo-audit/

[^18_55]: https://mrkeyword.io/blog/ubersuggest-site-audit

[^18_56]: https://y10.ai/blog/ubersuggest-on-page-seo/

[^18_57]: https://indiestacklab.com/seo/ubersuggest-review/

[^18_58]: https://indiestacklab.com/seo/seo-tools-to-check-a-website/

[^18_59]: https://community.shopify.com/t/how-can-i-resolve-my-low-word-count-seo-issue/71981

[^18_60]: https://ubersuggest.com/en/analyze/site-audit

[^18_61]: https://indiestacklab.com/seo/seo-for-bloggers-guide/

[^18_62]: https://support.google.com/analytics/answer/13366706

[^18_63]: https://support.google.com/analytics/answer/13366706?sjid=5908937103675147897-EU

[^18_64]: https://support.google.com/analytics/answer/13672281?hl=en

[^18_65]: https://support.google.com/analytics/answer/13881741

[^18_66]: https://support.google.com/analytics/answer/13128484?hl=en

[^18_67]: https://support.google.com/analytics/answer/13366706?hl=es-419

[^18_68]: https://support.google.com/analytics/answer/13366706?hl=pt-BR

[^18_69]: https://support.google.com/analytics/answer/13366706?hl=fr-CM

[^18_70]: https://support.google.com/analytics/answer/12966437?hl=en

[^18_71]: https://support.google.com/analytics/thread/414451334/how-google-analytics-tracking-works-for-thank-you-page-it-shows-different-numbers-in-google-ads?hl=en

[^18_72]: https://developers.google.com/analytics/devguides/collection/ga4/reference/events

[^18_73]: https://support.google.com/analytics/answer/9267735/

[^18_74]: https://developers.google.com/data-manager/api/reference/analytics/recommended-events

[^18_75]: https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference/events

[^18_76]: https://developers.google.com/analytics/devguides/collection/ga4/reference/recommended-events

[^18_77]: https://support.google.com/analytics/answer/12966437?hl=en\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

[^18_78]: https://support.google.com/analytics/thread/301162595/generate-leads-data-not-visible?hl=en

[^18_79]: https://developers.google.com/tag-platform/gtagjs/reference/events

[^18_80]: https://support.google.com/analytics/thread/393978850/lead-traking-setup?hl=en

[^18_81]: https://developers.google.com/analytics/devguides/collection/ga4/events

[^18_82]: https://support.google.com/google-ads/answer/3438531?hl=en

[^18_83]: https://support.google.com/google-ads/answer/6270625

[^18_84]: https://support.google.com/google-ads/answer/12676738?hl=en

[^18_85]: https://support.google.com/sa360/answer/9256389?hl=en-GB

[^18_86]: https://support.google.com/google-ads/thread/467568461/google-ads-says-i-had-15-conversions-yesterday-but-i-only-got-2-actual-sales-what-am-i-measuring-wr

[^18_87]: https://support.google.com/google-ads/thread/138665870/i-got-3-conversion-from-my-lead-form-but-when-i-download-only-1-leads-appear-how-is-this-possible?hl=en

[^18_88]: https://support.google.com/google-ads/thread/42748974/the-issue-with-lead-form-conversion-tracking?hl=en

[^18_89]: https://support.google.com/google-ads/answer/3438531?hl=pt-BR

[^18_90]: https://support.google.com/google-ads/answer/2679221?hl=en-GB

[^18_91]: https://support.google.com/google-ads/answer/2684489?hl=en

[^18_92]: https://www.support.google.com/google-ads/answer/11461796

[^18_93]: https://support.google.com/google-ads/faq/10286469

[^18_94]: https://support.google.com/google-ads/answer/10995103?hl=en

[^18_95]: https://support.google.com/google-ads/answer/10993988?hl=en

[^18_96]: https://support.google.com/sa360/answer/13448677?hl=en

[^18_97]: https://support.google.com/google-ads/answer/3419678?hl=en

[^18_98]: https://support.google.com/sa360/answer/9455412?hl=en

[^18_99]: https://support.google.com/google-ads/answer/18867814?hl=en

[^18_100]: https://support.google.com/google-ads/answer/9143218?hl=en

[^18_101]: https://support.google.com/google-ads/thread/273601521/understanding-conversion-tracking?hl=en

[^18_102]: https://support.google.com/tagmanager/answer/7679217

[^18_103]: https://support.google.com/tagmanager/answer/6106716

[^18_104]: https://support.google.com/google-ads/answer/11347292?hl=en

[^18_105]: https://support.google.com/profile/235137481?hl=en

[^18_106]: https://support.google.com/tagmanager/thread/4798594/how-do-i-enable-a-trigger-on-successful-form-validation?hl=en

[^18_107]: https://support.google.com/tagmanager/answer/7679316

[^18_108]: https://support.google.com/tagmanager/thread/13324304/form-submission-tags-with-enabled-check-validation-are-not-working?hl=en

[^18_109]: https://support.google.com/tagmanager/answer/6106716?visit_id=0-636359723918367093-2178303671\&rd=1

[^18_110]: https://support.google.com/tagmanager/answer/7679217?hl=pt-BR

[^18_111]: https://support.google.com/tagmanager/answer/7679217?hl=es

[^18_112]: pplx://memory/89c7fc6c-62dd-48b5-b12a-0984a53222bd

[^18_113]: pplx://memory/13970e5b-244e-4621-9c7c-5d0811d0253e

[^18_114]: pplx://memory/32ab3f8d-3846-4796-8303-44911bce97a5

[^18_115]: pplx://memory/56e33319-0048-4186-aa4c-8241cefc930e

[^18_116]: pplx://memory/924532f1-6eb4-4bb3-be6e-7ae6a251889b

[^18_117]: pplx://memory/6a04bdc1-f3d2-4b42-98e9-1eac75679562

[^18_118]: pplx://memory/56837a6a-e044-4df7-8b62-8d87ddb7a6dd

[^18_119]: pplx://memory/37219e86-3ea7-4b15-a95e-9049028aa91e

[^18_120]: pplx://memory/0860f605-1e8e-4274-a3d2-34165988c3bd

[^18_121]: pplx://memory/37c55ba0-a525-4b1e-8c12-72b6f6a9a027

[^18_122]: pplx://memory/3e8d9d0c-75db-469f-be82-8ffac1b07695

[^18_123]: pplx://memory/61244344-320c-49eb-ae13-e94363b5c8b0

[^18_124]: pplx://memory/ee9b7a69-bca8-4d56-bd65-2c58d809a691

[^18_125]: pplx://memory/4d6f21a4-0439-4438-b7e6-6dc11a4c0ede

[^18_126]: pplx://memory/e0a4ed43-c600-4c11-b7e6-163f4211543d

[^18_127]: pplx://memory/56da784b-d9af-410b-b55d-1e8a47f7270f


---

# [PR \#24](https://github.com/myniqx/kutupakademi/pull/24) (37 sayfada title, blog listesinde açıklama düzeltmesi; URL ve yönlendirmeye dokunulmadı) main'e birleştirilsin mi?: Evet, birleştir

U1 tamamlandı: [PR \#24](https://github.com/myniqx/kutupakademi/pull/24) birleştirildi ve canlıya çıktı. Canlı sitede 108 adresin hepsi sorunsuz açılıyor.

## Neler düzeldi

- **37 sayfada arama başlığı (title) yenilendi.** Hepsi 30–60 karakter aralığında. Sayfadaki görünen ana başlıklar (H1) aynı kaldı.
- **Yinelenen başlık 2'den 0'a, yinelenen açıklama 8'den 0'a indi.** Bu iki sorun blog listesi ve sayfa 2, 3, 4'teydi.
- **İngilizce aracılık yazısı düzeldi.** Başlığı yanlışlıkla "Order to Cash..." görünüyordu; artık "Mediation Analysis in SPSS and AMOS: A Practical Guide".
- **Adresler aynı kaldı.** Yönlendirme, canonical, hreflang ve keywords etiketine dokunulmadı. Fiyat talebi, iletişim, hakkımızda ve yasal sayfalar da değişmedi.
- **Ubersuggest'te kalacak uyarılar:** 10 kısa başlık uyarısı görünmeye devam edecek. Bunlar dönüşüm ve yasal sayfalara ait; bilerek dokunmadık. Ubersuggest denetimini yeniden çalıştırırsan yeni skoru görebilirsin.


## İngilizce sayfalarda durum

- **Sayfalar bozuk değil.** Normal çalışıyor ve Google'da görünebiliyor.
- **Sorun sadece adreslerde.** İngilizce sayfaların adreslerinde Türkçe kelimeler var, örneğin /en/akademik-danismanlik. Ubersuggest, İngilizce başlıkla Türkçe adres eşleşmediği için bunları işaretliyor.
- **Düzeltmenin yolu:** Her İngilizce sayfaya yeni bir İngilizce adres vermek ve eski adresi yenisine yönlendirmek gerekir. Mevcut yönlendirme kurallarıyla çakışma riski olduğu için bunu ayrı ve dikkatli bir proje olarak erteledik.


## "Kabul" ne demek

Evet, 3 Türkçe blog adresi ve /iletisim şimdilik olduğu gibi kalıyor. Ubersuggest bunları işaretlemeye devam edecek ama Google sıralamasına zararı yok.

## Keywords etiketi

- **Ne olduğu:** Sayfanın kodunda duran, ziyaretçinin görmediği bir etiket. Her sayfada aynı genel liste var: SPSS analizi, tez danışmanlığı, veri analizi gibi. Blog yazılarında bunlara yazının kendi kelimeleri ekleniyor.
- **Odak anahtar kelime değil.** Odak kelimeyi Google başlıktan, H1'den, adresten ve içerikten anlar.
- **Kaldırırsak ne olur:** Tek satırlık bir değişiklik, bütün sayfaları etkiler. Ziyaretçi bir fark görmez.
- **Kurumların görüşü:**
    - Google bu etiketi hiç kullanmıyor; dizine almaya ve sıralamaya etkisi yok ([Google](https://developers.google.com/search/docs/crawling-indexing/special-tags/), [Google 2009 duyurusu](https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag)).
    - Bing, etiketin SEO açısından değeri kalmadığını söylüyor ([Bing](https://blogs.bing.com/webmaster/2014/10/Blame-The-Meta-Keyword-Tag/)). Kötüye kullanıldığında spam işareti sayılabiliyor ([Search Engine Land](https://searchengineland.com/the-meta-keywords-tag-lives-at-bing-why-only-spammers-should-use-it-96874)).
    - Moz'a göre etiket otomatik ekleniyorsa kaldırmak için bir neden yok ([Moz](https://moz.com/blog/the-ultimate-guide-to-seo-meta-tags)).
- **Önerim:** Acil değil. İstersen sonra tek satırla kaldırırız.


## Not ettiğim hatalar

İki İngilizce yazının sadece title'ını düzelttim. Ekranda görünen başlıklarında çeviri hatası duruyor: "Regulatory Variable Analysis" (doğrusu Moderator) ve "Rival Firm Analysis". Bazı İngilizce açıklamalarda da benzer hatalar var. Onay verirsen bunları ayrıca düzeltirim.

## Sırada ne var

Sıradaki adım U2: akademik danışmanlık, nitel veri analizi ve tez danışmanlığı sayfaları için içerik taslakları. Taslakları onayına sunacağım. Bu iş bitince Paket 2'yi (GA4 ölçümü) İngilizce adres taşımasıyla birlikte sana hatırlatacağım; bunu kaydettim.

Önce-sonra tablosu ekteki "Kutup Akademi U1 Önce-Sonra Karşılaştırması" dosyasında.

---

# Eline sağlık...

Not ettiğim hatalar
İki İngilizce yazının sadece title'ını düzelttim. Ekranda görünen başlıklarında çeviri hatası duruyor: "Regulatory Variable Analysis" (doğrusu Moderator) ve "Rival Firm Analysis". Bazı İngilizce açıklamalarda da benzer hatalar var. Onay verirsen bunları ayrıca düzeltirim.

Düzelt...

Sırada ne var
Sıradaki adım U2: akademik danışmanlık, nitel veri analizi ve tez danışmanlığı sayfaları için içerik taslakları. Taslakları onayıma sun.

u2-icerik-taslaklari.md paylaşılıyor

---

# [PR \#25](https://github.com/myniqx/kutupakademi/pull/25) (İngilizce blog çeviri hataları düzeltmesi) main'e birleştirilsin mi? Vercel kontrolü başarılı.: Evet, birleştir

Ran for i in $(seq 1 12); do o=$(gh pr checks 26 --repo myniqx/kutupakademi 2>\&1 | grep -v "Preview Comments"); echo "\$o"; e …

---

# [PR \#26](https://github.com/myniqx/kutupakademi/pull/26) (İngilizce özet ve yapısal veri açıklamasında kalan çeviri hataları) main'e birleştirilsin mi? Yerel test temiz, Vercel kontrolü başarılı.: Evet, birleştir

İngilizce çeviri hataları canlı sitede düzeltildi. U2 içerik taslakları da hazır ve onayını bekliyor.

## Çeviri düzeltmeleri

- **[PR \#25](https://github.com/myniqx/kutupakademi/pull/25):** 7 İngilizce blog yazısında başlık, H1 ve açıklama düzeldi. "Regulatory" yerine "moderator", "Rival" yerine "Competitor", "Zeka and Talent" yerine "Intelligence and Aptitude", "Kutup Academy" yerine "Kutup Akademi" yazıyor.
- **[PR \#26](https://github.com/myniqx/kutupakademi/pull/26):** Canlı kontrolde aynı hataların iki yerde kaldığını gördüm. Biri Google'ın okuduğu yapısal veri açıklaması, diğeri yazı özetleri ve blog kartlarıydı. İkisini de bu PR ile düzelttim.
- **Canlı kontrol:** 54 İngilizce sayfanın hepsi açılıyor ve hiçbirinde hatalı ifade kalmadı. Türkçe sayfalar, URL'ler ve title'lar değişmedi.
- **Bilerek dokunmadıklarım:** "SPSS Process Macro Assignment" H1'i ve bazı zayıf İngilizce açıklamalar. Örneğin ölçek geliştirme sayfası ve "self-concept" yazısı. Bunlar hatalı çeviri değil, yalnızca daha iyi yazılabilirler.


## U2 taslakları

Üç sayfanın Türkçe ve İngilizce taslakları ekteki belgede. Mevcut metin aynen kalıyor, yalnızca yeni bölümler ekleniyor. Title, H1, açıklama ve URL değişmiyor, yönlendirme de yok.


| Sayfa | Şimdi (TR) | Taslak (TR) |
| :-- | :-- | :-- |
| Akademik Danışmanlık | 258 kelime | 694 kelime |
| Nitel Veri Analizi | 337 kelime | 1083 kelime |
| Tez Danışmanlığı | 350 kelime | 849 kelime |

Akademik Danışmanlık 800 kelime hedefinin biraz altında kaldı. Metni şişirmemek için böyle bıraktım.

## Senden 6 cevap

Bu cümleler işleyişinizle ilgili, kendim doğrulayamıyorum:

1. Görüşmeler yalnızca çevrim içi mi yapılıyor?
2. Ücret aşamaya, kapsama ve görüşme sayısına göre mi belirleniyor?
3. Görüşme dökümlerini araştırmacı mı hazırlıyor, yoksa siz döküm desteği veriyor musunuz?
4. Veri gizliliği cümlesi uygulamanıza uyuyor mu? Cümlede şu öneri var: veri paylaşılmadan önce kişiyi tanıtan bilgiler çıkarılmalı. Etik kurul paylaşımı kısıtlıyorsa çalışma yolu birlikte belirleniyor.
5. Tezin yalnızca bir bölümü için de danışmanlık veriyor musunuz?
6. İngilizce yazılan tezlere geri bildirim veriyor musunuz?

Taslakları ve bu 6 cevabı onaylarsan içerikleri siteye uygularım. Sonra yerelde test edip ayrı bir PR açarım. U2 bittikten sonra sırada Paket 2 (GA4) ve İngilizce URL geçişi var.

---

# Makalemi benim adıma yazar mısınız?, Tematik Analiz Adım Adım, Benzerlik oranımı düşürür müsünüz? kısmı çıkarılsın.

Akademik Çalışmalarda Yapay Zekâ Kullanımını Şeffaf Beyan Etme, İngilizce Tez Yazımında Akademik Dil Rehberi ve Tez Sunumunu Geliştirme ve Savunma Provası linkleri hangi adrese yöneliyor; önce bunları netleştirelim, henüz hiçbir şeye başlama

Üç link de doğrudan çalışan blog yazılarına gidiyor; arada yönlendirme yok. Üçü de yalnızca Tez Danışmanlığı sayfasının SSS bölümünde geçiyor.

## Linklerin gittiği adresler

| Linkin metni | Türkçe adres | İngilizce adres |
| :-- | :-- | :-- |
| Akademik Çalışmalarda Yapay Zekâ Kullanımını Şeffaf Beyan Etme | `/blog/yapay-zeka-bypass` | `/en/blog/yapay-zeka-bypass` |
| İngilizce Tez Yazımında Akademik Dil Rehberi | `/blog/ingilizce-tez-yazma` | `/en/blog/ingilizce-tez-yazma` |
| Tez Sunumunu Geliştirme ve Savunma Provası | `/blog/tez-sunumu-hazirlama` | `/en/blog/tez-sunumu-hazirlama` |

Canlı sitede kontrol ettiklerim:

- **Açılma:** 6 adresin hepsi doğrudan açılıyor (200 kodu), yönlendirme yok.
- **Başlık:** Her sayfanın başlığı ve H1'i, link metniyle birebir aynı.
- **Dizin:** Hepsi site haritasında var, Google'a kapalı değil ("index, follow") ve canonical sayfanın kendisini gösteriyor.

Dikkat etmen gereken bir nokta var: Yapay zekâ yazısının adresinde "bypass" kelimesi geçiyor. Yazının içeriği ise etik çerçevede. Açıklaması şöyle diyor: "Yapay zekâyı tespit sistemlerini atlatmak için değil; kurum kurallarına uygun, doğrulanabilir ve şeffaf biçimde kullanmayı öğrenin." Adresi değiştirmek yönlendirme gerektirir, bu yüzden dokunmuyorum. Bu adrese link verilmesini istemezsen, o soruyu veya yalnızca linki çıkarabiliriz.

## Çıkarılacak bölümler

Not aldım; henüz taslağa dokunmadım. Sen "başla" deyince şunları yapacağım:

- **Akademik Danışmanlık:** "Makalemi benim adıma yazar mısınız?" sorusu çıkacak.
- **Nitel Veri Analizi:** "Tematik Analiz Adım Adım" bölümü çıkacak. Braun ve Clarke (2006) yalnızca bu bölümde geçtiği için kaynakçadan da çıkacak; kaynakça 6'dan 5 kaynağa inecek. Braun ve Clarke (2021) başka bir bölümde de geçtiği için kalacak.
- **Tez Danışmanlığı:** "Benzerlik oranımı düşürür müsünüz?" sorusu çıkacak. Bu soruyla birlikte benzerlik raporu yazısına giden link de gidecek.

Çıkarmaları hem Türkçe hem İngilizce sürümde yapacağım.

Yapay zekâ yazısının linki kalsın mı?

---

# Görüşmeler yalnızca çevrim içi mi yapılıyor? Evet

Ücret aşamaya, kapsama ve görüşme sayısına göre mi belirleniyor? Evet
Görüşme dökümlerini araştırmacı mı hazırlıyor, yoksa siz döküm desteği veriyor musunuz? Araştırmacıdan talep ediyoruz; ama yardım talebiniz varsa detaylar için iletişime geçebilliriz (buraad iletişim formuna link ver)
Veri gizliliği cümlesi uygulamanıza uyuyor mu? Cümlede şu öneri var: veri paylaşılmadan önce kişiyi tanıtan bilgiler çıkarılmalı. Etik kurul paylaşımı kısıtlıyorsa çalışma yolu birlikte belirleniyor. Evet
Tezin yalnızca bir bölümü için de danışmanlık veriyor musunuz? Evet.
İngilizce yazılan tezlere geri bildirim veriyor musunuz? Evet, Türkçe yazılan tezler için de geri bildirim sunuyoruz.

Akademik Danışmanlık: "Makalemi benim adıma yazar mısınız?" sorusu çıkacak.
Nitel Veri Analizi: "Tematik Analiz Adım Adım" bölümü çıkacak. Braun ve Clarke (2006) yalnızca bu bölümde geçtiği için kaynakçadan da çıkacak; kaynakça 6'dan 5 kaynağa inecek. Braun ve Clarke (2021) başka bir bölümde de geçtiği için kalacak.
Tez Danışmanlığı: "Benzerlik oranımı düşürür müsünüz?" sorusu çıkacak. Bu soruyla birlikte benzerlik raporu yazısına giden link de gidecek.
Çıkarmaları hem Türkçe hem İngilizce sürümde yap.
Yapay zekâ yazısının linki kalsın.

Tamam, tüm taslaklara onay veriyorum bu şekliyle...Gerekli değişiklikleri yapabilirsin.

sleep 15; for i in $(seq 1 14); do o=$(gh pr checks 27 --repo myniqx/kutupakademi 2>\&1 | grep -v "Preview Comments"); ec … çalıştırıldı

---

# [PR \#27](https://github.com/myniqx/kutupakademi/pull/27) (U2: üç hizmet sayfasına onaylanan yeni bölümler) main'e birleştirilsin mi? Yerel test temiz, Vercel kontrolü başarılı.: Evet, birleştir

U2 canlıda. Akademik danışmanlık, nitel veri analizi ve tez danışmanlığı sayfalarına, Türkçe ve İngilizce olarak, onayladığın yeni bölümler eklendi ([PR \#27](https://github.com/myniqx/kutupakademi/pull/27)).

## Canlı kontrol

- **Altı sayfa:** Hepsi açılıyor. Yeni bölümler ve tablolar görünüyor.
- **Değişmeyenler:** Title, H1, açıklama ve canonical, değişiklikten önceki canlı durumla birebir aynı. URL değişmedi, yönlendirme yok.
- **Çıkardığımız bölümler:** "Makalemi benim adıma yazar mısınız?", "Tematik Analiz Adım Adım" ve "Benzerlik oranımı düşürür müsünüz?" sayfada yok.
- **Cevapların:**
    - Döküm cevabında iletişim formuna link var.
    - Dil sorusu artık Türkçe ve İngilizce tezleri birlikte kapsıyor.
- **Kaynakça:** Nitel sayfasında 5 kaynak kaldı. Hepsi metindeki atıflarla eşleşiyor.
- **Site haritası:** 102 adresin hepsi sorunsuz açılıyor.


## Sırada ne var

- Google yeni içeriği kendi taramasında görecek. Normal sayfalar için elle dizine ekleme isteği göndermiyorum. Pazartesi günkü haftalık kontrol bu sayfaları da izleyecek.
- Sana hatırlatmam gereken iki iş vardı, sırası geldi:

1. **Paket 2 (GA4 ölçüm planı):** Daha önce duraklatmıştık.
2. **İngilizce URL geçişi:** Yönlendirme gerektirdiği için çok dikkatli planlanması gereken iş.

Hangisiyle devam edelim? İkisinde de önce planı sana sunarım, onayın olmadan hiçbir şeye başlamam.

---

# ben öncelikle senden şu durum "İngilizce URL geçişi: Yönlendirme gerektirdiği için çok dikkatli planlanması gereken iş." ile ilgili genel bir durum bilgisi almak istiyorum, yalın sade bir dilde açıkla durumu, ve ne yapılması lazım, bu durumun olası risklari nelerdir, bunları yine kaynaklara dayandırarak bir açıklama getirir misin ve bir taslak lan hazırlar mısın?

Benim önerim şimdilik İngilizce adresleri değiştirmemek. Değiştirmenin faydası küçük, riski ise gerçek. Sitede hiçbir şeyi değiştirmedim; durumu, riskleri ve taslak planı ekteki belgede topladım.

## Durum

- **Sorun:** İngilizce sayfalar Türkçe adresleri kullanıyor, başlarına sadece `/en/` ekleniyor. Örnek: `/en/tez-danismanligi`. Ubersuggest'in 54 uyarısının 44'ü bu yüzden çıkıyor.
- **Geçiş ne demek:** Bu adresleri İngilizceye çevirmek, örneğin `/en/thesis-consulting`. Eski adres kalıcı yönlendirmeyle yenisine gider. 45–46 adres değişir; iletişim, fiyat talebi ve hakkımızda sayfaları hariç tutulur.
- **Search Console'a göre (Eylül–Kasım):** Sitenin tıklamalarının yaklaşık %30'u İngilizce sayfalardan geliyor. Bunun neredeyse tamamı tek bir sayfadan, G\*Power sayfasından.
- **Türkçe adres engel olmuyor:** G\*Power sayfası Türkçe adresine rağmen "what is g power in research" aramasında ortalama 1. sırada.


## Ne yapılması gerekir

Geçiş yapılırsa şunların hepsi birlikte güncellenmeli:[^26_1]

1. Her eski adres tek adımda yeni adrese yönlenmeli.
2. Site içindeki bağlantılar yeni adrese çevrilmeli.
3. Canonical, site haritası ve Türkçe–İngilizce dil eşleşmesi (hreflang) yeni adrese göre düzenlenmeli.
4. Yönlendirmeler en az 1 yıl, tercihen süresiz tutulmalı.

## Başlıca riskler

- **Geçici düşüş:** Taşıma sırasında sıralamalar dalgalanır. Yeni adreslerin yerleşmesi birkaç hafta sürer. En çok G\*Power sayfası etkilenir.[^26_1]
- **Fayda küçük:** Google'a göre adresteki kelimelerin sıralamaya etkisi neredeyse yok.[^26_26]
- **Google'dan John Mueller da önermiyor:** Kritik değilse mevcut adresleri değiştirmemeyi söylüyor. Ona göre her şey doğru yapılsa bile sayfa ancak eski yerine döner.[^26_13][^26_15]
- **Teknik hatalar:** Yanlış hedefe yönlendirme, zincir yönlendirme ve bozulan dil eşleşmesi. Dil eşleşmesi iki yönlü değilse Google onu yok sayar.[^26_4]
- **Geri almak zor:** Geri dönmek ikinci bir taşıma demektir.[^26_2]


## Taslak plan

Belgede dört seçenek var. Önerim şimdilik hiç taşımamak. Yeni İngilizce sayfalar açılacaksa onları baştan İngilizce adresle açmak.

Yine de geçiş isterseniz plan kademeli:

1. **Hazırlık:** Önce GA4 ölçümü (Paket 2) kurulur.
2. **Adres tablosu:** Eski ve yeni adresler satır satır yazılır, her satırı siz onaylarsınız.
3. **Test:** Her şey önce test ortamında denenir.
4. **Pilot:** 3 blog yazısı taşınır ve 4–6 hafta izlenir.
5. **Kalan sayfalar:** Pilot başarılıysa geri kalan 42 adres taşınır.

G\*Power sayfası en sona kalır; önerim onun adresine hiç dokunmamak. Belgede geri dönüş planı ve hangi durumda duracağımız da yazılı.

## Sizden kararlar

1. Hangi seçenek: A (taşımamak), B (sadece yeni sayfalar), C (kademeli) veya D (hepsi birden)?
2. C seçilirse: G\*Power sayfası ve iletişim, fiyat talebi, hakkımızda sayfaları dışarıda kalsın mı?
3. C seçilirse: Önce GA4 ölçümü kurulsun mu?

Bu kararlarınızı verene kadar hiçbir uygulamaya başlamıyorum.

Belge proje dosyalarına da kaydedildi: `ingilizce-url-gecisi/ingilizce-url-gecisi-taslak-plan.md`

<span style="display:none">[^26_10][^26_11][^26_12][^26_14][^26_16][^26_17][^26_18][^26_19][^26_20][^26_21][^26_22][^26_23][^26_24][^26_25][^26_27][^26_28][^26_29][^26_3][^26_30][^26_31][^26_32][^26_33][^26_34][^26_35][^26_36][^26_37][^26_38][^26_39][^26_5][^26_6][^26_7][^26_8][^26_9]</span>

<div align="center">⁂</div>

[^26_1]: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes

[^26_2]: https://developers.google.com/search/docs/crawling-indexing/301-redirects

[^26_3]: https://developers.google.com/search/docs/crawling-indexing/url-structure

[^26_4]: https://developers.google.com/search/docs/specialty/international/localized-versions

[^26_5]: https://www.seroundtable.com/google-words-url-very-light-weight-factor-31081.html

[^26_6]: https://ahrefs.com/seo/glossary/url-slug

[^26_7]: https://www.seroundtable.com/google-keywords-in-urls-a-small-ranking-factor-21577.html

[^26_8]: https://www.searchenginejournal.com/ranking-factors/urls/

[^26_9]: https://www.searchenginejournal.com/stop-words-in-url/464774/

[^26_10]: https://www.searchenginejournal.com/seo/seo-myths/

[^26_11]: https://searchengineland.com/seo-friendly-urls-what-you-need-to-know-457531

[^26_12]: https://www.seroundtable.com/google-keywords-in-urls-overrated-23525.html

[^26_13]: https://www.seroundtable.com/google-change-urls-luck-34312.html

[^26_14]: https://searchengineland.com/guide/url-slug

[^26_15]: https://www.seroundtable.com/google-keywords-urls-seo-29981.html

[^26_16]: https://support.google.com/webmasters/thread/121201636/url-structure?hl=en

[^26_17]: https://www.searchenginejournal.com/technical-seo/url-structure/

[^26_18]: https://www.searchenginejournal.com/google-launches-a-video-series-for-odd-technical-seo-questions/592952/

[^26_19]: https://searchengineland.com/change-url-seo-389209

[^26_20]: https://patrickstox.com/technical-seo/website-structure/url-structure/

[^26_21]: https://ecommercetuners.com/are-keywords-in-urls-a-google-ranking-factor/

[^26_22]: https://www.searchenginejournal.com/how-to-spot-seo-myths-26-common-seo-myths-debunked/518468

[^26_23]: https://stormingsolutions.com/hub/seo-friendly-url

[^26_24]: https://boldist.co/search-engine-marketing/how-to-use-keywords-in-url/

[^26_25]: https://next-intl.dev/docs/routing/configuration

[^26_26]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide

[^26_27]: pplx://memory/5eeb07b9-3f1b-4c89-bb02-5aff89dfa0f2

[^26_28]: pplx://memory/2e0b3aab-d9cb-4f88-8c7a-debf767d2423

[^26_29]: pplx://memory/709698f9-4732-4073-a3f5-d6fd46b90bc1

[^26_30]: pplx://memory/3bf78d2b-b245-49f3-9e0c-ce4b8c9ff8f3

[^26_31]: pplx://memory/a5bade62-d3f4-4e58-8a16-9c298771ec74

[^26_32]: pplx://memory/2accb7a5-7024-43aa-a465-0ac1a0d37153

[^26_33]: pplx://memory/2c944f2f-46e2-4b2c-8025-87cf673869b2

[^26_34]: pplx://memory/11395de7-cd83-4f02-850b-26b7e4951494

[^26_35]: pplx://memory/5aabdb94-7f4b-41e2-a38a-38c365e84822

[^26_36]: pplx://memory/21dc56a1-6d25-44c4-a5fb-68099e549c9e

[^26_37]: pplx://memory/cd70a543-3cf4-4370-98f9-73799fbe0712

[^26_38]: pplx://memory/b399685d-dbfb-4faa-8e34-9fdccb9345d5

[^26_39]: pplx://memory/cae9832c-d51b-461f-96a7-47d410cf8597


---

# bu URL geçiş taslka plan yine de b yerde kalsın, ben daha önce yönlendirme yapmıştım ve hakkaten çok kötü olmuştu; sayfalar birbirini ezmeye başlamıştı, bunun sıralamaya hiçbir etkisi yoksa kalsın bu şekliyle; bundan sonraki sayfaları ona göre hazırlarız...

Paket 2 (GA4 ölçüm planı) uygularsak, burada yapacağıımız değişşikliklerin mevcut doğru yapılmış SEO ayarlarına ve gOOGLE ads ayarlarına bir zarar verme ihtimali var mı? Bilhassa şuan google ads tarafında da belli ölçümler alınıyor?

Kararınızı not ettim: mevcut İngilizce adreslere dokunmuyoruz. Taslak plan proje dosyalarında başvuru belgesi olarak duruyor. Yeni İngilizce sayfaları baştan İngilizce adresle açacağız.

Kısa cevap: Paket 2'nin SEO ayarlarına zarar verme ihtimali yok denecek kadar düşük. Google Ads tarafında bilerek yapılan bir değişiklik var: dönüşüm sayıları doğru sayılmaya başlayacak. Bu kontrollü yapılırsa bugün doğru çalışan ölçümler bozulmaz.

## SEO tarafı

- **Değişecekler:**
    - Siteye görünmeyen küçük bir kod eklenir. Bu kod formun başarıyla gönderildiğini ve WhatsApp ile telefon tıklamalarını kaydeder.
    - Telefon bağlantısının yazımı düzeltilir. Ekranda görünen numara aynı kalır.
- **Değişmeyecekler:** Adresler, başlıklar, açıklamalar, canonical, hreflang, site haritası, robots, içerik ve yönlendirmeler.
- **Ek etiket yok:** GA4 ve GTM zaten sitede yüklü, yeni bir takip etiketi eklenmiyor.
- **Kontrol:** Yayından önce 108 sayfayı yine önce ve sonra olarak karşılaştırırım.


## Google Ads tarafı

Bugün canlı GTM'e tekrar baktım; 6 dönüşüm etiketi var:

- WhatsApp ve telefon etiketleri doğru çalışıyor.
- Bir etiket her sayfa açılışında dönüşüm sayıyor.
- İki etiket boş form denemelerini bile çift sayıyor.
- Bir etiket hiç çalışmıyor.

Plan aynı dönüşüm işlemlerini koruyor, sadece onları neyin tetiklediği değişiyor. Böylece Ads'teki geçmiş aynı satırlarda devam eder; WhatsApp ve telefon ölçümü de kesilmez.


| Risk | Önlem |
| :-- | :-- |
| Birincil dönüşümler değişirse teklifte kısa süreli dalgalanma olabilir. İkincil işlemlerdeki değişiklik teklifi etkilemez[^27_24]. | Değişiklik hafta başında yapılır, 1–2 hafta izlenir. |
| Ads'teki dönüşüm sayısı düşer. | Bu bir kayıp değil, şişmiş sayının düzelmesi. |
| Geçiş anında ölçüm boşluğu veya çift sayım olabilir. | Önce kod yayına çıkar; yeni olaylar eski etiketleri tetiklemez. GTM aynı gün güncellenir ve Tag Assistant ile kontrol edilir. |
| Hedef belirtilmeyen bir GA4 olayı, sayfadaki tüm Google hedeflerine gider[^27_1]. Bu durumda Ads'e istenmeyen veri gidebilir. | Yeni önlem: olaylar sadece GA4 kimliğine (`G-ZLCFFD6H9R`) gönderilir. |
| GA4'ten içe aktarılan dönüşümler Ads etiketleriyle aynı talebi iki kez sayabilir. | Google bunları zaten ikincil olarak açıyor[^27_25]. İkincil bırakırız. |
| Bir şey ters giderse geri dönmek gerekir. | GTM'de önceki sürüm tekrar yayınlanabilir[^27_23]. Yeni önlem: Ads'te hiçbir işlem silinmez, sadece duraklatılır veya ikincile alınır. |

## Sizden gereken bilgi

Bağlı Google Ads hesabında (550-932-7156) Haziran 2024'ten bu yana hiç kampanya ya da veri görünmüyor. Ölçümler muhtemelen başka bir hesapta alınıyor; Ads riskini netleştirmem için o hesabı görmem gerekiyor. Ads ekranından şunların ekran görüntüsü yeterli:

1. Sağ üstteki hesap numarası.
2. Aktif kampanyalar ve teklif stratejileri.
3. Hedefler > Dönüşümler > Özet sayfasında hangi işlemlerin "birincil" olduğu.

Bu bilgi gelince iki yeni önlemi Paket 2 planına ekleyip onayınıza sunarım. O zamana kadar hiçbir şeyi değiştirmiyorum.

<span style="display:none">[^27_10][^27_11][^27_12][^27_13][^27_14][^27_15][^27_16][^27_17][^27_18][^27_19][^27_2][^27_20][^27_21][^27_22][^27_26][^27_27][^27_28][^27_29][^27_3][^27_30][^27_31][^27_32][^27_33][^27_34][^27_35][^27_36][^27_37][^27_38][^27_39][^27_4][^27_40][^27_41][^27_42][^27_43][^27_44][^27_45][^27_46][^27_47][^27_48][^27_49][^27_5][^27_50][^27_51][^27_52][^27_53][^27_54][^27_55][^27_56][^27_57][^27_58][^27_59][^27_6][^27_60][^27_61][^27_62][^27_63][^27_64][^27_7][^27_8][^27_9]</span>

<div align="center">⁂</div>

[^27_1]: https://developers.google.com/tag-platform/gtagjs/routing

[^27_2]: https://support.google.com/google-ads/answer/11461796

[^27_3]: https://support.google.com/google-ads/answer/10632359?hl=en-GB

[^27_4]: https://support.google.com/google-ads/answer/2375435?hl=en

[^27_5]: https://measurebase.com/resources/google-ads-duplicate-conversions

[^27_6]: https://digitalmarketingdan.com/how-to-import-ga4-analytics-conversions-into-google-ads-a-step-by-step-tutorial/

[^27_7]: https://support.google.com/analytics/answer/11053134?hl=en

[^27_8]: https://growthsparx.com/blog/fix-duplicate-conversions-ga4-google-ads.html

[^27_9]: https://support.google.com/analytics/answer/10632359?hl=en

[^27_10]: https://abdulkayium.com/blog/google-ads-import-ga4-conversions

[^27_11]: https://temperandforge.com/resources/marketing/paid-acquisition/google-ads-conversion-tracking

[^27_12]: https://support.google.com/google-ads/answer/16560108?hl=en-GB

[^27_13]: https://1920agency.com/blog/google-ads-conversion-tracking-ga4-import-vs-google-tag/

[^27_14]: https://support.google.com/google-ads/answer/12495138?hl=en

[^27_15]: https://support.google.com/google-ads/thread/233368143/duplicate-conversions-from-ga4?hl=en

[^27_16]: https://support.google.com/google-ads/answer/9520128?hl=en

[^27_17]: https://www.singlegrain.com/blog-posts/analytics/google-ads-conversion-tracking-troubleshooting-and-setup/

[^27_18]: https://whitead.digital/wiki/google_ads/ga4-google-ads-import

[^27_19]: https://support.google.com/google-ads/answer/10632359?visit_id=638834100246610690-252537645\&rd=1

[^27_20]: https://www.linkedin.com/pulse/how-connect-ga4-events-google-ads-conversion-actions-correctly-alam-qi5vc

[^27_21]: https://dev.to/fireshiftai/duplicate-google-ads-conversions-in-gtm-how-to-find-them-1dai

[^27_22]: https://impactlinq.com/google-ads-conversion-tracking-tag-vs-ga4-import/

[^27_23]: https://support.google.com/tagmanager/answer/6107163

[^27_24]: https://support.google.com/google-ads/answer/18867814?hl=en

[^27_25]: https://support.google.com/google-ads/answer/10632359?hl=en

[^27_26]: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes

[^27_27]: https://developers.google.com/search/docs/crawling-indexing/301-redirects

[^27_28]: https://developers.google.com/search/docs/crawling-indexing/url-structure

[^27_29]: https://developers.google.com/search/docs/specialty/international/localized-versions

[^27_30]: https://www.seroundtable.com/google-words-url-very-light-weight-factor-31081.html

[^27_31]: https://ahrefs.com/seo/glossary/url-slug

[^27_32]: https://www.seroundtable.com/google-keywords-in-urls-a-small-ranking-factor-21577.html

[^27_33]: https://www.searchenginejournal.com/ranking-factors/urls/

[^27_34]: https://www.searchenginejournal.com/stop-words-in-url/464774/

[^27_35]: https://www.searchenginejournal.com/seo/seo-myths/

[^27_36]: https://searchengineland.com/seo-friendly-urls-what-you-need-to-know-457531

[^27_37]: https://www.seroundtable.com/google-keywords-in-urls-overrated-23525.html

[^27_38]: https://www.seroundtable.com/google-change-urls-luck-34312.html

[^27_39]: https://searchengineland.com/guide/url-slug

[^27_40]: https://www.seroundtable.com/google-keywords-urls-seo-29981.html

[^27_41]: https://support.google.com/webmasters/thread/121201636/url-structure?hl=en

[^27_42]: https://www.searchenginejournal.com/technical-seo/url-structure/

[^27_43]: https://www.searchenginejournal.com/google-launches-a-video-series-for-odd-technical-seo-questions/592952/

[^27_44]: https://searchengineland.com/change-url-seo-389209

[^27_45]: https://patrickstox.com/technical-seo/website-structure/url-structure/

[^27_46]: https://ecommercetuners.com/are-keywords-in-urls-a-google-ranking-factor/

[^27_47]: https://www.searchenginejournal.com/how-to-spot-seo-myths-26-common-seo-myths-debunked/518468

[^27_48]: https://stormingsolutions.com/hub/seo-friendly-url

[^27_49]: https://boldist.co/search-engine-marketing/how-to-use-keywords-in-url/

[^27_50]: https://next-intl.dev/docs/routing/configuration

[^27_51]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide

[^27_52]: pplx://memory/5eeb07b9-3f1b-4c89-bb02-5aff89dfa0f2

[^27_53]: pplx://memory/2e0b3aab-d9cb-4f88-8c7a-debf767d2423

[^27_54]: pplx://memory/709698f9-4732-4073-a3f5-d6fd46b90bc1

[^27_55]: pplx://memory/3bf78d2b-b245-49f3-9e0c-ce4b8c9ff8f3

[^27_56]: pplx://memory/a5bade62-d3f4-4e58-8a16-9c298771ec74

[^27_57]: pplx://memory/2accb7a5-7024-43aa-a465-0ac1a0d37153

[^27_58]: pplx://memory/2c944f2f-46e2-4b2c-8025-87cf673869b2

[^27_59]: pplx://memory/11395de7-cd83-4f02-850b-26b7e4951494

[^27_60]: pplx://memory/5aabdb94-7f4b-41e2-a38a-38c365e84822

[^27_61]: pplx://memory/21dc56a1-6d25-44c4-a5fb-68099e549c9e

[^27_62]: pplx://memory/cd70a543-3cf4-4370-98f9-73799fbe0712

[^27_63]: pplx://memory/b399685d-dbfb-4faa-8e34-9fdccb9345d5

[^27_64]: pplx://memory/cae9832c-d51b-461f-96a7-47d410cf8597


---

# Eski veri falan yok; ayrıca google ads uzmanına sormam lazım bunu? Biz ne yapmak için bu değişklikleri yapmak istiyoruz ve bu durum google ads de mevcut kurulumlara bir zararı olma ihtimali nedir? Buna ilişkin bir kısa mesaj metni yazar mısın?

Şimdi paket 2 yerine bu SEO GEO raporu hakkında konuşalım...Bu rapor doprultusunda hemen bir eylem planı taslağı raporu hazırlar mısın?

Evet, uzmana sormanı öneririm. Hangi dönüşümlerin birincil olduğunu ve aktif kampanya olup olmadığını yalnızca o net söyleyebilir. Bağlı Ads hesabında Haziran 2024'ten beri kampanya ya da veri görünmüyor. Gerçekten hiç kampanya yoksa risk çok düşük. Google dönüşümü yalnızca reklama tıklayan biri işlemi tamamlarsa kaydeder.[^28_1]

## Ads uzmanına mesaj

```
Merhaba,

kutupakademi.com'un ölçüm kurulumunu düzeltmek istiyoruz. Google Ads tarafına etkisini senin onaylamanı rica ediyorum.

Amaç: Gerçek talepleri doğru saymak. Şu an bazı dönüşüm etiketleri form gönderilmese bile, hatta her sayfa açılışında tetikleniyor. Bunları sitedeki koddan gelen üç net olaya bağlamak istiyoruz: form başarıyla gönderildi, WhatsApp tıklaması, telefon tıklaması.

Mevcut durum (GTM-W7TS48WD, sürüm 5, AW-17635189549):
- VeW3CK244_sbEK3GjtlB her sayfa yüklemesinde tetikleniyor.
- uWW2CK79h9YbEK3GjtlB ve pAvLCIjM4fsbEK3GjtlB her form gönderme denemesinde ikisi birden tetikleniyor (çift sayım, geçersiz formlar dahil).
- JWeQCNKV8fsbEK3GjtlB (WhatsApp) ve CpPACKrr4_sbEK3GjtlB (telefon) doğru çalışıyor.
- yQfaCKv9h9YbEK3GjtlB (Click to Chat) hiç tetiklenmiyor.
- GA4 (G-ZLCFFD6H9R) sitede kodla kurulu, GTM'de GA4 etiketi yok.

Ne yapacağız:
- Ads'teki dönüşüm işlemleri ve etiketleri aynı kalır. Yalnız GTM'deki tetikleyiciler değişir.
- Gereksiz etiketler silinmez, duraklatılır.
- GA4 olayları yalnız GA4'e gider, Ads'e çift kayıt düşmez.
- GA4 olaylarını Ads'e birincil dönüşüm olarak almayız.
- Sorun çıkarsa GTM'de önceki sürüme dönülebilir.

Olası etki: Sahte ve çift sayımlar bittiği için dönüşüm sayısı düşer. Akıllı teklif kullanan aktif bir kampanya varsa kısa süreli dalgalanma olabilir. Bizim gördüğümüz hesapta (550-932-7156) Haziran 2024'ten beri kampanya ve veri yok.

Senden teyit istediğim konular:
1. AW-17635189549 hangi Ads hesabına ait? Aktif kampanya var mı, teklif stratejisi ne?
2. Hangi dönüşüm işlemleri birincil, hangi etiket hangi işleme ait?
3. Sayfa yüklemesindeki VeW3... etiketini duraklatalım mı?
4. İki form etiketinden hangisi kalsın?
5. WhatsApp ve telefon birincil mi, ikincil mi olsun?
6. Değişiklik için uygun bir zaman var mı?

Teşekkürler.
```


## Eylem planı özeti

Raporun 14 önceliğini bugün canlı sitede kontrol ettim. 5'i tamamlanmış, 3'ü kısmen yapılmış, 6'sı hâlâ açık. Ara notta "5 tamam, 5 kısmen, 4 açık" demiştim, o sayım yanlıştı. Doğrusu bu.

- **Tamamlananlar:**
    - eski adreslerin yönlendirilmesi;
    - www yönlendirmesinin kalıcı hale gelmesi;
    - SPSS çift adresinin giderilmesi;
    - İngilizce dil yönlendirmesinin kapatılması;
    - ince sayfaların genişletilmesi.
- **En büyük açık:** Türkçe blogun 32 yazısından yalnız 8'i Google dizininde.
- **Yeni bulgu:** blog yazılarında ziyaretçiye "Yazar: seo" yazısı görünüyor.
- **Değişen durum:** eski barındırma adresi artık açılıyor ama yalnızca bir bekleme sayfası gösteriyor. Bunu geliştirici arkadaşına iletmek gerekiyor.

Kalan işler dört aşamada:

1. **Aşama 0 (sen, yaklaşık 20 dakika):** Search Console'da "Manuel İşlemler" raporuna bakmak, Bing Webmaster Tools'u kurmak, uzman bilgilerini toplamak.
2. **Aşama 1 (URL değişmez):**
    - sayfaların başına kısa ve net tanım paragrafları;
    - sayfalar arası metin içi linkler;
    - yazar adının düzeltilmesi;
    - sayfaları yavaşlatan ikon paketinin küçültülmesi.
3. **Aşama 2:** blog yazılarını genişletmek.
4. **Aşama 3:** yeni rehberler (ilk öneri "SPSS nedir"). Yeni adreste açılacakları için yönlendirme gerekmez.
5. **Aşama 4:** uzman sayfaları, site dışı profiller ve gerçek bağlantılar kazanmak.

Raporun "blog yazılarını birleştirip yönlendir" önerisini varsayılan plandan çıkardım. Senin yönlendirme deneyimin nedeniyle önce yazıları genişletip 6-8 hafta ölçmeyi öneriyorum. Kurallarına uymayan öneriler de plana alınmadı: dönüşüm sayfaları, keywords etiketi, Vercel ve dizine ekleme isteği.

## Senden beklenen kararlar

1. Aşama 1 ile başlayalım mı? Onaylarsan ilk olarak tanım paragraflarının metin taslağını hazırlarım.
2. Blog için hangisi: genişletmek (URL değişmez) mi, birleştirip yönlendirmek mi?
3. Blogda görünen yazar adı ne olsun? Geçici olarak "Kutup Akademi Editör Ekibi" uygun mu?

Ayrıntılar ekteki "Kutup Akademi SEO ve GEO Eylem Planı Taslağı" belgesinde. Henüz hiçbir şey uygulanmadı.

<span style="display:none">[^28_10][^28_11][^28_12][^28_13][^28_14][^28_15][^28_16][^28_17][^28_18][^28_19][^28_2][^28_20][^28_21][^28_22][^28_23][^28_24][^28_25][^28_26][^28_27][^28_28][^28_29][^28_3][^28_30][^28_31][^28_32][^28_33][^28_34][^28_35][^28_36][^28_37][^28_38][^28_39][^28_4][^28_40][^28_41][^28_42][^28_43][^28_44][^28_45][^28_46][^28_47][^28_48][^28_49][^28_5][^28_50][^28_51][^28_52][^28_53][^28_54][^28_55][^28_56][^28_57][^28_58][^28_59][^28_6][^28_60][^28_61][^28_62][^28_63][^28_64][^28_65][^28_66][^28_7][^28_8][^28_9]</span>

<div align="center">⁂</div>

[^28_1]: https://support.google.com/google-ads/answer/1722022?hl=en

[^28_2]: https://support.google.com/webmasters/answer/2648487?hl=en

[^28_3]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide

[^28_4]: https://developers.google.com/tag-platform/gtagjs/routing

[^28_5]: https://support.google.com/google-ads/answer/11461796

[^28_6]: https://support.google.com/google-ads/answer/10632359?hl=en-GB

[^28_7]: https://support.google.com/google-ads/answer/2375435?hl=en

[^28_8]: https://measurebase.com/resources/google-ads-duplicate-conversions

[^28_9]: https://digitalmarketingdan.com/how-to-import-ga4-analytics-conversions-into-google-ads-a-step-by-step-tutorial/

[^28_10]: https://support.google.com/analytics/answer/11053134?hl=en

[^28_11]: https://growthsparx.com/blog/fix-duplicate-conversions-ga4-google-ads.html

[^28_12]: https://support.google.com/analytics/answer/10632359?hl=en

[^28_13]: https://abdulkayium.com/blog/google-ads-import-ga4-conversions

[^28_14]: https://temperandforge.com/resources/marketing/paid-acquisition/google-ads-conversion-tracking

[^28_15]: https://support.google.com/google-ads/answer/16560108?hl=en-GB

[^28_16]: https://1920agency.com/blog/google-ads-conversion-tracking-ga4-import-vs-google-tag/

[^28_17]: https://support.google.com/google-ads/answer/12495138?hl=en

[^28_18]: https://support.google.com/google-ads/thread/233368143/duplicate-conversions-from-ga4?hl=en

[^28_19]: https://support.google.com/google-ads/answer/9520128?hl=en

[^28_20]: https://www.singlegrain.com/blog-posts/analytics/google-ads-conversion-tracking-troubleshooting-and-setup/

[^28_21]: https://whitead.digital/wiki/google_ads/ga4-google-ads-import

[^28_22]: https://support.google.com/google-ads/answer/10632359?visit_id=638834100246610690-252537645\&rd=1

[^28_23]: https://www.linkedin.com/pulse/how-connect-ga4-events-google-ads-conversion-actions-correctly-alam-qi5vc

[^28_24]: https://dev.to/fireshiftai/duplicate-google-ads-conversions-in-gtm-how-to-find-them-1dai

[^28_25]: https://impactlinq.com/google-ads-conversion-tracking-tag-vs-ga4-import/

[^28_26]: https://support.google.com/tagmanager/answer/6107163

[^28_27]: https://support.google.com/google-ads/answer/18867814?hl=en

[^28_28]: https://support.google.com/google-ads/answer/10632359?hl=en

[^28_29]: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes

[^28_30]: https://developers.google.com/search/docs/crawling-indexing/301-redirects

[^28_31]: https://developers.google.com/search/docs/crawling-indexing/url-structure

[^28_32]: https://developers.google.com/search/docs/specialty/international/localized-versions

[^28_33]: https://www.seroundtable.com/google-words-url-very-light-weight-factor-31081.html

[^28_34]: https://ahrefs.com/seo/glossary/url-slug

[^28_35]: https://www.seroundtable.com/google-keywords-in-urls-a-small-ranking-factor-21577.html

[^28_36]: https://www.searchenginejournal.com/ranking-factors/urls/

[^28_37]: https://www.searchenginejournal.com/stop-words-in-url/464774/

[^28_38]: https://www.searchenginejournal.com/seo/seo-myths/

[^28_39]: https://searchengineland.com/seo-friendly-urls-what-you-need-to-know-457531

[^28_40]: https://www.seroundtable.com/google-keywords-in-urls-overrated-23525.html

[^28_41]: https://www.seroundtable.com/google-change-urls-luck-34312.html

[^28_42]: https://searchengineland.com/guide/url-slug

[^28_43]: https://www.seroundtable.com/google-keywords-urls-seo-29981.html

[^28_44]: https://support.google.com/webmasters/thread/121201636/url-structure?hl=en

[^28_45]: https://www.searchenginejournal.com/technical-seo/url-structure/

[^28_46]: https://www.searchenginejournal.com/google-launches-a-video-series-for-odd-technical-seo-questions/592952/

[^28_47]: https://searchengineland.com/change-url-seo-389209

[^28_48]: https://patrickstox.com/technical-seo/website-structure/url-structure/

[^28_49]: https://ecommercetuners.com/are-keywords-in-urls-a-google-ranking-factor/

[^28_50]: https://www.searchenginejournal.com/how-to-spot-seo-myths-26-common-seo-myths-debunked/518468

[^28_51]: https://stormingsolutions.com/hub/seo-friendly-url

[^28_52]: https://boldist.co/search-engine-marketing/how-to-use-keywords-in-url/

[^28_53]: https://next-intl.dev/docs/routing/configuration

[^28_54]: pplx://memory/5eeb07b9-3f1b-4c89-bb02-5aff89dfa0f2

[^28_55]: pplx://memory/2e0b3aab-d9cb-4f88-8c7a-debf767d2423

[^28_56]: pplx://memory/709698f9-4732-4073-a3f5-d6fd46b90bc1

[^28_57]: pplx://memory/3bf78d2b-b245-49f3-9e0c-ce4b8c9ff8f3

[^28_58]: pplx://memory/a5bade62-d3f4-4e58-8a16-9c298771ec74

[^28_59]: pplx://memory/2accb7a5-7024-43aa-a465-0ac1a0d37153

[^28_60]: pplx://memory/2c944f2f-46e2-4b2c-8025-87cf673869b2

[^28_61]: pplx://memory/11395de7-cd83-4f02-850b-26b7e4951494

[^28_62]: pplx://memory/5aabdb94-7f4b-41e2-a38a-38c365e84822

[^28_63]: pplx://memory/21dc56a1-6d25-44c4-a5fb-68099e549c9e

[^28_64]: pplx://memory/cd70a543-3cf4-4370-98f9-73799fbe0712

[^28_65]: pplx://memory/b399685d-dbfb-4faa-8e34-9fdccb9345d5

[^28_66]: pplx://memory/cae9832c-d51b-461f-96a7-47d410cf8597


---

# benim kurallarım neymiş yaa, onları bi söyler misin?

"Kuralların" derken, birlikte çalışırken senin verdiğin kararları ve talimatları kastettim. Plana bunlara göre yön verdim. Hepsi aşağıda:

## Onay ve iş akışı

1. Hiçbir plan ya da içerik sen görüp onaylamadan uygulanmaz.
2. Teknik işi ben yaparım: dal açmak, commit atmak, PR hazırlamak.
3. Bir PR'ın ana koda (main) alınması için her seferinde, PR numarası ve linkiyle ayrıca onay alırım.
4. Commit ve PR metinleri Türkçe olur ve senin GitHub adınla atılır.

## Dokunulmayacak yerler

5. Vercel'e dokunmam, çünkü orayı geliştirici arkadaşın yönetiyor. Yalnızca durumunu okuyabilirim.
6. Search Console'daki sitemap kayıtlarını senin onayın olmadan silmem.
7. Normal sayfalar için Google'a "dizine ekle" isteği göndermem.
8. Fiyat talebi, iletişim ve hakkımızda sayfalarında değişiklik yapmam, ama bu sayfalara link verebilirim. Senin sözünle: "Hayır, bu sayfalar ile ilgili de mevcutta bir değişiklik yapma."
9. Meta keywords etiketi olduğu gibi kalır. Kaldırılmasını onaylamamıştın.

## URL ve yönlendirme

10. URL değişikliğinde çok dikkatli olunur. Yeni bir URL gerekirse yönlendirme mutlaka yapılır. Daha önce yaşadığın yönlendirme sorunları nedeniyle bunu özellikle istemiştin.
11. Mevcut İngilizce sayfaların Türkçe adresleri aynı kalır. Bundan sonra açılacak yeni İngilizce sayfalara baştan İngilizce adres verilir.

Bunlardan herhangi birini değiştirmek ya da kaldırmak istersen söylemen yeterli. Plan da ona göre güncellenir.

<span style="display:none">[^29_1][^29_10][^29_11][^29_12][^29_13][^29_14][^29_15][^29_16][^29_17][^29_18][^29_19][^29_2][^29_20][^29_21][^29_22][^29_23][^29_24][^29_25][^29_26][^29_27][^29_28][^29_29][^29_3][^29_30][^29_31][^29_32][^29_33][^29_34][^29_35][^29_36][^29_37][^29_38][^29_39][^29_4][^29_40][^29_41][^29_42][^29_43][^29_44][^29_45][^29_46][^29_47][^29_48][^29_49][^29_5][^29_50][^29_51][^29_52][^29_53][^29_54][^29_55][^29_56][^29_57][^29_58][^29_59][^29_6][^29_60][^29_61][^29_62][^29_63][^29_64][^29_65][^29_66][^29_7][^29_8][^29_9]</span>

<div align="center">⁂</div>

[^29_1]: https://support.google.com/google-ads/answer/1722022?hl=en

[^29_2]: https://support.google.com/webmasters/answer/2648487?hl=en

[^29_3]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide

[^29_4]: https://developers.google.com/tag-platform/gtagjs/routing

[^29_5]: https://support.google.com/google-ads/answer/11461796

[^29_6]: https://support.google.com/google-ads/answer/10632359?hl=en-GB

[^29_7]: https://support.google.com/google-ads/answer/2375435?hl=en

[^29_8]: https://measurebase.com/resources/google-ads-duplicate-conversions

[^29_9]: https://digitalmarketingdan.com/how-to-import-ga4-analytics-conversions-into-google-ads-a-step-by-step-tutorial/

[^29_10]: https://support.google.com/analytics/answer/11053134?hl=en

[^29_11]: https://growthsparx.com/blog/fix-duplicate-conversions-ga4-google-ads.html

[^29_12]: https://support.google.com/analytics/answer/10632359?hl=en

[^29_13]: https://abdulkayium.com/blog/google-ads-import-ga4-conversions

[^29_14]: https://temperandforge.com/resources/marketing/paid-acquisition/google-ads-conversion-tracking

[^29_15]: https://support.google.com/google-ads/answer/16560108?hl=en-GB

[^29_16]: https://1920agency.com/blog/google-ads-conversion-tracking-ga4-import-vs-google-tag/

[^29_17]: https://support.google.com/google-ads/answer/12495138?hl=en

[^29_18]: https://support.google.com/google-ads/thread/233368143/duplicate-conversions-from-ga4?hl=en

[^29_19]: https://support.google.com/google-ads/answer/9520128?hl=en

[^29_20]: https://www.singlegrain.com/blog-posts/analytics/google-ads-conversion-tracking-troubleshooting-and-setup/

[^29_21]: https://whitead.digital/wiki/google_ads/ga4-google-ads-import

[^29_22]: https://support.google.com/google-ads/answer/10632359?visit_id=638834100246610690-252537645\&rd=1

[^29_23]: https://www.linkedin.com/pulse/how-connect-ga4-events-google-ads-conversion-actions-correctly-alam-qi5vc

[^29_24]: https://dev.to/fireshiftai/duplicate-google-ads-conversions-in-gtm-how-to-find-them-1dai

[^29_25]: https://impactlinq.com/google-ads-conversion-tracking-tag-vs-ga4-import/

[^29_26]: https://support.google.com/tagmanager/answer/6107163

[^29_27]: https://support.google.com/google-ads/answer/18867814?hl=en

[^29_28]: https://support.google.com/google-ads/answer/10632359?hl=en

[^29_29]: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes

[^29_30]: https://developers.google.com/search/docs/crawling-indexing/301-redirects

[^29_31]: https://developers.google.com/search/docs/crawling-indexing/url-structure

[^29_32]: https://developers.google.com/search/docs/specialty/international/localized-versions

[^29_33]: https://www.seroundtable.com/google-words-url-very-light-weight-factor-31081.html

[^29_34]: https://ahrefs.com/seo/glossary/url-slug

[^29_35]: https://www.seroundtable.com/google-keywords-in-urls-a-small-ranking-factor-21577.html

[^29_36]: https://www.searchenginejournal.com/ranking-factors/urls/

[^29_37]: https://www.searchenginejournal.com/stop-words-in-url/464774/

[^29_38]: https://www.searchenginejournal.com/seo/seo-myths/

[^29_39]: https://searchengineland.com/seo-friendly-urls-what-you-need-to-know-457531

[^29_40]: https://www.seroundtable.com/google-keywords-in-urls-overrated-23525.html

[^29_41]: https://www.seroundtable.com/google-change-urls-luck-34312.html

[^29_42]: https://searchengineland.com/guide/url-slug

[^29_43]: https://www.seroundtable.com/google-keywords-urls-seo-29981.html

[^29_44]: https://support.google.com/webmasters/thread/121201636/url-structure?hl=en

[^29_45]: https://www.searchenginejournal.com/technical-seo/url-structure/

[^29_46]: https://www.searchenginejournal.com/google-launches-a-video-series-for-odd-technical-seo-questions/592952/

[^29_47]: https://searchengineland.com/change-url-seo-389209

[^29_48]: https://patrickstox.com/technical-seo/website-structure/url-structure/

[^29_49]: https://ecommercetuners.com/are-keywords-in-urls-a-google-ranking-factor/

[^29_50]: https://www.searchenginejournal.com/how-to-spot-seo-myths-26-common-seo-myths-debunked/518468

[^29_51]: https://stormingsolutions.com/hub/seo-friendly-url

[^29_52]: https://boldist.co/search-engine-marketing/how-to-use-keywords-in-url/

[^29_53]: https://next-intl.dev/docs/routing/configuration

[^29_54]: pplx://memory/5eeb07b9-3f1b-4c89-bb02-5aff89dfa0f2

[^29_55]: pplx://memory/2e0b3aab-d9cb-4f88-8c7a-debf767d2423

[^29_56]: pplx://memory/709698f9-4732-4073-a3f5-d6fd46b90bc1

[^29_57]: pplx://memory/3bf78d2b-b245-49f3-9e0c-ce4b8c9ff8f3

[^29_58]: pplx://memory/a5bade62-d3f4-4e58-8a16-9c298771ec74

[^29_59]: pplx://memory/2accb7a5-7024-43aa-a465-0ac1a0d37153

[^29_60]: pplx://memory/2c944f2f-46e2-4b2c-8025-87cf673869b2

[^29_61]: pplx://memory/11395de7-cd83-4f02-850b-26b7e4951494

[^29_62]: pplx://memory/5aabdb94-7f4b-41e2-a38a-38c365e84822

[^29_63]: pplx://memory/21dc56a1-6d25-44c4-a5fb-68099e549c9e

[^29_64]: pplx://memory/cd70a543-3cf4-4370-98f9-73799fbe0712

[^29_65]: pplx://memory/b399685d-dbfb-4faa-8e34-9fdccb9345d5

[^29_66]: pplx://memory/cae9832c-d51b-461f-96a7-47d410cf8597


---

# Aşama 0 ile ilgili neyi nasıl yapacağımı ben bilmiyorum? Sen bunları yapabilir misin, illa benim mi yapmam lazım?

Hayır, çoğunu senin yapman gerekmiyor. Sadece okuma gerektiren işleri bitirdim, değişiklik gerektiren iki iş için onayını bekliyorum. Senin tarayıcında Search Console'a erişimi olan hesap kutupakademiads@gmail.com'du, kontrolü o hesapla yaptım.

## Yaptıklarım

**1. Manuel işlem ve güvenlik kontrolü (bitti).** Search Console'da hem www'li hem www'siz mülkte iki rapor da "Hiçbir sorun algılanmadı" diyor. Bu durumda spam linkler için bir şey yapmaya gerek yok. Google, link reddetme aracını yalnız manuel işlem varsa ya da gelmesi bekleniyorsa öneriyor.[^30_7]

**2. bolgegazetesi.com linki (bitti, bir sorun çıktı).** Haber sitemize 3 link veriyor:

- "yapısal eşitlik modellemesi" linki doğru sayfaya ulaşıyor.
- "SPSS tez analizi" ve "SPSS analizi yapan yerler" linkleri `/spss-analizi-yaptirma-hizmeti/` adresine gidiyor. Bu adres 404 veriyor, yani en değerli 3 linkimizden birinin gücü boşa gidiyor.

Çözüm: bu ölü adresi `/spss-analizi-yaptirma` sayfasına yönlendiren tek bir kural eklemek. Var olan hiçbir sayfanın adresi değişmez, sadece çalışmayan bir adres canlı sayfaya bağlanır.

## Onayını bekleyen işler

**3. Ubersuggest istemi.** Rapordaki 3 istemden ikisi (meta analiz ve bibliyometrik analiz) zaten izleniyor. Değişecek tek şey, Power BI isteminin yerine şu istemi koymak: "G\*Power ile örneklem büyüklüğü hesaplama için en iyi danışmanlık hizmeti hangisi?" Bunu ben yapabilirim. Aylık 100 hakkın 1'ini kullanır. Bir de şunu sormam gerek: Power BI senin ayrı bir hizmetin mi? Öyleyse istemi silmeyelim.

**4. Bing Webmaster Tools.** Kurulumu senin tarayıcında ben yürütebilirim. Yalnız Bing'e Search Console verilerini okuma izni vermek gerekiyor. Bu bir üçüncü taraf izni olduğu için onay ekranına tıklamanı isteyeceğim. Öncelik düşük, istersen sonraya bırakabiliriz.

## Sadece senin yapabileceğin

**5. Uzman bilgileri.** Gerçek kişileri yalnız sen bilirsin. Acelesi yok, Aşama 4'te lazım olacak. Hazır olduğunda kişi başına şunlar yeterli:

- ad soyad;
- unvan;
- uzmanlık alanı;
- ORCID ya da Google Scholar linki;
- sitede adının gösterilmesine izin verip vermediği.

Kısaca senden üç cevap bekliyorum: 404 yönlendirme kuralını ekleyeyim mi, Ubersuggest istemini değiştireyim mi (Power BI senin hizmetin mi), Bing'i şimdi mi yoksa sonra mı kuralım?

<span style="display:none">[^30_1][^30_10][^30_11][^30_12][^30_13][^30_14][^30_15][^30_16][^30_17][^30_18][^30_19][^30_2][^30_20][^30_21][^30_22][^30_23][^30_24][^30_25][^30_26][^30_27][^30_28][^30_29][^30_3][^30_30][^30_31][^30_32][^30_33][^30_34][^30_35][^30_36][^30_37][^30_38][^30_39][^30_4][^30_40][^30_41][^30_42][^30_43][^30_44][^30_45][^30_46][^30_47][^30_48][^30_49][^30_5][^30_50][^30_51][^30_52][^30_53][^30_54][^30_55][^30_56][^30_57][^30_58][^30_59][^30_6][^30_60][^30_61][^30_62][^30_63][^30_64][^30_65][^30_66][^30_67][^30_68][^30_69][^30_70][^30_71][^30_8][^30_9]</span>

<div align="center">⁂</div>

[^30_1]: https://www.bolgegazetesi.com/kutup-akademi-ile-akademik-basariya-ulasin-65637

[^30_2]: https://search.google.com/search-console/not-verified

[^30_3]: https://search.google.com/u/1/search-console/not-verified

[^30_4]: https://search.google.com/u/2/search-console/manual-actions

[^30_5]: https://search.google.com/u/2/search-console/security-issues

[^30_6]: https://support.google.com/google-ads/answer/1722022?hl=en

[^30_7]: https://support.google.com/webmasters/answer/2648487?hl=en

[^30_8]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide

[^30_9]: https://developers.google.com/tag-platform/gtagjs/routing

[^30_10]: https://support.google.com/google-ads/answer/11461796

[^30_11]: https://support.google.com/google-ads/answer/10632359?hl=en-GB

[^30_12]: https://support.google.com/google-ads/answer/2375435?hl=en

[^30_13]: https://measurebase.com/resources/google-ads-duplicate-conversions

[^30_14]: https://digitalmarketingdan.com/how-to-import-ga4-analytics-conversions-into-google-ads-a-step-by-step-tutorial/

[^30_15]: https://support.google.com/analytics/answer/11053134?hl=en

[^30_16]: https://growthsparx.com/blog/fix-duplicate-conversions-ga4-google-ads.html

[^30_17]: https://support.google.com/analytics/answer/10632359?hl=en

[^30_18]: https://abdulkayium.com/blog/google-ads-import-ga4-conversions

[^30_19]: https://temperandforge.com/resources/marketing/paid-acquisition/google-ads-conversion-tracking

[^30_20]: https://support.google.com/google-ads/answer/16560108?hl=en-GB

[^30_21]: https://1920agency.com/blog/google-ads-conversion-tracking-ga4-import-vs-google-tag/

[^30_22]: https://support.google.com/google-ads/answer/12495138?hl=en

[^30_23]: https://support.google.com/google-ads/thread/233368143/duplicate-conversions-from-ga4?hl=en

[^30_24]: https://support.google.com/google-ads/answer/9520128?hl=en

[^30_25]: https://www.singlegrain.com/blog-posts/analytics/google-ads-conversion-tracking-troubleshooting-and-setup/

[^30_26]: https://whitead.digital/wiki/google_ads/ga4-google-ads-import

[^30_27]: https://support.google.com/google-ads/answer/10632359?visit_id=638834100246610690-252537645\&rd=1

[^30_28]: https://www.linkedin.com/pulse/how-connect-ga4-events-google-ads-conversion-actions-correctly-alam-qi5vc

[^30_29]: https://dev.to/fireshiftai/duplicate-google-ads-conversions-in-gtm-how-to-find-them-1dai

[^30_30]: https://impactlinq.com/google-ads-conversion-tracking-tag-vs-ga4-import/

[^30_31]: https://support.google.com/tagmanager/answer/6107163

[^30_32]: https://support.google.com/google-ads/answer/18867814?hl=en

[^30_33]: https://support.google.com/google-ads/answer/10632359?hl=en

[^30_34]: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes

[^30_35]: https://developers.google.com/search/docs/crawling-indexing/301-redirects

[^30_36]: https://developers.google.com/search/docs/crawling-indexing/url-structure

[^30_37]: https://developers.google.com/search/docs/specialty/international/localized-versions

[^30_38]: https://www.seroundtable.com/google-words-url-very-light-weight-factor-31081.html

[^30_39]: https://ahrefs.com/seo/glossary/url-slug

[^30_40]: https://www.seroundtable.com/google-keywords-in-urls-a-small-ranking-factor-21577.html

[^30_41]: https://www.searchenginejournal.com/ranking-factors/urls/

[^30_42]: https://www.searchenginejournal.com/stop-words-in-url/464774/

[^30_43]: https://www.searchenginejournal.com/seo/seo-myths/

[^30_44]: https://searchengineland.com/seo-friendly-urls-what-you-need-to-know-457531

[^30_45]: https://www.seroundtable.com/google-keywords-in-urls-overrated-23525.html

[^30_46]: https://www.seroundtable.com/google-change-urls-luck-34312.html

[^30_47]: https://searchengineland.com/guide/url-slug

[^30_48]: https://www.seroundtable.com/google-keywords-urls-seo-29981.html

[^30_49]: https://support.google.com/webmasters/thread/121201636/url-structure?hl=en

[^30_50]: https://www.searchenginejournal.com/technical-seo/url-structure/

[^30_51]: https://www.searchenginejournal.com/google-launches-a-video-series-for-odd-technical-seo-questions/592952/

[^30_52]: https://searchengineland.com/change-url-seo-389209

[^30_53]: https://patrickstox.com/technical-seo/website-structure/url-structure/

[^30_54]: https://ecommercetuners.com/are-keywords-in-urls-a-google-ranking-factor/

[^30_55]: https://www.searchenginejournal.com/how-to-spot-seo-myths-26-common-seo-myths-debunked/518468

[^30_56]: https://stormingsolutions.com/hub/seo-friendly-url

[^30_57]: https://boldist.co/search-engine-marketing/how-to-use-keywords-in-url/

[^30_58]: https://next-intl.dev/docs/routing/configuration

[^30_59]: pplx://memory/5eeb07b9-3f1b-4c89-bb02-5aff89dfa0f2

[^30_60]: pplx://memory/2e0b3aab-d9cb-4f88-8c7a-debf767d2423

[^30_61]: pplx://memory/709698f9-4732-4073-a3f5-d6fd46b90bc1

[^30_62]: pplx://memory/3bf78d2b-b245-49f3-9e0c-ce4b8c9ff8f3

[^30_63]: pplx://memory/a5bade62-d3f4-4e58-8a16-9c298771ec74

[^30_64]: pplx://memory/2accb7a5-7024-43aa-a465-0ac1a0d37153

[^30_65]: pplx://memory/2c944f2f-46e2-4b2c-8025-87cf673869b2

[^30_66]: pplx://memory/11395de7-cd83-4f02-850b-26b7e4951494

[^30_67]: pplx://memory/5aabdb94-7f4b-41e2-a38a-38c365e84822

[^30_68]: pplx://memory/21dc56a1-6d25-44c4-a5fb-68099e549c9e

[^30_69]: pplx://memory/cd70a543-3cf4-4370-98f9-73799fbe0712

[^30_70]: pplx://memory/b399685d-dbfb-4faa-8e34-9fdccb9345d5

[^30_71]: pplx://memory/cae9832c-d51b-461f-96a7-47d410cf8597


---

# bolgegazetesi.com erişimi: Bu görev için izin ver

İzin için teşekkürler. Ama bolgegazetesi.com kontrolü zaten tamamlanmıştı, o yüzden tekrarlanacak bir şey kalmadı. Search Console kontrolleri de bitti.

Bulgular aynı:

- **bolgegazetesi.com:** Haberde sitemize 3 link var. "Yapısal eşitlik modellemesi" linki doğru sayfaya ulaşıyor. Diğer iki link `/spss-analizi-yaptirma-hizmeti/` adresine gidiyor ve bu adres 404 hatası veriyor.
- **Search Console:** www'li ve www'siz mülklerin ikisinde de manuel işlem ve güvenlik sorunu yok.

Devam etmek için senden üç cevap bekliyorum:

1. **404 adresi:** `/spss-analizi-yaptirma-hizmeti` adresini `/spss-analizi-yaptirma` sayfasına yönlendiren tek kuralı ekleyeyim mi? Var olan hiçbir sayfanın adresi değişmez. Onaylarsan önce PR açarım, birleştirmek için ayrıca onayını isterim.
2. **Ubersuggest:** Power BI isteminin yerine G\*Power istemini koyayım mı? Power BI senin ayrı bir hizmetinse dokunmam.
3. **Bing Webmaster Tools:** Şimdi mi kuralım, yoksa sonraya mı bırakalım?

---

# \<q>

> 3. Ubersuggest istemi. Rapordaki 3 istemden ikisi (meta analiz ve bibliyometrik analiz) zaten izleniyor. Değişecek tek şey, Power BI isteminin yerine şu istemi koymak: "G\*Power ile örneklem büyüklüğü hesaplama için en iyi danışmanlık hizmeti hangisi?" Bunu ben yapabilirim. Aylık 100 hakkın 1'ini kullanır. Bir de şunu sormam gerek: Power BI senin ayrı bir hizmetin mi? Öyleyse istemi silmeyelim.

> 4. Bing Webmaster Tools. Kurulumu senin tarayıcında ben yürütebilirim. Yalnız Bing'e Search Console verilerini okuma izni vermek gerekiyor. Bu bir üçüncü taraf izni olduğu için onay ekranına tıklamanı isteyeceğim. Öncelik düşük, istersen sonraya bırakabiliriz.

> 5. Uzman bilgileri. Gerçek kişileri yalnız sen bilirsin. Acelesi yok, Aşama 4'te lazım olacak. Hazır olduğunda kişi başına şunlar yeterli:ad soyad;unvan;uzmanlık alanı;ORCID ya da Google Scholar linki;sitede adının gösterilmesine izin verip vermediği.

> 1. Manuel işlem ve güvenlik kontrolü (bitti). Search Console'da hem www'li hem www'siz mülkte iki rapor da "Hiçbir sorun algılanmadı" diyor. Bu durumda spam linkler için bir şey yapmaya gerek yok. Google, link reddetme aracını yalnız manuel işlem varsa ya da gelmesi bekleniyorsa öneriyor.

\</q> Yap, Power BI için ileride hizmet listesine eklemeyi düşünüyorum...Ama şuan bu istemi silebilirisn...Onay ekranına tıklayaıp sana onay verebilrim, yapılması gereknleri yapıp, gerisiini Allah'a havale edelim...Uzman billgileri için isim soy isim vermen gerek yok şimdiik, ancak, psikometri alanından mezunu, test geliştirme ve uygulama uzmanı, biyoistatistik uzmanlarının olduğu bir ekibiz...Herkes doktoralı...bu şekide yazabilirsin hakkımızda bölümüne...Manuel işlem için ise şuaşamada ne yapılaması gerekiyor bilemedim, ama kaynaklara göre hareket edelim, onlara göre ne yapılması gerekiyorsa onları yapalım...Başlayabilirsin

Ekranında iki onay kutusu bekliyor:

1. **Ubersuggest:** Power BI isteminin yerine G\*Power isteminin konması. Diğer 9 istem ve 10 rakip aynen kalıyor.
2. **bing.com:** Benim senin tarayıcında Bing Webmaster Tools'u kullanmama izin.

İkisini de onayladığında kaldığım yerden devam edeceğim. Sonra şunları yapacağım:

- Bing kurulumu sırasında Google onay ekranı çıkınca, oraya tıklaman için sana haber vereceğim.
- Manuel işlemler kontrolü için Google'ın kaynaklarına göre ne yapılması gerektiğini sana kısaca anlatacağım. İki mülkte de manuel işlem çıkmadığı için büyük ihtimalle yapılacak bir şey yok.
- Hakkımızda sayfası için ekip tanıtım metnini hazırlayacağım. Bu metinde isim kullanmayacağım; psikometri, test geliştirme ve uygulama, biyoistatistik uzmanlarından oluşan, tamamı doktoralı bir ekip olarak yazacağım. Uygulamadan önce metni onayına sunacağım.

---

# bing.com erişimi: Bu görev için izin ver

Reading bing.com

<span style="display:none">[^33_1]</span>

<div align="center">⁂</div>

[^33_1]: https://www.bing.com/webmasters/about


---

# Choose approval scope: Always allow in thread

Bing'de "Google ile oturum aç" seçeneğini seçtim. Tarayıcında Google'ın hesap seçme penceresi açıldı. Senden iki şey rica ediyorum:

1. **İzin:** Ekranındaki kutuda, accounts.google.com sitesini kullanmama izin ver.
2. **Hesap seçimi ve onay:** Google penceresinde kutupakademiads@gmail.com hesabını seç. Search Console'a erişimi olan hesap bu. Bing izin isterse onayla. Bitince bana "tamam" yazman yeterli.

Ubersuggest değişikliği için onayın geldi ama servis şu an geçici bir hata veriyor (503). Bing işi bitince bir kez daha deneyeceğim.

<span style="display:none">[^34_1][^34_2]</span>

<div align="center">⁂</div>

[^34_1]: https://www.bing.com/webmasters/about

[^34_2]: https://accounts.google.com/v3/signin/accountchooser


---

# Access to accounts.google.com: Allow for this task

Aşama 0 bitti. Siteye henüz hiçbir şey uygulanmadı. Ekip metni, yazar adı ve tek bir yönlendirme önerisi taslak belgede onayını bekliyor.

<span style="display:none">[^35_1][^35_2][^35_3][^35_4][^35_5][^35_6][^35_7]</span>

<div align="center">⁂</div>

[^35_1]: https://accounts.google.com/v3/signin/accountchooser

[^35_2]: https://accounts.google.com/v3/signin/challenge/dp

[^35_3]: https://accounts.google.com/signin/oauth/id

[^35_4]: https://www.bing.com/webmasters

[^35_5]: https://accounts.google.com/signin/oauth/v3/consent

[^35_6]: https://www.bing.com/webmasters/sitemaps

[^35_7]: https://support.google.com/webmasters/answer/9044175?hl=en


---

# "Kutup Akademi Aşama 0 Sonuçları ve Ekip Metni Taslağı" belgesindeki taslaklardan hangilerini uygulayayım? Hepsi için tek PR açarım, birleştirmeden önce ayrıca onayını alırım.: Ekibimiz metni, Yazar adı, Tek yönlendirme, Bing eski sitemapler

Ran for i in $(seq 1 8); do s=$(gh api repos/myniqx/kutupakademi/commits/d4b6b4d/statuses -q '.[^36_0].state'); echo "\$(date +%T …

<span style="display:none">[^36_1]</span>

<div align="center">⁂</div>

[^36_1]: https://www.bing.com/webmasters/sitemaps


---

# [PR \#28](https://github.com/myniqx/kutupakademi/pull/28) main'e birleştirilsin mi? İçinde Hakkımızda ekip bölümü, blog yazar adı ve tek yönlendirme var.: Birleştir

Aşama 0 bitti. [PR \#28](https://github.com/myniqx/kutupakademi/pull/28) main'e birleştirildi ve canlı sitede kontrol edildi.

## Yapılanlar

1. **Hakkımızda:** Türkçe ve İngilizce sayfaya isimsiz bir "Ekibimiz" bölümü eklendi. Bölüm, ekibin tamamının doktoralı olduğunu ve psikometri, test geliştirme ve uygulama, biyoistatistik alanlarını anlatıyor. Ölçek geliştirme, G\*Power ve SPSS veri analizi sayfalarına giden 3 bağlantı doğrudan açılıyor. Sayfadaki diğer metinler, istatistikler ve formlar değişmedi.
2. **Blog yazar adı:** 62 yazının tamamında yazar artık "Kutup Akademi Uzman Ekibi" olarak görünüyor, İngilizcede "Kutup Akademi Expert Team". Daha önce "seo" yazıyordu. Veritabanına dokunulmadı.
3. **Yönlendirme:** bolgegazetesi.com'daki haberin kırık linki artık 404 vermiyor, SPSS analizi yaptırma sayfasına gidiyor. Var olan hiçbir sayfanın adresi değişmedi.
4. **Bing:** 3 eski WordPress sitemap kaydı silindi. Yalnız sitemap.xml kaldı ve hata sayısı 0. Search Console'daki kayıtlara dokunulmadı.
5. **Daha önce bitenler:** Ubersuggest'te Power BI istemi yerine G\*Power istemi kondu. Bing Webmaster Tools kuruldu. Manuel işlem kontrolünde sorun çıkmadı.
6. **Manuel işlem için:** Yapılacak bir şey yok. Bağlantı reddetme aracı ancak manuel işlem varsa ya da bekleniyorsa öneriliyor ([Google](https://support.google.com/webmasters/answer/2648487?hl=en)). Ayda bir Manuel İşlemler raporuna bakmak yeterli.

Ana sayfa, blog, iletişim, fiyat talebi ve sitemap sayfaları normal açılıyor.

## Sıradaki adım

Aşama 1'de adres değişikliği yok. İlk iş, meta analiz, VOSviewer, G\*Power ve MAXQDA sayfalarına kısa, doğrudan tanım paragrafları yazmak. Bu metinler yapay zekâ yanıtlarında alıntılanmaya uygun olacak. Uygularsam önce taslakları onayına sunarım.

Senden iki karar bekliyorum:

- Aşama 1'e başlayayım mı?
- Blog için hangi yolu seçelim? B1, yazıları genişletip 2 rehber eklemek ve önerdiğim yol bu. B2, yazıları kalıcı yönlendirmelerle birleştirmek.

"Kutup Akademi Aşama 0 Sonuçları ve Ekip Metni Taslağı" belgesi de bu sonuçlarla güncellendi, ekte.

---

# Choose approval scope: Always allow in thread

Ubersuggest'te tekrar yapılacak bir şey yoktu, değişiklik zaten tamamlanmıştı. Ayarları yeniden açıp kontrol ettim:

- G*Power istemi listede duruyor: "G*Power ile örneklem büyüklüğü hesaplama için en iyi danışmanlık hizmeti hangisi?"
- Power BI istemi artık listede yok.
- Toplam 10 konu ve istem var. Diğer 9 istem değişmedi: SPSS, tez danışmanlığı, araştırma yöntemi, istatistiksel analiz, akademik metin, ölçek geliştirme, nitel analiz, bibliyometrik analiz ve meta analiz.

Aşama 0'ın tamamı bitti. Sırada şu iki kararın var:

- Aşama 1'e başlayayım mı? Bu aşamada adres değişikliği olmuyor.
- Blog için B1'i mi, B2'yi mi seçiyorsun? B1 benim önerim.

---

# Haberde 3 link var. "Yapısal eşitlik modellemesi" linki doğru sayfaya gidiyor. "SPSS tez analizi" ve "SPSS analizi yapan yerler" linkleri /spss-analizi-yaptirma-hizmeti/ adresine gidiyor ve bu adres 404.

Şimdi bu düzeltildi mi?

Evet, düzeldi. Haberdeki linkleri az önce tek tek tıklayarak denedim:


| Haberdeki link | Şu an nereye gidiyor | Sonuç |
| :-- | :-- | :-- |
| SPSS tez analizi | /spss-analizi-yaptirma | Açılıyor (200) |
| SPSS analizi yapan yerler | /spss-analizi-yaptirma | Açılıyor (200) |
| yapısal eşitlik modellemesi | /yapisal-esitlik-modellemesi-analizi | Açılıyor (200) |

- Önceden 404 veren iki link artık SPSS Analizi Yaptırma sayfasına gidiyor. Bu, PR \#28 ile eklenen kalıcı (308) yönlendirme sayesinde oluyor.
- Haberin kendisinde bir şey değişmedi. Linkler aynı eski adresi gösteriyor, yönlendirmeyi bizim site yapıyor. Bu yüzden haber sitesinden bir düzeltme istemene gerek yok.
- İki adım şu: önce adresin sonundaki eğik çizgi siliniyor, sonra ziyaretçi yeni sayfaya gidiyor. Bu normal ve sorun değil.

---

# Müthişsin..Aşama 1: Mevcut sayfaları güçlendirmek (URL değişmez) planı ile iligli ne yapıcaz bi daha detaylıca açıklayabilir misin?

Aşama 1'in amacı, sitede zaten olan sayfaların içeriğini iyileştirmek. Hiçbir adres değişmeyecek, yönlendirme yapılmayacak, yeni sayfa açılmayacak. Planda 5 iş vardı. Biri (1C, yazar adı) PR \#28 ile bitti, geriye 4 iş kaldı.

## Neden önce bu aşama

- Bu sayfalar Google'da zaten çıkıyor ama az tıklanıyor. Var olan sayfayı düzeltmek, yeni sayfa yazmaktan daha hızlı sonuç verir.
- Google'a göre yapay zekâ özetlerinde (AI Overviews) yer almak için ek bir teknik şart yok. Sayfanın dizinde olması ve içeriğin iyi olması yeterli ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). Bu yüzden en doğru adım içeriği netleştirmek.


## 1A. Kısa tanım paragrafları (en önemli iş)

5 sayfada "Nedir?" bölümünün ilk paragrafı yeniden yazılacak. Her sayfaya şunlar gelecek:

- 40-60 kelimelik, tek başına okununca da anlaşılan net bir tanım.
- Altında 3-5 maddelik bir "Ne zaman kullanılır?" listesi.

Sayfaları bugün tek tek kontrol ettim:


| Sayfa | Bugünkü durum |
| :-- | :-- |
| Meta analiz | Tanım var ama ikinci cümle yarım kalmış: "...yöntemidir. nicel verilerini bir araya getirerek..." |
| VOSviewer | Tanım iyi başlıyor ama hemen hizmet anlatımına geçiyor. |
| G\*Power | 60 kelimelik bir tanım var, en iyi durumdaki sayfa bu. Biraz kısaltılıp netleştirilecek. |
| MAXQDA tematik analiz | Tematik analizi tanımlamıyor. Genel bir "nitel veri analizi" cümlesiyle ve "Bu makalede" diye başlıyor. |
| SPSS analiz ücretleri | Tanımda sorun yok. Eksik olan "SPSS programı kaç TL?" sorusunun cevabı. Kısa bir bölüm eklenecek ve IBM'in resmî fiyat sayfasına link verilecek. Fiyat rakamı yazmayacağız, çünkü IBM'in fiyatları değişiyor. |

- **Küçük bir temizlik:** VOSviewer ve G\*Power sayfalarındaki bazı başlıkların sonunda görünmeyen bir karakter var. Bunlar silinecek, sayfanın görünümü değişmeyecek.
- **Değişmeyenler:** Sayfa başlıkları, H1'ler ve adresler.
- **Senin işin:** U2'de olduğu gibi Türkçe ve İngilizce metin taslağını okuyup onaylamak.


## 1B. Metin içi linkler

Menü ve alt bilgi (footer) linkleri PR \#22 ile eklendi. Eksik olan, yazının içinde konuyla ilgili bir cümleden ilgili sayfaya giden linkler. Örnekler:

- Meta analiz, yapısal eşitlik modellemesi ve ölçek sayfalarında "örneklem büyüklüğü" geçen cümleden G\*Power sayfasına link.
- SPSS sayfalarında linkler, daha önce koyduğumuz niyet ayrımına göre verilecek:
    - Analiz süreci anlatılan cümleden SPSS Veri Analizi Yaptırma sayfasına.
    - Hizmet seçimi anlatılan cümleden SPSS Analizi Yaptırma sayfasına.
    - Fiyattan söz eden cümleden SPSS Analiz Ücretleri yazısına.

Plandaki ilk halinde her şey tek sayfaya gidiyordu. Bunu bu ayrıma göre düzelttim.
- Blog yazılarından ilgili hizmet sayfasına link.

**Kurallar:**

- Bir sayfaya 1 ile 3 arasında link eklenecek.
- Link metinleri doğal kelimelerden oluşacak.
- Hedef sayfa doğrudan açılıyor (200) olmalı.
- Fiyat talebi ve iletişim sayfalarına dokunulmayacak.

**Senin işin:** "Hangi sayfa, hangi cümle, hangi hedef" tablosunu onaylamak.

## 1D. İkon paketi (sayfa hızı)

- Bugün 5 dosya, ikon kütüphanesinin tamamını yüklüyor: footer, service-card, stats-section, process-steps ve category-service-card.
- Bundan sonra yalnız kullanılan ikonlar yüklenecek. Sayfa aynı görünecek, sadece daha hafif olacak.
- PR'a değişiklikten önceki ve sonraki hız ölçümleri eklenecek.
- **Senin işin:** Yalnız PR'ı onaylamak. İçerik değişmediği için metin onayı gerekmiyor.


## 1E. Eksik H1 başlığı

- Gizlilik politikası ve kullanım koşulları sayfalarında hiç H1 yok. Bu Türkçe ve İngilizce toplam 4 sayfa demek, bugün tekrar kontrol ettim.
- Her sayfaya, sayfanın adını taşıyan bir H1 eklenecek. Metinler değişmeyecek.
- Bu küçük ve düşük öncelikli bir iş.


## Sıra ve takvim

1. 1A: önce taslak, onaydan sonra PR, sonra birleştirme onayı.
2. 1B: önce link listesi, onaydan sonra PR.
3. 1D ve 1E: ikisi de teknik iş, tek PR'da birlikte gelir.

Plandaki takvim 8-21 Aralık. Google'a göre değişikliklerin aramaya yansıması birkaç saatten birkaç aya kadar sürebilir ([Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)). Etkiyi haftalık dizin kontrolüyle ve Search Console'daki tıklama oranıyla izleyeceğiz.

Onay verirsen 1A taslağını hazırlamaya başlarım. İstersen metin onayı gerektirmeyen 1D ve 1E'yi de aynı anda ayrı bir PR olarak hazırlayabilirim.

<span style="display:none">[^40_1][^40_2][^40_3][^40_4]</span>

<div align="center">⁂</div>

[^40_1]: pplx://memory/2fe06967-2812-4f4c-ac52-5a0cddcf1914

[^40_2]: pplx://memory/c29cd7d1-d1c7-455d-a419-be03c5d34cf3

[^40_3]: pplx://memory/a5f5017d-f10d-4053-97c1-a454602257d9

[^40_4]: pplx://memory/1e4997fb-186a-4e67-9ecb-2e7400234985


---

# Kısa tanım paragrafları (en önemli iş)

5 sayfada "Nedir?" bölümünün ilk paragrafı yeniden yazılacak. Her sayfaya şunlar gelecek:
40-60 kelimelik, tek başına okununca da anlaşılan net bir tanım.
Altında 3-5 maddelik bir "Ne zaman kullanılır?" listesi.
Sayfaları bugün tek tek kontrol ettim:
SayfaBugünkü durum
SayfaBugünkü durum
Meta analiz
Tanım var ama ikinci cümle yarım kalmış: "...yöntemidir. nicel verilerini bir araya getirerek..."
VOSviewer
Tanım iyi başlıyor ama hemen hizmet anlatımına geçiyor.
GPower
60 kelimelik bir tanım var, en iyi durumdaki sayfa bu. Biraz kısaltılıp netleştirilecek.
MAXQDA tematik analiz
Tematik analizi tanımlamıyor. Genel bir "nitel veri analizi" cümlesiyle ve "Bu makalede" diye başlıyor.
SPSS analiz ücretleri
Tanımda sorun yok. Eksik olan "SPSS programı kaç TL?" sorusunun cevabı. Kısa bir bölüm eklenecek ve IBM'in resmî fiyat sayfasına link verilecek. Fiyat rakamı yazmayacağız, çünkü IBM'in fiyatları değişiyor.

peki neden bu sayfaları seçtik sadece, diğer sayfalarda durumumuz iyi mi? Onları da tarayabilri misin? Bunlar için öncelikle yine .md dosyasında bir taslak hazırlamanı rica edeceğim elbette..

asama1a-tanim-paragraflari-taslak.md paylaşılıyor

<span style="display:none">[^41_1][^41_10][^41_11][^41_12][^41_13][^41_14][^41_15][^41_16][^41_17][^41_2][^41_3][^41_4][^41_5][^41_6][^41_7][^41_8][^41_9]</span>

<div align="center">⁂</div>

[^41_1]: https://www.ibm.com/products/spss-statistics/pricing

[^41_2]: https://www.psychologie.hhu.de/arbeitsgruppen/allgemeine-psychologie-und-arbeitspsychologie/gpower

[^41_3]: https://www.vosviewer.com/

[^41_4]: https://www.maxqda.com/what-is-maxqda

[^41_5]: https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-10

[^41_6]: https://doi.org/10.1191/1478088706qp063oa

[^41_7]: pplx://memory/2fe06967-2812-4f4c-ac52-5a0cddcf1914

[^41_8]: pplx://memory/c29cd7d1-d1c7-455d-a419-be03c5d34cf3

[^41_9]: pplx://memory/a5f5017d-f10d-4053-97c1-a454602257d9

[^41_10]: pplx://memory/1e4997fb-186a-4e67-9ecb-2e7400234985

[^41_11]: pplx://memory/9d8d57b8-b048-4b0f-8675-b72ef752c93a

[^41_12]: pplx://memory/d1a67de7-257b-4d7d-bffc-e9f71fa43eec

[^41_13]: pplx://memory/6867db86-530e-404a-be36-48607d7bfd7a

[^41_14]: pplx://memory/14494cf0-36ae-47a9-8753-e5c3c06252bb

[^41_15]: pplx://memory/f58df4c0-c379-4f8f-ae84-ac588a0f36e9

[^41_16]: pplx://memory/58a16c70-3024-4390-a277-ee275cb3be8d

[^41_17]: pplx://memory/9b875bdd-49d1-42bb-b707-80b63f2f4a0d


---

# Ekteki taslaktaki hangi sayfalar için PR hazırlayayım?: Önce metinlerde düzeltme istiyorum

Anladım, hiçbir şey uygulanmadı.

Düzeltmelerinizi yazabilirsiniz. Taslaktaki sayfa numaralarını (1–10) kullanmanız yeterli. Örneğin:

- "3. G\*Power: 'ücretsiz' ifadesi kalsın, 'Heinrich Heine' kısmı çıksın"
- "9. SPSS Eğitimi: 'Kimler için uygundur?' listesine şunu ekle..."
- "6. YEM: İngilizce tanım şöyle olsun..."

Şunları da isteyebilirsiniz:

- Bir sayfayı tamamen çıkarmak.
- Bir sayfayı "Değişiklik gerekmiyor" grubundan çıkarıp listeye eklemek.
- Bir tanımı kısaltmak ya da üslubunu değiştirmek.
- Kaynak bağlantılarını sayfada göstermek veya göstermemek. Şu an yalnızca IBM bağlantısı sayfaya ekleniyor; diğer kaynaklar sadece taslakta duruyor.

Düzeltmelerinizi aldıktan sonra taslağı güncelleyip size yeniden onaya sunacağım.

---

# tamam, hepsi çok uygun devam edelim sırada ne yapıyoruz?

Vercel önizleme derlemesi başarılı oldu. Birleştirme için onayını istiyorum.

---

# [PR \#29](https://github.com/myniqx/kutupakademi/pull/29) (Aşama 1A: 10 sayfaya tanım paragrafları, TR ve EN) main dalına birleştirilsin mi?: Evet, birleştir

Sharing asama1a-tanim-paragraflari-taslak.md

---

# Aşama 1'de sıradaki hangi işle devam edelim?: 1B bağlam içi bağlantılar

Sharing asama1b-baglam-ici-baglantilar-taslak.md

<span style="display:none">[^45_1][^45_2][^45_3][^45_4][^45_5][^45_6][^45_7]</span>

<div align="center">⁂</div>

[^45_1]: https://developers.google.com/search/docs/crawling-indexing/links-crawlable

[^45_2]: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

[^45_3]: pplx://memory/cb53486c-4b27-4d76-8a40-638bc21f1e70

[^45_4]: pplx://memory/3d6afbca-686d-4809-b975-e6aa5fa15455

[^45_5]: pplx://memory/b5aa7c87-2f92-4475-9b01-ac0259221a2e

[^45_6]: pplx://memory/9d2950ce-7d5f-46b2-8fc4-8d4f957e0b71

[^45_7]: pplx://memory/097fa857-47d5-421d-8102-8785d50b77a0


---

# Ekteki Aşama 1B taslağı (27 yeni bağlantı ve 8 dil düzeltmesi) uygulansın mı?: Hepsini uygula

Vercel önizleme derlemesi başarılı. Birleştirme için onayını istiyorum.

---

# [PR \#30](https://github.com/myniqx/kutupakademi/pull/30) (Aşama 1B: 54 bağlam içi bağlantı ve 8 İngilizce dil düzeltmesi) main dalına birleştirilsin mi?: Evet, birleştir

Aşama 1B canlıda. [PR \#30](https://github.com/myniqx/kutupakademi/pull/30) birleştirildi ve Vercel canlı dağıtımı başarılı oldu.

## Değişenler

- Hizmet sayfalarına, SPSS Analiz Ücretleri yazısına ve kodda tutulan 10 blog yazısına 27 yeni bağlantı eklendi. Her bağlantı Türkçede ve İngilizcede aynı yerde, toplam 54.
- İngilizce sayfalarda Türkçe sayfaya giden 8 bağlantı artık İngilizce sürüme gidiyor.
- Hiç bağlantı almayan akademik danışmanlık sayfası artık 6 blog yazısından bağlantı alıyor.


## Canlı kontrol

- 54 bağlantının 54'ü doğru sayfaya gidiyor ve bağlantı metinleri doğru.
- Düzeltilen İngilizce sayfalarda Türkçe sayfaya giden bağlantı kalmadı.
- 43 sayfanın hepsi açılıyor, hepsinde tek H1 var ve görünen biçim hatası yok.
- Site haritasında bağlantısı değişen blog yazıları 4 Aralık tarihini gösteriyor.
- URL, title, H1, meta açıklama, hizmet sınırı kutuları ve dönüşüm sayfaları değişmedi.


## Dikkat edilecek nokta

Site haritası her dağıtımda hizmet sayfalarına o anın saatini yazıyor. Bu yüzden bu sayfalardaki gerçek değişiklik tarihi Google'a gitmiyor. Küçük bir kod düzeltmesiyle çözülüyor.

Ekteki "Kutup Akademi Aşama 1B Bağlam İçi Bağlantılar Taslağı" belgesi "Uygulandı" durumuna geçti. Sonuçlar ve açık kalan konular belgeye eklendi.

## Sıradaki seçenekler

1. Site haritası tarihini düzeltmek. Küçük ve risksiz bir iş, önerim bu.
2. 1E: Gizlilik ve kullanım koşulları sayfalarına H1 eklemek (Türkçe ve İngilizce).
3. 1D: Sitedeki simgeleri Phosphor simgeleriyle değiştirmek.
4. Veritabanındaki İngilizce blog yazılarında Türkçe sayfaya giden 29 bağlantıyı düzeltmek.

Hangisiyle devam edelim? 1 ve 2 birlikte tek PR olabilir.

---

# 1E için gizlilik ve kullanım koşulları sayfalarında H1 değişikliğini hazırla

Değişiklik yerelde hazır ve test edildi. Göndermeden önce onayını istiyorum.

---

# Gizlilik ve kullanım koşulları sayfaları (TR ve EN) metni sunucuda çizen bileşene geçecek. Böylece H1 ve tüm metin ilk HTML'de yer alacak. Metin, URL, title, meta ve H1 metinleri değişmeyecek; görünüm aynı kalacak. Dalı gönderip PR açayım mı? Birleştirme için ayrıca onayını alacağım.: Evet, PR aç

Önizleme derlemesi başarılı. Birleştirme için onayını istiyorum.

---

# [PR \#31](https://github.com/myniqx/kutupakademi/pull/31) (Aşama 1E: gizlilik ve kullanım koşulları sayfalarında H1 ve metnin sunucuda çizilmesi, TR ve EN) main dalına birleştirilsin mi?: Evet, birleştir

Aşama 1E canlıda. [PR \#31](https://github.com/myniqx/kutupakademi/pull/31) birleştirildi ve Vercel canlı dağıtımı başarılı oldu.

## Sorunun nedeni

H1 metni aslında yazılıydı ("\# Gizlilik Politikası" gibi). Ama bu iki sayfanın metni yalnızca tarayıcıda oluşturuluyordu. Sunucudan gelen ilk sayfada H1 dahil hiç metin yoktu. JavaScript çalıştırmayan SEO araçları ve bazı yapay zekâ botları bu sayfaları boş görüyordu.

## Yapılan değişiklik

- Bu iki sayfa, blog ve hizmet sayfalarının zaten kullandığı sunucu tarafı bileşene geçirildi.
- Metin, URL, title, meta açıklama ve H1 metinleri değişmedi.
- Görünüm aynı kaldı. Tek fark, içindekiler listesinin artık bulunduğun bölümü doğru işaretlemesi.


## Canlı kontrol

4 sayfanın hepsi açılıyor (gizlilik ve kullanım koşulları, TR ve EN). Sunucudan gelen ilk sayfada tek H1 var ve metin eksiksiz. Canonical ve robots ayarları değişmedi.

Ekteki "Kutup Akademi SEO ve GEO Eylem Planı Taslağı" belgesine bir "Uygulama İlerlemesi" tablosu ekledim. Tabloda 1A, 1B ve 1E tamamlandı görünüyor; 1C ve 1D bekliyor.

## Sıradaki seçenekler

1. Site haritası tarihini düzeltmek. Şu an hizmet sayfalarına her dağıtımda o anın saati yazılıyor. Küçük ve risksiz bir iş, önerim bu.
2. 1C: Bloglarda görünen "Yazar: seo" adını düzeltmek.
3. 1D: Sitedeki simgeleri yalnızca kullanılanları yükleyecek şekilde düzenlemek.
4. Veritabanındaki İngilizce blog yazılarında Türkçe sayfaya giden 29 bağlantıyı düzeltmek.

Hangisiyle devam edelim?

---

# Site haritası tarihini düzelt, 1C: Bloglarda görünen "Yazar: seo" adını düzelt ve 1D: Sitedeki simgeleri yalnızca kullanılanları yükleyecek şekilde düzenle

Üç işin hazırlığı tamamlandı (site haritası tarihleri, yazar adı kontrolü ve simge optimizasyonu) ama hiçbiri henüz gönderilmedi, sitede bir değişiklik yok. Görünüm ve adresler aynı kalırken sadece site haritası tarihleri gerçek içerik değişikliklerini yansıtacak, yazar adı için kod değişikliği gerekmiyor, simgeler ise sayfa boyutlarını önemli ölçüde küçültüyor.

---

# Site haritası tarihleri ve 1D simge düzeltmesi için 2 ayrı PR açayım mı? (1C için değişiklik gerekmiyor.) Birleştirme için her PR'ın numarası ve bağlantısıyla ayrıca onayını alacağım.: İkisini de aç

İki önizleme derlemesi de başarılı oldu. Birleştirme için onayını alıyorum.

---

# [PR \#32](https://github.com/myniqx/kutupakademi/pull/32) (site haritası tarihleri) main'e birleştirilsin mi?: Evet, birleştir

[PR \#33](https://github.com/myniqx/kutupakademi/pull/33) (yalnızca kullanılan simgeleri yükleme) main'e birleştirilsin mi?: Evet, birleştir

İki PR da birleşti ve canlıda çalışıyor: [PR \#32](https://github.com/myniqx/kutupakademi/pull/32) site haritası tarihleri, [PR \#33](https://github.com/myniqx/kutupakademi/pull/33) simge paketi. Bununla Aşama 1'in tüm işleri bitti.

## Site haritası tarihleri

- Site haritasında yine 102 adres var. Adresler ve dil bağlantıları (hreflang) değişmedi.
- Önceden blog dışındaki sayfalar her yayında o günün tarihini alıyordu. Artık her biri kendi son içerik değişikliğinin tarihini gösteriyor. Örneğin hizmet sayfaları 4 Aralık, iletişim 19 Ocak, fiyat talebi 6 Ağustos.
- Blog yazılarının tarihleri olduğu gibi kaldı.
- Blog liste sayfası 3 Aralık gösteriyor. Bugün eklenen bağlantılar yalnızca yazıların içini değiştirdi, liste sayfasındaki kartlar aynı kaldı. Bu yüzden bu tarih doğru.
- Google bu tarihleri yalnızca tutarlı ve doğruysa dikkate alıyor ([Google site haritası rehberi](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)). Bundan sonra bir sayfanın metni değişince o sayfanın kayıtlı tarihini de güncellemem gerekecek.


## Simgeler

- Sitedeki yaklaşık 3.000 simgelik paket artık hiçbir sayfada yüklenmiyor. Yalnızca kullanılan 12 simge yükleniyor.
- Sayfa başına indirilen kod miktarı yaklaşık 1 MB azaldı. Örneğin ana sayfada 1.267 KB'tan 283 KB'a indi.
- Ölçtüğüm 7 sayfada simge sayısı eskisiyle aynı, yani görünüm değişmedi.


## Yazar adı

- Ek bir değişiklik gerekmedi. Yazar adı Aşama 0'da zaten "Kutup Akademi Uzman Ekibi" olarak düzeltilmişti.
- 102 adresin hiçbirinde "seo" yazar adı yok.

Ekteki "Kutup Akademi SEO ve GEO Eylem Planı Taslağı" belgesini bu sonuçlarla güncelledim.

## Sıradaki seçenekler

1. İngilizce blog yazılarında Türkçe sayfalara giden 29 bağlantıyı düzeltmek.
2. Aşama 2: dizinde olmayan blog yazılarını genişletmek.
3. 1 Ocak 2027 civarında Search Console'da bu değişikliklerin etkisini karşılaştırmak.

---

# İngilizce blog yazılarında Türkçe sayfalara giden 29 bağlantıyı düzelt, Aşama 2: dizinde olmayan blog yazılarını genişlet...

Bağlantı düzeltmesi PR'a hazır, 1. grup taslağı da incelemene hazır. İki konuda onayını alıyorum.

<span style="display:none">[^54_1][^54_10][^54_11][^54_12][^54_13][^54_14][^54_15][^54_16][^54_17][^54_18][^54_19][^54_2][^54_20][^54_21][^54_22][^54_23][^54_24][^54_25][^54_26][^54_27][^54_28][^54_29][^54_3][^54_30][^54_31][^54_32][^54_33][^54_34][^54_35][^54_36][^54_37][^54_38][^54_39][^54_4][^54_40][^54_41][^54_42][^54_43][^54_44][^54_45][^54_46][^54_47][^54_48][^54_49][^54_5][^54_50][^54_51][^54_52][^54_53][^54_54][^54_55][^54_56][^54_57][^54_58][^54_59][^54_6][^54_60][^54_61][^54_62][^54_63][^54_64][^54_65][^54_66][^54_67][^54_68][^54_69][^54_7][^54_70][^54_71][^54_72][^54_8][^54_9]</span>

<div align="center">⁂</div>

[^54_1]: https://proje.yok.gov.tr/tr/page/635

[^54_2]: https://eski.yok.gov.tr/Documents/2024/yapay-zeka-kullanimina-dair-etik-rehber.docx

[^54_3]: https://www.yok.gov.tr/Sayfalar/Haberler/2024/yuksekogretim-kurumlari-bilimsel-arastirma-ve-yayin-faaliyetlerinde-uretken-yapay-zeka-kullanimina-dair-etik-rehber.aspx

[^54_4]: https://www.yok.gov.tr/en/Sayfalar/news/2024/cohe-has-prepared-the-ethics-guide-of-generative-artificial-intelligence-use.aspx

[^54_5]: https://kutuphane.cankaya.edu.tr/2026/03/24/yok-yapay-zeka-kullanimina-dair-etik-rehber/

[^54_6]: https://www.legal500.com/intelligence/turkey/technology/akademide-üretken-yapay-zeka-kullanımı-yükseköğretim-kurumları-bilimsel-araştırma-ve-yayın-faaliyetlerinde-üretken-yapay-zeka-kullanımına-dair-etik-rehber

[^54_7]: https://www.okan.edu.tr/ogrenme-merkezi/haber/3568/yok-yapay-zeka-etik-rehberi-yayimladi/

[^54_8]: https://www.istikbalgazetesi.com/yapay-zeka-ve-etik-uzlasi-mumkun-mu

[^54_9]: https://t24.com.tr/politika/bakan-kacir-yapay-zekyla-uretilen-yalanin-karsisina-yapay-zekyla-guclendirilmis-hakikat-kalkaniyla-cikacagiz-bayraktar-rol-ustlenmeye-hazir,1361847

[^54_10]: https://www.yenimesaj.com.tr/kuresel-egitimde-yapay-zeka-devrimi-H1622903.htm

[^54_11]: https://apastyle.apa.org/blog/cite-generative-ai-references

[^54_12]: https://apastyle.apa.org/blog/how-to-cite-chatgpt

[^54_13]: https://apastyle.apa.org/style-grammar-guidelines/references/examples/ai-references

[^54_14]: https://libguides.usc.edu/APA7th/genAI

[^54_15]: https://libanswers.snhu.edu/faq/386764

[^54_16]: https://researchguides.dartmouth.edu/citingsources/apa

[^54_17]: https://lib.lavc.edu/c.php?g=1038294\&p=9922908

[^54_18]: https://guides.library.ubc.ca/c.php?g=713622\&p=5363274

[^54_19]: https://guides.library.uwa.edu.au/apa/Gen_AI

[^54_20]: https://guides.library.ucsc.edu/c.php?g=1349850\&p=10724290

[^54_21]: https://www.nature.com/articles/s41598-026-68266-3

[^54_22]: https://www.spss-tutorials.com/spss-mediation-analysis-with-process-macro/

[^54_23]: https://dissertationstatshelper.com/blog/hayes-process-mediation-guide

[^54_24]: https://www.methodslab.uni-osnabrueck.de/en/Mediationsanalyse.html

[^54_25]: https://analisisdedatospsicologia.com/en/blog/process-macro-mediation-moderation

[^54_26]: https://pmc.ncbi.nlm.nih.gov/articles/PMC13751538/table/tab2/

[^54_27]: https://pmc.ncbi.nlm.nih.gov/articles/PMC12953094/table/T9/

[^54_28]: https://www.spss-tutorials.com/spss-process-macro-tutorial/comment-page-2/

[^54_29]: https://stats.oarc.ucla.edu/wp-content/uploads/2024/11/SPSS_PROCESS.pptx

[^54_30]: https://www.scribd.com/document/443337177/Process-Anleitung-alle-Modelle

[^54_31]: https://www.regorz-statistik.de/en/mediation_process_for_r.html

[^54_32]: http://www.nature.com/articles/s41598-026-76501-0

[^54_33]: https://uedufy.com/how-to-run-mediation-analysis-in-spss/

[^54_34]: https://web.pdx.edu/~newsomj/mvclass/ho_mediation%20example.pdf

[^54_35]: https://www.afhayes.com/public/RaLM2appS1.pdf

[^54_36]: https://uxbri.org/uxdb/methods/process-macro-hayes-for-moderation-and-mediation-20904de7/

[^54_37]: https://journals.sagepub.com/doi/suppl/10.1177/13591053231207295/suppl_file/sj-pdf-2-hpq-10.1177_13591053231207295.pdf

[^54_38]: https://zenodo.org/records/18084340

[^54_39]: https://supp.apa.org/psycarticles/supplemental/pspi0000078/PSPI20150567SupplementalMaterial.docx

[^54_40]: https://www.uio.no/studier/emner/matnat/math/STK9200/h21/hayes-2017-regression-based-statistical-mediation.pdf

[^54_41]: https://academic.oup.com/jcr/article/37/2/197/1813998

[^54_42]: https://psycnet.apa.org/record/2010-22938-001

[^54_43]: https://dukespace.lib.duke.edu/server/api/core/bitstreams/d4252173-46d3-40a2-8ac6-069e8f89e8d2/content

[^54_44]: https://www.jstor.org/stable/10.1086/651257?pq-origsite=summon

[^54_45]: https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1554563

[^54_46]: https://scholars.hkbu.edu.hk/en/publications/reconsidering-baron-and-kenny-myths-and-truths-about-mediation-an/

[^54_47]: https://www.semanticscholar.org/paper/b79aac7687fc907129babfedabbe06d193928cf4

[^54_48]: https://experts.colorado.edu/display/pubid_15143

[^54_49]: https://ouci.dntb.gov.ua/en/works/4LoGkkW7/

[^54_50]: https://www.semanticscholar.org/paper/Reconsidering-Baron-and-Kenny:-Myths-and-Truths-Zhao-Lynch/b79aac7687fc907129babfedabbe06d193928cf4

[^54_51]: https://www.methodslab.uni-osnabrueck.de/en/Moderationsanalyse.html

[^54_52]: https://researchwithfawad.com/index.php/lp-courses/hayes-process-macro-lecture-series/hayes-process-macro-model-1-moderation-with-continuous-moderator/

[^54_53]: https://imaging.mrc-cbu.cam.ac.uk/statswiki/FAQ/SobelTest?action=AttachFile\&do=get\&target=process.pdf

[^54_54]: https://is.muni.cz/el/1423/podzim2014/PSY704/50497615/hayes_2012_navod_process.pdf

[^54_55]: https://www.simplypsychology.org/moderating-variable.html

[^54_56]: https://www.akmontoya.com/\_files/ugd/0a182f_460be8a78cff4709a4045cb2a8a123df.pdf

[^54_57]: https://www.regorz-statistik.de/en/moderation_process_for_r.html

[^54_58]: https://uedufy.com/how-to-perform-moderation-analysis-in-spss/

[^54_59]: https://onlinespss.com/how-to-run-moderation-analysis-in-spss/

[^54_60]: https://www.phrasebank.manchester.ac.uk/

[^54_61]: https://www.psychologicalscience.org/journals/psychological-science/j.1467-9280.2007.01882.x/

[^54_62]: https://journals.sagepub.com/doi/10.1111/j.1467-9280.2007.01882.x

[^54_63]: https://psycnet.apa.org/record/2007-06128-012

[^54_64]: https://pubmed.ncbi.nlm.nih.gov/17444920/

[^54_65]: https://europepmc.org/articles/PMC2843527

[^54_66]: http://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve\&db=PubMed\&dopt=Abstract\&list_uids=17444920

[^54_67]: https://asu.elsevierpure.com/en/publications/required-sample-size-to-detect-the-mediated-effect/

[^54_68]: https://cir.nii.ac.jp/crid/1361418520318088704

[^54_69]: https://ouci.dntb.gov.ua/en/works/4YoQkE69/

[^54_70]: https://librarysearch.exeter.ac.uk/discovery/fulldisplay/cdi_unpaywall_primary_10_1111_j_1467_9280_2007_01882_x/44UOEX_INST:default

[^54_71]: https://www.processmacro.org/index.html

[^54_72]: https://www.afhayes.com/


---

# İngilizce yazılardaki 35 Türkçe hedefli bağlantının düzeltmesini (dal: en-blog-baglanti-dili) GitHub'a gönderip PR açayım mı?: Evet, PR aç

Ekteki 1. grup taslağını (yeni Hizmet sınırı kutuları ve kaldırılacak ifadeler dahil) onaylıyor musun?: Hepsini onaylıyorum

İki PR'ın önizleme derlemesi de başarılı ve ikisi de çakışmasız birleştirilebilir durumda. Birleştirme için onayını alıyorum.

---

# [PR \#34](https://github.com/myniqx/kutupakademi/pull/34) (İngilizce yazılarda Türkçe sayfalara giden 35 bağlantının düzeltmesi) main'e birleştirilsin mi?: Evet, birleştir

[PR \#35](https://github.com/myniqx/kutupakademi/pull/35) (1. grup: 4 blog yazısının TR ve EN genişletmesi) main'e birleştirilsin mi?: Evet, birleştir

İki iş de birleşti ve canlıda kontrol edildi.

## Bağlantı düzeltmesi

- [PR \#34](https://github.com/myniqx/kutupakademi/pull/34) birleşti.
- 12 İngilizce yazıdaki 35 bağlantı artık sayfaların İngilizce sürümüne gidiyor.
- 62 blog sayfasının hepsi açılıyor ve her birinde tek H1 var.
- İngilizce yazılarda Türkçe sayfaya giden bağlantı kalmadı. 61 bağlantı hedefinin hepsi yönlendirme olmadan açılıyor.


## 1. grup blog yazıları

- [PR \#35](https://github.com/myniqx/kutupakademi/pull/35) birleşti.
- 4 yazı, onayladığın taslakla yayında: yapay zekâ ile ödev, İngilizce ödev, aracılık etkisi ve düzenleyici değişken. İngilizce sürümleri bu metnin çevirisi.
- URL, title, H1, meta açıklama ve canonical değişmedi. Yönlendirme yok.
- Hizmet sınırı kutuları yerinde. Yanlış bilgiler ve teslim süresi gibi sözler kaldırıldı.
- Site haritasında hâlâ 102 adres var. Yalnız bu 8 adresin (4 TR, 4 EN) güncelleme tarihi değişti.
- Dizine ekleme isteği gönderilmedi. Durumu pazartesi günkü haftalık dizin kontrolü izleyecek.


## Yeni bulgu

İngilizce ana sayfadaki 9 bağlantı hâlâ Türkçe sayfalara gidiyor: hizmet kartları ve "Contact Us" düğmesi. Bu bağlantılar yazı metninden değil, ana sayfanın kendi parçalarından geliyor. Bu yüzden PR \#34 bunları kapsamıyordu. İstersen küçük, ayrı bir PR ile düzeltebilirim.

## Sıradaki adım

Sırada 2. grup var: psikoloji ölçeği yazıları (kaygı, stres, motivasyon ve diğerleri). Bu gruba bir de yeni rehber sayfası eklenecek. Yeni sayfanın adresi için önce ayrıca onayını alacağım.

Ekteki "Kutup Akademi SEO ve GEO Eylem Planı Taslağı" ile "Kutup Akademi Aşama 2 Blog Genişletme Taslağı (1. Grup)" belgelerine bu sonuçları işledim.

---

## Dizine ekleme isteği

Evet, gönderebiliriz. Zararı yok, ama yalnızca yeni ya da ciddi biçimde güncellenmiş sayfalar için.

- [Google'a göre](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) Search Console'daki URL Denetimi ile sayfa sayfa istek gönderilebilir. Bunun bir kotası var. Aynı sayfa için tekrar istemek süreci hızlandırmıyor. Tarama birkaç gün ile birkaç hafta sürebiliyor ve dizine alınma garanti değil.[^57_1]
- "Tarandı, dizine eklenmedi" durumu sık görülür ve tek başına hata anlamına gelmez; Google her sayfayı dizine almaz. Bu yüzden içeriği değişmemiş bir sayfa için istek göndermek sonucu değiştirmez; önce sayfanın güçlenmesi gerekir.[^57_3]
- [Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart) yalnızca iş ilanı ve canlı yayın sayfaları için. Normal sayfalarda bu yüzden kullanmıyoruz.[^57_2]
- Önerim: bu hafta güncellenen 4 yazı ve İngilizce sürümleri, yani 8 adres için birer kez istek gönderelim. Yeni sayfalar yayına girdiğinde de birer kez gönderelim.


## Paralelde bakılacak teknik noktalar

1. Sitemap tarihi yalnızca içerik gerçekten değişince güncellenmeli. Google, içerik değişmeden tarihi değiştirmeyi olumsuz örnek olarak veriyor. Bizde bu doğru çalışıyor.[^57_44]
2. Önemli her sayfaya sitenin içinden en az bir bağlantı gitmeli. Dizinde olan hizmet sayfalarından ilgili yazılara bağlantı vermeye devam edeceğiz.[^57_49]
3. İngilizce ana sayfadaki 9 bağlantı hâlâ Türkçe sayfalara gidiyor. Bunu ayrı küçük bir PR ile düzeltebilirim.
4. Birbirine çok benzeyen yazılar (psikoloji ölçekleri grubu gibi) genişletilirken her biri ayrı bir soruya odaklanmalı.
5. Tarama bütçesi bizim boyutumuzdaki (yaklaşık 100 adres) siteler için sorun değil. Canonical, hreflang ve sunucu tarafı içerik zaten doğru.[^57_45]

## Hizmet sınırı kutuları

- Kutuları 34 sayfadan (17 Türkçe, 17 İngilizce) kaldırdım. 12 dosyada yalnızca kutu satırları silindi.
- Bilgisayarımda test ettim: 34 sayfanın hepsi açılıyor. Başlık, açıklama, H1 ve canonical canlı siteyle aynı.
- Henüz yayına göndermedim. Sayfa tarihlerini de değiştirmiyorum, çünkü bu küçük bir değişiklik.
- "Danışmanlık Kapsamı" bölümleri ve sık sorulan sorulardaki "adınıza yazılmaz" türü cevaplar yerinde duruyor; onlara dokunmadım.
- Google Ads, akademik sahtekârlığa imkân veren hizmetleri (örneğin ödev veya tez üreticileri) yasaklıyor. Kutular buna karşı ek bir güvenceydi. Reklamlar şu an onaylı, ama kaldırmadan sonraki bir hafta reklam durumunu takip etmeni öneririm.[^57_47]


## SEM stratejisi hakkında görüşüm

Kısaca: strateji doğru, ama üç koşulla.

Neden doğru:

- Arama niyeti farklıysa aynı anahtar kelimeyi birden fazla sayfada hedefleyebilirsin. [Rank Math](https://rankmath.com/blog/keyword-cannibalization/) da niyetler farklıysa bunun yamyamlık sayılmadığını söylüyor.[^57_6][^57_15]
- Ana sayfa ve alt sayfaların birbirine bağlandığı konu kümesi yapısı önerilen bir yöntem.[^57_17][^57_35]
- /yapisal-esitlik-modellemesi-analizi zaten var; bunu ana sayfa olarak kullanırız. Menü alt başlıkları destekliyor.
- Yeni sayfalar yeni adres demek. Hiçbir mevcut URL değişmez ve yönlendirme gerekmez.

Koşul 1: Her sayfanın tek bir niyeti olmalı.


| Konu | Satış sayfası (Hizmetlerimiz) | Rehber (Blog) |
| :-- | :-- | :-- |
| YEM | Mevcut ana sayfa | İsteğe bağlı yeni rehber |
| DFA | Yeni | Yeni |
| Aracılık etkisi | Yeni (AMOS ile) | Mevcut yazı |
| Düzenleyici etki | Yeni | Mevcut yazı |
| Ölçme değişmezliği ve çoklu grup | Yeni (tek sayfa önerim) | 2 yeni rehber |

Koşul 2: Çakışmaları baştan çözmeliyiz.

- Mevcut aracılık yazısının başlığı ve H1'i "Aracılık Etkisi Analizi Yaptırma", yani satış niyetli. Yeni satış sayfası açılınca ikisi aynı aramada yarışır. URL'ye dokunmadan yalnızca başlığı ve H1'i rehber diline çevirmeyi öneriyorum, örneğin "Aracılık Etkisi Analizi Nedir, Nasıl Yapılır?". Bu, "başlıklar değişmez" kararına bir istisna olur; o aşamada ayrıca onayını alırım.
- Ölçek geliştirme sayfasında zaten bir DFA bölümü var. Bu yüzden yeni DFA sayfası "hazır bir ölçeğin kendi örnekleminizde doğrulanması" odağında olmalı.
- Ölçme değişmezliği genelde çoklu grup DFA ile test edilir; iki konu çok iç içe. İki ayrı ve çok benzer satış sayfası, Google'ın "kapı sayfası" tanımına yaklaşabilir. Bu yüzden satış tarafında tek sayfa, blog tarafında iki ayrı rehber öneriyorum. Anahtar kelime verisi aksini gösterirse ikiye ayırırız.[^57_4]

Koşul 3: Kalite, hızdan ve sayıdan önce gelmeli.

- Google'ın tercih ettiği bir kelime sayısı yok. Çok sayıda içerik eklemek siteyi "taze" gösterip sıralamayı yükseltmez.[^57_44]
- Satış sayfaları ince olmamalı. Her birinde ne teslim edildiği, süreç, sizden istenen veri, örnek çıktı (tablo, model şekli), fiyatı etkileyen etkenler, sık sorulan sorular ve fiyat talebi bağlantısı olmalı.


## GEO ve teknik gereklilikler

- Google, yapay zekâ özellikleri için ek bir dosyaya ya da özel işaretlemeye gerek olmadığını, temel SEO kurallarının geçerli olduğunu söylüyor.[^57_46]
- Her sayfanın başında 2-3 cümlelik net bir tanım olmalı. Bölümler başlıklarla düzenlenmeli, tablolar kullanılmalı ve doğrulanmış birincil kaynaklara atıf yapılmalı.
- Doktoralı ekip bilgisi isim vermeden yer almalı. Bu, Google'ın "içeriği kim yazdı" önerisine uyuyor.[^57_44]
- Her yeni sayfa için şunlar gerekiyor:
    - Türkçe ve İngilizce sürüm,
    - sitemap, hreflang ve canonical,
    - menüde YEM başlığının altında yer,
    - breadcrumb,[^57_50]
    - satış sayfası, rehber ve YEM ana sayfası arasında karşılıklı bağlantılar.
- SSS şeması zararsız, ama Google artık çoğu site için SSS zengin sonucunu göstermiyor.[^57_48]


## Haftalık tempo

- Haftada 2 yeni sayfa ve 2 güncelleme makul bir üst sınır. Ancak her sayfa Türkçe ve İngilizce olduğu için bu haftada yaklaşık 8 metin demek ve hepsini tek tek onaylayacaksın.
- Her sayfada akış şöyle olur:

1. Anahtar kelime ve niyet kartını onaylarsın (URL, başlık, H1, bölüm başlıkları).
2. Türkçe tam metni onaylarsın.
3. İngilizce sürümü hazırlarım.
4. PR için onay alırım.
5. Birleştirme için ayrıca onay alırım.
6. Canlı kontrolü yapıp bir kez dizine ekleme isteği göndeririz.
- Önerdiğim sıra:
    - 1. hafta: DFA satış sayfası ve rehberi; YEM ana sayfası güncellemesi.
    - 2. hafta: aracılık ve düzenleyici satış sayfaları; aracılık yazısının başlık düzeltmesi.
    - 3-4. hafta: ölçme değişmezliği ve çoklu grup sayfaları.
    - Diğer güncelleme hakları onay bekleyen psikoloji ölçekleri grubuna gider.

<span style="display:none">[^57_10][^57_11][^57_12][^57_13][^57_14][^57_16][^57_18][^57_19][^57_20][^57_21][^57_22][^57_23][^57_24][^57_25][^57_26][^57_27][^57_28][^57_29][^57_30][^57_31][^57_32][^57_33][^57_34][^57_36][^57_37][^57_38][^57_39][^57_40][^57_41][^57_42][^57_43][^57_5][^57_51][^57_52][^57_53][^57_54][^57_55][^57_56][^57_57][^57_58][^57_59][^57_60][^57_61][^57_62][^57_63][^57_64][^57_65][^57_7][^57_8][^57_9]</span>

<div align="center">⁂</div>

[^57_1]: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl

[^57_2]: https://developers.google.com/search/apis/indexing-api/v3/quickstart

[^57_3]: https://support.google.com/webmasters/answer/7440203

[^57_4]: https://developers.google.com/search/docs/essentials/spam-policies

[^57_5]: https://www.semrush.com/blog/keyword-cannibalization-guide/?g_adid=676270803358\&g_adgroupid=160025005371\&g_network=g\&g_adtype=search\&g_acctid=709-805-5925\&kw=\&cmp=ROW_SRCH_DSA_Blog_EN\&label=dsa_pagefeed\&Network=g\&Device=c\&kwid=dsa-2185834088336\&cmpid=18352133756\&agpid=160025005371\&BU=Core\&extid=105115186438\&adpos=

[^57_6]: https://www.semrush.com/blog/keyword-cannibalization-guide/

[^57_7]: https://www.semrush.com/knowledge-base/en/articles/18180817-position-tracking-cannibalization-report

[^57_8]: https://www.semrush.com/blog/biggest-seo-mistakes/

[^57_9]: https://www.semrush.com/blog/es/keyword-cannibalization-guide/

[^57_10]: https://www.semrush.com/blog/how-to-track-keywords/

[^57_11]: https://www.semrush.com/blog/es/biggest-seo-mistakes/

[^57_12]: https://www.semrush.com/blog/es/seo-for-publishers/

[^57_13]: https://www.semrush.com/blog/keyword-mapping/

[^57_14]: https://www.semrush.com/blog/es/seo-checklist/

[^57_15]: https://rankmath.com/blog/keyword-cannibalization/

[^57_16]: https://rankmath.com/seo-glossary/keyword-cannibalization/

[^57_17]: https://rankmath.com/blog/topic-clusters/

[^57_18]: https://rankmath.com/kb/pillar-content-internal-linking/

[^57_19]: https://rankmath.com/blog/wordpress-seo-checklist/

[^57_20]: https://rankmath.com/fr/seo-glossary/pillar-page/

[^57_21]: https://rankmath.com/blog/topical-authority/

[^57_22]: https://rankmath.com/it/seo-glossary/pillar-page/

[^57_23]: https://rankmath.com/blog/internal-linking/

[^57_24]: https://rankmath.com/es/seo-glossary/pillar-page/

[^57_25]: https://rankmath.com/es/seo-glossary/keyword-cannibalization/

[^57_26]: https://rankmath.com/it/seo-glossary/keyword-cannibalization/

[^57_27]: https://rankmath.com/blog/wordpress-seo/

[^57_28]: https://rankmath.com/blog/get-mentioned-in-ai-search/

[^57_29]: https://rankmath.com/de/seo-glossary/keyword-cannibalization/

[^57_30]: https://rankmath.com/blog/increase-your-organic-traffic/

[^57_31]: https://rankmath.com/es/seo-glossary/content-hub/

[^57_32]: https://rankmath.com/seo-glossary/content-hub/

[^57_33]: https://rankmath.com/blog/site-structure/

[^57_34]: https://rankmath.com/blog/page/41/

[^57_35]: https://www.semrush.com/blog/topic-clusters/

[^57_36]: https://www.semrush.com/knowledge-base/en/articles/18180545-keyword-strategy-builder

[^57_37]: https://www.semrush.com/blog/pillar-page/

[^57_38]: https://www.semrush.com/blog/content-promotion/

[^57_39]: https://www.semrush.com/blog/topic-clusters/?g_acctid=851-605-1869\&g_adid=767109445390\&g_adgroupid=168155429261\&g_network=g\&g_adtype=search\&kw=\&cmp=US_SRCH_DSA_Blog_EN\&label=dsa_pagefeed\&Network=g\&Device=c\&kwid=dsa-2263819780519\&cmpid=21962554712\&agpid=168155429261\&BU=Core\&extid=97592268556\&adpos=\&matchtype=

[^57_40]: https://www.semrush.com/blog/content-strategy-examples/

[^57_41]: https://www.semrush.com/blog/measure-seo-ai-visibility-by-topic/

[^57_42]: https://www.semrush.com/blog/internal-links/

[^57_43]: https://www.semrush.com/blog/pillar-page-examples/

[^57_44]: https://developers.google.com/search/docs/fundamentals/creating-helpful-content

[^57_45]: https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget

[^57_46]: https://developers.google.com/search/docs/appearance/ai-features

[^57_47]: https://support.google.com/adspolicy/answer/6016086

[^57_48]: https://developers.google.com/search/blog/2023/08/howto-faq-changes

[^57_49]: https://developers.google.com/search/docs/crawling-indexing/links-crawlable

[^57_50]: https://developers.google.com/search/docs/appearance/structured-data/breadcrumb

[^57_51]: pplx://memory/9831b2d9-3ec7-4516-aff1-678e9aa9d7e9

[^57_52]: pplx://memory/ed2a0bd5-5606-4f31-9a9a-7b630cfce875

[^57_53]: pplx://memory/ff087c16-b132-4a53-80a8-7ea38d94ec50

[^57_54]: pplx://memory/094c2886-a487-42db-b099-3c6e45c4eb45

[^57_55]: pplx://memory/255a2c60-12d4-415e-8357-c314637a4af2

[^57_56]: pplx://memory/0cced0da-65f7-4154-82a4-1ab015757e61

[^57_57]: pplx://memory/c29df99d-ae3f-4ade-82ef-2631b4950188

[^57_58]: pplx://memory/17bc9ef1-d434-4c15-83e1-ad6d4b04a222

[^57_59]: pplx://memory/1b8eba0d-e9a2-49e5-af9d-8b66322307a8

[^57_60]: pplx://memory/1ca2f89c-213a-4dfc-82a0-7d46f3789c0f

[^57_61]: pplx://memory/45d8cf9d-0e50-4904-9d5f-6cbb9fc50810

[^57_62]: pplx://memory/c3cb8c96-d8f3-4b07-8916-58856a7b5bd6

[^57_63]: pplx://memory/44c9bddc-95b6-4ba1-a6ea-1b43af15d803

[^57_64]: pplx://memory/6deef7e0-1bee-4b7b-a230-4b33ee5b971d

[^57_65]: pplx://memory/2f838d86-5c75-4bb0-8c9c-7209ec1b5b18


---

# Hizmet sınırı kutularını 34 sayfadan kaldıran değişiklik için dal gönderip PR açayım mı?: Evet, PR aç

YEM stratejisine nasıl başlayalım?: Önce strateji dosyası
Güncellenen 8 adres için dizine ekleme isteğini kim göndersin?: Comet'te sen gönder

Searched for ^\#\# |/blog/ in asama2-blog-genisletme-1-taslak.md

<span style="display:none">[^58_1]</span>

<div align="center">⁂</div>

[^58_1]: https://developers.google.com/search/docs/crawling-indexing/url-structure


---

# [PR \#36](https://github.com/myniqx/kutupakademi/pull/36) (hizmet sınırı kutularını 34 sayfadan kaldırma) main'e birleştirilsin mi? Vercel kontrolü başarılı.: Evet, birleştir

Üç işin üçü de tamamlandı: kutular kalktı, 8 adres için dizine ekleme isteği gönderildi ve strateji dosyası hazır.

## Hizmet sınırı kutuları

- [PR \#36](https://github.com/myniqx/kutupakademi/pull/36) birleşti ve canlıda.
- Canlı kontrolde 34 sayfanın (5 hizmet sayfası, 12 blog yazısı, Türkçe ve İngilizce) hepsi açılıyor. Hiçbirinde kutu kalmadı ve her birinde tek H1 ile doğru canonical var.
- Site haritası aynı: 102 adres, tarihler değişmedi.
- Reklamların onay durumunu bir hafta takip etmeni öneririm.


## Dizine ekleme istekleri

Search Console'da 8 adresin hepsi için istek gönderildi ve her birinde "Dizine eklenmesi istendi" onayı geldi. Mülk, Comet'teki kutupakademiads@gmail.com hesabında açık.

İstekten önceki durum:


| Adres | Türkçe | İngilizce |
| :-- | :-- | :-- |
| aracilik-etkisi-analizi-yaptirma | Tarandı, dizine eklenmedi | Google tarafından bilinmiyor |
| duzenleyici-degisken-analizi | Tarandı, dizine eklenmedi | Keşfedildi, dizine eklenmedi |
| yapay-zeka-ile-odev-yaptirma | Tarandı, dizine eklenmedi | Tarandı, dizine eklenmedi |
| ingilizce-odev-yaptirma | Keşfedildi, dizine eklenmedi | Tarandı, dizine eklenmedi |

Sonucu 7 Aralık pazartesi günkü haftalık dizin kontrolünde göreceğiz. Bu adresler için tekrar istek göndermiyoruz, çünkü tekrar göndermek süreci hızlandırmıyor.

## YEM strateji dosyası

"Kutup Akademi YEM İçerik Kümesi Strateji Taslağı" ektedir. İçinde sayfa ve niyet haritası, çakışma kontrolleri, sayfa şablonları, GEO kontrol listesi ve 4 haftalık takvim var. Sayfa yazmaya başlamadan önce dosyanın sonundaki 6 karar gerekiyor:

1. Küme yapısı: 4 satış sayfası ve 3 rehber.
2. Ölçme değişmezliği ve çoklu grup için tek satış sayfası açılması.
3. Aracılık yazısının başlığının rehber diline çevrilmesi. URL değişmez.
4. Yeni blog yazılarının nereye yazılacağı: yönetim paneli mi, kod mu. Önerim kod.
5. Yeni İngilizce sayfaların adresi: Türkçe slug mı, İngilizce slug mı.
6. Anahtar kelime kontrolü için kaynak: Google Ads Anahtar Kelime Planlayıcı mı, Ubersuggest mi.

"Kutup Akademi SEO ve GEO Eylem Planı Taslağı" da güncellendi: yeni dizine ekleme kuralı, kutuların kaldırılması ve bu istekler işlendi.

Kararlarını dosyayı okuduktan sonra yazabilirsin. İngilizce ana sayfadaki 9 yanlış dil bağlantısı da ayrı bir PR için hâlâ onayını bekliyor.

<span style="display:none">[^59_1][^59_2][^59_3][^59_4][^59_5]</span>

<div align="center">⁂</div>

[^59_1]: https://search.google.com/search-console/welcome

[^59_2]: https://search.google.com/search-console/inspect

[^59_3]: https://search.google.com/u/1/search-console/welcome

[^59_4]: https://search.google.com/u/2/search-console

[^59_5]: https://search.google.com/u/2/search-console/inspect


---

# Senden Beklenen Kararlar

Bu küme yapısını ve sayfa sayısını (4 satış sayfası, 3 rehber, isteğe bağlı YEM rehberi) onaylıyor musun?

Bak, burada benim ne istediğim değl, en doğru strateji neyse onu seçmeliyiz, sayfalarımın birbirini ezmasini, içerik olarak birbrinin aynı sayfaların olmasını istemem kesinlikle, cannibalizationdan dolayı rank kaybetmeyi asla kabul edemem, zaten hali hazırda epey rank kaybetmişiz, ben ilk 3 sıradaydım aracılık etkisi, düzenleyici etki makalelerinde...O açıdanburadaki doğru strateji ne ise bana öncelikle o lazım, o yüzden derinlemesine bir daha analiz etmeni istiyorum bu durumuçok net somut örnekler gerekirse hazır metin üzerinden açıklamanı istiyorum...
Ölçme değişmezliği ve çoklu grup için tek satış sayfası uygun mu?
Aracılık yazısının başlığını ve H1'ini rehber diline çevirmeyi ilke olarak kabul ediyor musun? Kesin metin ayrıca onayına gelir.
Yeni blog yazıları için A (yönetim paneli) mı, B (kodda yazı katmanı) mı?
Hangisi daha uygunsa o olsun, sanırım benim yazı yükleme yetkim var dashboard üzerinden, hangisi daha az riskliyse o olsun lütfen.
Yeni İngilizce sayfalar için A (Türkçe slug) mı, B (İngilizce slug) mı?
Kesinlikle İngilizce slug olsun.
Anahtar kelime kontrolü için hangi kaynağı kullanalım: Google Ads Anahtar Kelime Planlayıcı (Comet'te senin hesabından okurum) mı, Ubersuggest mi?
Her 2'sini de kullan lütfen...

Dediğim gibi, henüz bir işleme başlama YEM İçerik Kümesi Strateji Taslağı v2'yi oluşturuyoruz hali hazırda, 1000 düüşünelim 1 uygulayalım

Comet, ads.google.com'u açmak için izin istiyor. Anahtar Kelime Planlayıcı'dan arama hacimlerini okuyabilmem için Comet'te çıkan izin isteğini onaylamanız gerekiyor. Bu adımda sadece veri okuyacağım; reklam hesabında hiçbir şeyi değiştirmeyeceğim.

## Şimdiye kadar bulduklarım

- **Düzenleyici yazısı:** Ekim 2025 ile Ocak 2026 arasında eski adresinde aylık ortalama 4,1 ile 5,7. sıra arasındaydı. "Düzenleyici değişken nedir" aramasında 2,7. sıradaydı. "Bağımlı değişken nedir" ve "kontrol değişkeni nedir" aramalarında da yaklaşık 2. sıradaydı. Şubat 2026'dan sonra trafik neredeyse sıfıra indi.
- **Aracılık yazısı:** Aynı dönemde ortalama 7,4 ile 11,4. sıra arasındaydı. "Aracılık analizi" aramasında 8,7. sıradaydı, yani ilk 3'te değildi. Ayrıca "aracı değişken nedir" aramasında hem aracılık yazısı hem de düzenleyici yazısı çıkıyordu. Bu, iki sayfanın aynı aramada yarıştığını gösteren somut bir örnek.
- **YEM sayfası:** "Yapısal eşitlik modeli nedir" aramasında eskiden 8. sıradaydı, şimdi 30 ile 46. sıra arasında.
- **Faktör analizi ve ölçme değişmezliği:** 16 ayda hiç gösterim yok. Bu konularda şu an hiçbir sayfamız yarışmıyor.

Siz izni verince hacimleri okuyacağım. Sonra Google'da bu aramalarda üstte çıkan sayfalara bakıp v2 taslağını yazacağım. Sitede hâlâ hiçbir değişiklik yapılmadı.

<span style="display:none">[^60_1][^60_2][^60_3][^60_4][^60_5][^60_6]</span>

<div align="center">⁂</div>

[^60_1]: https://search.google.com/u/2/search-console/performance/search-analytics

[^60_2]: https://search.google.com/search-console/welcome

[^60_3]: https://search.google.com/search-console/inspect

[^60_4]: https://search.google.com/u/1/search-console/welcome

[^60_5]: https://search.google.com/u/2/search-console

[^60_6]: https://search.google.com/u/2/search-console/inspect


---

# ads.google.com erişimi: Bu siteye her zaman izin ver

v2 taslağı hazır ve paylaşıldı. Kararlarını onay ekranından alıyorum.

<span style="display:none">[^61_1][^61_2][^61_3][^61_4][^61_5][^61_6][^61_7][^61_8][^61_9]</span>

<div align="center">⁂</div>

[^61_1]: https://ads.google.com/aw/campaigns/new/express

[^61_2]: https://ads.google.com/nav/selectaccount

[^61_3]: https://ads.google.com/aw/overview

[^61_4]: https://ads.google.com/aw/keywordplanner/home

[^61_5]: https://ads.google.com/aw/keywordplanner/plan/keywords/historical

[^61_6]: https://search.google.com/u/2/search-console/performance/search-analytics

[^61_7]: https://www.metaistatistik.com/dogrulayici-faktor-analizi-ve-gecerlik-analizi-amos

[^61_8]: https://akademikanaliz.com/process-macro-aracilik-analizi-nedir/

[^61_9]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide


---

# "Bir konu, bir sayfa" stratejisini ve bu kümede yalnız DFA için yeni sayfa açılmasını onaylıyor musun?: Önce sorularım var

DFA sayfasının kapsamı ne olsun?: DFA odaklı tek sayfa
Onay verirsen ilk hangi taslağı hazırlayayım? (Yalnız taslak, sitede değişiklik yok): hem çakışma temizliği hem DFA niyet kartı

Anladım. Strateji onayı senin sorularından sonra gelecek. DFA kapsamı "DFA odaklı tek sayfa" olarak not edildi. Strateji onaylanınca çakışma temizliği ve DFA niyet kartı taslaklarını birlikte hazırlayacağım. O zamana kadar hiçbir taslağa ve sitede hiçbir şeye dokunmuyorum.

Sorularını yazarken v2'nin ana noktaları şunlar (ayrıntılar ekteki "Kutup Akademi YEM İçerik Kümesi Strateji Taslağı v2" dosyasında):

## Sıralama kaybı

- İki yazı Şubat 2026'da, aynı ay içinde birlikte düştü. Düzenleyici yazısının gösterimi Ocak'ta 603'tü, Şubat'ta 18'e indi. Aracılık yazısınınki 308'den 14'e indi.
- Bu gösterimler sitemizdeki başka bir sayfaya geçmedi, tamamen kayboldu. Yani sorun yamyamlık değil, yeni siteye geçişte eski adreslerin kaybolması.


## "İlk 3" kontrolü

- Düzenleyici yazısı "düzenleyici değişken nedir" aramasında 2,7. sıradaydı, yani ilk 3'teydi.
- Aracılık yazısı "aracılık etkisi analizi yaptırma" aramasında 3,2. sıradaydı. "Aracılık analizi" aramasında ise 8,7. sıradaydı.


## Stratejinin özü

- Bu konularda Google rehber türü sayfaları gösteriyor. "Yaptırma" aramalarının hacmi neredeyse sıfır. Satış sayfası ile rehberi ayırmak, aynı küçük talep için iki sayfamızı yarıştırırdı.
- Üst sıralardaki rakipler her konu için tek sayfa kullanıyor; rehber ve hizmet aynı sayfada.
- Bu yüzden v1'deki 7-8 yeni sayfa yerine yalnız 1 yeni sayfa (DFA) ve 4 güncelleme öneriyorum.


## v1'den çıkarılan önemli bir hata

"Düzenleyici etki analizi" ayda 110 kez aranıyor, ama Google'da istatistik değil kamu mevzuatı konusu olarak çıkıyor. v1'deki o satış sayfası yanlış kitleye gidecekti.

Sorularını buraya yazabilirsin. İstersen belgedeki bölüm adıyla sor, örneğin "Somut Metin Örnekleri, Örnek 2".

---

# Strateji v2 belgesini/dosyasnı hazırlar mısın öncelikle? Bi göreyim onu

v2 dosyası hazır, "Kutup Akademi YEM İçerik Kümesi Strateji Taslağı v2" adıyla ekte. Bu sadece bir analiz belgesi; sitede hiçbir şey değişmedi.

## Bölümler

1. **Kısa Özet:** Beş maddelik sonuç.
2. **v1'den Ne Değişti:** Hangi önerinin neden geri çekildiğini gösteren tablo.
3. **Kanıtlar:**
    - Search Console'a göre aylık sıralama düşüşü.
    - "İlk 3" iddiasının kontrolü.
    - İki araçtan arama hacimleri.
    - Google'da üst sıralarda çıkan sayfalar.
    - Bugünkü çakışmalar.
4. **Temel Karar:** Neden "bir konu, bir sayfa" kuralı.
5. **Konu Sahipliği Haritası:** Her konunun tek sahibi olan sayfa.
6. **Konu Konu Karar:** DFA sayfasının aday niyet kartı da bu bölümde.
7. **Somut Metin Örnekleri:** Mevcut sayfalarımızdan alıntılarla 6 örnek.
8. **Yeni Sayfa Testi ve Yamyamlık İzleme Protokolü.**
9. **Teknik Kararlar:** Blog yolu ve İngilizce adres.
10. **Önerilen Uygulama Sırası, Riskler ve Senden Beklenen Kararlar.**

Hızlı bakmak istersen önce Kısa Özet'i, v1'den Ne Değişti tablosunu ve Somut Metin Örnekleri'ni okumanı öneririm. Sorularını bölüm adıyla yazabilirsin.

---

# v2 strateji belgesi çok güzel olmuş eline sağlık...şimdi ben tabi önceden yarım kalmışm SEO çalışmalrım vardı taslaklar halinde. Önce ölçek geliştirme ve uyarlama sayfası için bilşeyler yapmaya çalışıyodum, şimdi ise YEM dedim...Bu iki ana hizmet kalemini birlilte düşünürsek bunlara yönelik bir seo çalışmasında hangi alt konulara değinilmeli bi çıkarır mısın? Büyük resmi daha net görelim bu strateji doğrultusunda? Buarada benim ölçek geliştirme ve uyarlama yazısı kapsamında hazırladığım 2 tane SEO\&GEO makale de var; bu iki yazıyı da göz önünde bulundurarak bu bağlamda iç link verme stratejimiz nasıl olmalı, hangi yazıyı nereye eklemeli ve neye link vermeliyiz? aracılık etkisi, düznleyici etki, DFA, yem ,, öLÇEK gELİŞTİRME VE Uyarlama, ölçme değişmezliği vb. bunları önce birbiriyle nasıl iç linkleyelim, ayrıca hangi şartlar altında hangi yazıları hangi sırayla ekleyelim?

Plan "Kutup Akademi Ölçek ve YEM Büyük Resim ve İç Bağlantı Planı" ekte. Hiçbir sayfaya dokunmadım. Üç kararın bende bekliyor; onay ekranını hemen ardından açıyorum.

<span style="display:none">[^64_1][^64_10][^64_11][^64_12][^64_13][^64_14][^64_15][^64_16][^64_17][^64_18][^64_19][^64_2][^64_20][^64_21][^64_22][^64_23][^64_24][^64_25][^64_26][^64_27][^64_28][^64_29][^64_3][^64_30][^64_31][^64_32][^64_33][^64_34][^64_35][^64_36][^64_37][^64_38][^64_39][^64_4][^64_40][^64_41][^64_42][^64_43][^64_44][^64_45][^64_46][^64_47][^64_48][^64_49][^64_5][^64_50][^64_51][^64_52][^64_53][^64_54][^64_55][^64_56][^64_57][^64_58][^64_59][^64_6][^64_60][^64_7][^64_8][^64_9]</span>

<div align="center">⁂</div>

[^64_1]: https://search.google.com/u/2/search-console/performance/search-analytics

[^64_2]: https://ads.google.com/nav/selectaccount

[^64_3]: https://ads.google.com/aw/overview

[^64_4]: https://ads.google.com/aw/keywordplanner/home

[^64_5]: https://ads.google.com/aw/keywordplanner/plan/keywords/historical

[^64_6]: https://www.ibm.com/docs/he/spss-statistics/cd?topic=features-reliability-analysis

[^64_7]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=features-reliability-analysis

[^64_8]: https://www.ibm.com/docs/en/spss-statistics/30.0.0?topic=analysis-reliability-statistics

[^64_9]: https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=features-reliability-analysis

[^64_10]: https://www.rdocumentation.org/packages/mariposa/versions/0.7.3/topics/reliability

[^64_11]: https://www.linkedin.com/posts/nick-bowman-129742225_top-line-im-highly-skeptical-of-spsss-activity-7291852710755119104-Ih_C

[^64_12]: https://www.ibm.com/docs/en/spss-statistics/29.0.0?topic=reference-reliability

[^64_13]: https://www.jmir.org/2026/1/e91202

[^64_14]: https://community.ibm.com/community/user/blogs/brent-gardiner/2020/11/03/whats-new-in-spss-statistics-27010

[^64_15]: https://www.mdpi.com/2673-5318/7/6/273

[^64_16]: https://journals.sagepub.com/doi/abs/10.1177/0748175613513808?journalCode=

[^64_17]: https://psycnet.apa.org/record/2013-44143-007

[^64_18]: https://www.tandfonline.com/doi/abs/10.1177/0748175613513808

[^64_19]: https://bradscholars.brad.ac.uk/server/api/core/bitstreams/7be04343-7bdd-4053-affd-98a462b689e3/content

[^64_20]: https://bradscholars.brad.ac.uk/entities/publication/0c210a8e-3065-4c35-8e41-c74e476cca52

[^64_21]: https://www.semanticscholar.org/paper/Critical-Values-for-Lawshe’s-Content-Validity-Ratio-Ayre-Scally/85755cdf78d4635c733d2c6205de92c0ff81c670

[^64_22]: https://eric.ed.gov/?id=EJ1021072

[^64_23]: https://rameliaz.github.io/files/kuliah/matrikulasi-mapsi/ayrescally.pdf

[^64_24]: https://www.scribd.com/document/775459056/Critical-Values-for-Lawshes-Content-Validity-Rati

[^64_25]: https://www.scribd.com/document/900156858/3-Lawshes-CVR

[^64_26]: https://www.tezhazirla.com/olcek-gecerlik-ve-guvenirlik-analizi-nasil-yapilir/

[^64_27]: https://acikders.ankara.edu.tr/pluginfile.php/125451/mod_resource/content/0/konu15.1.pdf

[^64_28]: https://isarder.org/index.php/isarder/article/view/2686

[^64_29]: https://yasamboyu.yeditepe.edu.tr/psikolojide-gecerlik-ve-guvenirlik-blog

[^64_30]: https://yaslioglu.com/tr/notlar/gecerlik-ve-guvenirlik-ne-raporlanir/

[^64_31]: https://www.academiana.com.tr/blog/olcek-gecerlik-guvenirlik-calismasi

[^64_32]: https://www.zaferhoca.com.tr/akademipedia/icerik-analizi-tematik-analiz-rehberi

[^64_33]: https://www.bingol.edu.tr/media/229508/sayt-bolum14-olcum-olcum-hatalari-guvenilirlik-ve-gecerlilik.pdf

[^64_34]: https://isarder.org/index.php/isarder/article/view/1490

[^64_35]: https://dergipark.org.tr/en/download/article-file/3230438

[^64_36]: https://veri-simple.com.tr/cronbach-alfa-hesaplayici/

[^64_37]: https://modistatistik.com/blog/cronbach-alpha-guvenilirlik-analizi

[^64_38]: https://istatistiksel.com/hesapla/cronbach-alfa-hesaplama/

[^64_39]: https://verianalizi.yaptirma.com.tr/olcek-gelistirme-ve-uyarlama-calismalarinda-guvenilirlik-cronbach-alfa-ve-gecerlilik-aciklayici-dogrulayici-faktor-analizi-analizleri/

[^64_40]: https://pulseform.io/tr/articles/cronbach-alpha

[^64_41]: https://mavenwright.com/tr/coeffy/guides/cronbach-alfa

[^64_42]: https://mezunkampusu.com.tr/blog/cronbach-alfa-kac-olmali-guvenirlik-yorumu

[^64_43]: https://academygenz.com/sozluk/cronbach-alfa-katsayisi

[^64_44]: https://www.academiana.com.tr/blog/cronbach-alfa-nedir-nasil-yorumlanir

[^64_45]: https://www.medcalc.org/tr/manual/cronbach-alpha.php

[^64_46]: pplx://memory/1496ded3-2f03-4e77-a562-026c9c452658

[^64_47]: pplx://memory/8c3ccc84-8c9c-4c79-bc46-34d259c0fdd0

[^64_48]: pplx://memory/43a9ad99-9609-4d52-aa57-398ac6842d4b

[^64_49]: pplx://memory/b0562175-c0a6-4fe0-bb09-e2fec5b98d0a

[^64_50]: pplx://memory/c96acfab-4301-4624-af98-b282d69712c5

[^64_51]: pplx://memory/1ef659e0-53fe-4fb6-8c1b-ae6094ae949f

[^64_52]: pplx://memory/a9461e58-071c-4240-b6e1-83b094985089

[^64_53]: pplx://memory/ec4f2fff-fae1-4067-bfa1-322c75169a4c

[^64_54]: pplx://memory/6b78bd29-1c4f-4624-a943-9ff6bdeaa0d5

[^64_55]: pplx://memory/54658856-a6ec-491d-93bf-6ad45e297cb0

[^64_56]: pplx://memory/0de2e0a9-1b33-47f1-aaf3-3ccf3cf5c9f6

[^64_57]: pplx://memory/c67e8d68-43ef-41d2-9385-6e6caa41fb2e

[^64_58]: pplx://memory/a79b7352-c5c3-418a-b023-66bb8895a1ce

[^64_59]: pplx://memory/7108dc2c-cc1c-4158-a59d-6bad28f46be1

[^64_60]: pplx://memory/1eb6d4e7-a0f3-4e55-8a1d-e33caa9ad806


---

# Cronbach alfa bölümü, Geçerlik makalesinden çıkarılıp kendi sayfasına taşınsın mı?: cronbach's alpha bölümünü neden ayrı bir sayfada anlatalım, güvenirlikten bahsettiğimiz yerde cronbach's alpha dan bahsetmemiş gerekmez mi? Önce buna cevap ver, tabi SEO açısından incele ardından bakalım duruma

Dört rehber hangi adres yapısında olsun?: Hepsi /blog/ altında (önerilen)
Makalelerdeki satış iddiaları (hoca onay garantisi, sıfır hata, en iyi firma vb.) ne olsun?: hepsi çıkarılsın içeriklerin hepsi gerekirse yeniden taslak olarak da kurgulansın

Sharing olcek-yem-buyuk-resim-ic-baglanti-taslak.md

<span style="display:none">[^65_1]</span>

<div align="center">⁂</div>

[^65_1]: https://developers.google.com/search/docs/appearance/ranking-systems-guide


---

# Açıklamayı okuduktan sonra Cronbach için hangi yapıyı seçiyorsun?: Ayrı sayfa, Geçerlik'te özet (önerilen)

Cronbach için ayrı sayfa kararını uyguladım. Geçerlik rehberi ile Cronbach sayfasının tam taslakları "Kutup Akademi Ölçme-1 Taslağı: Geçerlik ve Cronbach" dosyasında, ekte. Hiçbir sayfaya dokunmadım.

## Sorunun cevabı

Evet, haklısın. Güvenirliğin anlatıldığı yerde Cronbach alfa da anlatılmalı. Geçerlik rehberinde Cronbach'ı silmedim; orada yaklaşık 140 kelimelik bir özet var. Özette tanım, ne zaman kullanıldığı, kabul ölçütü, alt boyut kuralı, sınırlılığı ve omega ile ilişkisi yer alıyor. Ayrı sayfaya yalnızca uygulama kısmı gitti: SPSS adımları, çıktıyı okuma, madde silinirse alfa, negatif alfa ve raporlama örneği.

SEO açısından ayrı sayfanın nedenleri:

- **Talep:** Cronbach aramaları ayda yaklaşık 1.000. "Geçerlik ve güvenirlik" aramaları ise yaklaşık 250.
- **Arama sonuçları:** "cronbach alfa" aramasında ilk sayfada yalnızca bu konuya ayrılmış sayfalar var; örnekler [modistatistik](https://modistatistik.com/blog/cronbach-alpha-guvenilirlik-analizi) ve [mezunkampusu](https://mezunkampusu.com.tr/blog/cronbach-alfa-kac-olmali-guvenirlik-yorumu). [Academiana](https://www.academiana.com.tr/blog/cronbach-alfa-nedir-nasil-yorumlanir) da iki konuyu ayrı sayfalarda tutuyor.
- **Dürüst not:** Google bir sayfanın tek tek bölümlerini de değerlendirebiliyor ([Google, sıralama sistemleri](https://developers.google.com/search/docs/appearance/ranking-systems-guide)). Yani ayrı sayfa sonucu garanti etmez, sadece olasılığı artırır.
- **Neden şimdi:** Bölümü sonradan ayırmak daha riskli olurdu. Geçerlik sayfası Cronbach aramalarında yer edindikten sonra içeriği taşırsak, bir süre iki sayfamız aynı arama için yarışırdı.


## Taslakta öne çıkanlar

- **Satış dili:** Bütün satış iddiaları çıkarıldı. Bunların yerine onaylı ekip metniyle kısa bir destek bölümü geldi.
- **Doğruluk düzeltmeleri:** Lawshe ölçüt değerleri artık uzman sayısına göre bir tabloda. Omega için SPSS 27.0.1 ve her alt boyutta ayrı hesap bilgisi eklendi. Guttman bölümündeki "ölçeği kurtarma" ifadesi ve Mokken'deki normal dağılım ifadesi düzeltildi.
- **Yeni bölümler:** Test-tekrar test, madde analizi (%27 alt-üst grup), AFA-DFA karşılaştırma tablosu, raporlama listesi, sık yapılan hatalar ve sık sorulan sorular.
- **Yanlış DOI:** Hayes ve Coutts (2020) için hem senin makalende hem planımda yazan DOI kayıtlı değil. Doğrusu 10.1080/19312458.2020.1718629. Planı da düzelttim. Kaynakçadaki diğer bütün DOI'leri tek tek kontrol ettim.
- **Görsel:** Metin "üç senaryolu hedef tahtası görseli"ne atıf yapıyor ama makaledeki görsel bunu göstermiyor. Bu kısmı bir tabloyla anlattım. Görselde yapay zekâ izleri de var: menüde "View" iki kez yazıyor, bir menü adı "Forpur" olarak bozulmuş ve köşede üretici işareti duruyor.


## Senden beklenenler

Belgenin başında 5 karar var. En önemlileri şunlar:

1. Eklenen bölümler kalsın mı?
2. Ölçüt geçerliğini eş zamanlı ve yordama geçerliği olarak ikiye ayırdım. Bu, senin kullandığın çerçeveyle uyumlu mu?
3. Madde-toplam korelasyonundaki ".30 ve üzeri" ölçütü için hangi kaynağı ve sayfayı göstermek istersin?

Taslağı okuyup düzeltmelerini yazman yeterli. Onaydan sonra sıradaki iş AFA makalesinin taslağı.

---

# Taslak metinlerde maddeleme işaretleri de koyarak yaz bazı metinleri, mesela adım adım diyosun ya nasıl yapıldığına dair onları madde madde yazarsan okuması kolaylaşır, Cronbach Alfa, McDonald Omega (ω), Kuder-Richardson (KR-20 ve KR-21), İki Yarı (Split-Half) Güvenirliği, Guttman Lambda-2 (λ2), Test-Tekrar Test Güvenirliği bölümlerini maddeleyerek yaz lütfen. Mokken rho ve MTK marjinal güvenirlik çıkar metinden tamamen. "Geçerlik ve Güvenirlik Analizi Desteği" kısmı bizim okuyucuyu hook ettiğimiz ve ona güven vererek bize bu işi satın alması iiçin oluşturduğumuz ksıım, o yüzden burayı bu bağlamda ele al, burası bilgi verme/rehber olma boyutu değil artık, okuyucuyu satın almaya ikna ettiğimiz yer olacak, ve onu fiyat teklifi almaya itmeliyiz...

Cronbach's Apha mtni:

SPSS Çıktısı Nasıl Okunur? kısmına bir tane de uygun bir tablo koy, herşey metin bazlı gitmesin. Tablo üzerinden örnek vererek anlat. "Cronbach Alfa Analizi Desteği " kısmı bizim okuyucuyu hook ettiğimiz ve ona güven vererek bize bu işi satın alması iiçin oluşturduğumuz ksıım, o yüzden burayı bu bağlamda ele al, burası bilgi verme/rehber olma boyutu değil artık, okuyucuyu satın almaya ikna ettiğimiz yer olacak, ve onu fiyat teklifi almaya itmeliyiz...

diğer değişiklikleri yani metnin geri kalanını onaylıyorum, görseli ben vericem sana, ayrıca, yeniden hazırlar mısın son kez yapacağın düzeltmerli bi daha göreyim son haliyle...

İstediğin düzeltmeleri yaptım. Sürüm 2 "Kutup Akademi Ölçme-1 Taslağı: Geçerlik ve Cronbach" dosyasında, ekte. Belgenin başındaki "Sürüm 2'de yapılanlar" tablosunda her düzeltmenin karşılığını görebilirsin. Sitede hiçbir şeyi değiştirmedim.

## Geçerlik rehberi

- **Madde madde yazım:** Cronbach, Omega, KR-20/21, İki Yarı, Guttman λ2 ve Test-Tekrar Test bölümleri aynı düzende. Önce kısa bir giriş geliyor, sonra "Ne ölçer", "Ne zaman kullanılır", "Dikkat" gibi maddeler, en sonda numaralı SPSS adımları. Cronbach bölümünde SPSS adımları yok; onlar Cronbach sayfasında.
- **Mokken ve MTK:** İki bölüm, karşılaştırma tablosundaki satırları ve üç kaynağı tamamen çıktı.
- **Destek bölümü:** Artık satışa odaklı. Okuyucunun riskiyle açılıyor, sonra uzman ekip, teslim edilenler, 3 adımlı teklif süreci ve "Ücretsiz fiyat teklifi alın" çağrısı geliyor.


## Cronbach sayfası

- **Örnek çıktı:** "SPSS Çıktısı Nasıl Okunur?" bölümüne iki tablo ekledim: Reliability Statistics ve Item-Total Statistics. Açıklama bu tablolardaki değerler üzerinden yapılıyor: alfa .802; 6. maddede madde-toplam korelasyonu .182, madde silinirse alfa .848.
- **Sayılar:** Tablodaki değerleri elle yazmadım. 200 kişilik örnek bir veriyi kodla üretip hesapladım, bu yüzden sayılar birbiriyle tutarlı.
- **Destek bölümü:** Aynı satış mantığıyla yeniden yazıldı. Okuyucunun yaşadığı alfa sorunlarıyla açılıyor.


## Kontrol ettiklerim

- SPSS'in iki yarı yönteminde maddeleri liste sırasına göre böldüğünü ve omega hesabında tek faktör varsaydığını [IBM belgesinden](https://www.ibm.com/docs/en/spss-statistics/30.0.0?topic=reliability-model-subcommand-command) doğruladım.[^67_4]
- Test-tekrar testte iki yönlü karma model ve mutlak uyum önerisini [Koo ve Li (2016)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4913118/) makalesinden doğruladım.[^67_2]
- "Ücretsiz teklif", "ilk değerlendirme ücretsiz" ve "24 saat içinde dönüş" ifadelerini senin fiyat talebi sayfandan aldım. Form alanlarının adlarını da formun kendisinden aldım.


## Açık kalan 3 konu

1. Madde-toplam korelasyonundaki ".30 ve üzeri" ölçütü hâlâ kaynaksız. Kaynak verirsen eklerim, vermezsen ifade bu hâliyle kalır.
2. "24 saat içinde dönüş" ve "ilk değerlendirme ücretsiz" sözleri hâlâ geçerli mi?
3. Kapak görsellerini bekliyorum.

Onay verdiğinde sıradaki iş AFA makalesinin taslağı.

<span style="display:none">[^67_1][^67_10][^67_11][^67_12][^67_13][^67_14][^67_15][^67_16][^67_17][^67_18][^67_19][^67_20][^67_21][^67_3][^67_5][^67_6][^67_7][^67_8][^67_9]</span>

<div align="center">⁂</div>

[^67_1]: https://www.ibm.com/docs/en/spss-statistics/29.0.0?topic=reference-reliability

[^67_2]: https://pmc.ncbi.nlm.nih.gov/articles/PMC4913118/

[^67_3]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=reliability-model-subcommand-command

[^67_4]: https://www.ibm.com/docs/en/spss-statistics/30.0.0?topic=reliability-model-subcommand-command

[^67_5]: https://www.ibm.com/docs/ru/SSLVMB_26.0.0/statistics_reference_project_ddita/spss/base/syn_reliability_model.html

[^67_6]: https://www.ibm.com/docs/ru/SSLVMB_sub/statistics_reference_project_ddita/spss/base/syn_reliability_model.html

[^67_7]: https://public.dhe.ibm.com/software/analytics/spss/support/Stats/Docs/Statistics/Algorithms/14.0/reliability.pdf

[^67_8]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=reference-reliability

[^67_9]: https://www.ibm.com/docs/en/spss-statistics/25.0.0?topic=reference-reliability

[^67_10]: https://www.ibm.com/docs/ru/spss-statistics/cd?topic=reference-reliability

[^67_11]: https://www.ibm.com/docs/pt-br/spss-statistics/cd?topic=reliability-model-subcommand-command

[^67_12]: https://www.ibm.com/docs/zh/spss-statistics/cd?topic=reliability-model-subcommand-command

[^67_13]: https://community.ibm.com/community/user/blogs/brent-gardiner/2020/11/03/whats-new-in-spss-statistics-27010

[^67_14]: https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=features-reliability-analysis

[^67_15]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=features-reliability-analysis

[^67_16]: https://www.ibm.com/docs/he/spss-statistics/cd?topic=features-reliability-analysis

[^67_17]: https://www.ibm.com/docs/en/spss-statistics/30.0.0?topic=features-reliability-analysis

[^67_18]: https://www.ibm.com/docs/SSLVMB_29.0.0/pdf/IBM_SPSS_Statistics_Base.pdf

[^67_19]: https://www.ibm.com/docs/en/SSLVMB_28.0.0/pdf/IBM_SPSS_Statistics_Base.pdf

[^67_20]: https://www.ibm.com/docs/en/SSLVMB_31.0.0/statistics_mainhelp_ddita/spss/base/idh_reli.html

[^67_21]: https://www.ibm.com/docs/en/spss-statistics/27.0.0?topic=overview-whats-new-in-version-27


---

# Geçerlik ve güvenirlik analizi bir ölçme işidir; çalışmanızı bu alanda uzmanlaşmış bir ekip ile yürütün! şeklinde yazzıyı düzeltelim, "Size teslim ettiklerimiz" kısmını çıkaralım, "Teklifi inceledikten sonra karar vermek tamamen size kalır." cümlesini de "Detaylar hakkında daha hızlı iletişim için whatsapp hattımızdan hemen iletişime geçin" olarak değiştirielim.

"Güvenirlik analiziniz, ölçme ve istatistik alanlarında uzmanlaşmış bu ekip tarafından yürütülür." ifadesiini "Güvenirlik analizinizi, ölçme ve istatistik alanlarında uzmanlaşmış bu ekip ile brlikte yürütün" olarak düzeltelim. Bunu bundan sonraki tüm SEO makalelerinde de bu şekilde yazalım. Size teslim ettiklerimiz" kısmını çıkaralım, Bunu bundan sonraki tüm SEO makalelerinde de bu şekilde yazalım. Teklifi inceledikten sonra karar vermek tamamen size kalır." cümlesini de "Detaylar hakkında daha hızlı iletişim için whatsapp hattımızdan hemen iletişime geçin" olarak değiştirielim. Bunu bundan sonraki tüm SEO makalelerinde de bu şekilde yazalım.

Kapak görseli: yeni görsel gerekir. Alt metin önerisi: "SPSS Reliability Analysis çıktısında Cronbach alfa değeri" olarak şu laptoplu görsel ana kapak resmi olsun. Diğer görselde metin içerisinde "Az maddeli alt boyutlarda (örneğin üç madde) alfa doğal olarak düşük çıkar. Bu durumda ortalama madde arası korelasyon da raporlanabilir." cümlesi ile "SPSS'te Cronbach Alfa Nasıl Hesaplanır?" başlığının arasına ortalı bir şekilde yerleştirilsin, yine alt metinler belirlensin. Ayrıca, "Az maddeli alt boyutlarda (örneğin üç madde) alfa doğal olarak düşük çıkar. Bu durumda ortalama madde arası korelasyon da raporlanabilir." cümlesinin sonuna Ayrıca, george ve Mallery (2010) a göre 5 maddeden daha az maddeli boyutlarda cronbach's alpha .60 ve üzeri olarak da kabul edilebilir" ifadesini de ekle lütfen. Metin içerisindeki bir görselin nerede ve nasıl ortalanması gerektiği ile ilgili ayarları da ayrı bir dosya da (Görseller ve Sayfa düzenleme Ayarları.docx) paylaşıyorum, orada bu ayarların nasıl yapılacağı paylaşılmış...Aynı zamanda İngilzice sayfası için lazım olan görselleri de paylaşıyorum, ingilizce sayfa için ingilizce olan görselleri kullan...

Şimdi bu doğrultuda bu değişiklikleri yaparak her iki makalenin de tamamını onaylıyorum...İŞlemlere devam edebilrisin kaldığın yerden

Geçerlik ve Cronbach metinleri tamam (Sürüm 3). AFA rehberinin ilk taslağı da hazır ve onayını bekliyor (ekte: "Kutup Akademi Ölçme-1 Taslağı: Açımlayıcı Faktör Analizi"). Hiçbir şey yayınlanmadı, PR açılmadı.

## Geçerlik ve Cronbach (Sürüm 3)

- Destek bölümlerindeki düzeltmeler, iki görsel ve George ve Mallery (2010) cümlesi eklendi.
- Kalıcı yazım kuralları ayrı bir dosyaya da kaydedildi.
- George ve Mallery (2010) için tek bir sorum var: "5'ten az maddeli boyutlarda .60" ifadesini kaynaklarda doğrulayamadım. Bulduğum kaynaklarda yalnızca altı yorum aralığı geçiyor. Kitaptaki sayfa numarasını gönderebilir misin?
- İngilizce infografikte bir etiket iki kez yazılmış ("Excellent / Excellent").


## AFA taslağı

Senin başlık yapın, tanımın, KMO tablon, PCA ve PAF ayrımın ve binişik madde kuralların korundu. Metin yaklaşık 3.100 kelime (tablolar ve kaynakça hariç).

Düzelttiğim hatalar:

- **KMO kaynağı:** KMO yorum aralıkları Kaiser (1974) değil, Kaiser ve Rice (1974) makalesine ait. Bu makale .50'nin altını kabul edilemez sayıyor; .60 sınırı Tabachnick ve Fidell'e bağlandı.
- **Pattern Matrix:** Bu tablo PAF seçildiği için değil, eğik döndürme (Oblimin, Promax) seçildiği için gelir. PAF ile Varimax birlikte "Rotated Factor Matrix" verir.
- **Faktörler bağımsız değil:** "Birbirinden bağımsız faktörler" ifadesi, metnin önerdiği eğik döndürmeyle çelişiyordu; düzeltildi.

Yeni eklenenler:

- Örnek bir veri setinden hesaplanmış, sayıları birbiriyle tutarlı SPSS tabloları.
- Paralel analiz, örneklem büyüklüğü ve ortak varyans bölümleri.
- APA 7 raporlama örneği, sık yapılan hatalar ve SSS.
- Yeni kurallara göre yazılmış destek bölümü.

Çıkarılanlar: "Türkiye'de lider", "hoca onay garantisi", "sıfır hata" gibi iddialar, uyarı kutuları ve emojiler.

## Senden gerekenler

1. **Büyüköztürk (2020):** Binişik madde için ".10 fark" kuralı el kitabında geçiyor, 2002 makalesinde yok. Bu baskı kaynaklarda hem 27. hem 28. baskı olarak geçiyor. Elindeki kitabın baskı numarasını ve bu kuralın sayfa numarasını yazar mısın?
2. **Kapak görseli:** Makaledeki SPSS çıktı kolajı kullanılmamalı. Sayıları birbiriyle tutmuyor; üzerinde yapay zekâ üretici işareti ve Apple logosu var. Huni görselini kapak yapmayı öneriyorum. İstersen küçük düzeltmelerle ("Varimax" yazısı ve tekrar eden etiketler) yeni bir sürümünü gönderebilirsin.
3. **Paralel analiz:** Bu bölümü, plandaki ekleme önerilerini onayladığın için ekledim. İstemezsen çıkarırım.

Bu taslağı onayladıktan sonra üç sayfanın İngilizce metinlerine geçeceğim. Ardından İngilizce adres altyapısı ve yayın PR'ları gelecek; her biri için önce plan, sonra senin onayın.

<span style="display:none">[^68_1][^68_10][^68_100][^68_101][^68_102][^68_103][^68_104][^68_105][^68_106][^68_107][^68_108][^68_109][^68_11][^68_110][^68_111][^68_112][^68_113][^68_114][^68_115][^68_116][^68_117][^68_118][^68_119][^68_12][^68_120][^68_121][^68_122][^68_123][^68_124][^68_125][^68_126][^68_127][^68_128][^68_129][^68_13][^68_130][^68_131][^68_132][^68_133][^68_134][^68_135][^68_136][^68_137][^68_138][^68_139][^68_14][^68_140][^68_141][^68_142][^68_143][^68_144][^68_145][^68_146][^68_147][^68_15][^68_16][^68_17][^68_18][^68_19][^68_2][^68_20][^68_21][^68_22][^68_23][^68_24][^68_25][^68_26][^68_27][^68_28][^68_29][^68_3][^68_30][^68_31][^68_32][^68_33][^68_34][^68_35][^68_36][^68_37][^68_38][^68_39][^68_4][^68_40][^68_41][^68_42][^68_43][^68_44][^68_45][^68_46][^68_47][^68_48][^68_49][^68_5][^68_50][^68_51][^68_52][^68_53][^68_54][^68_55][^68_56][^68_57][^68_58][^68_59][^68_6][^68_60][^68_61][^68_62][^68_63][^68_64][^68_65][^68_66][^68_67][^68_68][^68_69][^68_7][^68_70][^68_71][^68_72][^68_73][^68_74][^68_75][^68_76][^68_77][^68_78][^68_79][^68_8][^68_80][^68_81][^68_82][^68_83][^68_84][^68_85][^68_86][^68_87][^68_88][^68_89][^68_9][^68_90][^68_91][^68_92][^68_93][^68_94][^68_95][^68_96][^68_97][^68_98][^68_99]</span>

<div align="center">⁂</div>

[^68_1]: http://dl.acm.org/doi/book/10.5555/1803802

[^68_2]: https://ejbm.apu.edu.my/index.php/EJBM/article/download/88/75/146

[^68_3]: https://core.ac.uk/download/pdf/234694581.pdf

[^68_4]: https://books.google.com/books/about/SPSS_for_Windows_Step_by_Step.html?id=KS1DPgAACAAJ

[^68_5]: https://statssy.com/cronbachs-alpha-low-spss-fix/

[^68_6]: https://www.zaferhoca.com.tr/cronbach-alpha-hesaplayici

[^68_7]: https://www.thesisfox.com/blog/cronbachs-alpha-explained

[^68_8]: https://codanics.com/tools/cronbachs-alpha-calculator/

[^68_9]: https://lsr-wiki-02.mrc-cbu.cam.ac.uk/statswiki/FAQ/normN

[^68_10]: https://pulseform.io/articles/cronbach-alpha

[^68_11]: https://www.academiana.com.tr/blog/cronbach-alfa-nedir-nasil-yorumlanir

[^68_12]: https://academygenz.com/blog/cronbach-alfa-dusuk-negatif-cikti

[^68_13]: https://statryx.ai/blog/how-to-report-cronbachs-alpha-in-a-thesis

[^68_14]: https://dergipark.org.tr/en/download/article-file/4643164

[^68_15]: https://toplumbilimleri.com/api/articles/fd429284-64c1-49e3-85eb-09e5108d5daa/pdf?download=1

[^68_16]: https://www.sciencedirect.com/science/article/pii/S2949916X26000307

[^68_17]: https://analytivio.online/cronbachs-alpha-spss-meaning-reporting/

[^68_18]: https://www.scribd.com/document/1008385197/04-2-Normality-Tests-for-Statistical-Analysis

[^68_19]: https://www.scribd.com/document/422405515/Reliability

[^68_20]: https://statclinic.net/blog/cronbach-alpha-questionnaire-reliability-medical-research

[^68_21]: https://toad.halileksi.net/wp-content/uploads/2022/07/sorumluluk-olcegi-toad_0.pdf

[^68_22]: http://www.cappsy.org/archives/vol15/no5/cap_15_05_24.pdf

[^68_23]: https://toad.halileksi.net/olcek/ortaokul-ogrencilerinin-zaman-ve-kronolojiyi-algilama-becerisi-olcegi/

[^68_24]: https://open.metu.edu.tr/bitstream/handle/11511/112284/10.31682-ayna.1381192-3496591.pdf

[^68_25]: https://dergipark.org.tr/en/download/article-file/5549108

[^68_26]: https://gcris.pau.edu.tr/bitstream/11499/44455/1/Culture of Fear In School.pdf

[^68_27]: https://toad.halileksi.net/wp-content/uploads/2022/07/orgutlerde-davranissal-karar-olcegi-toad.pdf

[^68_28]: https://repository.vnu.edu.vn/bitstream/VNU_123/141118/1/book.pdf

[^68_29]: https://www.amazon.com/SPSS-Windows-Step-Simple-Reference/dp/0205755615

[^68_30]: https://freestatisticaltools.com/blog/cronbachs-alpha/

[^68_31]: https://link.springer.com/article/10.3758/BF03200807

[^68_32]: https://oconnor-psych.ok.ubc.ca/nfactors/parallel.sps

[^68_33]: https://sage.cnpereading.com/storage/sage/journal/article/EHP/2022/EHP_2022_45_3.r2022-09-20/unzip/ds-ehp-10.1177_01632787221084773/sj-pptx-2-ehp-10.1177_01632787221084773.pptx

[^68_34]: https://www.fredli.net/sta/Mao-parallel.pdf

[^68_35]: https://oconnor-psych.ok.ubc.ca/nfactors/nfactors.html

[^68_36]: https://files.eric.ed.gov/fulltext/ED500003.pdf

[^68_37]: https://link.springer.com/content/pdf/10.3758/BRM.40.2.556.pdf

[^68_38]: https://files.eric.ed.gov/fulltext/ED529100.pdf

[^68_39]: https://www.ibm.com/docs/en/spss-statistics/31.0.0?topic=features-factor-analysis

[^68_40]: https://spss.fandom.com/wiki/Factor\_-\_SPSS_Base

[^68_41]: https://digitum.um.es/digitum/bitstream/10201/138349/1/JOBR-2022_accepted%20version.pdf

[^68_42]: https://www.scribd.com/document/917498319/SINTAKSA-ZA-PA-1

[^68_43]: https://www.ibm.com/support/pages/factor-enhancement-request-parallel-analysis-and-map-test-help-determine-number-factors

[^68_44]: https://pareonline.net/files/getvn.asp-v-18-n-8.pdf

[^68_45]: https://oconnor-psych.ok.ubc.ca/nfactors/rawpar.sps

[^68_46]: https://scholarsrepository.llu.edu/cgi/viewcontent.cgi?article=1220\&context=etd

[^68_47]: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6221013/

[^68_48]: https://global.oup.com/us/companion.websites/9780199734177/supplementary/factors/factors_a/

[^68_49]: https://www.semanticscholar.org/paper/SPSS-and-SAS-programs-for-determining-the-number-of-O'Connor/856e2c985825d055ec619a4ac9bf408182fd35a8

[^68_50]: http://spssx-discussion.165.s1.nabble.com/question-about-parallel-analysis-td5739468.html

[^68_51]: https://www.tandfonline.com/doi/full/10.1080/00223891.2011.559390

[^68_52]: https://ruscio.pages.tcnj.edu/files/2016/08/Ruscio-Roche-2012-PA-Factor-Analysis.pdf

[^68_53]: https://irj.uswr.ac.ir/article-1-2782-en.pdf

[^68_54]: https://stats.stackexchange.com/questions/289322/unexpected-eigenvalues-in-parallel-analysis-for-factor-analysis-in-spss

[^68_55]: https://www.askthestatsprof.com/software/spss/exploratory-factor-analysis/

[^68_56]: https://datalytech.com/blog/factor-analysis-in-spss-kmo-bartletts-test-eigenvalues-factor-loadings

[^68_57]: https://arrow.tudublin.ie/cgi/viewcontent.cgi?article=1007\&context=buschmanbk

[^68_58]: https://ders.es/r_factor_analysis.pdf

[^68_59]: https://web.pdx.edu/~newsomj/semclass/ho_efa%20example.pdf

[^68_60]: https://unis.ahievran.edu.tr/app_files/2025/12/Yayin_Pdf_7315_1e27ff83.pdf

[^68_61]: https://toad.halileksi.net/wp-content/uploads/2022/07/ortaokul-ogrencileri-icin-stres-olcegi-toad.pdf

[^68_62]: https://arastirmax.com/en/system/files/dergiler/161047/makaleler/6/1/arastrmx_161047_6_pp_825-838.pdf

[^68_63]: https://toad.halileksi.net/wp-content/uploads/2022/07/temel-kabiliyetler-testi-7-11-toad.pdf

[^68_64]: https://dergipark.org.tr/en/download/article-file/108609

[^68_65]: https://arastirmax.com/sites/default/files/filefield_paths/685958839_4_a_saylik_m_polatcan.pdf

[^68_66]: https://toad.halileksi.net/wp-content/uploads/2022/07/okullarda-orgutsel-guc-olcegi-toad.pdf

[^68_67]: https://toad.halileksi.net/wp-content/uploads/2022/07/cografya-dersi-tutum-olcegi-toad.pdf

[^68_68]: https://toad.halileksi.net/wp-content/uploads/2022/07/kisisel-siber-guvenligi-saglama-olcegi-toad.pdf

[^68_69]: https://arastirmax.com/en/system/files/dergiler/260420/makaleler/6/14/arastirmax-ogrencilerin-fen-bilimlerine-iliskin-tutumlarini-belirlemeye-yonelik-bir-olcek-gelistirme-calismasi.pdf

[^68_70]: https://jaltcue.org/files/articles/Kaiser1974_an_index_of_factorial_simplicity.pdf

[^68_71]: https://www.psychometricsociety.org/sites/main/files/file-attachments/kaiser_citation_classic_factor_simplicity.pdf

[^68_72]: http://cda.psych.uiuc.edu/psychometrika_citation_classic_summaries/kaiser_citation_classic_factor_simplicity.pdf

[^68_73]: http://cda.psych.uiuc.edu/psychometrika_johnson/kaiser_citation_classic_factor_simplicity.tex

[^68_74]: https://www.studocu.com/en-us/document/southern-new-hampshire-university/introduction-to-statistics/kaiser-1974-an-index-of-factorial-simplicity-analysis/127724534

[^68_75]: https://en.wikipedia.org/wiki/Kaiser–Meyer–Olkin_test

[^68_76]: https://koalaverse.github.io/anomalyDetection/reference/kaisers_index.html

[^68_77]: https://tpcjournal.nbcc.org/Journal/Vol11iss03/11/

[^68_78]: https://pure.rug.nl/ws/files/65341339/2016_Article_CommentariesOnTheTenMostHighly.pdf

[^68_79]: https://easystats.github.io/performance/reference/check_factorstructure.html

[^68_80]: https://www.psychometricsociety.org/sites/main/files/file-attachments/kaiser_citation_classic_factor_simplicity.pdf?1582948656

[^68_81]: https://cran.rstudio.com/web/packages/REdaS/REdaS.pdf

[^68_82]: http://cda.psych.uiuc.edu/psychometrika_johnson/kaiser_citation_classic_factor_simplicity.pdf

[^68_83]: https://search.r-project.org/CRAN/refmans/REdaS/help/KMOS.html

[^68_84]: https://cran.rstudio.com/web/packages/REdaS/refman/REdaS.html

[^68_85]: https://www.cambridge.org/core/journals/the-cognitive-behaviour-therapist/article/reliability-of-the-reflective-essay-marking-scale-rems-a-scale-for-marking-of-students-reflective-essays/18CD6CFE0B6B959681211B01711B5C1D

[^68_86]: https://www.personality-project.org/r/html/KMO.html

[^68_87]: https://search.r-project.org/CRAN/refmans/REdaS/html/KMO.html

[^68_88]: https://openpublishing.library.umass.edu/pare/article/id/1650/

[^68_89]: https://www.stat.cmu.edu/~brian/303-2012-full/303-2011/303-2010/fa/10.1.1.110.9154.pdf

[^68_90]: https://legacyfileshare.elsevier.com/promis_misc/teln-best-practices-in-exploratory-factor-analysis.pdf

[^68_91]: https://openpublishing.library.umass.edu/pare/article/1650/galley/1601/view/

[^68_92]: https://openpublishing.library.umass.edu/pare/article/id/1650/download/pdf/

[^68_93]: https://journals.sagepub.com/doi/pdf/10.1177/0095798418771807

[^68_94]: https://www.journals.uchicago.edu/doi/pdfplus/10.5243/jsswr.2010.8

[^68_95]: https://www.studocu.com/en-us/document/western-governors-university/ratios-proportions/best-practices-in-exploratory-factor-analysis-efa-volume-10-no-7/133434158

[^68_96]: https://www.studocu.com/row/document/university-of-rwanda/interactive-computer-graphics/best-practices-in-efa-four-key-recommendations-pare-10/133085380

[^68_97]: https://www.scribd.com/document/511984896/Best-practices-in-exploratory-factor-analysis-four-recommendatio

[^68_98]: https://dergipark.org.tr/tr/pub/kuey/article/126871

[^68_99]: https://dergipark.org.tr/tr/download/article-file/108451

[^68_100]: https://dergipark.org.tr/en/download/article-cite-file/126871/type/2

[^68_101]: https://www.academia.edu/31774998/FAKTÖR_ANALizi_TEMEL_KAVRAMLAR_VE\_%C3%96L%C3%87EK_GELisTiRMEDE_KULLANIMI

[^68_102]: https://scholar.google.com.tr/citations?user=ik_FMtwAAAAJ\&hl=tr

[^68_103]: https://scholar.google.com/citations?user=ik_FMtwAAAAJ\&hl=en

[^68_104]: https://dergipark.org.tr/tr/download/article-cite-file/1286954/type/6

[^68_105]: https://dergipark.org.tr/tr/pub/tebd/article/938818.xml

[^68_106]: https://isamveri.org/pdfdrg/D04164/2018_4/2018_4_YIGITY.pdf

[^68_107]: https://dergipark.org.tr/tr/pub/guebd/1510665.xml

[^68_108]: https://toad.halileksi.net/wp-content/uploads/2026/01/dinsel-yorgunluk-olcegi-46714-toad.pdf

[^68_109]: https://www.pelikankitabevi.com.tr/universite-ders-kitaplari/pegem-akademi/sosyal-bilimler-icin-veri-analizi-el-kitabi-sener-buyukozturk

[^68_110]: https://toad.halileksi.net/wp-content/uploads/2022/07/web-20-araclari-kullanimi-yetkinligi-olcegi-toad.pdf

[^68_111]: https://dergipark.org.tr/en/download/article-file/39765

[^68_112]: https://openaccess.biruni.edu.tr/xmlui/bitstream/handle/20.500.12445/164/31.pdf?sequence=1\&isAllowed=y

[^68_113]: https://depo.pegem.net/9789756802748.pdf

[^68_114]: https://toad.halileksi.net/wp-content/uploads/2024/12/teknoloji-ve-tasarima-yonelik-egitim-teknolojileri-oz-yeterlilikleri-olcegi-38826-toad.pdf

[^68_115]: https://www.slideshare.net/slideshow/faktoranalizi-1/8144779

[^68_116]: https://bilig.yesevi.edu.tr/yonetim/icerik/makaleler/2494-published.pdf

[^68_117]: https://pegem.net/urun/Sosyal-Bilimler-icin-Veri-Analizi-El-Kitabi-Istatistik-Arastirma-Deseni-SPSS-Uygulamalari-ve-Yorum-61926

[^68_118]: https://toad.halileksi.net/wp-content/uploads/unpublished/AKPINAR-YILDIZ.pdf

[^68_119]: https://mjer.inased.org/files/10/manuscript/manuscript_822/mjer-822-manuscript-205114.pdf

[^68_120]: http://cije.cumhuriyet.edu.tr/en/pub/article/1402989

[^68_121]: https://acikerisim.aku.edu.tr/xmlui/bitstream/handle/11630/9860/10.30831-akukeg.453786-770209.pdf?sequence=1\&isAllowed=y

[^68_122]: https://dergipark.org.tr/tr/download/article-file/3040943

[^68_123]: https://www.firatakademi.com/upload/articleTmpFiles/NWSA-6531-3202-9.pdf

[^68_124]: https://keg.aku.edu.tr/arsiv/c3s2/c3s2m6.pdf

[^68_125]: https://dergipark.org.tr/tr/pub/uad/article/1899455

[^68_126]: https://dergipark.org.tr/tr/download/article-cite-file/1553748/type/6

[^68_127]: https://www.ibm.com/docs/en/spss-statistics/29.0.0?topic=reference-reliability

[^68_128]: https://pmc.ncbi.nlm.nih.gov/articles/PMC4913118/

[^68_129]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=reliability-model-subcommand-command

[^68_130]: https://www.ibm.com/docs/en/spss-statistics/30.0.0?topic=reliability-model-subcommand-command

[^68_131]: https://www.ibm.com/docs/ru/SSLVMB_26.0.0/statistics_reference_project_ddita/spss/base/syn_reliability_model.html

[^68_132]: https://www.ibm.com/docs/ru/SSLVMB_sub/statistics_reference_project_ddita/spss/base/syn_reliability_model.html

[^68_133]: https://public.dhe.ibm.com/software/analytics/spss/support/Stats/Docs/Statistics/Algorithms/14.0/reliability.pdf

[^68_134]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=reference-reliability

[^68_135]: https://www.ibm.com/docs/en/spss-statistics/25.0.0?topic=reference-reliability

[^68_136]: https://www.ibm.com/docs/ru/spss-statistics/cd?topic=reference-reliability

[^68_137]: https://www.ibm.com/docs/pt-br/spss-statistics/cd?topic=reliability-model-subcommand-command

[^68_138]: https://www.ibm.com/docs/zh/spss-statistics/cd?topic=reliability-model-subcommand-command

[^68_139]: https://community.ibm.com/community/user/blogs/brent-gardiner/2020/11/03/whats-new-in-spss-statistics-27010

[^68_140]: https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=features-reliability-analysis

[^68_141]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=features-reliability-analysis

[^68_142]: https://www.ibm.com/docs/he/spss-statistics/cd?topic=features-reliability-analysis

[^68_143]: https://www.ibm.com/docs/en/spss-statistics/30.0.0?topic=features-reliability-analysis

[^68_144]: https://www.ibm.com/docs/SSLVMB_29.0.0/pdf/IBM_SPSS_Statistics_Base.pdf

[^68_145]: https://www.ibm.com/docs/en/SSLVMB_28.0.0/pdf/IBM_SPSS_Statistics_Base.pdf

[^68_146]: https://www.ibm.com/docs/en/SSLVMB_31.0.0/statistics_mainhelp_ddita/spss/base/idh_reli.html

[^68_147]: https://www.ibm.com/docs/en/spss-statistics/27.0.0?topic=overview-whats-new-in-version-27


---

# WhatsApp kapanışı kalıcı kurallara göre. diyosun ya, orada whatsapp a bağlantı ekle, eleman tıkladığında whatsapp web açılsın, benimle iletişime geçebilsin whatsapp üzerinden...Bunu cronbach's alpha ve Geçerlik ve Güvenirlik Analizi makalelerine de uygula ve kalıcı kural olarak düzenle ltfen.

Büyüköztürk (2020) künyesi: Binişik madde için ".10 fark" kuralı ve ".45, az maddeli ölçeklerde .30" yük ölçütü Büyüköztürk'ün el kitabından geliyor; 2002 tarihli makalesinde bu kurallar yok. 2020 baskısı farklı kaynaklarda 27. ve 28. baskı olarak geçiyor. Elindeki kitabın baskı numarasını ve bu iki kuralın sayfa numarasını verirsen künyeyi ve atfı kesinleştiririm....ya elmide kaynak yk, gerekirse kaynakçayı değiştir lütfen.

"SPSS faktör analizi yapan yerler". Rehber sayfasında bu ifade yer almaz; ticari niyet fiyat talebi sayfasının ve hizmet sayfalarının işidir. eğer öyleyse bnu bu şekilde hangi makaleye eklemeliyiz, hangi makalede nereye eklemeliyiz? Birisi böyle bir arama yapsa webde google da benim makalem çıkar mı?

Gizli yapıları değil "Gizil yapıları" olucak.

"Madde başına katılımcı: En az 5:1 oranı, yani madde başına en az 5 katılımcı önerilir; 10:1 oranı daha kabul edilebilir bir düzeydir (Hair vd., 2019). 30 maddelik bir taslak ölçek için bu, en az 150, tercihen 300 katılımcı demektir." bu paragrafın en sonuna koyu ve italik olarak parantez içerisinde En Sık Kullanılan Yöntem notunu ekleyelim.

AFA Sonuçları APA 7'ye Göre Nasıl Raporlanır? kısmını metinden çıkaralım onu "Açımlayıcı Faktör Analizi Desteği" başlığı altında AFA Sonuçları APA 7'ye Göre Nasıl Raporlanır ve bulgular hangi sırayla yazılmalıdır bilmiyor musunz ? diyerek ekleyelim ilk paragrfta uyugn bi yere...

Eksen döndürme için görsel oluşturdum bu görselleri hem ingilzice sayfası hem de türkçe sayfası için ayrı ayrı oluşutrdum. Bunları metnde "Karar için pratik bir yol vardır: Önce eğik döndürmeyle çalıştırın ve Factor Correlation Matrix tablosuna bakın. Faktörler arası korelasyonlardan biri .32 veya üzerindeyse eğik döndürme uygundur; tümü bunun altındaysa dik döndürme de kullanılabilir (Tabachnick ve Fidell, 2019)." paragrafının üstünde yer alacak şekilde yine ortalı olacak şekilde ve tek bakışta okunabilecek şekilde yerleştr, bunu nasıl yapabileceğine dair detaylı bilgi yine "Görseller ve Sayfa düzenleme Ayarları.docx" dosyasında mevcut, daha önceden bu şekilde yapılmıştı. Ana sayfa kapak resmi içn ise burada paylaştığım görselleri kullan, dah önce dosya içerisinde paylaştığım hiçbir görseli kullanma lütfen...

Bu değişiklikleri yaparak sıradaki işlemlerle devam edebilrisin, beğendim metni eline sağlık.

Mesajındaki tüm değişiklikleri uyguladım. Ardından Geçerlik ve Güvenirlik, Cronbach's Alpha ve AFA sayfalarının İngilizce metinlerini yazdım. Hiçbiri yayında değil; PR da açılmadı.

## Uygulanan değişiklikler

- **AFA (Sürüm 2):**
    - "Gizil yapıları" ifadesi kullanıldı.
    - "(En Sık Kullanılan Yöntem)" notu kalın ve italik yazıldı.
    - APA 7 bölümü kaldırıldı; konusu destek bölümünün ilk paragrafına soru olarak taşındı.
    - Döndürme görseli "Karar için pratik bir yol vardır" paragrafının üstüne, ortalı olarak kondu.
    - Yalnızca yeni kapak görselleri kullanılıyor.
- **WhatsApp:** Bağlantı üç makalede de zaten vardı. Kural kalıcı olarak eklendi:
    - Bilgisayarda WhatsApp Web yeni sekmede açılacak, telefonda WhatsApp uygulaması açılacak.
    - Bunun için Dalga 3'te küçük bir kod değişikliği gerekiyor.
    - Metne doğrudan WhatsApp Web adresi yazmadım, çünkü o adres telefonda düzgün çalışmıyor.
    - Okuyucu bilgisayarda WhatsApp'a giriş yapmamışsa önce bir QR kod ekranı görür.
- **Büyüköztürk kaynağı:** Kitabın DOI kaydı 24. baskıyı (2018) gösteriyor. Atıflar her üç makalede (Büyüköztürk, 2018) olarak düzeltildi. Bu baskıyı kullanan yayınlardan örnekler: [Ahi Evran Üniversitesi yayını](https://unis.ahievran.edu.tr/app_files/2025/12/Yayin_Pdf_7315_1e27ff83.pdf), [MJER makalesi](https://mjer.inased.org/makale_indir/1656.pdf).[^69_2][^69_9]


## "SPSS faktör analizi yapan yerler" sorusu

- Bu ifadeyi hiçbir makaleye birebir eklemedim. Bu bir hizmet araması; rehber yazısına koymak arama niyetlerini karıştırır ve anahtar kelime doldurma sayılır.
- Bu aramada çoğunlukla hizmet sayfaları çıkıyor; örnekler: [Akademik Servis](https://akademikservis.com/spss-faktor-analizi/), [Analizus](https://www.analizus.com/analiz/afa/). Bu yüzden AFA rehberinin bu aramada üst sıralara çıkması zor.[^69_24][^69_29]
- Rehber "nasıl yapılır" aramalarını hedefliyor. Okuyucuyu teklif almaya destek bölümü yönlendiriyor.
- Bu aramanın asıl sahibi ölçek geliştirme sayfan. Dalga 3'te bu sayfaya doğal bir "faktör analizi desteği" cümlesi önereceğim; o da ayrıca onayına gelecek.


## İngilizce metinler

- Üç sayfanın İngilizce adresleri yeni; mevcut hiçbir adres değişmiyor, yönlendirme de gerekmiyor:
    - /en/blog/validity-and-reliability-analysis
    - /en/blog/cronbachs-alpha
    - /en/blog/exploratory-factor-analysis
- Metinler birebir çeviri; yeni bilgi veya iddia eklenmedi.
- Yalnızca Türkçe okura özgü üç cümle çıkarıldı. Bunlardan biri "geçerlik/geçerlilik" ile ilgili sık sorulan soru.
- Destek bölümleri kalıcı kurallara uygun:
    - Onaylı İngilizce ekip metni kullanıldı.
    - Senin cümlendeki ünlem işareti korundu.
    - Form alan adları sitedeki İngilizce formdan alındı.
    - "24 saat" ifadesi İngilizce fiyat sayfasıyla aynı.
    - Kapanış "contact us on WhatsApp" cümlesiyle bitiyor.
- Dosyada her farkın tablosu ve İngilizce niyet kartları var.


## Onayını bekleyenler

1. AFA'nın yeni Türkçe H1'i: "SPSS ile Açımlayıcı Faktör Analizi (AFA) Nasıl Yapılır ve Yorumlanır?". İngilizce H1 de buna göre yazıldı.
2. Türkçe döndürme görselindeki düzeltme ("korunarak veriye doğru döner"). Görsel daha önce "AFA Faktör Döndürme Görseli (Düzeltilmiş)" adıyla gönderildi.
3. Döndürme görselinin daha büyük gösterilmesi: yaklaşık 860 piksel genişlik. Küçük yazılar 750 pikselde zor okunuyor.
4. George ve Mallery (2010) atfının sayfa numarası doğrulanamadı. İstersen yerine doğrulanabilir bir kaynak öneririm.
5. İngilizce metinlerin tamamı.

## Görsellerde gördüğüm kusurlar

- **Türkçe AFA kapağı:**
    - "M1," yanında fazladan bir virgül var.
    - "Raporlama Rehberi" iki kelimesi arasında çift boşluk var.
    - Yapay zekâ kaynaklı bozuk yazılar var ("K\#MO = mota", "Faktör yüklerie").
- **İngilizce AFA kapağı:** "Explor Analysis (EFA)" diye yazılmış ve madde etiketleri tutarsız.
- **İngilizce döndürme görseli:** Alt köşede "Kutup Academy" yazıyor; doğrusu "Kutup Akademi".
- **İki döndürme görseli:** "Matematik becerisi ile yaratıcılık" bağımsız özellik örneği tartışmaya açık.

Düzeltilmiş görseller gönderirsen değiştiririm; göndermezsen bu hâlleriyle kullanılır. Onayından sonra sıradaki iş Dalga 2'nin, yani İngilizce adres altyapısının PR planı.

Dosya ekte: Kutup Akademi Ölçme-1 İngilizce Metinler Taslağı.

<span style="display:none">[^69_1][^69_10][^69_100][^69_101][^69_102][^69_103][^69_104][^69_105][^69_106][^69_107][^69_108][^69_109][^69_11][^69_110][^69_111][^69_112][^69_113][^69_114][^69_115][^69_116][^69_117][^69_118][^69_119][^69_12][^69_120][^69_121][^69_122][^69_123][^69_124][^69_125][^69_126][^69_127][^69_128][^69_129][^69_13][^69_130][^69_131][^69_132][^69_133][^69_134][^69_135][^69_136][^69_137][^69_138][^69_139][^69_14][^69_140][^69_141][^69_142][^69_143][^69_144][^69_145][^69_146][^69_147][^69_148][^69_149][^69_15][^69_150][^69_151][^69_152][^69_153][^69_154][^69_155][^69_156][^69_157][^69_16][^69_17][^69_18][^69_19][^69_20][^69_21][^69_22][^69_23][^69_25][^69_26][^69_27][^69_28][^69_3][^69_30][^69_31][^69_32][^69_33][^69_34][^69_35][^69_36][^69_37][^69_38][^69_39][^69_4][^69_40][^69_41][^69_42][^69_43][^69_44][^69_45][^69_46][^69_47][^69_48][^69_49][^69_5][^69_50][^69_51][^69_52][^69_53][^69_54][^69_55][^69_56][^69_57][^69_58][^69_59][^69_6][^69_60][^69_61][^69_62][^69_63][^69_64][^69_65][^69_66][^69_67][^69_68][^69_69][^69_7][^69_70][^69_71][^69_72][^69_73][^69_74][^69_75][^69_76][^69_77][^69_78][^69_79][^69_8][^69_80][^69_81][^69_82][^69_83][^69_84][^69_85][^69_86][^69_87][^69_88][^69_89][^69_90][^69_91][^69_92][^69_93][^69_94][^69_95][^69_96][^69_97][^69_98][^69_99]</span>

<div align="center">⁂</div>

[^69_1]: https://educationandscience.ted.org.tr/article/download/1010/995/995

[^69_2]: https://unis.ahievran.edu.tr/app_files/2025/12/Yayin_Pdf_7315_1e27ff83.pdf

[^69_3]: https://mjer.inased.org/makale_indir/944

[^69_4]: https://toad.halileksi.net/wp-content/uploads/2024/12/teknoloji-ve-tasarima-yonelik-egitim-teknolojileri-oz-yeterlilikleri-olcegi-38826-toad.pdf

[^69_5]: https://toad.halileksi.net/wp-content/uploads/2022/07/etkili-dinleme-becerisi-olcegi-toad.pdf

[^69_6]: https://www.tused.org/index.php/tused/article/download/131/89/185

[^69_7]: https://toad.halileksi.net/wp-content/uploads/2022/07/bireysel-sosyal-sorumluluk-olcegi-toad.pdf

[^69_8]: https://arastirmax.com/en/system/files/dergiler/5677/makaleler/4/1/arastirmax-mesleki-egitime-yonelik-tutum-olcegi-gecerlik-guvenirlik-calismasi.pdf

[^69_9]: https://mjer.inased.org/makale_indir/1656.pdf

[^69_10]: https://toad.halileksi.net/olcek/motivasyonel-bilissel-ve-bilisustu-yeterlilikler-olcegi/

[^69_11]: https://toad.halileksi.net/wp-content/uploads/2022/07/obezite-farkindalik-olcegi-toad.pdf

[^69_12]: https://arastirmax.com/en/system/files/dergiler/161047/makaleler/6/1/arastrmx_161047_6_pp_825-838.pdf

[^69_13]: https://toad.halileksi.net/wp-content/uploads/2023/05/piyano-ile-esligin-onemi-ve-gerekliligine-yonelik-olcek-29384-toad.pdf

[^69_14]: https://toad.halileksi.net/wp-content/uploads/2023/05/universitelerde-okutulan-ortak-zorunlu-turk-dili-derslerine-yonelik-tutum-olcegi-29714-toad.pdf

[^69_15]: https://arastirmax.com/en/system/files/dergiler/5672/makaleler/30/2/arastirmax-cografya-dersinde-kullanilan-ogrenme-stratejileri-olceginin-gelistirilmesi.pdf

[^69_16]: https://toad.halileksi.net/wp-content/uploads/2022/07/vatandaslik-algisi-olcegi-toad.pdf

[^69_17]: https://toad.halileksi.net/wp-content/uploads/2022/07/yansitici-ogrenme-anlayisi-olcegi-toad.pdf

[^69_18]: https://toad.halileksi.net/wp-content/uploads/2022/07/ilkogretimde-uygulanan-performans-gorevlerinin-etkililigine-iliskin-tutum-olceginin-toad.pdf

[^69_19]: https://toad.halileksi.net/wp-content/uploads/2022/07/kisisel-siber-guvenligi-saglama-olcegi-toad.pdf

[^69_20]: https://educationandscience.ted.org.tr/article/download/1355/1441/1441

[^69_21]: https://toad.halileksi.net/wp-content/uploads/2023/04/piyano-ile-eslige-iliskin-gorus-anketi-24454-toad.pdf

[^69_22]: https://dergipark.org.tr/tr/download/article-file/3040943

[^69_23]: https://verianalizi.yaptirma.com.tr/smartpls-ile-veri-analizi/

[^69_24]: https://akademikservis.com/spss-faktor-analizi/

[^69_25]: https://www.tezyardimplatformu.com/istatistiksel-analiz-danismanligi

[^69_26]: https://verianalizi.yaptirma.com.tr/

[^69_27]: https://www.tezyardimplatformu.com/

[^69_28]: https://www.ibm.com/docs/tr/spss-statistics/saas?topic=features-factor-analysis

[^69_29]: https://www.analizus.com/analiz/afa/

[^69_30]: https://verianalizi.yaptirma.com.tr/spss-analizi-yaptirma/

[^69_31]: https://biostatist.com/hizmetler/istatistiksel-analiz-destegi

[^69_32]: https://verianalizi.yaptirma.com.tr/r-programi-ile-veri-analizi/

[^69_33]: https://verianalizi.yaptirma.com.tr/amos-ile-yapisal-esitlik-modeli/

[^69_34]: https://www.istatistikatolyesi.com/blog/acimlayici-faktor-analizi-spss-kmo-bartlett/

[^69_35]: https://basirastat.com/uzmanla-calis/olcek-gelistirme-ve-uyarlama

[^69_36]: https://www.istatistikatolyesi.com/sosyal-bilimler-makale-analizi/

[^69_37]: https://biostatist.com/hizmetler/spss-r-analiz-destegi

[^69_38]: https://makale.hazirlama.com.tr/spss-acimlayici-faktor-analizi/

[^69_39]: https://www.tezanalizmerkezi.com/spss-analizi

[^69_40]: https://makale.hazirlama.com.tr/veri-analizi-danismanligi/

[^69_41]: https://veri-simple.com.tr/spss-nedir-temel-istatistiksel-analizler-ve-kullanim-rehberi/

[^69_42]: https://www.yontemistatistik.com/post/spss-i-le-faktör-anali-zi

[^69_43]: https://verianalizi.yaptirma.com.tr/olcek-gelistirme-ve-uyarlama-calismalarinda-guvenilirlik-cronbach-alfa-ve-gecerlilik-aciklayici-dogrulayici-faktor-analizi-analizleri/

[^69_44]: https://www.ibm.com/docs/tr/spss-modeler/18.5.0?topic=models-pcafactor-node

[^69_45]: https://mrakademi.com/istatistik-analizi/

[^69_46]: https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=features-factor-analysis

[^69_47]: https://medyanistdanismanlik.com/

[^69_48]: https://www.ibm.com/docs/en/spss-statistics/saas?topic=features-factor-analysis

[^69_49]: https://odevcim.com/istatistik-danismanligi/

[^69_50]: https://odevcim.com/spss-analizi-yaptirma/

[^69_51]: https://armut.com/istatistik-danismanlik

[^69_52]: https://www.futurehouseacademy.com/services

[^69_53]: https://educationandscience.ted.org.tr/article/download/1738/2175/2175

[^69_54]: https://jhwbjournal.com/uploads/files/fd2a1d8e08b53803374fc22455e31e20.pdf

[^69_55]: https://www.guvenliweb.org.tr/dosya/o5cEA.pdf

[^69_56]: https://dergipark.org.tr/en/download/article-file/3498488

[^69_57]: https://toad.halileksi.net/wp-content/uploads/2022/12/milwaukee-genclik-aidiyet-olcegi-23102-toad.pdf

[^69_58]: https://toad.halileksi.net/wp-content/uploads/2022/07/idealist-ogretmen-olcegi-toad.pdf

[^69_59]: https://toad.halileksi.net/wp-content/uploads/2024/10/bireysel-yenilikcilik-olcegi-37795-toad.pdf

[^69_60]: https://ded.dem.org.tr/gorsel/pdf/ded-25-makale-9.pdf

[^69_61]: https://openaccess.izu.edu.tr/server/api/core/bitstreams/4a3d0e95-6a0c-4c81-aa86-24ea94fd150c/content

[^69_62]: https://toad.halileksi.net/wp-content/uploads/2022/07/yetiskin-ergen-ebeveynlik-envanteri-toad.pdf

[^69_63]: https://global.oup.com/us/companion.websites/9780199734177/supplementary/factors/factors_a/

[^69_64]: https://www.semanticscholar.org/paper/SPSS-and-SAS-programs-for-determining-the-number-of-O'Connor/856e2c985825d055ec619a4ac9bf408182fd35a8

[^69_65]: http://spssx-discussion.165.s1.nabble.com/question-about-parallel-analysis-td5739468.html

[^69_66]: https://www.tandfonline.com/doi/full/10.1080/00223891.2011.559390

[^69_67]: https://ruscio.pages.tcnj.edu/files/2016/08/Ruscio-Roche-2012-PA-Factor-Analysis.pdf

[^69_68]: https://irj.uswr.ac.ir/article-1-2782-en.pdf

[^69_69]: https://stats.stackexchange.com/questions/289322/unexpected-eigenvalues-in-parallel-analysis-for-factor-analysis-in-spss

[^69_70]: https://www.askthestatsprof.com/software/spss/exploratory-factor-analysis/

[^69_71]: https://datalytech.com/blog/factor-analysis-in-spss-kmo-bartletts-test-eigenvalues-factor-loadings

[^69_72]: https://arrow.tudublin.ie/cgi/viewcontent.cgi?article=1007\&context=buschmanbk

[^69_73]: https://ders.es/r_factor_analysis.pdf

[^69_74]: https://web.pdx.edu/~newsomj/semclass/ho_efa%20example.pdf

[^69_75]: https://toad.halileksi.net/wp-content/uploads/2022/07/ortaokul-ogrencileri-icin-stres-olcegi-toad.pdf

[^69_76]: https://toad.halileksi.net/wp-content/uploads/2022/07/temel-kabiliyetler-testi-7-11-toad.pdf

[^69_77]: https://dergipark.org.tr/en/download/article-file/108609

[^69_78]: https://arastirmax.com/sites/default/files/filefield_paths/685958839_4_a_saylik_m_polatcan.pdf

[^69_79]: https://toad.halileksi.net/wp-content/uploads/2022/07/okullarda-orgutsel-guc-olcegi-toad.pdf

[^69_80]: https://toad.halileksi.net/wp-content/uploads/2022/07/cografya-dersi-tutum-olcegi-toad.pdf

[^69_81]: https://arastirmax.com/en/system/files/dergiler/260420/makaleler/6/14/arastirmax-ogrencilerin-fen-bilimlerine-iliskin-tutumlarini-belirlemeye-yonelik-bir-olcek-gelistirme-calismasi.pdf

[^69_82]: https://jaltcue.org/files/articles/Kaiser1974_an_index_of_factorial_simplicity.pdf

[^69_83]: https://www.psychometricsociety.org/sites/main/files/file-attachments/kaiser_citation_classic_factor_simplicity.pdf

[^69_84]: http://cda.psych.uiuc.edu/psychometrika_citation_classic_summaries/kaiser_citation_classic_factor_simplicity.pdf

[^69_85]: http://cda.psych.uiuc.edu/psychometrika_johnson/kaiser_citation_classic_factor_simplicity.tex

[^69_86]: https://www.studocu.com/en-us/document/southern-new-hampshire-university/introduction-to-statistics/kaiser-1974-an-index-of-factorial-simplicity-analysis/127724534

[^69_87]: https://en.wikipedia.org/wiki/Kaiser–Meyer–Olkin_test

[^69_88]: https://koalaverse.github.io/anomalyDetection/reference/kaisers_index.html

[^69_89]: https://tpcjournal.nbcc.org/Journal/Vol11iss03/11/

[^69_90]: https://pure.rug.nl/ws/files/65341339/2016_Article_CommentariesOnTheTenMostHighly.pdf

[^69_91]: https://easystats.github.io/performance/reference/check_factorstructure.html

[^69_92]: https://www.psychometricsociety.org/sites/main/files/file-attachments/kaiser_citation_classic_factor_simplicity.pdf?1582948656

[^69_93]: https://cran.rstudio.com/web/packages/REdaS/REdaS.pdf

[^69_94]: http://cda.psych.uiuc.edu/psychometrika_johnson/kaiser_citation_classic_factor_simplicity.pdf

[^69_95]: https://search.r-project.org/CRAN/refmans/REdaS/help/KMOS.html

[^69_96]: https://cran.rstudio.com/web/packages/REdaS/refman/REdaS.html

[^69_97]: https://www.cambridge.org/core/journals/the-cognitive-behaviour-therapist/article/reliability-of-the-reflective-essay-marking-scale-rems-a-scale-for-marking-of-students-reflective-essays/18CD6CFE0B6B959681211B01711B5C1D

[^69_98]: https://www.personality-project.org/r/html/KMO.html

[^69_99]: https://search.r-project.org/CRAN/refmans/REdaS/html/KMO.html

[^69_100]: https://openpublishing.library.umass.edu/pare/article/id/1650/

[^69_101]: https://www.stat.cmu.edu/~brian/303-2012-full/303-2011/303-2010/fa/10.1.1.110.9154.pdf

[^69_102]: https://legacyfileshare.elsevier.com/promis_misc/teln-best-practices-in-exploratory-factor-analysis.pdf

[^69_103]: https://openpublishing.library.umass.edu/pare/article/1650/galley/1601/view/

[^69_104]: https://openpublishing.library.umass.edu/pare/article/id/1650/download/pdf/

[^69_105]: https://journals.sagepub.com/doi/pdf/10.1177/0095798418771807

[^69_106]: https://www.journals.uchicago.edu/doi/pdfplus/10.5243/jsswr.2010.8

[^69_107]: https://www.studocu.com/en-us/document/western-governors-university/ratios-proportions/best-practices-in-exploratory-factor-analysis-efa-volume-10-no-7/133434158

[^69_108]: https://www.studocu.com/row/document/university-of-rwanda/interactive-computer-graphics/best-practices-in-efa-four-key-recommendations-pare-10/133085380

[^69_109]: https://www.scribd.com/document/511984896/Best-practices-in-exploratory-factor-analysis-four-recommendatio

[^69_110]: https://dergipark.org.tr/tr/pub/kuey/article/126871

[^69_111]: https://dergipark.org.tr/tr/download/article-file/108451

[^69_112]: https://dergipark.org.tr/en/download/article-cite-file/126871/type/2

[^69_113]: https://www.academia.edu/31774998/FAKTÖR_ANALizi_TEMEL_KAVRAMLAR_VE\_%C3%96L%C3%87EK_GELisTiRMEDE_KULLANIMI

[^69_114]: https://scholar.google.com.tr/citations?user=ik_FMtwAAAAJ\&hl=tr

[^69_115]: https://scholar.google.com/citations?user=ik_FMtwAAAAJ\&hl=en

[^69_116]: https://dergipark.org.tr/tr/download/article-cite-file/1286954/type/6

[^69_117]: https://dergipark.org.tr/tr/pub/tebd/article/938818.xml

[^69_118]: https://isamveri.org/pdfdrg/D04164/2018_4/2018_4_YIGITY.pdf

[^69_119]: https://dergipark.org.tr/tr/pub/guebd/1510665.xml

[^69_120]: https://toad.halileksi.net/wp-content/uploads/2026/01/dinsel-yorgunluk-olcegi-46714-toad.pdf

[^69_121]: https://www.pelikankitabevi.com.tr/universite-ders-kitaplari/pegem-akademi/sosyal-bilimler-icin-veri-analizi-el-kitabi-sener-buyukozturk

[^69_122]: https://toad.halileksi.net/wp-content/uploads/2022/07/web-20-araclari-kullanimi-yetkinligi-olcegi-toad.pdf

[^69_123]: https://dergipark.org.tr/en/download/article-file/39765

[^69_124]: https://openaccess.biruni.edu.tr/xmlui/bitstream/handle/20.500.12445/164/31.pdf?sequence=1\&isAllowed=y

[^69_125]: https://depo.pegem.net/9789756802748.pdf

[^69_126]: https://www.slideshare.net/slideshow/faktoranalizi-1/8144779

[^69_127]: https://bilig.yesevi.edu.tr/yonetim/icerik/makaleler/2494-published.pdf

[^69_128]: https://pegem.net/urun/Sosyal-Bilimler-icin-Veri-Analizi-El-Kitabi-Istatistik-Arastirma-Deseni-SPSS-Uygulamalari-ve-Yorum-61926

[^69_129]: https://toad.halileksi.net/wp-content/uploads/unpublished/AKPINAR-YILDIZ.pdf

[^69_130]: https://mjer.inased.org/files/10/manuscript/manuscript_822/mjer-822-manuscript-205114.pdf

[^69_131]: http://cije.cumhuriyet.edu.tr/en/pub/article/1402989

[^69_132]: https://acikerisim.aku.edu.tr/xmlui/bitstream/handle/11630/9860/10.30831-akukeg.453786-770209.pdf?sequence=1\&isAllowed=y

[^69_133]: https://www.firatakademi.com/upload/articleTmpFiles/NWSA-6531-3202-9.pdf

[^69_134]: https://keg.aku.edu.tr/arsiv/c3s2/c3s2m6.pdf

[^69_135]: https://dergipark.org.tr/tr/pub/uad/article/1899455

[^69_136]: https://dergipark.org.tr/tr/download/article-cite-file/1553748/type/6

[^69_137]: https://www.ibm.com/docs/en/spss-statistics/29.0.0?topic=reference-reliability

[^69_138]: https://pmc.ncbi.nlm.nih.gov/articles/PMC4913118/

[^69_139]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=reliability-model-subcommand-command

[^69_140]: https://www.ibm.com/docs/en/spss-statistics/30.0.0?topic=reliability-model-subcommand-command

[^69_141]: https://www.ibm.com/docs/ru/SSLVMB_26.0.0/statistics_reference_project_ddita/spss/base/syn_reliability_model.html

[^69_142]: https://www.ibm.com/docs/ru/SSLVMB_sub/statistics_reference_project_ddita/spss/base/syn_reliability_model.html

[^69_143]: https://public.dhe.ibm.com/software/analytics/spss/support/Stats/Docs/Statistics/Algorithms/14.0/reliability.pdf

[^69_144]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=reference-reliability

[^69_145]: https://www.ibm.com/docs/en/spss-statistics/25.0.0?topic=reference-reliability

[^69_146]: https://www.ibm.com/docs/ru/spss-statistics/cd?topic=reference-reliability

[^69_147]: https://www.ibm.com/docs/pt-br/spss-statistics/cd?topic=reliability-model-subcommand-command

[^69_148]: https://www.ibm.com/docs/zh/spss-statistics/cd?topic=reliability-model-subcommand-command

[^69_149]: https://community.ibm.com/community/user/blogs/brent-gardiner/2020/11/03/whats-new-in-spss-statistics-27010

[^69_150]: https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=features-reliability-analysis

[^69_151]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=features-reliability-analysis

[^69_152]: https://www.ibm.com/docs/he/spss-statistics/cd?topic=features-reliability-analysis

[^69_153]: https://www.ibm.com/docs/en/spss-statistics/30.0.0?topic=features-reliability-analysis

[^69_154]: https://www.ibm.com/docs/SSLVMB_29.0.0/pdf/IBM_SPSS_Statistics_Base.pdf

[^69_155]: https://www.ibm.com/docs/en/SSLVMB_28.0.0/pdf/IBM_SPSS_Statistics_Base.pdf

[^69_156]: https://www.ibm.com/docs/en/SSLVMB_31.0.0/statistics_mainhelp_ddita/spss/base/idh_reli.html

[^69_157]: https://www.ibm.com/docs/en/spss-statistics/27.0.0?topic=overview-whats-new-in-version-27


---

# Onayladım, H1 değişikliğini ve görsel düzeltmesini uygula, sonra Dalga 2 PR planını hazırla

dalga-2-ingilizce-adres-altyapisi-pr-plani.md paylaşılıyor

<span style="display:none">[^70_1][^70_10][^70_100][^70_101][^70_11][^70_12][^70_13][^70_14][^70_15][^70_16][^70_17][^70_18][^70_19][^70_2][^70_20][^70_21][^70_22][^70_23][^70_24][^70_25][^70_26][^70_27][^70_28][^70_29][^70_3][^70_30][^70_31][^70_32][^70_33][^70_34][^70_35][^70_36][^70_37][^70_38][^70_39][^70_4][^70_40][^70_41][^70_42][^70_43][^70_44][^70_45][^70_46][^70_47][^70_48][^70_49][^70_5][^70_50][^70_51][^70_52][^70_53][^70_54][^70_55][^70_56][^70_57][^70_58][^70_59][^70_6][^70_60][^70_61][^70_62][^70_63][^70_64][^70_65][^70_66][^70_67][^70_68][^70_69][^70_7][^70_70][^70_71][^70_72][^70_73][^70_74][^70_75][^70_76][^70_77][^70_78][^70_79][^70_8][^70_80][^70_81][^70_82][^70_83][^70_84][^70_85][^70_86][^70_87][^70_88][^70_89][^70_9][^70_90][^70_91][^70_92][^70_93][^70_94][^70_95][^70_96][^70_97][^70_98][^70_99]</span>

<div align="center">⁂</div>

[^70_1]: https://kutupakademi.com/sitemap.xml

[^70_2]: https://toad.halileksi.net/wp-content/uploads/2022/07/idealist-ogretmen-olcegi-toad.pdf

[^70_3]: https://toad.halileksi.net/wp-content/uploads/2024/10/bireysel-yenilikcilik-olcegi-37795-toad.pdf

[^70_4]: https://ded.dem.org.tr/gorsel/pdf/ded-25-makale-9.pdf

[^70_5]: https://openaccess.izu.edu.tr/server/api/core/bitstreams/4a3d0e95-6a0c-4c81-aa86-24ea94fd150c/content

[^70_6]: https://toad.halileksi.net/wp-content/uploads/2022/07/yetiskin-ergen-ebeveynlik-envanteri-toad.pdf

[^70_7]: https://global.oup.com/us/companion.websites/9780199734177/supplementary/factors/factors_a/

[^70_8]: https://www.semanticscholar.org/paper/SPSS-and-SAS-programs-for-determining-the-number-of-O'Connor/856e2c985825d055ec619a4ac9bf408182fd35a8

[^70_9]: http://spssx-discussion.165.s1.nabble.com/question-about-parallel-analysis-td5739468.html

[^70_10]: https://www.tandfonline.com/doi/full/10.1080/00223891.2011.559390

[^70_11]: https://ruscio.pages.tcnj.edu/files/2016/08/Ruscio-Roche-2012-PA-Factor-Analysis.pdf

[^70_12]: https://irj.uswr.ac.ir/article-1-2782-en.pdf

[^70_13]: https://stats.stackexchange.com/questions/289322/unexpected-eigenvalues-in-parallel-analysis-for-factor-analysis-in-spss

[^70_14]: https://www.askthestatsprof.com/software/spss/exploratory-factor-analysis/

[^70_15]: https://datalytech.com/blog/factor-analysis-in-spss-kmo-bartletts-test-eigenvalues-factor-loadings

[^70_16]: https://arrow.tudublin.ie/cgi/viewcontent.cgi?article=1007\&context=buschmanbk

[^70_17]: https://ders.es/r_factor_analysis.pdf

[^70_18]: https://web.pdx.edu/~newsomj/semclass/ho_efa%20example.pdf

[^70_19]: https://toad.halileksi.net/wp-content/uploads/2022/07/ortaokul-ogrencileri-icin-stres-olcegi-toad.pdf

[^70_20]: https://toad.halileksi.net/wp-content/uploads/2022/07/temel-kabiliyetler-testi-7-11-toad.pdf

[^70_21]: https://dergipark.org.tr/en/download/article-file/108609

[^70_22]: https://arastirmax.com/sites/default/files/filefield_paths/685958839_4_a_saylik_m_polatcan.pdf

[^70_23]: https://toad.halileksi.net/wp-content/uploads/2022/07/okullarda-orgutsel-guc-olcegi-toad.pdf

[^70_24]: https://toad.halileksi.net/wp-content/uploads/2022/07/cografya-dersi-tutum-olcegi-toad.pdf

[^70_25]: https://arastirmax.com/en/system/files/dergiler/260420/makaleler/6/14/arastirmax-ogrencilerin-fen-bilimlerine-iliskin-tutumlarini-belirlemeye-yonelik-bir-olcek-gelistirme-calismasi.pdf

[^70_26]: https://jaltcue.org/files/articles/Kaiser1974_an_index_of_factorial_simplicity.pdf

[^70_27]: https://www.psychometricsociety.org/sites/main/files/file-attachments/kaiser_citation_classic_factor_simplicity.pdf

[^70_28]: http://cda.psych.uiuc.edu/psychometrika_citation_classic_summaries/kaiser_citation_classic_factor_simplicity.pdf

[^70_29]: http://cda.psych.uiuc.edu/psychometrika_johnson/kaiser_citation_classic_factor_simplicity.tex

[^70_30]: https://www.studocu.com/en-us/document/southern-new-hampshire-university/introduction-to-statistics/kaiser-1974-an-index-of-factorial-simplicity-analysis/127724534

[^70_31]: https://en.wikipedia.org/wiki/Kaiser–Meyer–Olkin_test

[^70_32]: https://koalaverse.github.io/anomalyDetection/reference/kaisers_index.html

[^70_33]: https://tpcjournal.nbcc.org/Journal/Vol11iss03/11/

[^70_34]: https://pure.rug.nl/ws/files/65341339/2016_Article_CommentariesOnTheTenMostHighly.pdf

[^70_35]: https://easystats.github.io/performance/reference/check_factorstructure.html

[^70_36]: https://www.psychometricsociety.org/sites/main/files/file-attachments/kaiser_citation_classic_factor_simplicity.pdf?1582948656

[^70_37]: https://cran.rstudio.com/web/packages/REdaS/REdaS.pdf

[^70_38]: http://cda.psych.uiuc.edu/psychometrika_johnson/kaiser_citation_classic_factor_simplicity.pdf

[^70_39]: https://search.r-project.org/CRAN/refmans/REdaS/help/KMOS.html

[^70_40]: https://cran.rstudio.com/web/packages/REdaS/refman/REdaS.html

[^70_41]: https://www.cambridge.org/core/journals/the-cognitive-behaviour-therapist/article/reliability-of-the-reflective-essay-marking-scale-rems-a-scale-for-marking-of-students-reflective-essays/18CD6CFE0B6B959681211B01711B5C1D

[^70_42]: https://www.personality-project.org/r/html/KMO.html

[^70_43]: https://search.r-project.org/CRAN/refmans/REdaS/html/KMO.html

[^70_44]: https://openpublishing.library.umass.edu/pare/article/id/1650/

[^70_45]: https://www.stat.cmu.edu/~brian/303-2012-full/303-2011/303-2010/fa/10.1.1.110.9154.pdf

[^70_46]: https://legacyfileshare.elsevier.com/promis_misc/teln-best-practices-in-exploratory-factor-analysis.pdf

[^70_47]: https://openpublishing.library.umass.edu/pare/article/1650/galley/1601/view/

[^70_48]: https://openpublishing.library.umass.edu/pare/article/id/1650/download/pdf/

[^70_49]: https://journals.sagepub.com/doi/pdf/10.1177/0095798418771807

[^70_50]: https://www.journals.uchicago.edu/doi/pdfplus/10.5243/jsswr.2010.8

[^70_51]: https://www.studocu.com/en-us/document/western-governors-university/ratios-proportions/best-practices-in-exploratory-factor-analysis-efa-volume-10-no-7/133434158

[^70_52]: https://www.studocu.com/row/document/university-of-rwanda/interactive-computer-graphics/best-practices-in-efa-four-key-recommendations-pare-10/133085380

[^70_53]: https://www.scribd.com/document/511984896/Best-practices-in-exploratory-factor-analysis-four-recommendatio

[^70_54]: https://dergipark.org.tr/tr/pub/kuey/article/126871

[^70_55]: https://dergipark.org.tr/tr/download/article-file/108451

[^70_56]: https://dergipark.org.tr/en/download/article-cite-file/126871/type/2

[^70_57]: https://www.academia.edu/31774998/FAKTÖR_ANALizi_TEMEL_KAVRAMLAR_VE\_%C3%96L%C3%87EK_GELisTiRMEDE_KULLANIMI

[^70_58]: https://scholar.google.com.tr/citations?user=ik_FMtwAAAAJ\&hl=tr

[^70_59]: https://scholar.google.com/citations?user=ik_FMtwAAAAJ\&hl=en

[^70_60]: https://dergipark.org.tr/tr/download/article-cite-file/1286954/type/6

[^70_61]: https://dergipark.org.tr/tr/pub/tebd/article/938818.xml

[^70_62]: https://isamveri.org/pdfdrg/D04164/2018_4/2018_4_YIGITY.pdf

[^70_63]: https://dergipark.org.tr/tr/pub/guebd/1510665.xml

[^70_64]: https://toad.halileksi.net/wp-content/uploads/2026/01/dinsel-yorgunluk-olcegi-46714-toad.pdf

[^70_65]: https://www.pelikankitabevi.com.tr/universite-ders-kitaplari/pegem-akademi/sosyal-bilimler-icin-veri-analizi-el-kitabi-sener-buyukozturk

[^70_66]: https://toad.halileksi.net/wp-content/uploads/2022/07/web-20-araclari-kullanimi-yetkinligi-olcegi-toad.pdf

[^70_67]: https://dergipark.org.tr/en/download/article-file/39765

[^70_68]: https://openaccess.biruni.edu.tr/xmlui/bitstream/handle/20.500.12445/164/31.pdf?sequence=1\&isAllowed=y

[^70_69]: https://depo.pegem.net/9789756802748.pdf

[^70_70]: https://www.slideshare.net/slideshow/faktoranalizi-1/8144779

[^70_71]: https://bilig.yesevi.edu.tr/yonetim/icerik/makaleler/2494-published.pdf

[^70_72]: https://pegem.net/urun/Sosyal-Bilimler-icin-Veri-Analizi-El-Kitabi-Istatistik-Arastirma-Deseni-SPSS-Uygulamalari-ve-Yorum-61926

[^70_73]: https://toad.halileksi.net/wp-content/uploads/unpublished/AKPINAR-YILDIZ.pdf

[^70_74]: https://mjer.inased.org/files/10/manuscript/manuscript_822/mjer-822-manuscript-205114.pdf

[^70_75]: http://cije.cumhuriyet.edu.tr/en/pub/article/1402989

[^70_76]: https://acikerisim.aku.edu.tr/xmlui/bitstream/handle/11630/9860/10.30831-akukeg.453786-770209.pdf?sequence=1\&isAllowed=y

[^70_77]: https://www.firatakademi.com/upload/articleTmpFiles/NWSA-6531-3202-9.pdf

[^70_78]: https://keg.aku.edu.tr/arsiv/c3s2/c3s2m6.pdf

[^70_79]: https://dergipark.org.tr/tr/pub/uad/article/1899455

[^70_80]: https://dergipark.org.tr/tr/download/article-cite-file/1553748/type/6

[^70_81]: https://www.ibm.com/docs/en/spss-statistics/29.0.0?topic=reference-reliability

[^70_82]: https://pmc.ncbi.nlm.nih.gov/articles/PMC4913118/

[^70_83]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=reliability-model-subcommand-command

[^70_84]: https://www.ibm.com/docs/en/spss-statistics/30.0.0?topic=reliability-model-subcommand-command

[^70_85]: https://www.ibm.com/docs/ru/SSLVMB_26.0.0/statistics_reference_project_ddita/spss/base/syn_reliability_model.html

[^70_86]: https://www.ibm.com/docs/ru/SSLVMB_sub/statistics_reference_project_ddita/spss/base/syn_reliability_model.html

[^70_87]: https://public.dhe.ibm.com/software/analytics/spss/support/Stats/Docs/Statistics/Algorithms/14.0/reliability.pdf

[^70_88]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=reference-reliability

[^70_89]: https://www.ibm.com/docs/en/spss-statistics/25.0.0?topic=reference-reliability

[^70_90]: https://www.ibm.com/docs/ru/spss-statistics/cd?topic=reference-reliability

[^70_91]: https://www.ibm.com/docs/pt-br/spss-statistics/cd?topic=reliability-model-subcommand-command

[^70_92]: https://www.ibm.com/docs/zh/spss-statistics/cd?topic=reliability-model-subcommand-command

[^70_93]: https://community.ibm.com/community/user/blogs/brent-gardiner/2020/11/03/whats-new-in-spss-statistics-27010

[^70_94]: https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=features-reliability-analysis

[^70_95]: https://www.ibm.com/docs/en/spss-statistics/cd?topic=features-reliability-analysis

[^70_96]: https://www.ibm.com/docs/he/spss-statistics/cd?topic=features-reliability-analysis

[^70_97]: https://www.ibm.com/docs/en/spss-statistics/30.0.0?topic=features-reliability-analysis

[^70_98]: https://www.ibm.com/docs/SSLVMB_29.0.0/pdf/IBM_SPSS_Statistics_Base.pdf

[^70_99]: https://www.ibm.com/docs/en/SSLVMB_28.0.0/pdf/IBM_SPSS_Statistics_Base.pdf

[^70_100]: https://www.ibm.com/docs/en/SSLVMB_31.0.0/statistics_mainhelp_ddita/spss/base/idh_reli.html

[^70_101]: https://www.ibm.com/docs/en/spss-statistics/27.0.0?topic=overview-whats-new-in-version-27


---

# Dalga 2 planını onaylıyor musun? Onay verirsen dalı GitHub'a gönderip PR'ı açacağım. Birleştirme için ayrıca onay isteyeceğim.: Onaylıyorum, PR'ı aç

Önizleme sitesi Vercel girişi istiyor (302). Vercel'e dokunmamak için önizlemeyi açmadım; kontrolleri birleştirmeden sonra canlı sitede yapacağım. Şimdi birleştirme onayını istiyorum.

---

# [PR \#37: Dalga 2, yeni blog yazıları için İngilizce adres altyapısı](https://github.com/myniqx/kutupakademi/pull/37) birleştirilsin mi? Vercel build'i başarılı, PR yalnızca 7 dosyayı içeriyor ve çakışma yok.: Onaylıyorum, birleştir

Dalga 2 bitti. PR \#37'yi senin onayınla açtım ve birleştirdim; canlı sitedeki kontrollerin hepsi beklendiği gibi çıktı.

## Taslaklar

- AFA'nın yeni H1'i ve düzeltilmiş döndürme görseli taslakta onaylı olarak işlendi. Görselde artık "korunarak veriye doğru döner." yazıyor.
- İngilizce metinlerin onayı da kendi dosyasına işlendi. Değişiklikler proje dosyalarına kaydedildi.


## Dalga 2'de ne değişti

- Henüz yayında olmayan 4 yazının İngilizce sürümü artık İngilizce adres kullanacak. Örnek: /blog/cronbach-alfa yazısının İngilizcesi /en/blog/cronbachs-alpha olacak. Aynı kural geçerlik, AFA ve DFA yazıları için de geçerli.
- Var olan 32 yazının (31'i /blog/ altında, 1'i kök adreste) hiçbir adresi değişmedi. Yönlendirme eklenmedi ya da silinmedi, veritabanına dokunulmadı. Ara notta "33 yazı" demiştim, doğru sayı 32.
- Türkçe adresle İngilizce slug gibi yanlış eşleşmeler 404 veriyor. Böylece aynı içerik iki ayrı adreste açılmıyor.


## Kontroller

- Yayından önce eski ve yeni kodu karşılaştırdım: 832 kontrolün hiçbiri hata vermedi.
- Canlı site haritası hâlâ 102 adres. Adres listesi ve hreflang satırları birleştirmeden öncekiyle birebir aynı.
- Örnek yazılarda canonical ve hreflang eskisi gibi. Kontrol ettiklerim: intihal-dusurme, kök adresteki spss-analizi-yaptirma ve spss-analiz-ucretleri. İngilizce blog listesindeki bağlantılar da değişmedi.
- /en/blog/cronbachs-alpha şimdilik 404 veriyor. Bu beklenen durum, çünkü yazının kaydı henüz açılmadı.
- İki şeyi deneyemedim:
    - Önizleme sitesi Vercel girişi istediği için Vercel'e dokunmadım. Kontrolleri birleştirmeden sonra canlı sitede yaptım.
    - Sitedeki dil değiştirici canlıda tıklanarak denenmedi. Yerel testte doğru çalıştı; ilk gerçek deneme Dalga 3'te olacak.


## Sıradaki adımlar

1. Dalga 3 planı: G, C ve A yazıları, ölçek geliştirme hizmet sayfasına 3 bağlantı, yönetim panelinde blog kayıtları ve küçük kod eklemeleri. Döndürme görselinin büyük gösterimi de bu kod eklemelerinin içinde.
2. Açık kalan iki madde:
    - George ve Mallery (2010) cümlesi için sayfa numarası gerekiyor. İstersen doğrulanabilir bir yedek kaynak önerebilirim.
    - G yazısının ayrı İngilizce görseli yok. Görselde Türkçe yazı yoksa İngilizce sayfada da aynısını kullanabiliriz.
3. 7 Aralık'ta haftalık dizin kontrolü var.

Ekli plan belgesinde canlı kontrol sonuçları da yer alıyor.

---

# Şuan anlamadım Dalga 3 planı uygulandı mı uygulanacak mı, dalga 2 tamamlandı mı yani, bide SEO GEO Eylem planında hangi aşamadayız? Onu da bi hatırlatırmısın, bana sadece chatte yazar mısın, neler yapıldı, neler yapılmak üzere benden onay bekliyorsun ve bunlardan sonra hangi işlemler yapılacak?

Kısa cevap: Dalga 2 bitti ve canlıda. Dalga 3 henüz uygulanmadı, planı bile hazır değil. Şu an senden onay beklediğim bir iş yok; sıradaki iş Dalga 3 planını hazırlayıp sana sunmak.

## Dalga 2 ve Dalga 3

- Dalga 2 tamamlandı. PR \#37 senin onayınla birleşti ve canlıda kontrol edildi. Henüz yayında olmayan 4 rehber için İngilizce adresler hazır. Örnek: /en/blog/cronbachs-alpha. Mevcut 32 yazının hiçbir adresi değişmedi.
- Dalga 3 uygulanmadı. Bu dalga Geçerlik, Cronbach ve AFA yazılarını yayına alacak. Önce planı hazırlayıp sana sunacağım. Sen onaylamadan PR açılmaz, ayrı onayın olmadan da birleştirilmez.


## SEO GEO Eylem Planında neredeyiz

- Aşama 0: Bitti. Kod gerektirmeyen ilk işlerdi.
- Aşama 1: Bitti. Mevcut sayfalar güçlendirildi (PR \#29–\#34):
    - tanım paragrafları,
    - sayfa içi bağlantılar,
    - eksik H1'ler,
    - simge paketi küçültüldü,
    - site haritası tarihleri düzeltildi,
    - İngilizce yazılardaki bağlantılar düzeltildi.
- Aşama 2 (blog kurtarma): Devam ediyor.
    - 1. grup bitti: eskiden trafik alan 4 yazı genişletildi (PR \#35) ve 5 Aralık'ta 8 adres için dizine ekleme isteği gönderildi.
    - Hizmet sınırı kutuları kaldırıldı (PR \#36).
    - Sırada psikoloji yazıları (2. grup) ve işletme yazıları (3. grup) var.
- Aşama 3 (yeni rehberler): Başladı. Ölçme rehberleri bu aşamanın parçası:
    - Geçerlik, Cronbach ve AFA metinleri (Türkçe ve İngilizce) onaylandı.
    - Adres altyapısı (Dalga 2) hazır.
    - Yayın Dalga 3'te olacak.
- Aşama 4 (otorite ve yapay zekâ görünürlüğü): Başlamadı. Uzman sayfaları, site dışı profiller ve bağlantı kazanımı bu aşamada.


## Senden onay bekleyen işler

Şu an yok. Hazırlanınca senden şu onayları isteyeceğim:

1. Dalga 3 planı.
2. Dalga 3 PR'ı.
3. Dalga 3 birleştirmesi.

Ayrıca senden cevap bekleyen küçük konular var:

- George ve Mallery (2010) cümlesi için kitaptaki sayfa numarası gerekiyor. Veremezsen doğrulanabilir bir yedek kaynak önerebilirim.
- Geçerlik yazısının ayrı İngilizce görseli yok. Görselde Türkçe yazı yoksa İngilizce sayfada da aynısını kullanabiliriz.
- Daha önce bulunan bir sorun da bekliyor: İngilizce ana sayfadaki 9 bağlantı Türkçe sayfalara gidiyor. Bunun için ayrı ve küçük bir PR gerekiyor; istersen planlarım.


## Bundan sonra sırayla

1. 7 Aralık: haftalık dizin kontrolü (Dalga 0). Gönderilen 8 adresin durumuna bakılacak.
2. Dalga 1: mevcut sayfalarda çakışma temizliği. PROCESS sayfasında Model 4 ve Model 1 bölümleri kısalır; YEM sayfasındaki "CFI ≥0.90 olmalı" dili aracılık sayfasıyla uyumlu hale gelir. Bu iş 7 Aralık kontrolü temiz çıkarsa başlar. Önce taslağı sana getiririm.
3. Dalga 3: Geçerlik, Cronbach ve AFA yayına girer. Aynı anda şunlar yapılır:
    - ölçek geliştirme hizmet sayfasına 3 bağlantı eklenir,
    - yönetim panelinde blog kayıtları açılır,
    - küçük kod eklemeleri yapılır (İngilizce kapak, ortalanmış görseller, WhatsApp bağlantısı).
    - Site haritası 102'den 108 adrese çıkar ve 6 yeni adres için dizin isteği gönderilir.
4. Dalga 4: Doğrulayıcı faktör analizi yazısı, Dalga 3'ten 2–3 hafta sonra. Henüz taslağı yok.
5. Dalga 5: Psikoloji yazıları (Aşama 2, 2. grup).
6. Sonra: 8–12 hafta boyunca ayda bir Search Console ölçümü. Ardından Aşama 3'ün diğer rehberleri ("SPSS nedir" gibi) ve Aşama 4.

İstersen Dalga 3 planını şimdi hazırlamaya başlayayım. Dalga 3'ün Dalga 1'i beklemesi gerekmiyor; Dalga 1 yalnızca 7 Aralık kontrolünü bekliyor.

---

# Dalga 3 planı hazırla, sun...Bu da G makalesi iiçin ana kapak görseli, çok az kredim kaldı malesef, çok tutumlu bir şekilde ama tüm gerekli işlemleri eksiksiz ve hatasız uygulayarak tamamla lütfen

dalga-3-olcme-rehberleri-pr-plani.md paylaşılıyor

---

# Dalga 3 planını onaylıyor musun? Onaylarsan kodu yazıp test ederim; PR açmadan önce yine onayını alırım.: Onaylıyorum, kodu hazırla

Sayfa numarası olmayan George ve Mallery (2010) cümlesi ne olsun?: Bu hâliyle kalsın

Ran python3 -c " …

---

# Kod hazır ve test edildi (254 kontrol, 0 hata; mevcut 32 yazı birebir aynı; 6 metin hatasız derleniyor). Dalı gönderip PR'ı açayım mı?: Onaylıyorum, PR'ı aç

Ran for i in $(seq 1 16); do s=$(gh api repos/myniqx/kutupakademi/commits/5aaf00a/statuses --jq '.[0].state' 2>/dev/null); \[ …

---

# Vercel build başarılı. [PR \#38](https://github.com/myniqx/kutupakademi/pull/38) birleştirilsin mi? Birleşince sana panelde açılacak 3 kaydın adımlarını vereceğim.: Onaylıyorum, birleştir

[PR \#38](https://github.com/myniqx/kutupakademi/pull/38) birleştirildi ve Vercel yayını başarılı oldu. Ölçek sayfasındaki 3 yeni bağlantı Türkçe ve İngilizce sayfada şu an yayında. Rehberlerin 6 adresi şimdilik 404 veriyor. Bu beklenen bir durum, çünkü sayfalar sen panelde kayıt açınca yayına giriyor.

Uygulamada şunlara dikkat ettim:

- George ve Mallery (2010) cümlesi, kararın gereği olduğu gibi kaldı.
- Testlerde hata çıkmadı (254 kontrol). Mevcut yazıların hiçbiri değişmedi.


## Senin adımın: 3 kayıt

Her yazı için panelde Dashboard > Blog > Yeni sayfasını aç ve şunları gir:


| Slug (tam bu şekilde) | Başlık (TR) |
| :-- | :-- |
| gecerlik-ve-guvenirlik-analizi | Geçerlik ve Güvenirlik Analizi |
| cronbach-alfa | Cronbach Alfa |
| acimlayici-faktor-analizi | Açımlayıcı Faktör Analizi |

1. İçerik (TR) alanına kısa bir yer tutucu yaz, örneğin "Metin koddan gelir." Sayfada görünmez.
2. Kapak, açıklama, özet ve İngilizce alanları boş bırak.
3. Yayınla.

## Sonrasında

Kayıtları açtığını yazdığında 6 sayfayı canlıda kontrol edeceğim: sayfalar açılıyor mu, site haritası, dil bağlantıları, blog kartları ve dil değiştirici. Sonra 6 adres için Search Console'dan dizine ekleme isteği göndereceğiz.

Dalga 3 planına uygulama sonucunu ekledim.

---

# Sen dashboardda bunları yapamaz mısın benim yerime?

Comet'te kutupakademi.com için izin isteği çıktı. İzin verdiğinde panele girip 3 kaydı açacağım. Önce formu dolduracağım ve yayınlamadan önce sana bir ekran görüntüsüyle onay soracağım.

---

# kutupakademi.com erişimi: Bu görev için izin ver

Panel giriş istiyor ve kayıtlı bir giriş bilgisi yok. Comet'te açık olan [kutupakademi.com/dashboard](https://www.kutupakademi.com/dashboard) sekmesinde kendi e-posta ve şifrenle giriş yapman yeterli. Şifreni buraya yazma.[^79_1]

Giriş yaptığını yazdığında 3 kaydın formunu dolduracağım. Yayınlamadan önce sana onay soracağım.

İstersen giriş bilgisini güvenli kasaya kaydedebilirsin. Böylece bir dahaki sefere girişi ben yapabilirim.

<div align="center">⁂</div>

[^79_1]: https://www.kutupakademi.com/dashboard


---

# Giriş yaptım, 3 kaydın formunu doldur ve onayımı bekle

Ekran görüntüsü alınıyor

<span style="display:none">[^80_1][^80_2]</span>

<div align="center">⁂</div>

[^80_1]: https://www.kutupakademi.com/dashboard

[^80_2]: https://www.kutupakademi.com/dashboard/blog/new


---

# Panel aynı anda tek form açıyor ve yayın için tüm alanları ve kapağı zorunlu tutuyor. G formu hazır: slug gecerlik-ve-guvenirlik-analizi, onaylı TR/EN başlık, açıklama, özet ve TR kapak (medya kütüphanesine yüklendi). Sayfada yine koddaki metinler görünür. kutupakademi.com panelinde G'yi "Save \& Publish" ile yayınlayıp C ve A'yı da aynı şekilde doldurup yayınlayayım mı?: Approve

3 kaydı panelden yayınladım. 6 rehber sayfası canlıda açılıyor (Türkçe ve İngilizce, 200).

## Yaptıklarım

- Panel, yayın için bütün alanları ve bir kapağı zorunlu tutuyordu. Bu yüzden alanlara onaylı başlık, açıklama ve özetleri girdim. Türkçe kapakları da panelin medya kütüphanesine yükledim. Sayfada yine koddaki metinler görünüyor.
- Panelde şu an 35 yayında yazı var.


## Canlı kontrol sonucu

Bu 6 adresi kontrol ettim, hepsi doğru:

- [Geçerlik ve Güvenirlik Analizi](https://www.kutupakademi.com/blog/gecerlik-ve-guvenirlik-analizi) ve [İngilizcesi](https://www.kutupakademi.com/en/blog/validity-and-reliability-analysis)
- [Cronbach Alfa](https://www.kutupakademi.com/blog/cronbach-alfa) ve [İngilizcesi](https://www.kutupakademi.com/en/blog/cronbachs-alpha)
- [Açımlayıcı Faktör Analizi](https://www.kutupakademi.com/blog/acimlayici-faktor-analizi) ve [İngilizcesi](https://www.kutupakademi.com/en/blog/exploratory-factor-analysis)

Hepsinde şunlar beklendiği gibi:

- Title ve H1 onaylı metinle aynı.
- Sayfa adresini gösteren etiket (canonical) ve iki dil arasındaki bağ (hreflang) doğru.
- Kapak dile göre değişiyor. İngilizce blog listesinde İngilizce kapaklar görünüyor.


## Bekleyen

- Site haritası henüz eski kopyayı gösteriyor (102 adres). Kendiliğinden yenilenince 108 olmasını bekliyorum.
- Ardından 6 adres için Search Console'dan dizine ekleme isteği gönderilecek. İstersen bunu da senin yerine ben yapayım.

Dalga 3 planına sonuçları ekledim.

<span style="display:none">[^81_1][^81_2]</span>

<div align="center">⁂</div>

[^81_1]: https://www.kutupakademi.com/dashboard

[^81_2]: https://www.kutupakademi.com/dashboard/blog/new


---

# Tamam, şimdi sırada hangi işlemler var, neler yapılacak? Ne demitik? Bundan sonra dalga 4 ve Aşama 2.2 mi var onlar neydi ne yapılacaktı? Bunu cevapla, sonra da

Dizine ekleme isteklerini Search Console üzerinden gönder ve
Site haritasının 108 adres gösterdiğini kontrol et

Dizine ekleme isteklerini gönderemedim ve site haritası henüz 108 değil. İkisinin de nedeni aşağıda. Önce sorduğun sıradaki işler:

## Sıradaki işler

1. **Dalga 3'ün son adımları (şimdi):** Site haritasının 108 adrese çıkması ve 6 yeni adres için dizine ekleme istekleri. İkisi de aşağıda takılıyor.
2. **7 Aralık haftalık dizin kontrolü:** 5 Aralık'ta istenen 8 adreste yeni hata var mı diye bakılacak. Bu kontrol otomatik olarak planlı.
3. **Dalga 1:** Dizin kontrolü temiz çıkarsa PROCESS ve YEM sayfalarındaki çakışmayı temizleyen taslağı hazırlayacağım. PROCESS sayfasında Model 4 ve Model 1 bölümleri kısalır. YEM sayfasındaki "CFI ≥0.90 olmalı" ifadesi diğer sayfayla uyumlu hale gelir. Yalnızca mevcut sayfalar değişir, yeni adres yok.
4. **Ayrı küçük PR:** İngilizce ana sayfadaki 9 bağlantı Türkçe sayfalara gidiyor. Onayınla düzeltilecek.
5. **Dalga 4 (2–3 hafta sonra):** Doğrulayıcı Faktör Analizi (DFA) rehberi yayına girer. Bu rehbere geçerlik, AFA, ölçek ve YEM sayfalarından bağlantı verilir. Site haritası 108'den 110'a çıkar. Başlamanın şartları:
    - G, C ve A dizine girmiş olacak.
    - Ölçek sayfasıyla çakışma görülmeyecek.
    - DFA taslağı onaylanacak. Taslak henüz yazılmadı.
6. **Aşama 2, 2. grup (planda "Dalga 5"):** Psikoloji ölçeği yazıları genişletilir: kaygı, stres, motivasyon, benlik algısı, duygu, sosyal beceri ve zekâ. Genişletirken bu yazılara Cronbach, AFA ve sonra DFA bağlantıları eklenir. Böylece her yazıya tek seferde dokunulur. Bu grup için yeni rehber adresi ayrıca onayına sunulacak. Aşama 2.2 dediğin bu.
7. **Sonra:**
    - Aşama 2'nin 3. grubu (işletme yazıları).
    - Aşama 3: önce "SPSS nedir", sonra G\*Power ve VOSviewer rehberleri.
    - Aşama 4, sürekli: uzman sayfaları, Google İşletme Profili ve gerçek bağlantı kazanımı.

## Site haritası neden 102

Site haritası yalnızca site yeniden derlendiğinde güncelleniyor. Panelden yayınlanan yazılar bir sonraki derlemeye kadar haritaya girmiyor. Sayfalar canlıda açık, sorun yalnızca haritada.

İki çözüm var, Vercel'e dokunmadan:

- **Önerim:** Site haritası kodunda saatte bir kendini yenileme ayarı açan tek satırlık küçük bir PR. Böylece ileride panelden eklenen her yazı da kendiliğinden haritaya girer. Birleşince harita 108 olur.
- **Alternatif:** Sıradaki PR'ı beklemek, örneğin İngilizce ana sayfa bağlantıları PR'ı. O PR birleşince harita da güncellenir.


## Search Console neden olmadı

Comet'te açık olan Google hesabında (S simgeli) kutupakademi.com mülkü yok. Search Console "Web sitesi ekle" ekranını açtı. Mülkün olduğu hesabın büyük ihtimalle kutupakademi34@gmail.com.

Comet'te Search Console'da sağ üstten o hesaba geç ve bana yaz. 6 adres için dizine ekleme isteğini ben gönderirim.

İstersen site haritası PR'ını da hemen hazırlayayım. Kodu yazar, test eder ve açmadan önce yine onayını alırım.

<span style="display:none">[^82_1][^82_2][^82_3][^82_4]</span>

<div align="center">⁂</div>

[^82_1]: https://search.google.com/search-console/inspect

[^82_2]: https://search.google.com/search-console/welcome

[^82_3]: https://www.kutupakademi.com/dashboard

[^82_4]: https://www.kutupakademi.com/dashboard/blog/new


---

# \<q>

> Comet'te Search Console'da sağ üstten o hesaba geç ve bana yaz. 6 adres için dizine ekleme isteğini ben gönderirim.

\</q> Bak burada [kutupakademiads@gmail.com](mailto:kutupakademiads@gmail.com) üzerinde görünüyor...[https://www.kutupakademi.com/](https://www.kutupakademi.com/) ??Bu değil mi?

Türkçe 3 adresin isteğini gönderdim. 3 İngilizce adres Google'ın günlük sınırına takıldı. Site haritası hâlâ 102 adres gösteriyor.

Evet, doğru mülk [https://www.kutupakademi.com/](https://www.kutupakademi.com/). Bu mülk kutupakademiads@gmail.com hesabında. Comet'te de bu hesap açıktı, istekleri oradan gönderdim.

## Dizine ekleme istekleri

| Adres | Sonuç |
| :-- | :-- |
| /blog/cronbach-alfa | Gönderildi ("Dizine eklenmesi istendi") |
| /blog/acimlayici-faktor-analizi | Gönderildi ("Dizine eklenmesi istendi") |
| /blog/gecerlik-ve-guvenirlik-analizi | Düğmeye tıklandı ama onay mesajını göremedim. Muhtemelen gitti; yarın emin olmak için tekrar gönderirim. |
| 3 İngilizce adres | Gönderilmedi. Google "Kota aşıldı" dedi. |

Bu kota hesap başına günlük bir sınır. Yarın sıfırlanınca 3 İngilizce adresi ve geçerlik sayfasını gönderirim. Bana "gönder" yazman yeterli.

## Site haritası

Harita yalnızca site yeniden derlenince güncelleniyor, bu yüzden 108'e çıkması için bir PR birleşmesi gerekiyor. Önerim, haritanın saatte bir kendini yenilemesini sağlayan tek satırlık bir PR. İstersen hazırlayayım; açmadan önce yine onayını alırım.

Sonuçları Dalga 3 planına ekledim.

<span style="display:none">[^83_1][^83_2][^83_3][^83_4][^83_5][^83_6][^83_7][^83_8]</span>

<div align="center">⁂</div>

[^83_1]: https://search.google.com/u/0/search-console/not-verified

[^83_2]: https://search.google.com/u/1/search-console/not-verified

[^83_3]: https://search.google.com/u/2/search-console

[^83_4]: https://search.google.com/u/2/search-console/inspect

[^83_5]: https://search.google.com/search-console/inspect

[^83_6]: https://search.google.com/search-console/welcome

[^83_7]: https://www.kutupakademi.com/dashboard

[^83_8]: https://www.kutupakademi.com/dashboard/blog/new


---

# 

I could do only the live half of this week's check. Search Console wasn't connected in this run, so none of the 410 addresses got a Google index check. I counted the check as incomplete, and the last-successful inventory file still holds the 30 November results.

## Live crawl results

- **Addresses found:** 410, from the previous inventory, robots.txt, the sitemap and links inside the site. None were lost since last week.
- **Status:**
    - 134 pages load directly.
    - 273 addresses redirect to another page.
    - 1 returns "not found".
    - 2 private addresses were left out.
- **Old WordPress addresses:** 116 still end on a "not found" page after redirecting, down from 155 last week. These are old tag and category pages, so this is for information only.
- **Key pages:** the homepage, the English homepage, fiyat talebi and iletişim all load. Each names itself as its own main version and allows indexing.
- **New since last week:** the 6 measurement guides in Turkish and English, plus 4 images.


## Paket 1 effect

- **No urgent regression.** All 50 redirects work, and all blog links and the 14 footer links are fine.
- **Sitemap:** it lists 102 addresses with no errors, but the 6 new guides aren't in it yet. It only updates when the site is rebuilt and published again.
- **Not done (needs Search Console):**
    - the index status of the SPSS pair and the other pages on the watch list
    - the before/after click comparison
    - Google's own reading of the sitemap


## Waiting on you

- **Search Console access:** I need it connected or a login so I can finish the index check. It could be on the account that has the property (kutupakademiads@gmail.com) or in the browser here. Then I'll run the missing parts.
- **Indexing requests:** the 3 English guides still need sending; on 6 December Google said the daily quota was used up. The request for /blog/gecerlik-ve-guvenirlik-analizi also needs resending, because I couldn't confirm it went through. Say "gönder" and I'll send them in Search Console. This weekly check itself can't send them.
- **Sitemap fix:** a small one-line change would make the sitemap refresh itself every hour, which adds the new guides. I'll open a PR for it once you approve.

Files are in `kutupakademi-dizin-kontrol/2026-12-07/`:

- kutupakademi-dizin-kontrolu-2026-12-07.md (attached as "Kutup Akademi Haftalık Dizin Kontrolü")
- paket1-etki.md
- paket1-etki.json
- ham/

<span style="display:none">[^84_1][^84_2][^84_3][^84_4][^84_5][^84_6][^84_7][^84_8]</span>

<div align="center">⁂</div>

[^84_1]: https://search.google.com/u/0/search-console/not-verified

[^84_2]: https://search.google.com/u/1/search-console/not-verified

[^84_3]: https://search.google.com/u/2/search-console

[^84_4]: https://search.google.com/u/2/search-console/inspect

[^84_5]: https://search.google.com/search-console/inspect

[^84_6]: https://search.google.com/search-console/welcome

[^84_7]: https://www.kutupakademi.com/dashboard

[^84_8]: https://www.kutupakademi.com/dashboard/blog/new


---

# \<q>

> Search Console access: I need it connected or a login so I can finish the index check. It could be on the account that has the property (kutupakademiads@gmail.com) or in the browser here. Then I'll run the missing parts.

> Indexing requests: the 3 English guides still need sending; on 6 December Google said the daily quota was used up. The request for /blog/gecerlik-ve-guvenirlik-analizi also needs resending, because I couldn't confirm it went through. Say "gönder" and I'll send them in Search Console. This weekly check itself can't send them.

> Sitemap fix: a small one-line change would make the sitemap refresh itself every hour, which adds the new guides. I'll open a PR for it once you approve.

\</q> 1. Buraya sen bi şekilde giriş yap ben daha önce sana giriş yapabileceğini söylemiştim de hatta sende dizine ekleme talebi gönderdiğini söylemiştin, gerekli işlemleri bunun için yapabilirsin.

2. Gönder.
3. Bu herhangi bir sorun yaratır mı, riskli bir işlem mi, her saat başı güncelleeye gerek var mı, normalde nasıl oluyor? Bunu saat başı yaptığmızda bir hata almayacaksak, bu sitenin genel olarak herhangi bişeyine olumsuz etkilemeyecek mi?

Önce son soruma cevap ver, başka hçbrir işleme başlama ve türkçe cevapla bundan sonra,

Diğer işlere başlamadım. Sorunuzun cevabı şöyle:

## Riskli mi?

Riski düşük. Bu değişiklik sitenin yalnızca site haritası dosyasını etkiler; sayfalara, adreslere, yönlendirmelere ve tasarıma dokunmaz.

## Nasıl çalışır?

- Şu an site haritası yalnızca site yeniden yayınlandığında güncelleniyor. Panelden yazı eklediğinizde haritaya girmiyor.
- Değişiklikten sonra harita en fazla belirlediğimiz sürede bir yenilenir. Yenileme, biri haritayı açtığında arka planda yapılır.
- Bu çalışma biçiminde, yenileme sırasında bir hata olursa site boş veya bozuk harita vermez, bir önceki sağlam haritayı göstermeye devam eder. Yani hata alsak bile haritanın bozulması beklenmez. Bunu PR testinde ayrıca doğrularım.
- Ek sunucu yükü çok küçüktür, çünkü yenileme en fazla belirlenen sürede bir olur.


## Saat başı gerekli mi?

Gerekli değil. Google site haritasını zaten birkaç günde bir okur. İki seçenek var:

- **Günde bir yenileme (önerim):** Yeni yazılar en geç 24 saatte haritaya girer. Bu, sizin yayın sıklığınız için yeterli ve en sade seçenek.
- **Saat başı yenileme:** Sorun çıkarmaz ama size ek bir fayda sağlamaz.


## Normalde nasıl yapılır?

Panelden yazı yayınlanan sitelerde yaygın yol, haritanın belirli aralıklarla kendini yenilemesidir; bu tek satırlık değişiklik tam olarak bunu yapar. Daha gelişmiş yol, panelde "yayınla" düğmesine basılınca haritanın hemen yenilenmesidir. Bu daha fazla kod değişikliği ister ve şimdilik gerekli değil.

## Siteye olumsuz etkisi

Arama görünürlüğüne olumsuz etkisi olmaz, aksine yeni yazılar haritaya girmiş olur. Değişiklik PR olarak açılır ve onayınız olmadan birleştirilmez; sorun çıkarsa tek satır geri alınarak eski hâle dönülür.

İsterseniz günde bir yenilenen sürümle PR'ı hazırlayayım. Bunu ve 1. ile 2. maddeleri (Search Console girişi ve dizine ekleme istekleri) onayınızla başlatırım.

<span style="display:none">[^85_1][^85_2][^85_3][^85_4][^85_5][^85_6][^85_7][^85_8]</span>

<div align="center">⁂</div>

[^85_1]: https://search.google.com/u/0/search-console/not-verified

[^85_2]: https://search.google.com/u/1/search-console/not-verified

[^85_3]: https://search.google.com/u/2/search-console

[^85_4]: https://search.google.com/u/2/search-console/inspect

[^85_5]: https://search.google.com/search-console/inspect

[^85_6]: https://search.google.com/search-console/welcome

[^85_7]: https://www.kutupakademi.com/dashboard

[^85_8]: https://www.kutupakademi.com/dashboard/blog/new


---

# günde bir yenilenen sürümle PR'ı hazırla ve 1. ile 2. maddeleri (Search Console girişi ve dizine ekleme istekleri) onay veriyorum...kolay gelsin

Tarayıcı bağlantısı kesiliyor

<span style="display:none">[^86_1][^86_2][^86_3][^86_4][^86_5][^86_6][^86_7][^86_8]</span>

<div align="center">⁂</div>

[^86_1]: https://search.google.com/u/2/search-console

[^86_2]: https://search.google.com/u/2/search-console/inspect

[^86_3]: https://search.google.com/u/0/search-console/not-verified

[^86_4]: https://search.google.com/u/1/search-console/not-verified

[^86_5]: https://search.google.com/search-console/inspect

[^86_6]: https://search.google.com/search-console/welcome

[^86_7]: https://www.kutupakademi.com/dashboard

[^86_8]: https://www.kutupakademi.com/dashboard/blog/new


---

# Site haritasının günde bir yenilenmesini sağlayan tek satırlık değişiklik (src/app/sitemap.ts, revalidate = 86400) GitHub'a gönderilsin ve PR açılsın mı?: Onaylıyorum, PR'ı aç

Ran git push -q -u origin sitemap-gunluk-yenileme 2>\&1 | tail -2; gh pr create --repo myniqx/kutupakademi --base main --head …

---

# PR \#39 (https://github.com/myniqx/kutupakademi/pull/39) main dalına birleştirilsin mi?: Onaylıyorum, birleştir

Dört dizine ekleme isteğinin dördü de gönderildi, site haritası değişikliği birleştirildi ve yayında. Haftalık tam dizin kontrolü ise hâlâ eksik.

## Dizine ekleme istekleri

Dört adreste de Search Console "Dizine eklenmesi istendi" mesajını verdi:

- /blog/gecerlik-ve-guvenirlik-analizi (zaten dizindeydi, istek yeniden gönderildi)
- /en/blog/validity-and-reliability-analysis (ilk denemede onay mesajını okuyamadım, ikinci gönderimde onay görüldü)
- /en/blog/cronbachs-alpha
- /en/blog/exploratory-factor-analysis (Google bu adresi daha önce hiç görmemişti)


## Site haritası

- [PR \#39](https://github.com/myniqx/kutupakademi/pull/39) birleştirildi ve Vercel yayını başarılı.
- Canlı site haritası artık 108 adres gösteriyor (önce 102'ydi), yani 6 yeni rehber haritada. Bundan sonra harita günde bir kez kendini yeniliyor.


## Dizin kontrolü durumu

- Search Console'a tarayıcıdan girebildim, ama arayüzde her adresin denetimi 2–3 dakika sürüyor. 410 adresin hepsini bu şekilde denetlemek pratik değil ve çok kredi harcar.
- İzlemedeki adreslerden yalnızca /spss-analiz-ucretleri sonucunu okuyabildim: "Doğru standart etikete sahip alternatif sayfa". Bu, yönlendirilen eski adres için beklenen durum.
- Yarıda kestiğim denetim turunda SPSS çifti, yapay-zeka-ile-odev-yaptirma ve aracilik-etkisi-analizi-yaptirma da sıradaydı. Sonuçları elime geçmedi, yani bu adreslerin durumu bilinmiyor.
- Performans karşılaştırması yapılmadı. Bu yüzden haftalık kontrol eksik sayıldı ve karşılaştırma bazı hâlâ 30 Kasım.
- Tam denetim için Search Console bağlantısını buraya bağlamak en verimli yol.

---

# \<q>

> Tam denetim için Search Console bağlantısını buraya bağlamak en verimli yol.

\</q> e bağlı değil mi zaten ? @google search console sorun nedir? Ben bağlamıştım, google ads i de bağlamıştım hatta?

Sorun sizin bağlamanızda değil, benim tarafımda görünmesinde. Bu oturumda Search Console ve Google Ads bağlantıları bana hiç ulaşmıyor.

## Ne kontrol ettim

- Kullanabileceğim araçların listesinde Search Console veya Google Ads aracı yok.
- Bağlantı arama sonuçlarında da ikisi çıkmıyor; ne "bağlı" ne "yeniden yetki gerekiyor" olarak görünüyor. Bu yüzden size bağlantı kartını da açamıyorum.
- 30 Kasım kontrolünde Search Console verisi bağlantı üzerinden gelmişti, yani o tarihte bağlantı çalışıyordu.


## Olası nedenler

- Bağlantı bu projede kapalı olabilir. Proje ayarlarında hangi bağlantıların açık olduğu ayrıca seçiliyor olabilir.
- Google oturumunun süresi dolmuş veya yetkisi geri alınmış olabilir.
- Bağlantı, mülkün bulunduğu kutupakademiads@gmail.com yerine başka bir hesapla (ör. syzizou87@gmail.com) yapılmış olabilir.


## Yapmanız gereken

1. Perplexity'de Ayarlar > Bağlantılar bölümünü açın.
2. Google Search Console'u bulun. Bağlı görünse bile "Bağlantıyı kes" deyip yeniden bağlayın ve girişte kutupakademiads@gmail.com hesabını seçin.
3. Bu projenin ayarlarında Search Console'un açık olduğundan emin olun.
4. Google Ads için de aynı adımları yapın.

Bitince "bağladım" yazmanız yeterli. Sonra 410 adreslik tam dizin kontrolünü ve Paket 1'in eksik Search Console bölümünü tamamlarım.

---

# \<q>

> Perplexity'de Ayarlar > Bağlantılar bölümünü açın.Google Search Console'u bulun. Bağlı görünse bile "Bağlantıyı kes" deyip yeniden bağlayın ve girişte kutupakademiads@gmail.com hesabını seçin.Bu projenin ayarlarında Search Console'un açık olduğundan emin olun.Google Ads için de aynı adımları yapın.

\</q> Hayır, bağlantılara girdim ama search console görünmüyoru, işin garibi arama çubuğuna da yazdım ordaki orda da çıkmadı search console, bir sorun mu var?

Evet, sorun sizde değil, Perplexity tarafında görünüyor. 30 Kasım'da Search Console verisi bu bağlantı üzerinden sorunsuz gelmişti. Bugün ise Search Console da Google Ads da hem sizin bağlantılar sayfanızda hem benim tarafımda hiç görünmüyor. Perplexity Search Console'u hâlâ desteklenen araçlar arasında sayıyor; bu yüzden bu büyük olasılıkla geçici bir kaldırma ya da bir hata. Sorunu Perplexity ekibine kayıt olarak ilettim.[^90_1]

## Seçenekler

1. **Beklemek:** Bağlantı birkaç gün içinde geri gelebilir. Sonraki haftalık kontrol 14 Aralık'ta; o gün yine bakarım. Gelmezse aynı şekilde eksik raporlarım.
2. **Destek ekibine yazmak:** Perplexity'de Yardım bölümünden "Google Search Console ve Google Ads bağlantıları listeden kayboldu" diye bildirebilirsiniz.
3. **Tarayıcıyla sınırlı kontrol:** Dün olduğu gibi Search Console'a tarayıcıdan girip yalnızca öncelikli 10–15 sayfayı (ana sayfa, hizmet sayfaları, fiyat talebi, iletişim, yeni rehberler) denetleyebilirim. Her adres 2–3 dakika sürüyor, bu yüzden 410 adresin tamamı için uygun değil.
4. **Başka bir firmanın aracıyla bağlamak:** Windsor.ai veya SEOmatic gibi üçüncü taraf araçlar özel bağlantı olarak eklenebiliyor. Ancak bunlar verinizi başka bir firmadan geçirir ve çoğu ücretlidir. Ayrıca adres denetimini destekleyip desteklemedikleri belli değil, bu yüzden şimdilik önermiyorum.[^90_2][^90_7]

Benim önerim 1 ile 2'yi birlikte yapmak. İsterseniz bu arada 3. seçenekle öncelikli sayfaları denetlerim.

<span style="display:none">[^90_10][^90_3][^90_4][^90_5][^90_6][^90_8][^90_9]</span>

<div align="center">⁂</div>

[^90_1]: https://www.perplexity.ai/gen/computer/seo

[^90_2]: https://windsor.ai/connect/google-search-console-to-perplexity-integration/

[^90_3]: https://www.perplexity.ai/gen/computer/ecommerce/signin

[^90_4]: https://www.perplexity.ai/computer/connectors

[^90_5]: https://www.perplexity.ai/hub/solutions/ecommerce

[^90_6]: https://docs.perplexity.ai/docs/getting-started/integrations/computer-mcp-server

[^90_7]: https://seomatic.ai/ai-assistants/perplexity-computer

[^90_8]: https://perplexity.mintlify.app/docs/agent-api/tools/connectors

[^90_9]: https://www.news.aakashg.com/p/perplexity-computer-guide-product-managers

[^90_10]: https://pipedream.com/apps/google-search-console/integrations/perplexity


---

# @Google Search Console @Google Ads @Google Drive tamam, gerekli eklentileri yeniden kurdum...Dizine ekleme işlemlerini yeniden yapar mısın?

Search Console bağlantısı geri geldi; artık doğrudan adres denetimi ve performans verisi alabiliyorum. Ancak dizine ekleme isteklerini yeniden göndermemenizi öneriyorum, iki nedenle:

1. **Dört istek zaten tamamlandı.** Dün dört adresin dördü için de Search Console'da "Dizine eklenmesi istendi" onayını gördüm. Google aynı ekranda, aynı sayfanın birden fazla kez gönderilmesinin sıradaki yerini veya önceliğini değiştirmediğini yazıyor. Tekrar göndermek yalnızca günlük kotayı harcar.
2. **Bağlantıdaki gönderme aracını kullanmamamız gerekiyor.** Bağlantının dizine ekleme aracı büyük olasılıkla Google'ın Indexing API'sini kullanıyor, siz de baştan "Indexing API kullanılmasın" demiştiniz. Bu API resmî olarak yalnızca iş ilanı ve canlı yayın sayfaları içindir; blog sayfalarında kullanılması önerilmiyor. Bu yüzden dünkü istekleri Search Console ekranından gönderdim.

Yeni rehberler artık site haritasında da var; Google haritayı okudukça bu adreslere kendisi de gelecek.

Bağlantı geri geldiğine göre, dün eksik kalan işi şimdi tamamlamanızı öneririm. Değişiklik yapmadan yalnızca okuyacağım:

- 410 adresin hepsini 10'luk gruplar hâlinde Search Console'da denetlemek
- Paket 1'in eksik bölümünü tamamlamak: izlemedeki adresler, iki mülkün performans karşılaştırması ve site haritası okuması
- Raporu ve envanteri güncellemek

Başlamamı onaylıyor musunuz?

<span style="display:none">[^91_1][^91_10][^91_2][^91_3][^91_4][^91_5][^91_6][^91_7][^91_8][^91_9]</span>

<div align="center">⁂</div>

[^91_1]: https://www.perplexity.ai/gen/computer/seo

[^91_2]: https://windsor.ai/connect/google-search-console-to-perplexity-integration/

[^91_3]: https://www.perplexity.ai/gen/computer/ecommerce/signin

[^91_4]: https://www.perplexity.ai/computer/connectors

[^91_5]: https://www.perplexity.ai/hub/solutions/ecommerce

[^91_6]: https://docs.perplexity.ai/docs/getting-started/integrations/computer-mcp-server

[^91_7]: https://seomatic.ai/ai-assistants/perplexity-computer

[^91_8]: https://perplexity.mintlify.app/docs/agent-api/tools/connectors

[^91_9]: https://www.news.aakashg.com/p/perplexity-computer-guide-product-managers

[^91_10]: https://pipedream.com/apps/google-search-console/integrations/perplexity


---

# @Google Search Console @Google Ads onaylıyorum...

Haftalık dizin kontrolü bu kez tam sayılabilecek düzeyde tamamlandı ve sitede bir gerileme yok. Bulunan 410 adresin 407'si Search Console'da hatasız denetlendi. Kapsam dışında kalan 3 adres:

- `http://kutupakademi.com/`: Search Console'da http mülkü olmadığı için denetlenemedi.
- 2 özel yol (/dashboard gibi): bilerek hariç tutuldu.


## Dizin durumu

- **Toplam:** dizindeki adres sayısı 45'ten 69'a çıktı ve dizinden çıkan adres yok.
- **Dizine girmesi gereken 112 sayfa:** 61'i dizinde. Türkçede 56 sayfanın 38'i dizinde (önceki hafta 30), İngilizcede 56 sayfanın 23'ü (önceki hafta 8).
- **Öncelikli sayfalar:** Türkçe ana sayfa, tüm Türkçe hizmet sayfaları, fiyat talebi ve iletişim dizinde. İngilizce ana sayfa da artık dizinde.
- **Hâlâ dizin dışında olan 8 sayfa (hepsi İngilizce):**
    - fiyat talebi
    - akademik danışmanlık
    - SPSS danışmanlık
    - ölçek geliştirme
    - tez danışmanlığı
    - nitel veri analizi
    - MAXQDA
    - SPSS analizi
- **Yeni rehberler:** Türkçe ve İngilizce geçerlik, Cronbach alfa ve AFA sayfalarının altısı da dizinde.


## Paket 1 etkisi

- **Gerileme yok.** Yönlendirmeler, blog bağlantıları ve alt bilgi bağlantıları sağlam.
- **İki blog yazısı dizine girdi:** /blog/yapay-zeka-ile-odev-yaptirma ve /blog/aracilik-etkisi-analizi-yaptirma, önceki haftaki "taranmış, dizinde değil" durumundan çıktı.
- **SPSS sayfaları:** Google hâlâ /spss-analizi-yaptirma adresini seçiyor, blogdaki eşini kopya sayıyor; beklenen durum bu. "spss analizi yaptırma" aramasında blog adresi öne geçmedi.
- **Performans:** günlük ortalama 1,3 tık ve 246 gösterimden 2,0 tık ve 268 gösterime çıktı. Bu 5 günlük bir erken sinyal ve tıklar müşteri adayı anlamına gelmiyor.
- **Site haritası:** Google haritayı 7 Aralık'ta okudu; 108 adres var ve hata yok. Eski WordPress haritalarındaki hatalar yalnızca bilgi amaçlı.

Dizine ekleme isteklerini yeniden göndermedim; dünkü dört istek zaten onaylanmıştı. Önceki hafta bazı (son-basarili-envanter.json) bu sonuçlarla güncellendi; Paket 1 raporu (paket1-etki.md ve .json) aynı klasörde.

Kalan açık, 8 İngilizce sayfa. En önemlisi İngilizce fiyat talebi sayfası; bunu Dalga 1'den sonraki İngilizce bağlantı PR'ında ele almayı öneririm.

Ekte rapor ve tüm adreslerin ayrıntılı listesi var:

- Kutup Akademi Haftalık Dizin Kontrolü
- Kutup Akademi Dizin Envanteri

<span style="display:none">[^92_1][^92_10][^92_2][^92_3][^92_4][^92_5][^92_6][^92_7][^92_8][^92_9]</span>

<div align="center">⁂</div>

[^92_1]: https://www.perplexity.ai/gen/computer/seo

[^92_2]: https://windsor.ai/connect/google-search-console-to-perplexity-integration/

[^92_3]: https://www.perplexity.ai/gen/computer/ecommerce/signin

[^92_4]: https://www.perplexity.ai/computer/connectors

[^92_5]: https://www.perplexity.ai/hub/solutions/ecommerce

[^92_6]: https://docs.perplexity.ai/docs/getting-started/integrations/computer-mcp-server

[^92_7]: https://seomatic.ai/ai-assistants/perplexity-computer

[^92_8]: https://perplexity.mintlify.app/docs/agent-api/tools/connectors

[^92_9]: https://www.news.aakashg.com/p/perplexity-computer-guide-product-managers

[^92_10]: https://pipedream.com/apps/google-search-console/integrations/perplexity


---

# @Google Search Console Şimdi, bizim iş akışımızda sırada neler var, şuan devam ettiğimiz şeyler neler ve tamamladığımız işlemler neler? Bana buunu da haftalık sunar mısın otomasyonda?

Haftalık otomasyona "İş akışı durumu" bölümünü ekledim; ilk kez 14 Aralık 10:00'daki çalışmada (Türkiye saati) gelecek. Bugünkü durum şöyle:

## Tamamlananlar

- **Paket 1:** Yönlendirme, canonical, alt bilgi ve blog bağlantı düzeltmeleri yapıldı; canlı kontrollerde 50 yönlendirmenin 50'si geçiyor.
- **Planlar:** Paket 2 GA4 ölçüm planı ve Ubersuggest düzeltme planı hazırlandı.
- **İçerik:** Aşama 0, 1A (tanım paragrafları), 1B (metin içi bağlantılar) ve Aşama 2'nin 1. grup blog genişletmeleri uygulandı.
- **Dalga 2:** İngilizce adres altyapısı birleştirildi.
- **Dalga 3:** Geçerlik ve güvenirlik, Cronbach alfa ve açımlayıcı faktör analizi rehberleri Türkçe ve İngilizce yayında (PR \#38). Altısı da dizinde.
- **Dizine ekleme:** 6 rehberin hepsi için istekler gönderildi.
- **Site haritası:** Artık günde bir kez kendini yeniliyor (PR \#39). Google 108 adres okudu, hata yok.
- **Dizin kontrolü:** Haftalık otomasyon kuruldu. İlk karşılaştırmada dizindeki adres sayısı 45'ten 69'a çıktı.


## Devam edenler

- **Paket 1 etki izlemesi:** 14, 21 ve 28 Aralık ölçümleri bekleniyor.
- **İngilizce sayfalar:** 8'i hâlâ dizin dışında; en önemlisi fiyat talebi sayfası.
- **Onayınızı bekleyenler:** Yapısal eşitlik modeli (YEM) içerik kümesi strateji taslağı ve doğrulayıcı faktör analizi (DFA) rehberi kararları.


## Sıradakiler

1. Dalga 1: PROCESS ve YEM sayfalarının temizliği.
2. İngilizce ana sayfadaki 9 bağlantı için ayrı bir PR. Bu, dizin dışındaki İngilizce sayfalara yardımcı olur.
3. Dalga 4: DFA rehberi. Taslak henüz yazılmadı; yayınlanınca site haritası 108'den 110 adrese çıkacak.
4. Aşama 2'nin 2. grubu (Dalga 5): psikoloji yazıları.
5. İşletme grubu, ardından Aşama 3 (SPSS nedir, G\*Power, VOSviewer) ve Aşama 4.

## Otomasyondaki yeni bölüm

- **Kaynak:** Bu liste is-akisi-durumu.md dosyasına kaydedildi.
- **Haftalık güncelleme:** Her hafta GitHub'daki PR'lara, proje dosyalarına ve dizin sonuçlarına bakılıp yalnızca kanıtlanan değişiklikler işlenecek. Yeni biten işler "Tamamlananlar"a taşınacak.
- **Sınır:** Bu bölüm yalnızca raporlar; değişiklik, PR veya yayın yapmaz.

<span style="display:none">[^93_1][^93_10][^93_2][^93_3][^93_4][^93_5][^93_6][^93_7][^93_8][^93_9]</span>

<div align="center">⁂</div>

[^93_1]: https://www.perplexity.ai/gen/computer/seo

[^93_2]: https://windsor.ai/connect/google-search-console-to-perplexity-integration/

[^93_3]: https://www.perplexity.ai/gen/computer/ecommerce/signin

[^93_4]: https://www.perplexity.ai/computer/connectors

[^93_5]: https://www.perplexity.ai/hub/solutions/ecommerce

[^93_6]: https://docs.perplexity.ai/docs/getting-started/integrations/computer-mcp-server

[^93_7]: https://seomatic.ai/ai-assistants/perplexity-computer

[^93_8]: https://perplexity.mintlify.app/docs/agent-api/tools/connectors

[^93_9]: https://www.news.aakashg.com/p/perplexity-computer-guide-product-managers

[^93_10]: https://pipedream.com/apps/google-search-console/integrations/perplexity


---

# @Google Search Console @GitHub

1- İngilizce sayfalar: 8'i hâlâ dizin dışında; en önemlisi fiyat talebi sayfası.
2- Onayınızı bekleyenler: Yapısal eşitlik modeli (YEM) içerik kümesi strateji taslağı ve doğrulayıcı faktör analizi (DFA) rehberi kararları.
3- Dalga 1: PROCESS ve YEM sayfalarının temizliği.
4- İngilizce ana sayfadaki 9 bağlantı için ayrı bir PR. Bu, dizin dışındaki İngilizce sayfalara yardımcı olur.
5- Dalga 4: DFA rehberi. Taslak henüz yazılmadı; yayınlanınca site haritası 108'den 110 adrese çıkacak.

bunlar için gerekli işlemleri yapar mısın?

Düzeltme hazır ve tip kontrolü temiz; bağlantıları yerelde değil, PR'ın Vercel önizlemesinde kontrol edeceğim. İngilizce ana sayfadaki bağlantıları /en/ adreslerine yönlendirdim ve dalga 1 ile 4 için taslakları kararlardan sonra size getireceğim.

<span style="display:none">[^94_1][^94_10][^94_2][^94_3][^94_4][^94_5][^94_6][^94_7][^94_8][^94_9]</span>

<div align="center">⁂</div>

[^94_1]: https://www.perplexity.ai/gen/computer/seo

[^94_2]: https://windsor.ai/connect/google-search-console-to-perplexity-integration/

[^94_3]: https://www.perplexity.ai/gen/computer/ecommerce/signin

[^94_4]: https://www.perplexity.ai/computer/connectors

[^94_5]: https://www.perplexity.ai/hub/solutions/ecommerce

[^94_6]: https://docs.perplexity.ai/docs/getting-started/integrations/computer-mcp-server

[^94_7]: https://seomatic.ai/ai-assistants/perplexity-computer

[^94_8]: https://perplexity.mintlify.app/docs/agent-api/tools/connectors

[^94_9]: https://www.news.aakashg.com/p/perplexity-computer-guide-product-managers

[^94_10]: https://pipedream.com/apps/google-search-console/integrations/perplexity


---

# İngilizce ana sayfa bağlantı düzeltmesi (2 dosya, 2 satır) GitHub'a gönderilsin ve PR açılsın mı? Birleştirme için ayrıca onay alacağım.: Onaylıyorum, PR'ı aç

YEM kümesinde 'bir konu, bir sayfa' ilkesi uygulansın ve yalnızca DFA için yeni sayfa açılsın mı? DFA sayfasının kapsamı ne olsun?: Evet, DFA odaklı tek sayfa
İlk hangi taslağı hazırlayayım?: Önce Dalga 1 temizliği

Önizleme Vercel girişi istediği için doğrulayamıyorum, ama aynı bağlantı bileşeni sitenin diğer bölümlerinde İngilizce adresleri doğru üretiyor. Birleştirdikten sonra canlı sitede kontrol edeceğim; sorun çıkarsa tek commit'i geri alacağım.

---

# PR \#40 (https://github.com/myniqx/kutupakademi/pull/40) main dalına birleştirilsin mi? Yayından sonra /en bağlantılarını canlıda kontrol edeceğim.: Onaylıyorum, birleştir

İngilizce ana sayfa düzeltmesi yayında (PR \#40) ve Dalga 1 taslağı onayınızı bekliyor. İngilizce sayfalar için dizine ekleme isteği ve DFA taslağı henüz yapılmadı.

## Yapılanlar

- **İngilizce ana sayfa:** [PR \#40](https://github.com/myniqx/kutupakademi/pull/40) birleştirildi ve Vercel yayını başarılı. Canlı sitede kontrol ettim: İngilizce ana sayfada Türkçe sayfaya giden bağlantı kalmadı, 23 bağlantı /en adreslerine gidiyor. Türkçe ana sayfa değişmedi.
- **YEM ve DFA kararları:** "Bir konu, bir sayfa" ilkesi ve DFA odaklı tek sayfa kararlarınız kaydedildi.
- **Dalga 1 taslağı:** Hazır ve ekte; proje dosyalarına da kaydedildi. Adres, title, H1 ve yönlendirme değişmiyor.
    - PROCESS yazısında Model 4 ve Model 1 bölümleri birer paragrafa iniyor ve aracılık ile düzenleyici yazılarına bağlanıyor. Kapanışa WhatsApp bağlantısı ekleniyor.
    - YEM sayfasında uyum indeksleri "olmalı" yerine kaynaklı, yol gösterici değerlerle yazılıyor. Kaynaklar Hu ve Bentler (1999) ile Marsh, Hau ve Wen (2004); DOI adreslerinin ikisi de çalışıyor. Sayfaya ilgili yazılara merkez bağlantıları ekleniyor.


## Sizden beklenenler

1. Taslağın 1. ve 2. bölümlerindeki metinleri onaylıyor musunuz?
2. YEM sayfasının kapanışındaki "yayın şansınızı artırın" gibi vaat içeren ifadeleri yumuşatayım mı? Başlığa dokunulmayacak.

Onaydan sonra Türkçe ve İngilizce metinleri tek PR'da hazırlarım; PR'ı açmadan ve birleştirmeden önce yine onayınızı alırım.

## Sıradakiler

- **8 İngilizce sayfa:** Bağlantı düzeltmesi yayında olduğu için bu sayfalar için Search Console ekranından dizine ekleme isteği gönderebilirim. Günlük kota yaklaşık 10 adres olduğu için 8'i bir günde sığar. İsterseniz "gönder" yazmanız yeterli.
- **Dalga 4 (DFA rehberi):** Dalga 1 bittikten sonra taslağını yazıp size getireceğim.

---

## Dizine ekleme istekleri

İngilizce sayfalardan 7'si için Search Console'da "Dizine eklenmesi istendi" onayı göründü:

- /en/fiyat-talebi
- /en/akademik-danismanlik
- /en/spss-danismanlik-hizmeti
- /en/spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti
- /en/tez-danismanligi
- /en/nitel-veri-analizi-yaptirma
- /en/maxqda-ile-tematik-analiz-hizmeti

8. sayfa olan /en/spss-analizi-yaptirma için istek göndermedim. Google bu adresi zaten /en/blog/spss-analizi-yaptirma sayfasının kopyası sayıyor ve asıl adres olarak o sayfayı gösteriyor. İstek göndermek bir şey değiştirmezdi, yalnızca kotayı harcardı. Sonuçları 14 Aralık'taki haftalık kontrolde göreceğiz.

## Tam taslak metin

İki sayfanın yayına girecek tam Türkçe metni ekteki "Dalga 1 Tam Metin Taslağı" belgesinde. Değişen yerler metinde işaretli. Başlık, H1 ve adresler değişmiyor.

- **PROCESS yazısı:** Notunuza göre artık başka sayfaya yönlendirmiyor, "PROCESS ile aracılık ve düzenleyici etki analizi nasıl yapılır?" sorusunu kendi içinde yanıtlıyor. Model 4 ve Model 1 bölümleri kısalmadı; tersine, PROCESS menü adımları ve çıktıda bakılacak satırlarla zenginleşti.
- **Tek yönlendirme bölümü:** Yazının sonuna "PROCESS mi, YEM mi?" bölümü eklendi. Fark veya YEM ile test etmek isteyen okur buradan aracılık, düzenleyici ve YEM sayfalarına birer kez yönlendiriliyor.
- **Hatalar:** Yazım hatası ("procces"), Model 1-91 ifadesi, "β" ve "Z/W" karışıklığı düzeltildi.
- **YEM sayfası:**
    - Uyum indeksleri kesin kural yerine yol gösterici değerler olarak yeniden yazıldı ve kaynaklarla desteklendi.
    - PROCESS'in "SEM" gibi anlatılması düzeltildi.
    - Örneklem sorusu Wolf ve arkadaşları (2013) kaynağıyla netleşti.
    - Kapanıştaki vaat içeren ifadeler yumuşatıldı. Bunu ayrıca onaylamanız gerekiyor.
- **Aracılık ve düzenleyici yazıları:** Bu iki yazı 4 Aralık'ta zaten kapsamlı yenilenmişti. Belgede şu ekleri öneriyorum:
    - Aracılık yazısına "birden çok aracı ve düzenleyicili aracılık" bölümü.
    - Düzenleyici yazısına "etkileşim grafiği nasıl okunur" bölümü.
    - Bir kaynak bağlantısının kalıcı DOI ile değiştirilmesi.

Yeni eklenen 5 kaynağın DOI'lerini Crossref'te tek tek kontrol ettim, hepsi doğru.

## Rank Math benzeri SEO puanı

Siteniz artık WordPress değil, kendi kodunuzla çalıştığı için Rank Math kurulamaz. İki seçenek var:

1. **Hazır araç (ücretsiz, hemen kullanılır):** Chrome'a "Detailed SEO Extension" veya "SEO META in 1 CLICK" eklentisini kurun. Herhangi bir sayfadayken tıklayınca başlık, açıklama, H1-H2 yapısı, görsel alt metinleri ve bağlantılar görünür. Chrome'daki Lighthouse da 100 üzerinden bir SEO puanı verir.
2. **Size özel puan:** Depoya bir kontrol aracı ekleyebilirim. Her PR'da sayfaları otomatik olarak kendi kurallarımıza göre puanlar:
    - Başlık ve açıklama uzunluğu
    - Anahtar kelimenin ilk paragrafta geçmesi
    - Tek H1
    - İç bağlantı sayısı ve aynı sayfaya tekrar bağlantı
    - Alt metin
    - WhatsApp kapanışı
    - "Gizli yapılar" gibi yasak ifadeler

Sonuç PR'da tablo olarak görünür. Bu, Rank Math'ten daha işe yarar olur, ama ayrı bir PR gerektirir.

## Kararınız gereken noktalar

1. PROCESS ve YEM tam metinlerini bu hâliyle onaylıyor musunuz?
2. YEM kapanışındaki yumuşatma uygulansın mı?
3. Aracılık ve düzenleyici yazılarına önerilen ekler aynı PR'a girsin mi?
4. SEO puanı için hazır araç mı, size özel kontrol aracı mı istersiniz?

Onaydan sonra İngilizce sürümleri de hazırlayıp tek PR olarak sunarım.

<span style="display:none">[^97_1][^97_2]</span>

<div align="center">⁂</div>

[^97_1]: https://search.google.com/u/2/search-console

[^97_2]: https://search.google.com/u/2/search-console/inspect


---

# 

Bu hafta dizindeki URL sayısı 69'dan 76'ya çıktı ve hiçbir sayfa dizinden düşmedi. Paket 1'de bir gerileme yok. Bu çalışmada yalnızca kontrol yaptım; GitHub, Vercel ve Search Console'da hiçbir şeyi değiştirmedim, dizine ekleme de istemedim.

## Kapsam

- **Bulunan adres:** 410 benzersiz URL.
- **Denetim:** 407'si hatasız denetlendi. Denetlenmeyen 3 adres var: `http://kutupakademi.com/` (Search Console'da http mülkü yok) ve 2 özel yol (/dashboard, /en/dashboard). Kota sorunu olmadı.
- **Dizinde olması gereken sayfalar:** 112 sayfanın 68'i dizinde.
    - Türkçe: 38/56, geçen haftayla aynı.
    - İngilizce: 30/56, geçen hafta 23/56'ydı.


## Öne çıkanlar

- **İngilizce hizmet sayfaları dizine girdi:** 9 Aralık'ta istek gönderdiğimiz 7 sayfanın 6'sı artık dizinde. Bunlar fiyat talebi, akademik danışmanlık, SPSS danışmanlık, ölçek geliştirme, tez danışmanlığı ve nitel veri analizi sayfaları. Ayrıca /en/blog/yapay-zeka-bypass yazısı da dizine girdi.
- **Kalan tek açık /en/maxqda-ile-tematik-analiz-hizmeti:** Google sayfayı 9 Aralık'ta taradı ama hâlâ www'siz adresi asıl adres olarak seçiyor. www'siz sürüm dizinde olduğu için sayfa aramada görünüyor; sorun yalnızca hangi adresin seçildiği.
- **SPSS çifti beklendiği gibi:** /blog/spss-analizi-yaptirma Google'da artık "yönlendirmeli sayfa" olarak görünüyor. /spss-analizi-yaptirma dizinde ve Google'ın seçtiği asıl adres o.
- **Blog:** Türkçe 34 yazının 16'sı, İngilizce 34 yazının 10'u dizinde. Dalga 1'de güncellenecek /blog/spss-process-makro-odev hâlâ dizin dışında; Google onu en son 20 Ağustos'ta taradı.


## Paket 1 etkisi

- **Canlı kontrol:** 50 yönlendirmenin 50'si geçti. Site haritasındaki 108 adres, blogdaki iç bağlantılar ve 14 footer bağlantısı sorunsuz.
- **Gösterimler (www mülkü, günlük ortalama):** 245'ten 357'ye çıktı (2 Kasım–1 Aralık ile 3–12 Aralık karşılaştırması). Artışın büyük kısmı 6 ölçme rehberinden geliyor; rehberler günde yaklaşık 115 gösterim alıyor.
- **Düşüş görülen hedef sayfalar (günlük gösterim):**
    - /blog/spss-analiz-ucretleri: 13,4 → 6,7
    - Türkçe G\*Power: 13,4 → 7,7
    - /spss-analizi-yaptirma: 10,8 → 7,9
    - YEM: 6,7 → 4,9

Eski adresler zaten neredeyse hiç gösterim almıyordu, yani bu düşüş yönlendirmeden kaynaklanan bir kayıp gibi görünmüyor. 10 günlük veriyle bir neden söylemek erken; 21 Aralık'ta yeniden bakacağım.
- **"spss analizi yaptırma" sorgusu:** /spss-analizi-yaptirma günde yine yaklaşık 1,3 gösterim alıyor. Ortalama sırası 7,6'dan 6,4'e iyileşti.
- **Site haritası:** 108 URL, 0 hata; Google en son 13 Aralık 15:57'de okudu. Eski WordPress site haritası kayıtları hâlâ hatalı görünüyor, onlara dokunmadım.

Tıklama ve gösterimleri müşteri adayı olarak saymadım.

## İş akışı durumu

- **Bu hafta tamamlananlar:**
    - PR \#40 (9 Aralık).
    - 6 İngilizce sayfanın dizine girmesi.
    - SPSS blog adresinin yönlendirmeli sayfa olması.
- **Devam edenler:**
    - MAXQDA İngilizce sayfasının asıl adres sorunu.
    - Dalga 1 tam metin taslağı sizin onayınızı bekliyor.
    - SEO puanı için hazır eklenti mi, siteye özel kontrol aracı mı kullanılacağı sizin kararınızı bekliyor.
- **Sıradaki ilk 3 iş:**

1. Dalga 1 (PROCESS ve YEM). /blog/spss-process-makro-odev hâlâ dizin dışında, güncelleme yardımcı olabilir.
2. Dalga 4: DFA rehberi. YEM içerik kümesindeki eksik sayfa bu.
3. Psikoloji yazıları grubu. Dizin dışındaki blog yazılarının çoğu bu gruptaki kısa SPSS yazıları.

Haftalık rapor ve 410 URL'lik tam döküm ekte. Bu haftanın envanteri 2026-12-14 klasörüne kaydedildi ve önümüzdeki hafta karşılaştırma bunun üzerinden yapılacak.

<span style="display:none">[^98_1][^98_2]</span>

<div align="center">⁂</div>

[^98_1]: https://search.google.com/u/2/search-console

[^98_2]: https://search.google.com/u/2/search-console/inspect


---

# Sosyal bilimler, psikoloji, eğitim ve işletme gibi birçok disiplinde değişkenler arasındaki ilişkileri anlamak önemlidir. SPSS PROCESS makro ise, araştırmacılara bağımsız ve bağımlı değişkenler arasındaki ilişkileri incelerken aracılık (mediasyon) ve düzenleyicilik (moderasyon) modellerini kolaylıkla test etme imkânı sunar. Bu makro Andrew F. Hayes tarafından geliştirilmiştir ve SPSS içinde menüden kolayca kullanılabilir.

Bu yazıda PROCESS makronun ne olduğu, kurulumu, model seçimi, aracılık (Model 4) ve düzenleyicilik (Model 1) analizlerinin adım adım yapılışı, çıktının okunması ve raporlanması ele alınmaktadır. Buranın sonuna öyle bir ya da iki cümle daha ekleyelim ki, metnin geri kalanını okumak için okuyucu yeteri kadar motvie olsun hatta daha burada satın almaya bu izmeti niyetlendirelim..

3.1 başlığındaki linki "https://www.afhayes.com/download.html" olarka değiştir
3.2 başlığıdaki metnin sonuna da ilk eklediğim görseli ekle
4 nolu başlığın altına ikinci eklediğim görseli ekle.
5 nolu başlıkta "6. Options bölümünden toplam etkiyi (total effect) ve gerekiyorsa standartlaştırılmış etkileri isteyin." cümlesinin altına üçüncü eklediğim görseli ekle.
6 nolu başlıkta "4. Koşullu etkiler (conditional effects) ve grafik verisi için ilgili seçenekleri işaretleyin. Sürekli düzenleyicide Johnson-Neyman çıktısını da isteyin."cümlesinin altına dördüncü eklediğim görseli ekle.
7 nolu başlığı ve bağlı metni çıkar.

Sınırlılıklar ve Öneriler Bölümünde PROCESS ile aracılık ve düzenlyici eti analileri yapmanınn sınırlılıklarına daha çok edğinilsin, "Kesitsel veriyle nedensellik kurulamaz; bulgular "yordar" ve "ilişkilidir" diliyle yorumlanır.
Sosyal beğenilirlik yanlılığı veri güvenirliğini etkileyebilir. Boylamsal (longitudinal) veri, zaman sırası iddiasını güçlendirir. Bulguların farklı örneklemlerde tekrarlanması genellenebilirliği artırır." gibi genel geçer şeylerin burada yer almasına gerek yok. Bunlar tüm araştırmalar için geçerli, her sayfaya yapıştırabiliriz bunları! Böyle olmaz, buraya hususi olmalı.
9\. PROCESS mi, YEM mi? Hangi Yolu Seçmeliyim? [YENİ]

Şimdi u bölüm çok ama çok önemli...Burada uzmanlığımızı konuşturmalıyız, ilgili atıfları da vererk bu bölümü iki yöntemin aracılık ve düzenleyici etki analizlerini nasıl gerçekleştirdiğini açıklayıcı şekilde anlatmalısın, ama öyle uzun uzun paragraflar şeklinde değil yine sade bir üslupla, fazla teknik terimlere sokmadan. Yine yem ile aracılık analizi yaptırmak istenirse ya da merak edilirse nasıl yapılıyor diye "https://www.kutupakademi.com/blog/aracilik-etkisi-analizi-yaptirma" sayfasına ve yem ile "https://www.kutupakademi.com/blog/duzenleyici-degisken-analizi" analizi nasıl yapılıyor öğrenmek istesteniyorsa da bu sayfaya linkler koyarsın. YEM hakkında bilgi için ise yine YEM SAYFASIN "https://www.kutupakademi.com/yapisal-esitlik-modellemesi-analizi" link verirsin. Bu bölümün en sonda da ibir çapraz tablo satırlarda process makro ve YEM sütunlarda da avantajlar ve dezavantajları belirtmelisin. hadi göreyim seni, tablonun altına atıfları yazının en sonuna da kaynakça listeni vermelisin.
11\. Sonuç bölümünde unutma ki biz okuyucuyu bu hizmeti satın almaya ikna etmeye çalışıyoruz metin ona göre yeniden yazılmalı, lütfen öyle 2 cümleyle geçiştirme, güvenilir hızlı ve kaliteli bir hizmet sunduğumuzu prüssüz bir deneyim yaşacaycaklarını vurgula, okuyucuuyu ikna etmelisin, dolayısıyla sonuç bölümü evet, biz anlattık ne nedir, nasıl yapılır, şimdi biz bu işte uzmanız vs. diyerek bu hizmeti satın almaya yönşendimeliyiz. Bunu bundan sonraki yazacağımız ve bugüne kadarki yazılan tüm sayfalar için kontrol et, o sentiment var mı bak, dolayısıyla bu syafada whatsapp hattımıza ve fiyat teklifi al sayfamıza yönelendiren linkeler olmalı.

SAYFA 2: /yapisal-esitlik-modellemesi-analizi (tam metin)
Yapısal Eşitlik Modellemesi Analizi

Yapısal Eşitlik Modellemesi Neden Kullanılır?
SEM hangi alanlarda kullanılır?
Sosyal Bilimler: Anket verileri, [ölçek geliştirme](/spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti) ve psikolojik modellerin test edilmesi için kullanılır.
Pazarlama ve İşletme: Müşteri memnuniyeti, marka değeri ve tüketici davranışı modellerinin oluşturulmasında tercih edilir.
Sağlık Bilimleri: Hastaların sağlık hizmetlerinden memnuniyetini veya tedavi süreçlerinin etkisini analiz etmek için kullanılır.
Finans ve Ekonomi: Yatırım modelleri, ekonomik büyüme ve piyasa analizlerinde kullanılır.
SEM'in geleneksel istatistiksel yöntemlerden farkları
Geleneksel regresyon modelleri yalnızca gözlenen değişkenleri incelerken SEM gizil değişkenleri de analiz edebilir ve ölçüm hatasını modele katar. [DÜZELTİLDİ: "latent (gizil)" yerine tutarlı terim; ölçüm hatası eklendi]
SEM, doğrudan ve dolaylı etkileri aynı anda test edebilir.
Karmaşık hipotezleri test etmek için daha uygundur, çünkü çok değişkenli ilişkileri birlikte ele alır.

Şimdi bak YEM sayfası ile ilgili en uzmanlık bildiren ksıımlar buralar, buraları örneklerel herbir maddeyi örneklerle daha da somutlaştırmalıyız, "SEM hangi alanlarda kullanılır?" başlığı altında alanları yazarken buna bir örnek verekrek açıkla ve neden yem e ihtiyaç duyulacağını da açıkla, yani buna gereksiniminin olduğuna karar verebilsin. SEM'in geleneksel istatistiksel yöntemlerden farkları kısmına da daha fazla açıkla.SEM Analizi İçin Kullanılan Yazılımlar dan hayes process macro yu çıkar.

Şimdi bu doğrultuda bu iki sayfayı yeniden hazırla taslak olarak ve bana sun, ardından MAXQDA İngilizce sayfasının asıl adres sorununu çöz, SEO puanı için hazır eklenti mi, siteye özel kontrol aracı mı kullanılacağı -a dair bilgiyi göremedim nereye yazdın, ayrı nbi dosya olarak sunar mısın

Dosyalar incelendi

<span style="display:none">[^99_1][^99_2]</span>

<div align="center">⁂</div>

[^99_1]: https://search.google.com/u/2/search-console

[^99_2]: https://search.google.com/u/2/search-console/inspect


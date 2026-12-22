---
trigger: always_on
---

# Görsel ve Sayfa Düzenleme Standartları (Kalıcı Kural)

Bu kurallar, Kutup Akademi projesinde bundan sonra eklenecek tüm metin içi görseller, infografikler ve kapak görselleri için kalıcı standarttır.

## 1. Dizin Yapısı ve Dil Ayrımı
- Tüm görsel dosyaları `public/blogs/<sayfa-slug>/` klasörü altına yerleştirilir.
- Türkçe ve İngilizce içerikler için ayrı görseller kullanılır (kapak görseli ortak kullanılmak üzere açıkça onaylanmadıkça).
- Dil bazlı kapak görselleri `metadata.json` (hizmet sayfaları) veya içerik revizyon kayıtları (`blog-content-revisions.ts` / `guidance-blog-revisions.ts`) ve ilgili şablon bileşenleri (`ServiceContentTemplate`, `BlogContentTemplate`, `getBlogCards`) üzerinden yönetilir.

## 2. Otomatik WebP Dönüşümü ve Dosya Adlandırma
- Projeye eklenecek tüm görseller (`.png`, `.jpg`, `.jpeg` vb.) yerel terminal araçlarıyla (`sharp`, Python `Pillow` veya `cwebp`) kalite kaybı olmadan `.webp` formatına dönüştürülür ve yalnızca optimize edilmiş `.webp` dosyası `public/blogs/<sayfa-slug>/` altına kaydedilir.
- Orijinal ham `.png`/`.jpg` dosyaları canlı `public/blogs/` klasörüne konulmaz.
- Dosya adları Türkçe karakter içermez, tamamı küçük harf ve tire (`-`) ile ayrılmış olur ve sayfanın odak anahtar kelimesini içerecek şekilde SEO uyumlu adlandırılır (ör. `spss-process-makro-kurulum-menusu.webp`).

## 3. İnfografik Görselleri İçin Teknik Yerleşim (`mdx-image.tsx`)
- Metin içi infografik ve yüksek bilgi yoğunluklu şema/çıktı görselleri `src/components/mdx/mdx-image.tsx` içindeki özel infografik koşuluna (`guideInfographics` vb.) bağlanır.
- Bu görsellerde şu inline stiller uygulanır:
  - `display: 'block'`
  - `width: 'auto'`
  - `height: 'auto'`
  - `maxWidth: '100%'`
  - `maxHeight: 'min(65vh, 560px)'` (dikey uzun şemalarda gerekirse özel yükseklik sınırı tanımlanabilir; varsayılan `min(65vh, 560px)`)
  - `marginInline: 'auto'`
  - `objectFit: 'contain'`
- İnfografikler tıklandığında tam boyutu yeni sekmede açılacak şekilde `<a href={imageUrl} target="_blank" rel="noopener noreferrer">` ile sarılır.
- Diğer normal görsellerin genel sınıfları (`rounded-lg w-full h-auto`) bozulmaz.

## 4. Odak ve Yardımcı Anahtar Kelime Uyumlu Alt Etiketleri (`alt`)
- Hiçbir görselin `alt` etiketi boş bırakılmaz.
- `alt` metni, görselin gerçekten ne gösterdiğini açık ve doğal bir cümleyle tanımlar; sayfanın odak anahtar kelimesini (focus keyword) veya ilgili yardımcı anahtar kelimelerini (LSI) anahtar kelime doldurmaya (keyword stuffing) kaçmadan metne yedirir.
- Türkçe ve İngilizce sayfalarda her dilin kendi odak ve yardımcı anahtar kelimelerine uygun ayrı `alt` metinleri yazılır.

## 5. Değişmez İş Kuralları
- Kullanıcı onayı olmadan `main` dalına merge yapılmaz; her PR için numara ve özetle ayrıca onay alınır.
- Mevcut URL'ler değiştirilmez ve Vercel ayarlarına dokunulmaz.
- İletişim (`/iletisim`), fiyat talebi (`/fiyat-talebi`) ve hakkımızda (`/hakkimizda`) sayfalarında değişiklik yapılmaz.

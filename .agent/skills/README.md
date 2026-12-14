# Kutup Akademi — `.agent/skills/` Dizin Rehberi

Bu dizin, Kutup Akademi Next.js projesi (`www.kutupakademi.com`) için kalıcı uzmanlık paketlerini (**Antigravity Workspace Skills**) barındırır. Tüm skill'ler `CLAUDE.md` ve `.agent/rules/gorsel-ve-sayfa-standartlari.md` kurallarıyla tam uyumludur.

---

## 1. Proje İçi 12 Kutup Akademi Skill'i (`.agent/skills/`)

### A. 6 Temel Çekirdek Skill

| Skill (`name`) | Konum | Kapsam / Birleştirilen Referanslar |
| :--- | :--- | :--- |
| `technical-seo-geo-auditor` | `.agent/skills/technical-seo-geo-auditor/SKILL.md` | Teknik SEO/GEO/AEO, canonical, hreflang, sitemap, JSON-LD, 308 yönlendirmeler ve Kutup Akademi kesin yasakları. **Birleştirilen referanslar:** `aeo-considerations.md`, `eeat-principles.md`, `schema-status-2026.md` (`seo-schema`), `single-page-audit.md` (`seo-page`). |
| `seo-content-conversion-writer` | `.agent/skills/seo-content-conversion-writer/SKILL.md` | "Bir konu, bir sayfa", 40–60 kelimelik GEO tanım paragrafı, Crossref DOI APA 7 kaynakça, odak/LSI terminoloji, tek iç link, sıfır vaat dili ve Fiyat Teklifi + WhatsApp (Kural 2.5) kapanışı. |
| `visual-asset-webp-optimizer` | `.agent/skills/visual-asset-webp-optimizer/SKILL.md` | Otomatik `.webp` dönüşümü, SEO dosya adları, TR/EN odak/LSI `alt` metinleri, `public/blogs/<slug>/` ve `mdx-image.tsx` infografik standardı. **Birleştirilen referans:** `image-seo-checklist.md` (`seo-images`). |
| `nextjs-web-architect` | `.agent/skills/nextjs-web-architect/SKILL.md` | Next.js 16 App Router, RSC/SSR/ISR, TypeScript strict, TR/EN şablon ve `blog-content-revisions.ts`, MDX güvenliği ve güvenli branch/PR iş akışı. |
| `ui-ux-cro-designer` | `.agent/skills/ui-ux-cro-designer/SKILL.md` | Tailwind CSS v4 akademik arayüz, responsive karşılaştırma tabloları, Phosphor ikonları ve etik çift kanallı CRO (Fiyat Teklifi + WhatsApp). |
| `web-performance-cwv` | `.agent/skills/web-performance-cwv/SKILL.md` | Core Web Vitals (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`), WebP boyut bütçesi, self-hosted IBM Plex fontlar ve istemci JS bütçesi. |

### B. 6 Tamamlayıcı SEO & Analiz Skill'i (Antigravity'ye Uyarlanmış)

| Skill (`name`) | Konum | Kullanım Alanı |
| :--- | :--- | :--- |
| `ai-seo` | `.agent/skills/ai-seo/SKILL.md` | AI Overviews, ChatGPT, Perplexity ve Claude için derin GEO/agent-readiness/OKF/`llms.txt` optimizasyonu (`google-search-console` MCP `get_ai_performance` destekli). |
| `seo-audit` | `.agent/skills/seo-audit/SKILL.md` | Kanıt tabanlı yönetici özeti, Python grafik üretimi ve önceliklendirilmiş sorun/çözüm SEO denetim raporu. |
| `content-gap-analysis` | `.agent/skills/content-gap-analysis/SKILL.md` | Rakip içerik boşluğu, 4–15. sıra "near-winner" hızlı kazanımları, konu kümesi ivmesi ve içerik güncelleme brifleri (GSC MCP + Ubersuggest Playwright MCP). |
| `keyword-research` | `.agent/skills/keyword-research/SKILL.md` | Konu kümesi özeti, 300 öncelikli anahtar kelime ve rakip boşluklarından oluşan 3 sekmeli Excel çıktısı. |
| `backlink-analysis` | `.agent/skills/backlink-analysis/SKILL.md` | 3 aylık backlink büyüme/kayıp analizi, toksik link risk puanlama ve rakip link boşluğu raporu. |
| `seo-competitor-analysis` | `.agent/skills/seo-competitor-analysis/SKILL.md` | Rakip domain odaklı organik görünürlük, sayfa tipi ve strateji analizi + grafik doğrulama. |

---

## 2. Küresel Kullanıcı Skill'leri (`~/.gemini/config/skills/` — Tüm Projelerde Aktif)

Kutup Akademi deposuna girmeyen genel amaçlı 7 skill, Antigravity'nin küresel dizininde (`C:\Users\syziz\.gemini\config\skills\`) kuruludur:
- `marketing-psychology` — Bilişsel eğilimler, karar psikolojisi ve ikna modelleri
- `programmatic-seo` — Veri + şablon tabanlı ölçekli SEO sayfaları
- `seaborn` — Python + pandas ile istatistiksel veri görselleştirme
- `clipify` — Uzun videolardan kesit / 9:16 dikey Shorts ve altyazı üretimi
- `video-generator` — AI video üretim iş akışı (`image-generator` subagent uyarlamalı)
- `muapi-youtube-shorts` — `muapi.ai` üzerinden 9:16 Shorts üretimi (`MUAPI_API_KEY` gerekir)
- `financial-analysis` — Finansal tablo, piyasa ve SEC analizi (`yfinance` / SEC EDGAR Antigravity uyarlamalı)

---

## Skill'ler Nasıl Tetiklenir?

### 1. Otomatik Tetikleme (Progressive Disclosure)
Antigravity proje açıldığında `.agent/skills/*/SKILL.md` ve `~/.gemini/config/skills/*/SKILL.md` dosyalarının `name` ve `description` alanlarını otomatik keşfeder; görevinizle eşleşen skill'i kendisi devreye alır.

### 2. Elle (Açıkça) Tetikleme
- *"Dalga 4 DFA rehberi taslağını `seo-content-conversion-writer` ve `ai-seo` skill'lerine göre hazırla."*
- *"GSC ve Ubersuggest verisiyle `content-gap-analysis` çalıştırıp 4–15. sıradaki hızlı kazanımları çıkar."*
- *"Yüklediğim görselleri `visual-asset-webp-optimizer` standartlarıyla WebP'ye çevir."*

---

## Yeni Skill Ekleme Şablonu

`.agent/skills/<yeni-skill-adi>/SKILL.md` (proje özel) veya `~/.gemini/config/skills/<yeni-skill-adi>/SKILL.md` (küresel):

```markdown
---
name: yeni-skill-adi
description: >-
  Skill'in ne yaptığını ve ajanın bu skill'i ne zaman kullanması gerektiğini
  3. tekil şahısla açıkça yazın.
---

# Skill Başlığı

## Adımlar
1. ...

## Doğrulama
- ...
```

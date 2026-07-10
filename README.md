# Limia Dijital

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**Limia Dijital** için geliştirilmiş modern, hızlı ve SEO odaklı kurumsal landing page. Çanakkale merkezli dijital medya ve prodüksiyon ajansının hizmetlerini, projelerini ve iletişim kanallarını tek sayfada sunar.

🌐 **Canlı site:** [www.limiadijital.com](https://www.limiadijital.com)

---

## Özellikler

- **Tek sayfa landing page** — Hero, hizmetler, projeler, galeri, referanslar, SSS ve blog bölümleri
- **Admin CMS paneli** — İçerik, görseller ve site ayarlarını `/admin` üzerinden yönetme
- **MySQL veritabanı** — Dinamik içerik; veritabanı yoksa varsayılan içerikle çalışır
- **Cloudinary entegrasyonu** — Görsel yükleme ve optimizasyon
- **Yerel SEO** — Çanakkale odaklı metadata, sitemap, JSON-LD structured data
- **Performans** — Next/Image, lazy loading, Vercel Speed Insights
- **Güvenlik** — CSP, HSTS, admin oturum koruması, middleware ile erişim kontrolü
- **Dönüşüm odaklı UX** — WhatsApp butonu, iletişim formu, CTA alanları

## Teknolojiler

| Katman | Teknoloji |
|--------|-----------|
| Framework | Next.js 16 (App Router) |
| Dil | TypeScript |
| Stil | Tailwind CSS |
| Veritabanı | MySQL (mysql2) |
| Medya | Cloudinary |
| İkonlar | Lucide React |
| Deploy | Vercel |

## Sayfa Bölümleri

- Header ve mobil navigasyon
- Hero carousel ve video alanı
- İstatistik bandı
- Marka güven bölümü ve yaratıcı showcase
- Hakkımızda ve sticky timeline
- Hizmetler ve headline carousel
- Öne çıkan projeler
- Galeri ve referanslar
- SSS (FAQ)
- Blog ve SEO rehberleri
- CTA ve footer
- Sabit WhatsApp iletişim butonu

## Kurulum

### Gereksinimler

- Node.js 20+
- npm veya pnpm
- MySQL veritabanı (opsiyonel — yoksa statik varsayılan içerik kullanılır)
- Cloudinary hesabı (görsel yükleme için)

### Adımlar

```bash
# Bağımlılıkları yükle
npm install

# Ortam değişkenlerini ayarla
cp .env.example .env.local
# .env.local dosyasını düzenleyin

# Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcıda: [http://localhost:3000](http://localhost:3000)

Admin paneli: [http://localhost:3000/admin](http://localhost:3000/admin)

## Ortam Değişkenleri

`.env.example` dosyasındaki değişkenleri `.env.local` içine kopyalayın:

| Değişken | Açıklama |
|----------|----------|
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | MySQL bağlantı bilgileri |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | Admin giriş bilgileri |
| `ADMIN_SESSION_SECRET` | Oturum imzalama anahtarı (prod'da min. 32 karakter) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Cloudinary API |
| `CLOUDINARY_FOLDER` | Yüklenen dosyaların klasörü (varsayılan: `limia-dijital`) |

## Komutlar

```bash
npm run dev      # Geliştirme sunucusu
npm run build    # Production build
npm run start    # Production sunucusu
npm run lint     # ESLint kontrolü
```

## Proje Yapısı

```
limia/
├── app/                 # Next.js App Router (sayfa, admin, sitemap)
├── components/          # UI bileşenleri
├── lib/                 # Veritabanı, auth, site verisi, Cloudinary
├── public/              # Statik dosyalar, fontlar, ikonlar
└── middleware.ts        # Admin route koruması
```

## SEO

Proje, Çanakkale odaklı yerel arama niyetleri için yapılandırılmıştır:

- Open Graph ve Twitter Card metadata
- `sitemap.xml` ve `robots.txt`
- JSON-LD LocalBusiness structured data
- Google Search Console doğrulaması

Hedeflenen anahtar kelimeler: Çanakkale sosyal medya yönetimi, dijital pazarlama ajansı, drone çekimi, gayrimenkul pazarlama, video prodüksiyon ve emlak tanıtım filmi.

## Font

Gilroy font ailesi için yerel tanım hazırdır. Lisanslı dosyaları şu konuma ekleyin:

```
public/fonts/Gilroy-Regular.woff2
public/fonts/Gilroy-Bold.woff2
```

## İletişim

| Kanal | Bilgi |
|-------|-------|
| WhatsApp | +90 542 640 06 03 |
| E-posta | destek@limiadijital.com |
| Instagram | [@limiadijital](https://www.instagram.com/limiadijital) |
| Konum | Çanakkale, Türkiye |

## Geliştirici

**GitHub:** [bariscanyonel60](https://github.com/bariscanyonel60)

---

© Limia Dijital — Tüm hakları saklıdır.

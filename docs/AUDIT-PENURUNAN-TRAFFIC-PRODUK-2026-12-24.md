# Audit Penurunan Traffic Halaman Produk (`/maklon/*` → `/produk/*`) — dreamlab.id

**Tanggal Audit:** 24 Desember 2026  
**Scope:** Data KPI traffic bulanan per kategori produk (Januari–Oktober 2026), konfigurasi routing/SEO di codebase, riwayat git Juni–Desember 2026, data GSC (`docs/GSC-ORGANIC-PERFORMANCE-AUDIT`), serta verifikasi HTTP/HTML langsung ke situs live `https://dreamlab.id`.

---

## 1. Ringkasan Data KPI Traffic (Januari–Oktober 2026)

Berdasarkan data KPI bulanan yang dianalisis:

| Kategori | Jan | Feb | Mar | Apr | Mei | Jun | Jul | Agu | Sep | Okt | Pola |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Skincare** | 143 | 92 | 146 | 224 | 179 | 159 | 77 | 72 | 41 | 57 | Turun tajam mulai Juli |
| **Bodycare** | 84 | 40 | - | 62 | 68 | 110 | 214 | 157 | 264 | 648 | Tumbuh konsisten |
| **Babycare** | 30 | 14 | 22 | 32 | 35 | 18 | 65 | 45 | 171 | 62 | Fluktuatif / naik |
| **Haircare** | 345 | 7 | 520 | 454 | 325 | 167 | 68 | 45 | 70 | 76 | Turun tajam mulai Juni |
| **Decorative** | 23 | 11 | 11 | 20 | 19 | 11 | 18 | 17 | 15 | 7 | Datar / melemah |
| **Parfum** | 3.809 | 1.702 | 1.880 | 1.769 | 1.656 | 827 | 438 | 343 | 707 | 1.287 | Turun Jun–Agu, pulih parsial Sep–Okt |
| **Footcare** | 6 | 6 | 61 | 18 | 21 | 13 | 26 | 11 | 8 | 9 | Rendah |

> **Catatan Sumber Data:** Volume Parfum mencapai 1.656–3.809/bulan sementara total klik organik GSC seluruh situs pada periode Apr–Jul 2026 berada di kisaran 751–1.033/bulan (`docs/GSC-ORGANIC-PERFORMANCE-AUDIT/exports/monthly-trend.csv`). Artinya, angka KPI berasal dari **GA4** (gabungan Organic + Ads + Direct), bukan GSC organik saja.

---

## 2. Akar Masalah yang Masih Aktif di Produksi (Verified Live)

### 2.1 Halaman Duplikat `/maklon/{category}/` Masih Live (`HTTP 200` + Self-Canonical)
- **Temuan Kode:** `src/app/maklon/[category]/page.tsx` (baris 172 & 359–378) masih memanggil `getProductDataV2(category)` dan merender `<ProductPageV2 data={data} />` dengan `robots: "index, follow"` serta `<link rel="canonical" href="https://dreamlab.id/maklon/{category}/"/>`.
- **Verifikasi Live (`curl` 24 Des 2026):**
  - `https://dreamlab.id/maklon/skincare/` → `HTTP 200`, canonical ke `/maklon/skincare/`
  - `https://dreamlab.id/maklon/bodycare/` → `HTTP 200`, canonical ke `/maklon/bodycare/`
  - `https://dreamlab.id/maklon/haircare/` → `HTTP 200`, canonical ke `/maklon/haircare/`
  - `https://dreamlab.id/maklon/parfum/` → `HTTP 200`, canonical ke `/maklon/parfum/`
  - `https://dreamlab.id/maklon/babycare/`, `/maklon/decorative/`, `/maklon/footcare/` → seluruhnya `HTTP 200` dengan title, H1, dan konten identik dengan `/produk/{category}/`.
- **Dampak:** Ketika URL produk dipindahkan ke `/produk/{category}/`, rute `/maklon/{category}/` tidak pernah di-`301` atau dinonaktifkan. Google melihat dua URL indexable identik per kategori sehingga sinyal ranking dan backlink terpecah (kanibalisasi).

### 2.2 Prefix Redirect di `src/proxy.ts` Mempertahankan Sub-Path Lama yang Berujung 404
- **Temuan Kode:** Di `src/proxy.ts` (baris 108–131 & 181–187), `LEGACY_SLUG_REDIRECTS` + `directSlugPrefixMatch` menyambungkan sub-path lama ke target baru:
  ```ts
  const target = LEGACY_SLUG_REDIRECTS[directSlugPrefixMatch];
  const subPath = pathname.slice(directSlugPrefixMatch.length);
  canonicalUrl.pathname = `${target.replace(/\/$/, '')}/${subPath.replace(/^\//, '')}`;
  ```
- **Verifikasi Live:** Sub-URL lama yang tidak masuk daftar exact mapping di `src/data/maklon-redirects.ts` diarahkan ke slug `/produk/{category}/{old-subpath}/` yang tidak ada (contoh: `/maklon-skincare/anything-old/` → `301` → `/produk/skincare/anything-old/`, `/maklon-parfum/parfum-wanita/` → `301` → `/produk/parfum/parfum-wanita/`).
- **Dampak:** Ekuitas backlink dan kunjungan dari URL lama yang tidak dipetakan satu per satu terbuang ke halaman 404.

### 2.3 Inkonsistensi Trailing Slash (`skipTrailingSlashRedirect: true`)
- **Temuan Kode:**
  - `next.config.ts` (baris 99–100) mengaktifkan `trailingSlash: true` sekaligus `skipTrailingSlashRedirect: true`.
  - `src/components/Header.tsx` (baris 84–90) menautkan 6 dari 7 kategori produk **tanpa** trailing slash (`/produk/skincare`, `/produk/bodycare`, `/produk/babycare`, `/produk/haircare`, `/produk/decorative`, `/produk/footcare`; hanya `/produk/parfum/` yang memakai trailing slash).
  - `src/components/Footer.tsx` (baris 63–69) dan `src/app/sitemap.ts` menggunakan trailing slash (`/produk/{category}/`).
- **Verifikasi Live:** `https://dreamlab.id/produk/skincare` merespons **`HTTP 200`** (bukan redirect ke `/produk/skincare/`), meski canonical tag mengarah ke `/produk/skincare/`.
- **Dampak:** Terbentuk dua varian URL per halaman (`/produk/skincare` vs `/produk/skincare/`) di internal link homepage/navigasi serta berpotensi memecah pencatatan page_path di laporan GA4 bila tidak dinormalisasi.

---

## 3. Kronologi Penyebab Penurunan Juni–Oktober 2026 (Bukti Git & GSC)

1. **11–16 Juni 2026 — Cutover WordPress → Next.js & Migrasi URL (`1a2e9af`)**
   - Struktur URL kategori lama (`/skincare-face-care/`, `/hair-care/`, `/parfum/`, `/body-care/`, `/baby-care/`, `/decorative/`, `/foot-care/`) dialihkan ke `/produk/*`.
   - Berdasarkan audit GSC (`docs/GSC-ORGANIC-PERFORMANCE-AUDIT/executive-summary.md`), kata kunci utama komersial terlempar ke halaman 3–4 (`maklon parfum` posisi rata-rata **34.1**, `maklon skincare` posisi **35.3**, `maklon hair care` posisi **23.3**) dan CTR situs turun ke **1.76%** pada Juli 2026.

2. **20 Juli – 11 Agustus 2026 — Krisis Indexing (`c702cd6`, `82c6e89`, `a062c98`)**
   - Commit `c702cd6` (20 Juli) menambahkan `Disallow: /_next/static/` di `robots.txt` selama ~3 minggu → Googlebot gagal mengambil JS/CSS dan ~469 URL masuk status terblokir / gagal render.
   - Commit `82c6e89` (29 Juli) memblokir `/maklon-skincare/`, `/maklon-haircare/`, `/maklon-parfum/`, `/maklon-bodycare/` di `robots.txt` (mencegah Google mengikuti 301 dan mewariskan link equity) serta mengalihkan sub-path ke `/maklon/kosmetik/*` (soft-404).
   - Duplikasi metadata `robots` di root layout + catch-all route sempat memancarkan tag `<meta name="robots">` ganda (`index` + `noindex`) sehingga Google menerapkan `noindex`.

3. **11 Agustus 2026 — Pengalihan ke Halaman Ads `noindex` (`ba89e7f`)**
   - Commit `ba89e7f` mengembalikan `adsRedirects` di `next.config.ts` sehingga `/maklon-skincare`, `/maklon-parfum`, dan `/maklon-hair-care` diarahkan ke `/google-ads/*` yang berstatus `noindex` dan di-disallow di `robots.txt`.
   - Hal ini menjelaskan perbedaan tren: **Skincare, Haircare, dan Parfum** turun drastis pada periode Juli–September, sedangkan **Bodycare** tidak termasuk dalam `adsRedirects` tersebut dan justru mendapatkan halaman produk baru (Deodorant hub + 4 halaman varian di `cd0e32f` / `84f3da9`) serta artikel-artikel pendukung yang mendorong traffic Bodycare naik menjadi **648** di Oktober.

4. **30 Juli 2026 — Perubahan Loading GA4 & GTM (`d8840a1`)**
   - Commit `d8840a1` mengubah script GTM (`GTM-PMBQDG9H`) dan GA4 (`G-T5SZRCDS0T`) di `src/components/TrackingScripts.tsx` dari `afterInteractive` menjadi **`strategy="lazyOnload"`**, serta menunda Meta/TikTok pixel di `src/components/PixelsOnInteraction.tsx` hingga terjadi interaksi user.
   - Pengunjung yang langsung bounce atau cepat mengklik tombol WhatsApp sebelum `window.load` selesai tidak tercatat di GA4, sehingga angka laporan KPI GA4 sejak Agustus tampak turun lebih dalam dari kondisi riil.

---

## 4. Kondisi On-Page & Konten Kategori Saat Ini

Verifikasi HTML SSR langsung ke produksi (`24 Des 2026`):

| URL | Status | Kata SSR | `<h1>` / `<h2>` | Catatan Showcase (`CategoryPageLayout.tsx`) |
|---|---|---:|---:|---|
| `/produk/skincare/` | 200 | 2.801 | 1 / 11 | `isShowcaseCategory = true`; title brand-first (`DREAMLAB \| Jasa maklon Skincare Free Custom Formula`) |
| `/produk/bodycare/` | 200 | 2.481 | 1 / 11 | `isShowcaseCategory = true` |
| `/produk/haircare/` | 200 | 2.131 | 1 / 11 | `isShowcaseCategory = true` (di-upgrade di `1f94a84`, 14 Nov) |
| `/produk/parfum/` | 200 | 988 | 1 / 6 | `isShowcaseCategory = false`, `hasPackaging = false`; masih ada 1 tautan ke `/maklon-parfum-dreamlab/` |
| `/produk/babycare/` | 200 | 1.004 | — | `isShowcaseCategory = false` |
| `/produk/decorative/` | 200 | 998 | — | `isShowcaseCategory = false` |
| `/produk/footcare/` | 200 | 1.182 | — | `isShowcaseCategory = false` |

Selain itu, branch `origin/master` saat ini berada di `e5e2626` (19 Nov 2026), sedangkan commit perbaikan SEO terbaru seperti `c08e328` (23 Des 2026) berada di branch `fix/cwv-rendering-optimization`.

---

## 5. Rencana Optimasi Prioritas

### Prioritas 1 — Perbaikan Teknis Mendesak
1. **301 Redirect `/maklon/{category}/` → `/produk/{category}/`:** Hapus cabang `getProductDataV2(category)` di `src/app/maklon/[category]/page.tsx` dan tambahkan redirect permanen `301` di `src/proxy.ts` agar sinyal ranking terkonsolidasi penuh ke `/produk/*`.
2. **Perbaiki `directSlugPrefixMatch` di `src/proxy.ts`:** Arahkan sub-path `/maklon-{category}/{anything}` yang tidak ada di `MAKLON_PRODUCT_REDIRECTS` langsung ke root kategori `/produk/{category}/` (jangan meneruskan sub-slug lama yang berujung 404).
3. **Seragamkan Trailing Slash Internal Link:** Tambahkan `/` di akhir semua tautan `/produk/*/` pada `src/components/Header.tsx` (baris 84–90) dan `src/components/Footer.tsx` (mis. `/estimasi-biaya-maklon-kosmetik/`), atau normalisasikan trailing slash non-API di `src/proxy.ts`.
4. **Kembalikan GA4/GTM ke `afterInteractive`:** Ubah `ga4-script`, `ga4-config`, dan `gtm-script` di `src/components/TrackingScripts.tsx` agar pencatatan sesi/pageview di GA4 kembali akurat untuk kunjungan cepat.

### Prioritas 2 — Optimasi On-Page, CTR & Silo
5. **Optimasi Title & Meta Description Kategori:** Ubah title `/produk/skincare/` di `src/data/keywords.ts` menjadi keyword-first (bukan diawali `DREAMLAB |`) dan perbaiki meta description halaman high-impression/low-CTR dari audit GSC (`/urutan-pabrik-skincare-terbaik-indonesia/`, `/perbedaan-moisturizer-gel-vs-cream/`, `/jenis-alkohol-dalam-parfum/`, `/parfum-inspired-peluang-bisnis/`).
6. **Upgrade Depth Konten `/produk/parfum/`, `babycare`, `decorative`, `footcare`:** Tambahkan section proof (StatStrip, Legalitas, Paket Bisnis, Trust/Klien, dan Packaging untuk Parfum) di `CategoryPageLayout.tsx` seperti yang sudah diterapkan di Skincare, Bodycare, dan Haircare.
7. **Perkuat Internal Linking Silo ke `/produk/*/`:** Pastikan artikel bertraffic tinggi pada klaster Skincare, Haircare, dan Parfum menautkan langsung ke `/produk/{category}/` dan sub-halamannya (meniru pola klaster Bodycare).

### Prioritas 3 — Konsistensi Data & Deployment
8. **Normalisasi Query Laporan KPI GA4:** Pada dashboard/KPI bulanan, gabungkan pageview seluruh varian URL per kategori (`/produk/{cat}*` + `/maklon/{cat}*` + `/maklon-{cat}*` + slug WordPress lama) agar evaluasi tren tidak bias akibat perubahan struktur URL.
9. **Sinkronkan Branch & Deploy:** Pastikan seluruh perbaikan SEO di branch aktif digabungkan ke `master` dan ter-deploy konsisten ke produksi.

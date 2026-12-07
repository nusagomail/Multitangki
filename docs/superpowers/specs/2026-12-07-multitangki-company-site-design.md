# Desain Website Company Profile Multitangki

Tanggal: 2026-12-07 · Status: draf untuk disetujui

## 1. Tujuan & alasan

Multitangki adalah perusahaan fabrikasi tangki dengan workshop di **Bogor dan Tangerang** (alamat utama: Gunung Sindur, Kabupaten Bogor). Website ini adalah **company profile yang menghasilkan prospek**. Calon pembeli B2B (pabrik, kontraktor, pengelola gedung, operator genset/SPBU, pengolahan air) mencari di Google atau bertanya ke asisten AI, menemukan produk yang cocok, lalu **menghubungi via WhatsApp** untuk minta penawaran.

Semua produk dibuat **custom sesuai permintaan klien**: tidak ada spesifikasi baku maupun harga di situs. Klien menghubungi via WhatsApp untuk mendiskusikan kebutuhan dan biaya pembuatan. Pasar: **seluruh Indonesia**.

Ukuran sukses:
- Halaman produk muncul untuk pencarian nasional seperti "fabrikasi tangki solar" atau "tangki sand filter custom".
- Situs dikutip dengan benar (nama, alamat, produk) oleh mesin AI seperti ChatGPT, Gemini, dan Perplexity.
- Pengunjung bisa sampai ke chat WhatsApp dalam satu klik dari halaman mana pun.
- Situs terasa instan di HP dengan sinyal 4G yang biasa saja.

## 2. Sasaran, non-sasaran, anti-sasaran

**Sasaran**
- Halaman Beranda, Produk (daftar), 9 halaman produk, Tentang Kami, Blog (daftar dan artikel), Kontak, 404, dan Kebijakan Privasi.
- Responsif di semua ukuran layar.
- SEO teknis lengkap dan optimasi AI/GEO.
- Gambar teroptimasi otomatis dan video YouTube yang ringan.
- Header keamanan yang ketat.
- **Dua bahasa: Indonesia (utama) dan Inggris.**
- **Mode terang dan gelap.**

**Non-sasaran (untuk versi ini)**
- Login, dashboard, CMS, atau database data.
- Form online. Semua kontak lewat WhatsApp dan telepon.
- Peta / titik Google Maps lokasi workshop.
- Tabel spesifikasi angka baku (kapasitas, ketebalan) — semua custom.
- Harga atau keranjang belanja.
- Bahasa selain Indonesia dan Inggris.

**Anti-sasaran.** Hal-hal berikut dianggap gagal walaupun situsnya "jalan":
- Halaman lambat karena JavaScript, font, atau iframe berat. Contohnya embed YouTube yang dimuat langsung saat halaman dibuka.
- Konten produk generik yang mengarang spesifikasi atau klaim, misalnya sertifikasi, yang tidak benar untuk Multitangki.
- Situs di domain sementara terindeks Google, lalu menjadi duplikat saat pindah ke domain asli.

## 3. Batasan

- **Stack:** Astro 7 (output statis), di-hosting di **Cloudflare Workers dengan static assets**. Untuk saat ini tidak memakai adapter atau server code.
- **Domain sementara:** `*.workers.dev`. Domain asli dipasang setelah situs selesai. URL situs diatur lewat satu variabel konfigurasi (`SITE_URL`) supaya pindah domain cukup dengan mengubah satu nilai.
- **Penyimpanan media:**
  - Gambar disimpan di repo (`src/assets/`) dan dioptimasi Astro saat build.
  - Video berupa link YouTube.
  - Tidak memakai R2 atau Cloudflare Images.
- **Tanpa dashboard:** semua konten (produk dan blog) berupa file Markdown/MDX di repo. Pemilik mengirim teks dan gambar, lalu developer memasukkannya.
- **Data bisnis yang sudah pasti:**
  - Nama: Multitangki (tanpa PT/CV).
  - Alamat: Jl. Intan 1, Cidokom, Gunung Sindur, Kabupaten Bogor, Jawa Barat — ditampilkan sebagai teks saja, tanpa peta.
  - Jam operasional: Senin–Sabtu, 08.00–17.00 WIB.
  - Area layanan: seluruh Indonesia.
  - Media sosial: belum ada.
  - Workshop: Bogor dan Tangerang — disebut sebagai kota saja, tanpa alamat atau peta workshop.
  - WhatsApp: 0851-8680-0193, ditulis sebagai `+62 851-8680-0193`, link `https://wa.me/6285186800193`.
- **Logo:** wordmark teks "Multitangki" (SVG). **Favicon:** monogram "MT".
- **Gambar produk:** dikirim pemilik belakangan. Sampai saat itu dipakai placeholder.

## 4. Pendekatan yang dipertimbangkan

| Pendekatan | Kelebihan | Kekurangan |
|---|---|---|
| **A. Gambar di repo, dioptimasi saat build. Video dari YouTube dengan facade ringan.** (dipilih) | Tercepat, gratis, tanpa server, keamanan maksimal, gambar selalu sinkron dengan konten | Ganti gambar harus lewat commit atau deploy |
| B. Gambar di R2 + Cloudflare Images (resize saat diminta) | Ganti gambar tanpa build | Butuh domain sendiri agar optimal, berbayar setelah kuota, lebih rumit |
| C. Video lewat Cloudflare Stream | Streaming adaptif | Berbayar, berlebihan untuk video yang sudah ada di YouTube |

Pemilik memilih A setelah menjelaskan bahwa "database" maksudnya hosting dan penyimpanan gambar, dan video akan memakai YouTube. Mode server Astro (SSR) di Workers juga tidak dipakai, karena tanpa form dan tanpa data dinamis tidak ada yang perlu dihitung per permintaan.

## 5. Keputusan pemilik

- Menggunakan Astro dan Cloudflare.
- Setiap produk punya halaman sendiri. Kesembilan produknya:
  - Fuel Tank
  - Air Receiver Tank
  - Sand Filter Tank
  - Activated Carbon Filter Tank
  - Water Softener Tank
  - Mixing Tank
  - Water Storage Tank
  - Industrial Storage Tank
  - Wastewater Treatment Tank
- Ada blog.
- Kontak lewat tombol WhatsApp.
- Tanpa login atau dashboard.
- Memakai domain sementara.
- Gambar produk disusulkan.
- Video dari YouTube.

## 6. Desain

### 6.1 Peta situs & URL
Slug memakai kata kunci Bahasa Indonesia, karena itulah yang diketik pembeli.

```
/                                   Beranda
/produk/                            Semua produk
/produk/tangki-solar/               Fuel Tank
/produk/tangki-udara-bertekanan/    Air Receiver Tank
/produk/tangki-filter-pasir/        Sand Filter Tank
/produk/tangki-filter-karbon-aktif/ Activated Carbon Filter Tank
/produk/tangki-pelunak-air/         Water Softener Tank
/produk/tangki-pencampur/           Mixing Tank
/produk/tangki-penyimpanan-air/     Water Storage Tank
/produk/tangki-penyimpanan-industri/ Industrial Storage Tank
/produk/tangki-pengolahan-air-limbah/ Wastewater Treatment Tank
/tentang-kami/
/blog/  (+ /blog/halaman/2/ …)      daftar artikel, 9 per halaman
/blog/<slug-artikel>/
/kontak/
/kebijakan-privasi/
/404
/sitemap-index.xml  /rss.xml  /robots.txt  /llms.txt  /llms-full.txt
```

### 6.2 Isi halaman
- **Beranda:**
  - Hero: "Fabrikasi Tangki Custom untuk Industri", tombol WhatsApp, dan tombol "Lihat Produk".
  - Grid 9 produk.
  - Keunggulan (custom ukuran dan material, workshop sendiri, pengiriman).
  - Alur kerja (konsultasi → desain → fabrikasi → uji → kirim/pasang).
  - Video YouTube (opsional).
  - Artikel terbaru.
  - FAQ singkat.
  - CTA WhatsApp penutup.
- **Halaman produk.** Templatnya sama untuk 9 produk:
  - Breadcrumb dan judul ("Tangki Solar (Fuel Tank)").
  - Ringkasan *answer-first*: 2–3 kalimat yang langsung menjawab apa produk ini dan untuk apa, supaya mudah dikutip AI.
  - Galeri gambar.
  - Kegunaan/aplikasi.
  - "Yang bisa disesuaikan": kapasitas, dimensi, material, bentuk, finishing, aksesori — tanpa angka baku, ditegaskan *sesuai kebutuhan Anda*.
  - "Siapkan info ini saat konsultasi": daftar singkat (fungsi, perkiraan kapasitas, lokasi pengiriman, jadwal) agar klien siap saat chat WhatsApp.
  - Alur pemesanan (konsultasi → penawaran → fabrikasi → pengiriman).
  - Video (opsional).
  - FAQ produk (3–6 pertanyaan).
  - Produk terkait, artikel terkait, dan CTA WhatsApp dengan pesan otomatis yang menyebut produk.
- **Tentang Kami:** profil, kemampuan workshop, area layanan, nilai/komitmen.
- **Kontak:**
  - Tombol WhatsApp dan telepon.
  - Alamat (teks, tanpa peta).
  - Jam operasional Senin–Sabtu 08.00–17.00 WIB.
  - Area layanan seluruh Indonesia.
- **Blog:** daftar artikel dengan kartu bergambar. Halaman artikel memuat penulis, tanggal terbit/perbarui, daftar isi, produk terkait, dan CTA.

### 6.3 Model konten (Astro Content Collections, divalidasi Zod)
- `src/content/produk/*.md`
  - Field: `nama`, `namaInggris`, `slug`, `urutan`, `ringkasan`, `deskripsiMeta`, `gambar[]` (path dan alt), `aplikasi[]`, `bisaDisesuaikan[]`, `infoKonsultasi[]`, `faq[]` (tanya dan jawab), `youtube?`, `terkait[]`.
  - Isi Markdown dipakai untuk penjelasan panjang.
- `src/content/blog/*.mdx`
  - Field: `judul`, `deskripsi`, `terbit`, `diperbarui?`, `sampul`, `tag[]`, `produkTerkait[]`, `draft`.
- `src/data/bisnis.ts` adalah satu sumber kebenaran untuk nama, alamat, telepon, WhatsApp, jam operasional, area layanan, dan media sosial (kosong untuk saat ini). Semua halaman, JSON-LD, `llms.txt`, dan footer membaca dari sini, supaya data NAP (nama, alamat, telepon) konsisten di mana-mana.

### 6.4 Tampilan
- Gaya **industrial-modern**:
  - Warna dasar biru baja gelap (navy/slate) dengan aksen oranye safety untuk CTA.
  - Banyak ruang putih.
  - Sudut sedikit membulat.
  - Garis grid halus yang menyiratkan gambar teknik.
- Font: satu variable font (Plus Jakarta Sans), di-hosting sendiri, di-subset ke huruf Latin, `font-display: swap`, dan file utamanya di-preload.
- Styling: Tailwind CSS v4. CSS yang kritis di-inline otomatis oleh Astro.
- Wordmark "Multitangki" dibuat dalam SVG teks. Favicon "MT" tersedia sebagai SVG, ICO 32px, apple-touch-icon 180px, dan ikon 192/512 untuk `site.webmanifest`.
- Tombol WhatsApp mengambang di pojok kanan bawah semua halaman, dengan label yang bisa dibaca screen reader.
- Aksesibilitas: kontras WCAG AA, fokus keyboard terlihat, struktur heading benar, dan `prefers-reduced-motion` dihormati.

### 6.4a Dua bahasa (ID/EN)
- Bahasa Indonesia adalah default, tanpa prefix (`/produk/tangki-solar/`). Bahasa Inggris di bawah `/en/` dengan slug Inggris (`/en/products/fuel-tank/`, `/en/about/`, `/en/contact/`, `/en/blog/…`, `/en/privacy-policy/`). Memakai routing i18n bawaan Astro.
- Deviasi yang diterima: implementasi memakai peta rute kustom (`src/i18n/routes.ts`), bukan routing i18n bawaan Astro, karena slug diterjemahkan per bahasa (mis. `/produk/tangki-solar/` vs `/en/products/fuel-tank/`).
- Setiap halaman punya pasangan di bahasa lain. Konten produk dan blog dihubungkan lewat field `kunci` (id terjemahan) di frontmatter; build gagal jika halaman utama/produk tidak punya pasangan.
- Teks antarmuka (menu, tombol, label) di `src/i18n/id.ts` dan `en.ts`, dengan tipe yang memaksa kedua file berisi kunci yang sama.
- Pengalih bahasa di header membawa ke **halaman yang sama** di bahasa lain, bukan ke beranda. Tidak ada redirect otomatis berdasarkan bahasa browser (buruk untuk SEO dan cache); bahasa dipilih pengguna.
- SEO: `<html lang>` sesuai, `hreflang` id/en + `x-default` (ke versi Indonesia), canonical per bahasa, sitemap dengan alternatif bahasa, `og:locale` dan `og:locale:alternate`, `inLanguage` di JSON-LD.
- GEO: `/llms.txt` memuat bagian Indonesia dan Inggris; `/llms-full.txt` (ID) dan `/en/llms-full.txt` (EN).
- Pesan WhatsApp otomatis mengikuti bahasa halaman ("Hello Multitangki, I'm interested in *Fuel Tank*…").
- Blog: artikel boleh hanya satu bahasa; hreflang hanya dipasang bila terjemahannya ada. Tiga artikel awal dibuat dalam dua bahasa.

### 6.4b Mode terang & gelap
- Default mengikuti pengaturan perangkat (`prefers-color-scheme`); tombol di header untuk memilih terang/gelap, pilihan disimpan di `localStorage`.
- Skrip kecil di `<head>` menyetel tema sebelum halaman tampil, sehingga tidak ada kedipan warna. Skrip ini diizinkan CSP lewat hash.
- Warna didefinisikan sebagai variabel CSS (token) dengan dua set nilai; Tailwind `dark:` memakai atribut `data-theme`. Kontras WCAG AA di kedua mode; aksen oranye disesuaikan agar tetap terbaca di latar gelap.
- Logo/wordmark dan ikon SVG memakai `currentColor`; `<meta name="theme-color">` untuk kedua mode; `color-scheme` diset agar elemen bawaan browser ikut menyesuaikan.

### 6.5 WhatsApp
- Link format `https://wa.me/6285186800193?text=<pesan ter-encode>`.
- Pesan default: "Halo Multitangki, saya ingin bertanya tentang tangki."
- Pesan di halaman produk: "Halo Multitangki, saya tertarik dengan *Tangki Solar (Fuel Tank)*. Mohon info lebih lanjut."
- Link dibuka di tab baru dengan `rel="noopener"`. Nomor juga ditampilkan sebagai teks dan link `tel:+6285186800193`.

### 6.6 SEO teknis
- Setiap halaman punya `<title>` dan meta description unik, URL canonical absolut (dari `SITE_URL`), Open Graph dan Twitter Card, serta `lang="id"`.
- Gambar OG default bermerek. Halaman produk memakai gambar produknya.
- `@astrojs/sitemap` (dengan `lastmod`), RSS untuk blog, dan breadcrumb yang terlihat di halaman.
- JSON-LD:
  - `Organization` dan `LocalBusiness` di semua halaman, berisi alamat utama Jl. Intan 1 (tanpa geo), telepon, `openingHours` `Mo-Sa 08:00-17:00`, `areaServed: Indonesia`, dan `logo`. `sameAs` ditambahkan saat media sosial ada.
  - `WebSite` di beranda.
  - `Product` di halaman produk, tanpa harga. Rich result Google untuk produk butuh harga, jadi tujuannya pemahaman entitas, bukan bintang di hasil pencarian.
  - `FAQPage` di halaman yang punya FAQ.
  - `BreadcrumbList`.
  - `BlogPosting` dengan author, tanggal, dan gambar.
- Internal linking: produk ↔ artikel terkait ↔ produk terkait.
- Slug rapi, trailing slash konsisten, dan redirect 301 untuk variasi URL.
- **Domain sementara tidak diindeks:**
  - Selama `SITE_URL` berada di `workers.dev`, build mengeluarkan `<meta name="robots" content="noindex">`, header `X-Robots-Tag: noindex`, dan `robots.txt` yang menolak crawler.
  - Begitu domain asli diset, semuanya otomatis terbuka. Ini mencegah konten duplikat saat pindah domain.

### 6.7 Optimasi AI / GEO
- `robots.txt` (di domain asli) mengizinkan crawler AI: GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, dan Applebot-Extended.
- `/llms.txt` berisi ringkasan bisnis dan daftar produk dengan link. `/llms-full.txt` berisi teks lengkap produk dan FAQ dalam Markdown polos. Keduanya digenerate saat build dari content collections.
- Gaya penulisan:
  - Paragraf pembuka *answer-first*.
  - Fakta spesifik dalam daftar (fungsi, aplikasi, apa yang bisa disesuaikan).
  - FAQ dengan pertanyaan yang benar-benar diketik orang.
  - Tanggal terbit dan perbarui yang terlihat.
  - Penulis yang jelas.
  - Entitas yang konsisten ("Multitangki, fabrikator tangki dengan workshop di Bogor dan Tangerang").
- HTML semantik (`article`, `section`, `nav`, `dl`/`ul` untuk daftar), sehingga konten terbaca tanpa JavaScript.

### 6.8 Performa & cache
- **Target:**
  - Lighthouse mobile ≥ 95 untuk Performance, SEO, Best Practices, dan Accessibility.
  - LCP < 2 detik, CLS < 0,05, INP < 200 ms.
  - JavaScript per halaman < 15 KB (gzip).
  - Berat halaman beranda < 500 KB, di luar gambar yang di-lazy-load.
- **JavaScript:** default nol. Yang ada hanya skrip kecil untuk menu mobile, tombol tema (plus skrip anti-kedip di `<head>`), dan facade YouTube.
- **Gambar:**
  - Komponen `<Picture>` Astro menghasilkan AVIF + WebP dengan `srcset` beberapa lebar.
  - `width`/`height` eksplisit untuk mencegah CLS.
  - `loading="lazy"` kecuali gambar hero/LCP, yang diberi `fetchpriority="high"`.
  - Gambar asli dikompres dan dibatasi lebar maksimum 2400 px.
- **Video:**
  - Facade berupa thumbnail YouTube (`i.ytimg.com`, ukuran sesuai) dengan tombol play.
  - Iframe `youtube-nocookie.com` baru dimuat saat diklik.
- **HTML/CSS/JS:**
  - Minify (bawaan Astro), CSS di-inline jika kecil, prefetch link saat hover/viewport.
  - Kompresi Brotli otomatis dari Cloudflare.
- **Cache** (file `_headers` di Workers static assets):
  - `/_astro/*` (aset ber-hash): `public, max-age=31536000, immutable`.
  - HTML: `public, max-age=0, must-revalidate`, karena edge Cloudflare yang menangani dan deploy baru langsung terlihat.
  - Font dan ikon: 1 tahun.

### 6.9 Keamanan
- Situs statis tanpa server code, form, database, atau login, sehingga permukaan serangannya minimal.
- Header keamanan lewat `_headers`:
  - `Content-Security-Policy` ketat: `default-src 'self'`; gambar dari `'self' data: i.ytimg.com`; `frame-src` `youtube-nocookie.com`; skrip hanya `'self'` (tanpa inline, atau dengan hash); `frame-ancestors 'none'`; `base-uri 'self'`; `form-action 'none'`.
  - `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, dan `Permissions-Policy` yang mematikan kamera, mikrofon, geolokasi, dan lainnya.
  - `Cross-Origin-Opener-Policy: same-origin`.
- Lainnya:
  - Semua link eksternal memakai `rel="noopener noreferrer"`.
  - Dependensi minimal, terkunci di lockfile, dan diperiksa dengan `npm audit` di CI.
  - Tidak ada secret di repo. Token deploy hanya disimpan di Cloudflare/GitHub.

### 6.10 Hosting & deploy
- `wrangler.jsonc` berisi nama Worker `multitangki` dan `assets.directory: ./dist`, dengan `not_found_handling: "404-page"` serta trailing slash konsisten.
- Deploy memakai **Cloudflare Workers Builds** yang terhubung ke repo GitHub `nusagomail/Multitangki`. Setiap push ke `main` otomatis build dan deploy. Branch lain mendapat preview URL.
- Analytics: **Cloudflare Web Analytics**, gratis, tanpa cookie, sehingga tidak perlu banner cookie.

### 6.11 Kualitas & verifikasi
- `astro check` (tipe dan skema konten) dan build tanpa error.
- Cek link internal (tidak ada 404).
- Validasi JSON-LD dengan skrip yang mengurai semua blok `ld+json` di `dist/`.
- Lighthouse CI pada beranda, 1 halaman produk, dan 1 artikel, dengan ambang batas sesuai §6.8.
- Uji visual dengan Playwright di lebar 360, 768, dan 1280 px, dalam mode terang dan gelap, untuk kedua bahasa.
- Cek bahwa setiap halaman utama dan produk punya pasangan bahasa dan hreflang yang saling menunjuk.

## 7. Diserahkan ke builder
- Struktur komponen, nama file, dan detail Tailwind.
- Tiga artikel blog awal, ditulis builder sebagai draf untuk ditinjau pemilik. Contoh topik: memilih tangki solar, beda sand filter dan carbon filter, perawatan air receiver tank.
- Teks pertama semua halaman, ditulis builder dengan bahasa jelas. Semua angka atau klaim yang belum dikonfirmasi pemilik ditandai `TODO-KONFIRMASI` di sumber dan tidak ditampilkan sebagai fakta.
- Placeholder gambar: ilustrasi SVG sederhana per jenis tangki, mudah diganti dengan menaruh foto di `src/assets/produk/<slug>/`.

## 8. Keputusan yang diambil developer (bisa dikoreksi pemilik)
- Slug URL berbahasa Indonesia.
- Domain sementara di-noindex.
- Gaya visual navy + oranye dengan font Plus Jakarta Sans.
- Kata kunci menyasar pasar nasional; Bogor dan Tangerang disebut sebagai lokasi workshop.
- Halaman produk berisi penjelasan umum fungsi tangki (pengetahuan teknik umum, bukan klaim perusahaan) plus apa yang bisa disesuaikan.
- FAQ di halaman produk fokus pada proses custom, pengiriman ke seluruh Indonesia, dan cara minta penawaran.
- Cloudflare Web Analytics.
- Deploy otomatis via Workers Builds.
- Tiga artikel awal.
- Kebijakan Privasi singkat.
- Terjemahan Inggris ditulis developer, ditinjau pemilik.
- Bahasa Indonesia di root tanpa prefix; Inggris di `/en/` dengan slug Inggris; tanpa redirect otomatis berdasarkan bahasa browser.
- Tema default mengikuti perangkat, dengan tombol pilihan manual.
- Penulis blog: "Tim Multitangki" (tanpa halaman penulis). Nanti bisa diganti nama orang.
- Pindah ke domain asli dilakukan setelah situs selesai (keputusan pemilik), sebagai langkah terpisah di akhir. Proyek ini disiapkan supaya perpindahannya cukup dengan: set `SITE_URL`, tambah custom domain di Cloudflare, lalu matikan URL `workers.dev` (`workers_dev: false`) agar tidak ada duplikat. Langkah ini akan didokumentasikan di README.
- Akses deploy: pemilik menghubungkan repo GitHub ke Cloudflare Workers Builds di akun Cloudflare-nya, mengikuti checklist di README. Developer menyiapkan semua konfigurasinya.

## 9. Jawaban pemilik (2026-12-07)
- Fabrikasi sepenuhnya custom; klien menghubungi untuk diskusi kebutuhan dan biaya. Situs tayang tanpa menunggu data spesifikasi.
- Cakupan seluruh Indonesia. Jam Senin–Sabtu 08.00–17.00.
- Nama cukup "Multitangki". Sosmed belum ada. Workshop di Bogor dan Tangerang; alamat/peta workshop tidak dicantumkan.
- Domain asli setelah situs selesai.
- Tambahan: situs dua bahasa (Indonesia & Inggris) dan mode terang/gelap.

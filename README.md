# Multitangki

Situs company profile Multitangki (tangki industri custom), dwibahasa Indonesia (`/`) dan Inggris (`/en/`).
Dibangun dengan Astro (output statis) dan di-hosting sebagai static assets di Cloudflare Workers.

## Pengembangan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev          # server dev di http://localhost:4321
npm run build        # astro check + build ke dist/ + generate ikon
npm run preview      # sajikan dist/ lewat wrangler di http://localhost:8787 (dengan _headers)
```

`SITE_URL` dibaca saat build (default `http://localhost:4321`). Situs hanya bisa diindeks mesin pencari
bila host-nya bukan `localhost`/`127.0.0.1` dan tidak berakhiran `workers.dev`; selain itu semua halaman
otomatis `noindex` dan `robots.txt` memblokir semuanya. Bila `CI` atau `WORKERS_CI` aktif tanpa `SITE_URL`,
build sengaja gagal agar canonical tidak pernah mengarah ke localhost.

Daftar hal yang perlu dikonfirmasi pemilik sebelum rilis: [docs/konfirmasi-pemilik.md](docs/konfirmasi-pemilik.md).

## Pengujian

```bash
npm test                          # unit test (vitest)
npm run test:dist                 # build preview + produksi, lalu cek isi dist/ (SEO, CSP, sitemap, budget JS)
npx playwright test --trace off   # end-to-end, responsif 360 px, aksesibilitas (axe) terang & gelap
npm audit --omit=dev              # harus 0 kerentanan high/critical
```

`npm run test:e2e` membangun ulang `dist/` dengan fixture pengujian (`INCLUDE_FIXTURES=1`) dan `SITE_URL`
lokal. Jangan pernah men-deploy `dist/` hasil perintah itu secara manual; selalu build ulang lewat `npm run build`.

Screenshot untuk ditinjau (beranda, produk, artikel; 360/768/1280 px; terang/gelap) tersimpan di
`test-results/responsive/`.

Lighthouse (mobile, target ≥ 95 di semua kategori, LCP < 2 s, CLS < 0,05):

```bash
SITE_URL=https://multitangki.com npm run build
npx wrangler dev --port 8787 &
npx lhci autorun     # konfigurasi di lighthouserc.json, laporan di test-results/lhci/
```

Bila Chrome tidak ditemukan otomatis, set `CHROME_PATH=/path/ke/chrome`.
Job Lighthouse di GitHub Actions bersifat advisory (`continue-on-error`): kegagalannya tidak menggagalkan workflow.

## Menambah foto produk

1. Simpan foto (JPG/PNG/WebP, sebaiknya lebar ≥ 1600 px) di `src/assets/produk/<kunci>/`, misalnya
   `src/assets/produk/fuel-tank/tangki-solar-1.jpg`. `<kunci>` adalah nama folder yang sudah ada
   (`fuel-tank`, `air-receiver-tank`, dst.).
2. Perbarui daftar `gambar` di **kedua** bahasa: `src/content/produk/id/<slug>.md` dan
   `src/content/produk/en/<kunci>.md`. Gambar pertama dipakai sebagai gambar utama.

   ```yaml
   gambar:
     - src: ../../../assets/produk/fuel-tank/tangki-solar-1.jpg
       alt: Tangki solar silinder horizontal di workshop Bogor   # deskripsikan isi foto (bahasa file ini)
   ```

3. Hapus `placeholder.svg` dari daftar bila sudah ada foto asli. Astro otomatis mengompres dan membuat
   ukuran responsif.

## Menulis artikel

1. Buat file `src/content/blog/id/<slug>.mdx` (dan opsional versi Inggris di `src/content/blog/en/<slug>.mdx`).
   Slug = nama file, gunakan huruf kecil dan tanda hubung.
2. Frontmatter:

   ```yaml
   ---
   kunci: nama-pasangan          # sama di versi ID dan EN agar saling terhubung (hreflang)
   judul: Judul artikel
   deskripsi: "Ringkasan 50–160 karakter untuk mesin pencari."
   terbit: 2027-01-15
   sampul: ../../../assets/blog/gambar-sampul.jpg
   sampulAlt: Deskripsi gambar sampul
   tag: [perawatan]
   produkTerkait: [air-receiver-tank]   # opsional, pakai kunci produk
   draft: false                         # true = tidak ikut build produksi
   ---
   ```

3. Tulis isi dengan Markdown. Paragraf pertama sebaiknya langsung menjawab pertanyaan utama.
   Untuk video YouTube: `import YouTube from '../../../components/YouTube.astro';` lalu `<YouTube id="XXXXXXXXXXX" title="..." locale="id" />`.
4. Jangan cantumkan harga, angka spesifikasi baku, atau klaim sertifikasi. Teks yang belum pasti tandai
   `TODO-KONFIRMASI` (`npm run test:dist` gagal bila penanda ini lolos ke `dist/`).
5. Daftarkan kata kunci artikel di `src/data/kata-kunci.ts` (`kataKunciArtikel`, dengan nilai `kunci` yang sama).

## Kata kunci per halaman

Setiap halaman punya satu kata kunci utama per bahasa, tercatat di `src/data/kata-kunci.ts`
(beranda, produk, tentang, kontak, blog, tiap produk, dan tiap artikel). Kata kunci utama wajib
muncul di judul halaman (`<title>`), H1, deskripsi meta, dan paragraf pembuka.

`npm run test:dist` memeriksa aturan ini pada hasil build. Jika Anda mengubah judul, deskripsi,
atau paragraf pembuka sebuah halaman, pastikan kata kuncinya tetap ada, atau ubah kata kuncinya
di file tersebut. Kata kunci pendukung dipakai secara alami di isi halaman, tidak diuji.

## Deploy ke Cloudflare (Workers Builds)

- [ ] Cloudflare Dashboard → **Workers & Pages** → **Create** → **Import a repository**, pilih repo
      `nusagomail/Multitangki` dan pilih branch produksi (misalnya `main`).
- [ ] Build command: `npm run build`
- [ ] Deploy command: `npx wrangler deploy`
- [ ] Variabel lingkungan build:
  - `SITE_URL=https://multitangki.<subdomain>.workers.dev` (setel sebagai **Build variable** di Workers Builds;
    variabel runtime tidak berpengaruh karena nilainya dibaca saat build)
  - (opsional) `CF_ANALYTICS_TOKEN=<token Cloudflare Web Analytics>`
- [ ] Simpan dan jalankan deploy. Buka URL `workers.dev`, cek beberapa halaman dan tombol WhatsApp.
      Selama di `workers.dev` situs sengaja `noindex`.

## Checklist pindah ke domain sendiri

- [ ] Ubah `SITE_URL` menjadi domain final, misalnya `https://multitangki.com`. Harus berupa **Build variable**
      di Workers Builds (Settings → Build → Variables and secrets); variabel runtime tidak berpengaruh.
- [ ] Worker → **Settings** → **Domains & Routes** → **Add** → **Custom Domain**, isi domain (dan `www` bila perlu).
- [ ] Di `wrangler.jsonc` ubah `"workers_dev": true` menjadi `"workers_dev": false`, commit dan push.
      Wajib: build produksi bisa diindeks, jadi bila tetap tersaji di `*.workers.dev` akan muncul konten duplikat.
- [ ] Buat redirect `www` → apex (mis. Redirect Rule `https://www.multitangki.com/*` → `https://multitangki.com/${1}`, 301)
      agar hanya satu host yang dikanonikalkan.
- [ ] Redeploy (push ke branch produksi atau **Retry deployment**), lalu cek `https://<domain>/robots.txt` berisi
      `Allow: /` dan halaman tidak lagi `noindex`.
- [ ] Google Search Console: tambahkan properti domain, verifikasi lewat DNS, submit `https://<domain>/sitemap-index.xml`.
- [ ] Bing Webmaster Tools: impor dari Search Console atau tambahkan situs, submit sitemap yang sama.

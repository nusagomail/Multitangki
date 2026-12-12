# Multitangki: aturan kerja untuk Claude Code

Company profile fabrikator tangki custom (delapan produk), dwibahasa ID (`/`) dan EN (`/en/`), kontak lewat WhatsApp.
Astro 7 statis + Tailwind 4 + MDX, di-hosting sebagai static assets di Cloudflare Workers (`wrangler.jsonc`).
Repo kembarannya, Coverbanserep, memakai kerangka yang sama.

## Urutan sumber kebenaran

1. **Tes** (`tests/`) dan skema konten (`src/content.config.ts`): kalau dokumen lain bertentangan, tes yang benar.
2. **`docs/fakta-bisnis.md`**: satu-satunya sumber fakta untuk teks situs. Klaim yang tidak ada di sana jangan ditulis.
3. File ini dan README.

Jangan membuat dokumen rencana, spec, catatan sesi, atau daftar konfirmasi baru di repo. Fakta baru dari pemilik
masuk ke `docs/fakta-bisnis.md`; cara kerja baru masuk ke file ini atau ke skill di `.claude/skills/`.

## Aturan yang paling sering dilanggar

- **Dua bahasa selalu bersamaan.** Setiap perubahan teks, foto, atau FAQ dilakukan di versi ID dan EN.
- **Istilah pasar dan teknis** (custom, workshop, pressure gauge, safety valve, dll.) dipertahankan; daftarnya di
  `docs/fakta-bisnis.md` bagian "Gaya bahasa". Jangan diganti padanan Indonesia.
- **Jangan menulis ulang teks yang tidak diminta.** Ubah hanya kalimat yang diminta, dengan gaya yang sama.
- **Tanpa harga, angka spesifikasi baku, atau sertifikasi.** Semua tangki custom; biaya dibahas lewat WhatsApp.
- **Kata kunci utama** tiap halaman (`src/data/kata-kunci.ts`) wajib ada di `<title>`, H1, meta description, dan
  paragraf pembuka. Mengubah salah satunya berarti mengecek kata kuncinya.
- **Data usaha** (WhatsApp, alamat, jam, workshop) hanya di `src/data/bisnis.ts`. Jangan menulis nomor atau alamat
  langsung.
- **Keamanan dan performa**: tanpa atribut `style` inline, tanpa blok `<style>`, tanpa `unsafe-inline`
  (CSP dihasilkan `integrations/headers.ts`); JavaScript < 15 KB gzip per halaman; tanpa embed peta.
- Penanda `TODO-KONFIRMASI` boleh di komentar frontmatter, tapi tidak boleh lolos ke hasil build.

## Peta kode

| Ingin mengubah | File |
|---|---|
| Teks halaman (beranda, tentang, kontak, privasi, 404, daftar produk, blog index) | `src/views/*View.astro` (objek `copy` berisi `id` dan `en`) |
| Produk: teks, spesifikasi, FAQ, foto | `src/content/produk/id/<slug-id>.md` dan `src/content/produk/en/<kunci>.md` |
| Daftar produk dan slug ID | `src/lib/content-pure.ts` (`produkKeys`, `slugId`) |
| Artikel | `src/content/blog/{id,en}/*.mdx` |
| Kata kunci per halaman | `src/data/kata-kunci.ts` |
| Label UI bersama (menu, tombol) | `src/i18n/id.ts`, `src/i18n/en.ts`; URL halaman di `src/i18n/routes.ts` |
| Pesan WhatsApp | `src/lib/whatsapp.ts` |
| SEO, JSON-LD, sitemap, llms.txt, robots | `src/components/Seo.astro`, `src/lib/*.ts` |
| Warna dan gaya | `src/styles/global.css` (token `--color-*`, mode terang/gelap) |

`src/pages/` hanya pembungkus tipis yang memanggil view dengan `locale`. Slug produk EN sama dengan `kunci`;
slug ID diambil dari `slugId`.

## Perintah

```bash
npm run dev                       # http://localhost:4321
npm test                          # unit (cepat)
npm run test:dist                 # build preview + produksi, cek SEO/CSP/kata kunci/link
npx playwright test --trace off   # e2e, aksesibilitas, responsif (build ulang dist/ dengan fixture)
```

Sebelum menyatakan pekerjaan selesai, jalankan skill `cek-situs`. Jangan bilang "sudah beres" bila tes belum lulus.

## Skill proyek

- `ubah-konten`: mengubah teks halaman, produk, FAQ, atau foto, termasuk menambah/menghapus produk.
- `tulis-artikel`: menulis artikel blog baru (ID dan EN).
- `seo-geo`: pedoman SEO dan jawaban AI (judul, JSON-LD, robots, sitemap, IndexNow, cek "kenapa tidak muncul").
- `cek-situs`: verifikasi wajib sebelum commit.

## Infrastruktur

Cloudflare, domain, variabel build, deploy, rollback, dan pemantauan ada di `docs/infrastruktur.md` (strukturnya sama
di semua repo situs pemilik). Domain produksi didefinisikan di `wrangler.jsonc` (`routes`, Custom Domain); jangan
menyalakan lagi `workers_dev`. Bila domain atau Worker berubah, perbarui `wrangler.jsonc`, `SITE_URL` di
`.github/workflows/ci.yml`, dan `docs/infrastruktur.md` bersamaan (dijaga `tests/unit/infrastruktur.test.ts`).

## Git

Commit kecil dengan pesan berbahasa Indonesia yang menjelaskan perubahan untuk pemilik. `dist/` dari
`npm run test:e2e` berisi fixture: jangan di-deploy, deploy selalu lewat `npm run build` di Workers Builds.

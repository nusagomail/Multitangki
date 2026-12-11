# Multitangki

Company profile Multitangki, fabrikator tangki custom (delapan jenis tangki industri), dwibahasa Indonesia (`/`) dan
Inggris (`/en/`). Calon pembeli menghubungi lewat WhatsApp untuk membahas kebutuhan dan biaya.
Dibangun dengan Astro (statis) dan di-hosting di Cloudflare Workers.

- Fakta usaha dan produk yang boleh dipakai di situs: [docs/fakta-bisnis.md](docs/fakta-bisnis.md)
- Aturan kerja untuk Claude Code dan peta kode: [CLAUDE.md](CLAUDE.md)
- Skill Claude Code di `.claude/skills/`: `ubah-konten`, `tulis-artikel`, `cek-situs`

## Menjalankan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev                       # http://localhost:4321
npm run build                     # astro check + build ke dist/ + ikon
npm run preview                   # sajikan dist/ lewat wrangler di http://localhost:8787
```

## Pengujian

```bash
npm test                          # unit (vitest)
npm run test:dist                 # build preview + produksi, lalu cek isi dist/
npx playwright test --trace off   # end-to-end, aksesibilitas (axe), responsif
npm audit --omit=dev              # 0 kerentanan high/critical
```

`npx playwright test` membangun `dist/` dengan fixture pengujian; jangan deploy hasil itu secara manual.
Screenshot responsif tersimpan di `test-results/responsive/`.

Lighthouse (target ≥ 95 di semua kategori, LCP < 2 s, CLS < 0,05):

```bash
SITE_URL=https://multitangki.com npm run build
npx wrangler dev --port 8787 &
npx lhci autorun                  # laporan di test-results/lhci/
```

GitHub Actions (`.github/workflows/ci.yml`) menjalankan semua tes di atas pada setiap push; job Lighthouse hanya
sebagai saran (tidak menggagalkan workflow).

## Infrastruktur dan deploy

Situs berjalan di Cloudflare Workers (static assets) dengan domain `https://multitangki.com`. Merge ke `main` otomatis
di-build dan di-deploy oleh Workers Builds; branch lain mendapat URL pratinjau `*.workers.dev` yang tidak diindeks.
Variabel build, domain dan DNS, rollback, dan pemantauan: [docs/infrastruktur.md](docs/infrastruktur.md).

## Dokumentasi

| Dokumen | Untuk | Isi |
|---|---|---|
| `README.md` | Developer | Menjalankan, menguji, struktur |
| `docs/infrastruktur.md` | Engineer | Cloudflare, domain, variabel build, deploy, rollback, pemantauan |
| `docs/fakta-bisnis.md` | Semua | Satu-satunya sumber fakta untuk teks situs |
| `CLAUDE.md` | Claude Code | Aturan kerja, larangan, peta kode |
| `.claude/skills/` | Claude Code | `ubah-konten`, `tulis-artikel`, `cek-situs` |

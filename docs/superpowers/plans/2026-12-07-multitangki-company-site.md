# Multitangki Company Site — Rencana Pengerjaan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Situs company profile statis dua bahasa (ID/EN) untuk Multitangki — 9 halaman produk, blog, SEO/GEO lengkap, mode terang/gelap — di-hosting di Cloudflare Workers static assets.

**Architecture:** Astro (output statis, tanpa adapter) menghasilkan `dist/`; Wrangler menyajikannya sebagai static assets dengan `_headers` hasil build (cache, keamanan, CSP ber-hash, noindex di `workers.dev`). Konten produk/blog = content collections per folder bahasa; semua data bisnis dari satu file. Halaman ID dan EN adalah file route tipis yang memanggil komponen "view" bersama dengan prop `locale`.

**Tech Stack:** Astro 7.4, Tailwind CSS 4 (`@tailwindcss/vite`), `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, `@fontsource-variable/plus-jakarta-sans`, Wrangler 4, Vitest 5, Playwright 1.65 (Chromium sudah terpasang — jangan `playwright install`), `@lhci/cli`, `node-html-parser` (tes dist), Node 22.

**Spec:** `docs/superpowers/specs/2026-12-07-multitangki-company-site-design.md`

## Global Constraints

- Output statis saja (`output: 'static'`), tanpa adapter, tanpa server code, tanpa form, tanpa database.
- `trailingSlash: 'always'`, `build.format: 'directory'`.
- `SITE_URL` dibaca dari env saat build; default `http://localhost:4321`. Indexable hanya jika hostname bukan `localhost`/`127.0.0.1` dan tidak berakhiran `workers.dev`.
- Bahasa: `id` (default, tanpa prefix) dan `en` (prefix `/en/`). Tanpa redirect otomatis berdasarkan bahasa browser.
- Data bisnis (verbatim): nama `Multitangki`; WA `6285186800193`; tampil `+62 851-8680-0193`; `tel:+6285186800193`; alamat `Jl. Intan 1, Cidokom, Gunung Sindur, Kabupaten Bogor, Jawa Barat`; workshop `Bogor` dan `Tangerang` (kota saja, tanpa peta); jam `Senin–Sabtu 08.00–17.00 WIB` / `Monday–Saturday 08:00–17:00 WIB` / schema `Mo-Sa 08:00-17:00`; area layanan seluruh Indonesia; tanpa media sosial; tanpa PT/CV.
- Tidak ada harga, tidak ada angka spesifikasi baku (kapasitas/ketebalan), tidak ada klaim sertifikasi. Teks yang belum dikonfirmasi ditandai `TODO-KONFIRMASI` di sumber dan **tidak boleh** muncul di `dist/`.
- JS per halaman < 15 KB gzip; JS hanya: anti-kedip tema (inline di `<head>`), tombol tema, menu mobile, facade YouTube.
- Lighthouse mobile ≥ 95 (Performance, SEO, Best Practices, Accessibility); LCP < 2 s, CLS < 0,05.
- Kontras WCAG AA di mode terang dan gelap.
- Penulis blog: `Tim Multitangki`.
- Link eksternal: `rel="noopener noreferrer"`; link WA `target="_blank"`.

## Review Focus

1. **Pengalih bahasa di halaman tanpa terjemahan** (artikel blog yang hanya ada satu bahasa) → harus ke indeks blog bahasa lain, bukan 404. Tes: Task 8 `language switcher falls back to blog index`.
2. **Layar 360 px dengan teks Inggris panjang** ("Activated Carbon Filter Tank") → tidak ada scroll horizontal di halaman mana pun. Tes: Task 12 `no horizontal overflow at 360px`.
3. **JavaScript mati** → konten, navigasi, dan video tetap dapat diakses (menu mobile memakai `<details>`, facade YouTube adalah `<a href="https://www.youtube.com/watch?v=…">`). Tes: Task 5 `nav usable without JS`, Task 8 `youtube facade is a real link`.
4. **`localStorage` diblokir** (mode privat / cookie diblokir) → skrip tema tidak melempar error, mengikuti preferensi sistem. Tes: Task 5 `theme init survives blocked storage`.
5. **Produk tanpa video atau masih placeholder gambar** → halaman tetap utuh, tanpa blok video kosong. Tes: Task 7 `product without youtube renders no video section`.

---

## Struktur File

```
astro.config.mjs            konfigurasi Astro + integrasi
wrangler.jsonc              Worker "multitangki", assets ./dist
src/
  content.config.ts         skema koleksi produk & blog
  content/produk/{id,en}/*.md
  content/blog/{id,en}/*.mdx
  data/bisnis.ts            satu-satunya sumber data bisnis
  i18n/{id,en}.ts           kamus teks UI (tipe Dict)
  i18n/ui.ts                Locale, t()
  i18n/routes.ts            peta path halaman per bahasa
  lib/site.ts               SITE_URL, isIndexable
  lib/whatsapp.ts           waLink()
  lib/jsonld.ts             builder JSON-LD
  lib/content.ts            helper query koleksi + validasi pasangan
  lib/llms.ts               builder llms.txt
  lib/robots.ts             builder robots.txt
  scripts/theme-init.ts     string skrip anti-kedip (diekspor)
  styles/global.css         Tailwind + token warna
  layouts/BaseLayout.astro
  components/               Seo, Header, Footer, LangSwitcher, ThemeToggle,
                            WaButton, WaFloat, Breadcrumb, ProductCard, Gallery,
                            YouTube, Faq, Cta, PostCard, Toc, Pagination
  views/                    HomeView, ProductsView, ProductView, AboutView,
                            ContactView, PrivacyView, BlogIndexView, PostView, NotFoundView
  pages/                    route ID di root, route EN di pages/en/
  assets/produk/<kunci>/    gambar produk (placeholder SVG dulu)
integrations/headers.ts     tulis dist/_headers setelah build
scripts/gen-icons.mjs       favicon, apple-touch, ikon manifest, og-default.png
tests/unit/  tests/dist/  tests/e2e/
lighthouserc.json  playwright.config.ts  vitest.config.ts  README.md
```

---

### Task 1: Scaffold proyek, konfigurasi situs, data bisnis

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `wrangler.jsonc`, `vitest.config.ts`, `.gitignore`, `src/lib/site.ts`, `src/data/bisnis.ts`, `src/pages/index.astro` (sementara), `tests/unit/site.test.ts`, `tests/dist/helpers.ts`

**Interfaces:**
- Produces:
  - `getSiteUrl(env?: Record<string,string|undefined>): URL`
  - `isIndexable(site: URL): boolean`
  - `bisnis`: `{ nama, waNumber, teleponTampil, teleponHref, alamat: { jalan, kecamatan, kabupaten, provinsi, negara: 'ID' }, alamatSatuBaris, workshop: ['Bogor','Tangerang'], jam: { schema: 'Mo-Sa 08:00-17:00', id: 'Senin–Sabtu 08.00–17.00 WIB', en: 'Monday–Saturday 08:00–17:00 WIB' }, areaServed: 'Indonesia', sameAs: string[] }`
  - `tests/dist/helpers.ts`: `listHtml(): string[]` (path relatif dari `dist/`), `loadHtml(rel: string): HTMLElement` (node-html-parser), `readDist(rel: string): string`
  - npm scripts: `dev`, `build` (`astro check && astro build && node scripts/gen-icons.mjs` — gen-icons ditambah di Task 9), `test` (vitest unit), `test:dist` (vitest `tests/dist`, butuh build), `test:e2e` (playwright), `preview` (`wrangler dev --port 8787`)

- [ ] **Step 1:** `npm create astro@latest . -- --template minimal --typescript strict --no-install --no-git`, lalu install deps di Tech Stack. Set `astro.config.mjs`: `site: getSiteUrl().href`, `trailingSlash: 'always'`, `build.format: 'directory'`, `prefetch: { prefetchAll: false, defaultStrategy: 'hover' }`, vite plugin Tailwind, integrasi mdx + sitemap.
- [ ] **Step 2: Tulis tes gagal** `tests/unit/site.test.ts`:
```ts
expect(getSiteUrl({}).href).toBe('http://localhost:4321/');
expect(getSiteUrl({ SITE_URL: 'https://multitangki.com' }).href).toBe('https://multitangki.com/');
expect(isIndexable(new URL('https://multitangki.abc.workers.dev'))).toBe(false);
expect(isIndexable(new URL('http://localhost:4321'))).toBe(false);
expect(isIndexable(new URL('https://multitangki.com'))).toBe(true);
expect(() => getSiteUrl({ SITE_URL: 'bukan-url' })).toThrow();
```
- [ ] **Step 3:** `npx vitest run tests/unit/site.test.ts` → FAIL (modul belum ada).
- [ ] **Step 4:** Implementasi `src/lib/site.ts` dan `src/data/bisnis.ts` dengan nilai dari Global Constraints.
- [ ] **Step 5:** `npx vitest run tests/unit` → PASS.
- [ ] **Step 6:** `wrangler.jsonc`: `name: "multitangki"`, `compatibility_date: "2026-12-01"`, `assets: { directory: "./dist", not_found_handling: "404-page", html_handling: "auto-trailing-slash" }`, `workers_dev: true`. Tanpa `main` (assets-only).
- [ ] **Step 7:** `npm run build` → sukses; `npx wrangler dev --port 8787` lalu `curl -sI http://localhost:8787/` → `200`.
- [ ] **Step 8: Commit** `chore: scaffold Astro site with site config and business data`

---

### Task 2: i18n — kamus UI, peta route, link WhatsApp

**Files:**
- Create: `src/i18n/id.ts`, `src/i18n/en.ts`, `src/i18n/ui.ts`, `src/i18n/routes.ts`, `src/lib/whatsapp.ts`, `tests/unit/i18n.test.ts`, `tests/unit/whatsapp.test.ts`

**Interfaces:**
- Produces:
  - `type Locale = 'id' | 'en'`; `locales: readonly Locale[]`; `defaultLocale: 'id'`
  - `id.ts` mengekspor `const id = {...} as const` dan `type Dict` = tipe rekursif yang memetakan setiap literal string di `id` menjadi `string` (objek bersarang tetap objek); `en.ts`: `export const en: Dict` (tipe memaksa kunci identik). `t(locale): Dict`.
  - `type PageKey = 'home' | 'products' | 'about' | 'contact' | 'blog' | 'privacy'`
  - `pagePath(key: PageKey, locale: Locale): string` — id: `/`, `/produk/`, `/tentang-kami/`, `/kontak/`, `/blog/`, `/kebijakan-privasi/`; en: `/en/`, `/en/products/`, `/en/about/`, `/en/contact/`, `/en/blog/`, `/en/privacy-policy/`
  - `productPath(slug: string, locale: Locale): string` → `/produk/<slug>/` | `/en/products/<slug>/`
  - `blogPath(slug: string, locale: Locale): string` → `/blog/<slug>/` | `/en/blog/<slug>/`
  - `blogIndexPath(locale: Locale, page = 1): string` → halaman 1 = `pagePath('blog')`; lainnya `/blog/halaman/<n>/` | `/en/blog/page/<n>/`
  - `type Alternates = Partial<Record<Locale, string>>`
  - `waLink(locale: Locale, productName?: string): string`

- [ ] **Step 1: Tes gagal** `tests/unit/whatsapp.test.ts` — dekode param `text` dan cocokkan verbatim:
```ts
const text = (u: string) => new URL(u).searchParams.get('text');
expect(waLink('id').startsWith('https://wa.me/6285186800193?text=')).toBe(true);
expect(text(waLink('id'))).toBe('Halo Multitangki, saya ingin bertanya tentang tangki.');
expect(text(waLink('id', 'Tangki Solar (Fuel Tank)'))).toBe('Halo Multitangki, saya tertarik dengan *Tangki Solar (Fuel Tank)*. Mohon info lebih lanjut.');
expect(text(waLink('en'))).toBe('Hello Multitangki, I would like to ask about tanks.');
expect(text(waLink('en', 'Fuel Tank'))).toBe("Hello Multitangki, I'm interested in *Fuel Tank*. Please send more information.");
```
- [ ] **Step 2: Tes gagal** `tests/unit/i18n.test.ts`: semua 12 nilai `pagePath` di atas; `productPath('tangki-solar','id') === '/produk/tangki-solar/'`; `blogIndexPath('en', 2) === '/en/blog/page/2/'`; `blogIndexPath('id', 1) === '/blog/'`; tes struktural bahwa `Object.keys` rekursif `id` dan `en` identik dan tidak ada string kosong.
- [ ] **Step 3:** `npx vitest run tests/unit` → FAIL.
- [ ] **Step 4:** Implementasi. Kamus berisi: navigasi, tombol (Konsultasi via WhatsApp / Chat on WhatsApp, Lihat Produk / View Products, Baca Selengkapnya / Read More), label tema (Mode terang/gelap), label bahasa, judul bagian halaman produk ("Kegunaan", "Yang Bisa Disesuaikan", "Siapkan Info Ini Saat Konsultasi", "Alur Pemesanan", "Pertanyaan Umum", "Produk Terkait", "Artikel Terkait" + padanan EN), label footer (Jam Operasional, Area Layanan, Workshop), teks 404.
- [ ] **Step 5:** `npx vitest run tests/unit` → PASS.
- [ ] **Step 6: Commit** `feat: add i18n dictionaries, route map and WhatsApp links`

---

### Task 3: Content collections + validasi pasangan bahasa

**Files:**
- Create: `src/content.config.ts`, `src/lib/content.ts`, `src/content/produk/id/tangki-solar.md`, `src/content/produk/en/fuel-tank.md`, `src/assets/produk/fuel-tank/placeholder.svg`, `tests/unit/content.test.ts`

**Interfaces:**
- Produces:
  - `produkKeys = ['fuel-tank','air-receiver-tank','sand-filter-tank','activated-carbon-filter-tank','water-softener-tank','mixing-tank','water-storage-tank','industrial-storage-tank','wastewater-treatment-tank'] as const`; `type ProdukKey`
  - `slugId: Record<ProdukKey,string>` = `tangki-solar`, `tangki-udara-bertekanan`, `tangki-filter-pasir`, `tangki-filter-karbon-aktif`, `tangki-pelunak-air`, `tangki-pencampur`, `tangki-penyimpanan-air`, `tangki-penyimpanan-industri`, `tangki-pengolahan-air-limbah`. Slug EN = kunci.
  - Koleksi `produk` (glob `src/content/produk/**/*.md`), skema: `kunci: z.enum(produkKeys)`, `slug: z.string()`, `nama`, `namaAlternatif`, `urutan: z.number().int()`, `ringkasan: z.string().max(320)`, `deskripsiMeta: z.string().min(50).max(160)`, `gambar: z.array(z.object({ src: image(), alt: z.string().min(5) })).min(1)`, `aplikasi: z.array(z.string()).min(3)`, `bisaDisesuaikan: z.array(z.string()).min(4)`, `infoKonsultasi: z.array(z.string()).min(3)`, `faq: z.array(z.object({ tanya, jawab })).min(3).max(6)`, `youtube: z.string().regex(/^[A-Za-z0-9_-]{11}$/).optional()`, `terkait: z.array(z.enum(produkKeys)).max(3).default([])`. Bahasa diambil dari folder (`id/` / `en/`).
  - Koleksi `blog` (glob `src/content/blog/**/*.mdx`): `kunci: z.string().optional()`, `judul`, `deskripsi: z.string().min(50).max(160)`, `terbit: z.coerce.date()`, `diperbarui: z.coerce.date().optional()`, `sampul: image()`, `sampulAlt`, `tag: z.array(z.string()).default([])`, `produkTerkait: z.array(z.enum(produkKeys)).default([])`, `draft: z.boolean().default(false)`.
  - `localeOf(entryId: string): Locale`
  - `getProduk(locale): Promise<ProdukEntry[]>` (urut `urutan`), `getProdukByKey(key, locale)`, `getPosts(locale): Promise<PostEntry[]>` (tanpa draft di produksi, urut `terbit` desc), `postAlternates(post): Alternates`, `produkAlternates(key): Alternates`
  - `checkPairs(entries: { kunci?: string; locale: Locale; slug: string }[], required: boolean): string[]` — mengembalikan daftar error (kunci tanpa pasangan bila `required`, kunci duplikat dalam satu bahasa, slug duplikat dalam satu bahasa, slug ID produk ≠ `slugId[kunci]`, slug EN produk ≠ kunci).

- [ ] **Step 1: Tes gagal** `tests/unit/content.test.ts` untuk `checkPairs` dan `localeOf`:
```ts
expect(localeOf('id/tangki-solar')).toBe('id');
expect(checkPairs([{kunci:'fuel-tank',locale:'id',slug:'tangki-solar'},{kunci:'fuel-tank',locale:'en',slug:'fuel-tank'}], true)).toEqual([]);
expect(checkPairs([{kunci:'fuel-tank',locale:'id',slug:'tangki-solar'}], true)[0]).toMatch(/fuel-tank.*en/);
expect(checkPairs([{kunci:'x',locale:'id',slug:'a'}], false)).toEqual([]); // blog boleh satu bahasa
expect(checkPairs([{kunci:'a',locale:'id',slug:'s'},{kunci:'b',locale:'id',slug:'s'}], false)[0]).toMatch(/slug.*s/);
```
- [ ] **Step 2:** `npx vitest run tests/unit/content.test.ts` → FAIL.
- [ ] **Step 3:** Implementasi skema dan helper. Panggil `checkPairs` untuk produk (required) dan blog (tidak required) di `getStaticPaths` halaman produk/blog dan lempar `Error` bila ada error, supaya build gagal. Tulis pasangan Fuel Tank lengkap sebagai contoh konten (teks per §7 spec: fungsi umum, tanpa angka baku).
- [ ] **Step 4:** `npx vitest run tests/unit` → PASS; `npx astro check` → 0 error.
- [ ] **Step 5: Commit** `feat: add product and blog content collections with translation pairing`

---

### Task 4: Fondasi SEO — komponen Seo + builder JSON-LD

**Files:**
- Create: `src/lib/jsonld.ts`, `src/components/Seo.astro`, `tests/unit/jsonld.test.ts`

**Interfaces:**
- Consumes: `bisnis`, `getSiteUrl`, `isIndexable`, `Locale`, `Alternates`, `pagePath`
- Produces:
  - `orgJsonLd(site: URL, locale: Locale): object` — `@type: ['Organization','LocalBusiness']`, `@id: <site>/#organization`, `name`, `url`, `logo`, `telephone: '+6285186800193'`, `address` (PostalAddress: `streetAddress: 'Jl. Intan 1, Cidokom'`, `addressLocality: 'Gunung Sindur'`, `addressRegion: 'Jawa Barat'`, `addressCountry: 'ID'`), `openingHours: 'Mo-Sa 08:00-17:00'`, `areaServed: { '@type': 'Country', name: 'Indonesia' }`, `description` per bahasa; tanpa `geo`; `sameAs` hanya bila tidak kosong.
  - `websiteJsonLd(site, locale)`, `breadcrumbJsonLd(site, items: { name: string; path: string }[])`, `faqJsonLd(items: { tanya: string; jawab: string }[])`, `productJsonLd(site, p: { nama; ringkasan; path; gambar: string[]; locale })` (brand & manufacturer → `@id` organisasi, tanpa `offers`), `blogPostingJsonLd(site, p: { judul; deskripsi; path; terbit: Date; diperbarui?: Date; gambar: string; locale })` (author `{ '@type': 'Organization', name: 'Tim Multitangki' }`, publisher → `@id` organisasi, `inLanguage`).
  - `<Seo title description locale path alternates image? type? jsonld?: object[] noindex? />` — merender `<title>`, meta description, canonical absolut, `hreflang` untuk setiap entri `alternates` + `x-default` (→ versi `id`, bila ada), OG (`og:locale` `id_ID`/`en_US` + alternate), Twitter `summary_large_image`, `<meta name="robots" content="noindex, nofollow">` bila `!isIndexable(site)` atau `noindex`, dan satu `<script type="application/ld+json">` per objek.

- [ ] **Step 1: Tes gagal** `tests/unit/jsonld.test.ts`: `orgJsonLd(new URL('https://x.com'),'id')` memiliki `telephone`, `openingHours === 'Mo-Sa 08:00-17:00'`, tidak memiliki `geo` dan `sameAs`; `productJsonLd(...)` tidak memiliki `offers`; `blogPostingJsonLd(...).author.name === 'Tim Multitangki'` dan `datePublished` ISO; `breadcrumbJsonLd` memberi `position` 1..n dengan URL absolut; semua hasil lolos `JSON.parse(JSON.stringify(x))` round-trip.
- [ ] **Step 2:** `npx vitest run tests/unit/jsonld.test.ts` → FAIL.
- [ ] **Step 3:** Implementasi builder dan `Seo.astro`.
- [ ] **Step 4:** `npx vitest run tests/unit` → PASS.
- [ ] **Step 5: Commit** `feat: add SEO head component and JSON-LD builders`

---

### Task 5: Sistem desain, layout, header/footer, tema, menu

**Files:**
- Create: `src/styles/global.css`, `src/scripts/theme-init.ts`, `src/layouts/BaseLayout.astro`, `src/components/{Header,Footer,LangSwitcher,ThemeToggle,WaButton,WaFloat,Logo}.astro`, `playwright.config.ts`, `tests/e2e/layout.spec.ts`
- Modify: `src/pages/index.astro`, create `src/pages/en/index.astro` (sementara memakai BaseLayout dengan isi minimal)

**Interfaces:**
- Consumes: `Seo`, `t`, `pagePath`, `waLink`, `bisnis`
- Produces:
  - `themeInitScript: string` (diekspor dari `src/scripts/theme-init.ts`; dirender via `<script is:inline set:html={themeInitScript} />` sebagai elemen pertama di `<head>`). Perilaku: baca `localStorage.getItem('theme')` di dalam `try/catch`; nilai `'light'|'dark'` dipakai, selain itu ikuti `matchMedia('(prefers-color-scheme: dark)')`; set `document.documentElement.dataset.theme`.
  - `<BaseLayout title description locale path alternates image? type? jsonld? noindex?>` + slot; selalu menyertakan `orgJsonLd`.
  - `<WaButton locale productName? variant?: 'primary'|'ghost' />`
  - Token CSS (`--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-primary` navy/slate, `--color-accent` oranye safety, `--color-border`) di `:root` dan `[data-theme="dark"]`; Tailwind `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));`; `color-scheme: light dark`; dua `<meta name="theme-color">` dengan `media`.
  - `<html lang={locale}>`; Header: Logo (wordmark SVG "Multitangki", `currentColor`), nav (Beranda, Produk, Tentang Kami, Blog, Kontak), LangSwitcher, ThemeToggle, WaButton. Menu mobile = `<details>` (berfungsi tanpa JS). Footer: alamat, jam, "Workshop: Bogor & Tangerang", area layanan, telepon, link halaman, Kebijakan Privasi. WaFloat di pojok kanan bawah dengan `aria-label`.
  - Font: impor `@fontsource-variable/plus-jakarta-sans` subset latin di `global.css`.

- [ ] **Step 1:** `playwright.config.ts`: `webServer: { command: 'npm run build && npx wrangler dev --port 8787', url: 'http://localhost:8787', reuseExistingServer: true, timeout: 180000 }`, `use.baseURL`, `trace: 'off'`, proyek `chromium`.
- [ ] **Step 2: Tes gagal** `tests/e2e/layout.spec.ts`:
  - `theme follows system`: `emulateMedia({ colorScheme: 'dark' })` → `html[data-theme="dark"]`.
  - `theme toggle persists`: klik toggle → `data-theme` berganti; reload → tetap.
  - `theme init survives blocked storage`: `addInitScript` yang membuat `localStorage.getItem` melempar error → tidak ada `pageerror`, `data-theme` terisi.
  - `nav usable without JS`: context `javaScriptEnabled: false`, viewport 360 → buka `<summary>` menu, link "Produk" terlihat dan `href="/produk/"`.
  - `whatsapp float present`: link `a[href^="https://wa.me/6285186800193"]` terlihat di `/` dan `/en/`.
- [ ] **Step 3:** `npx playwright test tests/e2e/layout.spec.ts --trace off` → FAIL.
- [ ] **Step 4:** Implementasi.
- [ ] **Step 5:** `npx playwright test tests/e2e/layout.spec.ts --trace off` → PASS.
- [ ] **Step 6:** Screenshot (`deviceScaleFactor: 1`) beranda terang & gelap di 360 dan 1280 px; periksa visual tampilan industrial-modern dan kontras.
- [ ] **Step 7: Commit** `feat: add design tokens, base layout, header/footer, theme toggle`

---

### Task 6: Komponen konten bersama

**Files:**
- Create: `src/components/{Breadcrumb,ProductCard,Gallery,YouTube,Faq,Cta,PostCard,Toc,Pagination}.astro`, `src/scripts/youtube.ts`, `tests/e2e/components.spec.ts` (diisi di Task 7 lewat halaman nyata)

**Interfaces:**
- Produces:
  - `<Breadcrumb items={{name,path}[]} />` — `nav[aria-label]` + `<ol>`; memasang `breadcrumbJsonLd` lewat prop `jsonld` layout (komponen mengekspor juga helper `crumbs()` bila perlu).
  - `<ProductCard entry locale />` — `<Picture>` (AVIF+WebP, `widths=[320,480,640]`, `sizes`), nama, ringkasan, link `productPath`.
  - `<Gallery images={{src: ImageMetadata, alt}[]} priority?: boolean />` — gambar pertama `loading="eager" fetchpriority="high"` bila `priority`, lainnya lazy; `widths=[480,800,1200,1600]`.
  - `<YouTube id title locale />` — `<a class="yt" href="https://www.youtube.com/watch?v={id}">` berisi `<img src="https://i.ytimg.com/vi/{id}/hqdefault.jpg" width=480 height=360 loading=lazy alt>` + tombol play; `youtube.ts` mengganti klik dengan `<iframe src="https://www.youtube-nocookie.com/embed/{id}?autoplay=1" title allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen>`.
  - `<Faq items={{tanya,jawab}[]} />` — `<details>`/`<summary>`.
  - `<Cta locale productName? />` — blok ajakan + `WaButton`.
  - `<PostCard post locale />`, `<Toc headings />` (h2/h3 dari `render()`), `<Pagination page locale />` (pakai `blogIndexPath`).

- [ ] **Step 1:** Implementasi komponen (diuji melalui halaman pada Task 7–8; tidak ada tes terpisah agar tidak menguji markup kosong).
- [ ] **Step 2:** `npx astro check` → 0 error.
- [ ] **Step 3: Commit** `feat: add shared content components`

---

### Task 7: Halaman utama & produk (ID + EN)

**Files:**
- Create: `src/views/{HomeView,ProductsView,ProductView,AboutView,ContactView,PrivacyView,NotFoundView}.astro`
- Create routes: `src/pages/{index,tentang-kami/index,kontak/index,kebijakan-privasi/index,404}.astro`, `src/pages/produk/index.astro`, `src/pages/produk/[slug].astro`, `src/pages/en/{index,about/index,contact/index,privacy-policy/index}.astro`, `src/pages/en/products/index.astro`, `src/pages/en/products/[slug].astro`
- Create: `tests/dist/pages.test.ts`, `tests/e2e/product.spec.ts`

**Interfaces:**
- Consumes: semua di atas.
- Produces: setiap route = `<XView locale="id|en" .../>`; view menerima `locale` dan menghitung `alternates` sendiri. 404 hanya satu file (ID) dengan teks dua bahasa dan link ke kedua beranda.
- Isi halaman per spec §6.2 (Beranda: hero "Fabrikasi Tangki Custom untuk Industri" / "Custom Tank Fabrication for Industry", grid 9 produk, keunggulan, alur kerja konsultasi → desain → fabrikasi → uji → kirim/pasang, video opsional, 3 artikel terbaru, FAQ singkat + `faqJsonLd`, CTA; Produk detail: breadcrumb, H1 `"{nama} ({namaAlternatif})"`, ringkasan, Gallery priority, Kegunaan, Yang Bisa Disesuaikan, Siapkan Info Ini, Alur Pemesanan, YouTube bila ada, FAQ, produk & artikel terkait, Cta dengan `productName = "{nama} ({namaAlternatif})"` untuk ID dan `nama` untuk EN, jsonld product+breadcrumb+faq; Kontak: WaButton, `tel:`, alamat teks, jam, area layanan, workshop Bogor & Tangerang — **tanpa peta**).

- [ ] **Step 1: Tes gagal** `tests/dist/pages.test.ts` (jalankan setelah `SITE_URL=https://multitangki.com npm run build`):
  - 29 file ada: per bahasa `index`, tentang/about, kontak/contact, kebijakan-privasi/privacy-policy, produk/products, 9 produk (= 14 × 2), plus `404.html`. Blog diuji di Task 8.
  - Setiap HTML: tepat satu `<h1>`, `<title>` unik, meta description 50–160 karakter, canonical absolut `https://multitangki.com/...` sama dengan path file, `html[lang]` sesuai folder.
  - `hreflang` resiprokal: untuk setiap halaman dengan `hreflang="en"` → halaman target memiliki `hreflang="id"` yang menunjuk balik; `x-default` menunjuk versi ID.
  - Halaman produk memuat `a[href*="wa.me/6285186800193"]` yang `text`-nya menyebut nama produk.
  - `product without youtube renders no video section`: produk tanpa `youtube` tidak punya `.yt`.
  - Tidak ada string `TODO-KONFIRMASI`, `maps.google`, atau `google.com/maps` di `dist/`.
  - Semua `<script type="application/ld+json">` lolos `JSON.parse` dan memuat `@context`.
- [ ] **Step 2:** `SITE_URL=https://multitangki.com npm run build && npx vitest run tests/dist` → FAIL.
- [ ] **Step 3:** Implementasi view & route. Konten produk sementara cukup pasangan Fuel Tank + 8 pasangan stub yang lolos skema (Task 10 mengisi teks finalnya).
- [ ] **Step 4:** `SITE_URL=https://multitangki.com npm run build && npx vitest run tests/dist` → PASS; `npx playwright test --trace off` → PASS.
- [ ] **Step 5: Commit** `feat: add home, products, about, contact, privacy and 404 pages in ID and EN`

---

### Task 8: Blog (ID + EN), pagination, RSS

**Files:**
- Create: `src/views/{BlogIndexView,PostView}.astro`, routes `src/pages/blog/index.astro`, `src/pages/blog/halaman/[page].astro`, `src/pages/blog/[slug].astro`, `src/pages/en/blog/index.astro`, `src/pages/en/blog/page/[page].astro`, `src/pages/en/blog/[slug].astro`, `src/pages/rss.xml.ts`, `src/pages/en/rss.xml.ts`, satu pasangan artikel contoh, `tests/fixtures/blog/id/satu-bahasa.mdx`, `tests/dist/blog.test.ts`, `tests/e2e/i18n.spec.ts`, `tests/e2e/youtube.spec.ts`
- Modify: `src/content.config.ts` — glob blog juga memuat `tests/fixtures/blog/**/*.mdx` **hanya bila** `process.env.INCLUDE_FIXTURES === '1'`; `playwright.config.ts` — webServer build dengan `INCLUDE_FIXTURES=1`. Build produksi tidak pernah memuat fixture.

**Interfaces:**
- Consumes: `getPosts`, `postAlternates`, `blogPath`, `blogIndexPath`, `blogPostingJsonLd`, komponen Task 6.
- Produces: 9 artikel per halaman indeks; halaman 1 di `/blog/`, `/blog/halaman/1/` tidak dibuat. Halaman artikel: breadcrumb, H1, "Tim Multitangki", tanggal terbit (+ diperbarui) dengan `<time datetime>`, Toc (bila ≥ 3 heading), isi, produk terkait (ProductCard), Cta. `alternates` artikel tanpa pasangan = hanya dirinya; LangSwitcher memakai `alternates[target] ?? pagePath('blog', target)`.

- [ ] **Step 1: Tes gagal** `tests/dist/blog.test.ts`: `/blog/` & `/en/blog/` ada; tiap artikel punya `BlogPosting` JSON-LD dengan `author.name === 'Tim Multitangki'`; `rss.xml` & `en/rss.xml` valid (punya `<item>` dengan link absolut); artikel ber-`draft: true` tidak ada di dist; artikel satu bahasa tidak punya `hreflang` ke bahasa lain.
- [ ] **Step 2: Tes gagal** `tests/e2e/i18n.spec.ts`:
  - `language switcher keeps the page`: dari `/produk/tangki-solar/` klik EN → URL `/en/products/fuel-tank/`; dari `/en/about/` klik ID → `/tentang-kami/`.
  - `language switcher falls back to blog index`: buka artikel fixture ID-only `/blog/satu-bahasa/` → klik EN → `/en/blog/`.
  - `tests/e2e/youtube.spec.ts` → `youtube facade is a real link`: fixture berisi `<YouTube id="aqz-KE-bpKQ" …/>`; tanpa JS, `a.yt` punya `href` `https://www.youtube.com/watch?v=aqz-KE-bpKQ` dan tidak ada iframe; dengan JS, klik → ada `iframe[src*="youtube-nocookie.com/embed/aqz-KE-bpKQ"]` (cek elemen saja, bukan pemutaran).
- [ ] **Step 3:** Jalankan → FAIL. **Step 4:** Implementasi. **Step 5:** Jalankan → PASS.
- [ ] **Step 6: Commit** `feat: add bilingual blog with pagination and RSS`

---

### Task 9: File hasil build — `_headers`, robots, llms, sitemap, ikon

**Files:**
- Create: `integrations/headers.ts`, `src/lib/robots.ts`, `src/lib/llms.ts`, `src/pages/robots.txt.ts`, `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`, `src/pages/en/llms-full.txt.ts`, `src/assets/brand/{favicon.svg,og.svg}`, `scripts/gen-icons.mjs`, `public/site.webmanifest`, `tests/unit/{robots,headers,llms}.test.ts`, `tests/dist/files.test.ts`
- Modify: `astro.config.mjs` (sitemap i18n: `{ defaultLocale: 'id', locales: { id: 'id-ID', en: 'en-US' } }` + `filter` buang `404`), `package.json` (build memanggil gen-icons)

**Interfaces:**
- Produces:
  - `buildRobots(site: URL, indexable: boolean): string` — non-indexable: `User-agent: *\nDisallow: /`. Indexable: `User-agent: *\nAllow: /` + blok `Allow: /` eksplisit untuk `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended` + `Sitemap: <site>sitemap-index.xml`.
  - `buildHeaders(opts: { indexable: boolean; scriptHashes: string[]; analytics: boolean }): string` — format `_headers`:
    - `/*`: `Content-Security-Policy: default-src 'self'; script-src 'self' <hashes> [https://static.cloudflareinsights.com]; style-src 'self'; img-src 'self' data: https://i.ytimg.com; font-src 'self'; frame-src https://www.youtube-nocookie.com; connect-src 'self' [https://cloudflareinsights.com]; frame-ancestors 'none'; base-uri 'self'; form-action 'none'; object-src 'none'; upgrade-insecure-requests`, `Strict-Transport-Security: max-age=31536000; includeSubDomains`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`, `Cross-Origin-Opener-Policy: same-origin`, `X-Frame-Options: DENY`, dan `X-Robots-Tag: noindex, nofollow` bila `!indexable`.
    - `/_astro/*` dan `/fonts/*`: `Cache-Control: public, max-age=31536000, immutable`.
    - `/*.html` tidak perlu: HTML default `Cache-Control: public, max-age=0, must-revalidate` dipasang di `/*`, lalu `/_astro/*` menimpa (gunakan `! Cache-Control` untuk melepas header sebelumnya pada blok `/_astro/*`).
  - Integrasi `multitangkiHeaders()` pada hook `astro:build:done`: pindai semua HTML di `dist/`, ambil isi setiap `<script>` inline tanpa `src` yang bukan `application/ld+json`, hitung `'sha256-<base64>'`, tulis `dist/_headers`. `analytics = !!process.env.CF_ANALYTICS_TOKEN`.
  - Bila `style-src 'self'` memblokir style inline dari Astro, set `build.inlineStylesheets: 'never'` (bukan menambah `'unsafe-inline'`).
  - BaseLayout: bila `CF_ANALYTICS_TOKEN` ada → `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"…"}'>`.
  - `buildLlmsTxt(site, data): string` — `# Multitangki`, kutipan ringkas, bagian `## Produk` (ID) dan `## Products` (EN) berisi link absolut + ringkasan, bagian kontak (WA, jam, area layanan, workshop). `buildLlmsFull(site, locale, produk[])` — Markdown polos: per produk nama, ringkasan, kegunaan, yang bisa disesuaikan, FAQ.
  - `gen-icons.mjs` (sharp): dari `favicon.svg` (monogram "MT", teks dikonversi ke path agar tak bergantung font sistem) → `dist/favicon.ico` 32 px, `apple-touch-icon.png` 180, `icon-192.png`, `icon-512.png`; dari `og.svg` → `dist/og-default.png` 1200×630.

- [ ] **Step 1: Tes gagal** unit: `buildRobots` (dua mode; mode indexable memuat semua 6 user-agent dan baris `Sitemap:`), `buildHeaders` (hash tercantum di `script-src`; `X-Robots-Tag` hanya saat non-indexable; analytics menambah dua host; tidak ada `'unsafe-inline'`), `buildLlmsTxt` (memuat 9 link produk ID dan 9 EN, `+62 851-8680-0193`, `Bogor`, `Tangerang`).
- [ ] **Step 2: Tes gagal** `tests/dist/files.test.ts`:
  - Build dengan `SITE_URL=https://multitangki.abc.workers.dev`: `robots.txt` = Disallow; `_headers` memuat `X-Robots-Tag`; setiap HTML memuat `meta[name=robots][content*=noindex]`.
  - Build dengan `SITE_URL=https://multitangki.com`: kebalikannya; `sitemap-index.xml` ada dan sitemap memuat `xhtml:link hreflang`; `llms.txt`, `llms-full.txt`, `en/llms-full.txt`, `favicon.ico`, `og-default.png`, `site.webmanifest` ada.
  - Setiap hash dari skrip inline di setiap HTML tercantum di `_headers`.
  - Skrip `test:dist` = `node scripts/test-dist.mjs`: build dengan `SITE_URL=https://multitangki.abc.workers.dev` ke `dist-preview/`, lalu `SITE_URL=https://multitangki.com` ke `dist/`, lalu `vitest run tests/dist`. `gen-icons.mjs` menerima argumen outDir; integrasi headers memakai `dir` dari hook. Helper dist menerima nama folder.
- [ ] **Step 3:** Jalankan → FAIL. **Step 4:** Implementasi. **Step 5:** Jalankan → PASS.
- [ ] **Step 6:** `npx wrangler dev --port 8787` lalu `curl -sI http://localhost:8787/` → header CSP, HSTS, dll. muncul; `curl -sI http://localhost:8787/_astro/<file>` → `immutable`. Buka situs di Playwright dan pastikan tidak ada pelanggaran CSP di konsol.
- [ ] **Step 7: Commit** `feat: generate security/cache headers, robots, llms.txt, sitemap and icons`

---

### Task 10: Konten 9 produk (ID + EN)

**Files:**
- Modify/Create: `src/content/produk/{id,en}/*.md` (18 file), `src/assets/produk/<kunci>/placeholder.svg` (9 ilustrasi SVG sederhana bertema tangki, warna mengikuti token)

**Interfaces:** skema Task 3. Isi mengikuti spec §6.2 dan §6.7: ringkasan *answer-first* 2–3 kalimat; kegunaan = pengetahuan teknik umum; "Yang Bisa Disesuaikan" tanpa angka; FAQ 3–6 tentang proses custom, pengiriman seluruh Indonesia, cara minta penawaran, waktu pengerjaan (jawab "tergantung spesifikasi, dibahas saat konsultasi" — tanpa angka); `terkait` saling menghubungkan (filter pasir ↔ karbon aktif ↔ pelunak air; penyimpanan air ↔ penyimpanan industri; solar ↔ penyimpanan industri; pencampur ↔ pengolahan limbah; udara bertekanan ↔ penyimpanan industri). Teks EN adalah terjemahan setara, bukan terjemahan kata per kata. Klaim yang perlu konfirmasi pemilik → `TODO-KONFIRMASI` dalam komentar HTML (`<!-- -->`), tidak di frontmatter yang dirender.

- [ ] **Step 1:** Tulis 18 file.
- [ ] **Step 2:** `npm run test:dist` → PASS (skema, pasangan, tanpa TODO di dist).
- [ ] **Step 3:** Baca ulang beberapa halaman di browser (360 px, terang & gelap) untuk keterbacaan.
- [ ] **Step 4: Commit** `content: write product pages in Indonesian and English`

---

### Task 11: Konten halaman & 3 artikel awal

**Files:**
- Modify: kamus/views untuk teks Beranda, Tentang Kami, Kebijakan Privasi (singkat: situs tidak memakai cookie atau form; analitik Cloudflare tanpa cookie; kontak via WhatsApp diproses oleh WhatsApp/Meta; hubungi via WA untuk pertanyaan privasi)
- Create: `src/content/blog/{id,en}/` — 3 pasangan: memilih tangki solar untuk genset/industri; beda tangki filter pasir dan filter karbon aktif; perawatan air receiver tank. - Sampul artikel: SVG/ilustrasi sederhana sementara di `src/assets/blog/`.

- [ ] **Step 1:** Tulis konten. Setiap artikel: pembuka *answer-first*, H2/H3 jelas, tautan ke produk terkait, tanpa angka yang mengikat Multitangki.
- [ ] **Step 2:** `npm run test:dist && npx playwright test --trace off` → PASS.
- [ ] **Step 3: Commit** `content: add home/about/privacy copy and three starter articles`

---

### Task 12: QA performa, visual, aksesibilitas + README deploy

**Files:**
- Create: `lighthouserc.json`, `tests/e2e/responsive.spec.ts`, `README.md`

**Interfaces:**
- `lighthouserc.json`: `collect.url` = `http://localhost:8787/`, `/produk/tangki-solar/`, `/en/products/fuel-tank/`, satu artikel; `settings.preset` default (mobile); `chromePath: '/opt/pw-browsers/chromium'` bila perlu; `assert` `categories:performance|seo|best-practices|accessibility` `minScore: 0.95`, `largest-contentful-paint` `maxNumericValue: 2000`, `cumulative-layout-shift` `maxNumericValue: 0.05`.
- README berisi: cara dev/build/test; cara menambah foto produk (`src/assets/produk/<kunci>/`, update `gambar` di kedua bahasa); cara menulis artikel; checklist deploy Workers Builds (hubungkan repo `nusagomail/Multitangki` di Cloudflare → Workers & Pages → Create → Import repository; build command `npm run build`; deploy command `npx wrangler deploy`; env `SITE_URL=https://multitangki.<subdomain>.workers.dev`; opsional `CF_ANALYTICS_TOKEN`); checklist pindah domain (set `SITE_URL`, tambah Custom Domain, `workers_dev: false`, redeploy, submit sitemap ke Google Search Console & Bing Webmaster).

- [ ] **Step 1: Tes gagal** `tests/e2e/responsive.spec.ts`: `no horizontal overflow at 360px` — untuk setiap path di sitemap (baca dari `dist`), di viewport 360×740 dan kedua tema, `document.documentElement.scrollWidth <= clientWidth`; ambil screenshot (`deviceScaleFactor: 1`) beranda, satu produk, satu artikel di 360/768/1280 × terang/gelap ke `test-results/` untuk ditinjau.
- [ ] **Step 2:** Jalankan → perbaiki sampai PASS.
- [ ] **Step 3:** `npx wrangler dev --port 8787 &` lalu `npx lhci autorun` → semua asersi lolos; perbaiki bila tidak (gambar LCP, ukuran font, kontras).
- [ ] **Step 4:** Ukur JS: `find dist/_astro -name '*.js' -exec gzip -c {} \; | wc -c` per halaman tidak lebih dari 15 KB.
- [ ] **Step 5:** `npm audit --omit=dev` → 0 high/critical.
- [ ] **Step 6:** Tulis README.
- [ ] **Step 7: Commit** `chore: add Lighthouse CI, responsive checks and deployment README`

---

### Task 13: CI GitHub Actions

**Files:**
- Create: `.github/workflows/ci.yml`

- [ ] **Step 1:** Workflow pada `push` dan `pull_request`: Node 22, `npm ci`, `npm test`, `npm run test:dist`, `npx playwright install --with-deps chromium` (CI GitHub, bukan container ini), `npm run test:e2e -- --trace off`, `npm audit --omit=dev --audit-level=high`.
- [ ] **Step 2:** Validasi YAML (`npx yaml-lint` atau `node -e "require('yaml').parse(...)"`).
- [ ] **Step 3: Commit** `ci: run unit, dist and e2e tests on push`

---

## Di luar rencana ini (langkah pemilik / terpisah)

- Menghubungkan repo ke Cloudflare Workers Builds dan membuat token Web Analytics (checklist di README).
- Mengganti gambar placeholder dengan foto asli dan menambah ID video YouTube.
- Peninjauan teks ID/EN oleh pemilik.
- Pindah ke domain asli setelah situs selesai.

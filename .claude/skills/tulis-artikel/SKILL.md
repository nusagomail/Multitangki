---
name: tulis-artikel
description: Gunakan saat menulis atau mengubah artikel blog Multitangki. Membuat pasangan ID dan EN dengan frontmatter yang benar, mendaftarkan kata kunci, memasang link internal, dan memeriksa hasilnya.
---

# Menulis artikel blog

## 1. Rencana

- Tentukan satu kata kunci utama per bahasa dan satu `kunci` pasangan (huruf kecil, tanda hubung), misalnya
  `memilih-tangki-air`. Pastikan tidak bertabrakan dengan kata kunci halaman lain di `src/data/kata-kunci.ts`.
- Fakta hanya dari `docs/fakta-bisnis.md` dan pengetahuan teknis umum yang bisa diverifikasi. Jangan menulis harga,
  angka spesifikasi baku, sertifikasi, nama peraturan atau standar tertentu, nama klien, atau testimoni.

## 2. File

Buat `src/content/blog/id/<slug-id>.mdx` dan `src/content/blog/en/<slug-en>.mdx`. Slug = nama file.

```yaml
---
kunci: memilih-tangki-air            # sama persis di ID dan EN
judul: Judul yang memuat kata kunci utama
deskripsi: "50–160 karakter, memuat kata kunci utama."
terbit: 2027-01-15
sampul: ../../../assets/blog/<nama-file>.jpg
sampulAlt: Deskripsi isi gambar
tag:
  - panduan
produkTerkait:
  - water-storage-tank           # kunci produk dari produkKeys
draft: false
---
```

- Paragraf pertama langsung menjawab pertanyaan utama dan memuat kata kunci utama.
- Minimal tiga subjudul `##` (daftar isi muncul otomatis).
- Link internal memakai path lengkap dengan garis miring di akhir: `/produk/tangki-solar/`,
  `/en/products/fuel-tank/`, `/blog/<slug>/`. Link artikel ID ke halaman ID, artikel EN ke halaman EN.
- Video: `import YouTube from '../../../components/YouTube.astro';` lalu
  `<YouTube id="XXXXXXXXXXX" title="..." locale="id" />`.
- Sampul: JPG di `src/assets/blog/`. Satu gambar boleh dipakai kedua bahasa.

## 3. Kata kunci

Tambahkan entri di `kataKunciArtikel` (`src/data/kata-kunci.ts`) dengan kunci yang sama dengan `kunci` artikel:

```ts
'memilih-tangki-air': {
  id: { utama: '...', pendukung: ['...'] },
  en: { utama: '...', pendukung: ['...'] },
},
```

Kata kunci utama wajib ada di `judul`, H1 (otomatis dari `judul`), `deskripsi`, dan paragraf pertama.

## 4. Selesai

Jalankan skill `cek-situs`. Tes `keywords.test.ts` dan `links.test.ts` sering menangkap kesalahan di sini.

---
name: ubah-konten
description: Gunakan saat mengubah teks, judul, FAQ, spesifikasi, atau foto di situs Multitangki (beranda, halaman produk, tentang, kontak, privasi, daftar produk), atau saat menambah/menghapus produk. Memastikan ID dan EN berubah bersamaan, kata kunci tetap terpenuhi, dan tidak ada klaim baru di luar docs/fakta-bisnis.md.
---

# Mengubah konten situs

## 1. Sebelum menulis

1. Baca `docs/fakta-bisnis.md`. Klaim yang tidak tercantum di sana jangan ditulis. Kalau permintaan pemilik membawa
   fakta baru, tambahkan dulu fakta itu ke bagian "Sudah pasti" (dan hapus pertanyaannya dari "Belum dikonfirmasi",
   serta penanda `TODO-KONFIRMASI` yang terkait di frontmatter produk).
2. Cari lokasi teksnya (lihat "Peta kode" di `CLAUDE.md`). Teks halaman ada di objek `copy` di
   `src/views/<Nama>View.astro`. Teks produk ada di frontmatter `src/content/produk/{id,en}/*.md`.
3. Buka kata kunci halaman itu di `src/data/kata-kunci.ts`.

## 2. Saat menulis

- Ubah **hanya** yang diminta. Jangan memoles kalimat di sekitarnya.
- Ubah versi **ID dan EN** dalam langkah yang sama, dengan isi setara (bukan terjemahan kata per kata).
- Tanpa harga, angka spesifikasi baku (kapasitas, ketebalan, tekanan), sertifikasi, atau nama klien.
- Kalau `title`, `h1`/`judul`, `description`/`deskripsiMeta`, atau paragraf pembuka berubah, kata kunci utama harus
  tetap ada di keempatnya. Kalau tidak bisa, ubah kata kuncinya di `kata-kunci.ts` untuk kedua bahasa, dengan
  persetujuan pemilik.
- Meta description: 50–160 karakter. Ikuti batas lain di `src/content.config.ts`.
- Gaya formal B2B: "Anda" dan "kami", tanpa emoji, tanpa tanda seru, tanpa klaim "terbaik/nomor 1".
- Pertahankan istilah pasar dan teknis yang tercantum di `docs/fakta-bisnis.md` (bagian "Gaya bahasa").
  Jangan menggantinya dengan padanan Indonesia.
- YAML: beri tanda kutip pada nilai yang mengandung titik dua.

## 3. Kasus khusus

**Foto produk.** Simpan JPG/WebP (lebar ≥ 1600 px) di `src/assets/produk/<kunci>/` (mis. `fuel-tank/`), lalu
tambahkan ke `gambar` di **kedua** file produk dengan `alt` dalam bahasa file itu. Foto pertama adalah foto utama.
Jangan memakai SVG sebagai foto produk.

**Menambah produk.** Semua langkah ini wajib, dalam satu commit:
1. `src/lib/content-pure.ts`: tambah `kunci` (Inggris, huruf kecil, tanda hubung) ke `produkKeys` dan slug ID-nya
   ke `slugId`.
2. `src/content/produk/en/<kunci>.md` dan `src/content/produk/id/<slug-id>.md`, contoh dari produk yang ada.
3. Foto di `src/assets/produk/<kunci>/`.
4. Kata kunci di `kataKunciProduk` (`src/data/kata-kunci.ts`).
5. Tes yang menyebut daftar produk: peta slug di `tests/dist/pages.test.ts`, jumlah halaman
   (`builds all 27 core pages`, +2 per produk) di tes yang sama, dan jumlah kartu (`toHaveCount(8)`) di
   `tests/e2e/product.spec.ts`.
6. Teks yang menyebut jumlah atau daftar jenis tangki: `grep -rn "delapan\|eight" src`.
7. Tambahkan produk ke daftar di `docs/fakta-bisnis.md`.

**Menghapus produk.** Kebalikan dari langkah di atas, ditambah: hapus `kunci` itu dari `terkait` produk lain dan
`produkTerkait` artikel (`grep -rn "<kunci>" src`).

**Data usaha** (WhatsApp, alamat, jam, kota workshop). Ubah hanya di `src/data/bisnis.ts`.

**Halaman baru.** Tambahkan kunci di `src/i18n/routes.ts`, view baru di `src/views/`, dua pembungkus di
`src/pages/` (ID dan EN), dan kata kunci di `kataKunciHalaman`. Jumlah halaman di tes perlu diperbarui.

## 4. Selesai

Jalankan skill `cek-situs`. Tulis ringkasan perubahan dalam bahasa yang dimengerti pemilik.

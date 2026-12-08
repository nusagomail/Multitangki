import type { Locale } from '../i18n/ui';
import type { ProdukKey } from '../lib/content-pure';

/**
 * Kata kunci utama per halaman (satu per halaman, per bahasa).
 *
 * Aturan: kata kunci utama wajib muncul di <title>, <h1>, meta description,
 * dan paragraf pembuka halaman. Uji `tests/dist/keywords.test.ts` memeriksanya
 * pada hasil build, jadi build gagal diuji bila teks halaman diubah tanpa
 * menyertakan kata kuncinya. Kata kunci pendukung dipakai secara alami di isi.
 */
export interface KataKunci {
  utama: string;
  pendukung: string[];
}

type PerBahasa = Record<Locale, KataKunci>;

export const kataKunciHalaman: Record<'home' | 'products' | 'about' | 'contact' | 'blog', PerBahasa> = {
  home: {
    id: { utama: 'fabrikasi tangki custom', pendukung: ['jasa pembuatan tangki', 'tangki industri', 'workshop Bogor dan Tangerang'] },
    en: { utama: 'custom tank fabrication', pendukung: ['tank manufacturer in Indonesia', 'industrial tanks'] },
  },
  products: {
    id: { utama: 'tangki industri', pendukung: ['jenis tangki', 'tangki custom'] },
    en: { utama: 'industrial tank', pendukung: ['types of tanks', 'custom tanks'] },
  },
  about: {
    id: { utama: 'fabrikator tangki', pendukung: ['Bogor', 'Tangerang', 'tangki custom'] },
    en: { utama: 'tank fabricator', pendukung: ['Indonesia', 'custom tanks'] },
  },
  contact: {
    id: { utama: 'tangki custom', pendukung: ['kontak Multitangki', 'konsultasi tangki'] },
    en: { utama: 'custom tank', pendukung: ['contact Multitangki', 'tank consultation'] },
  },
  blog: {
    id: { utama: 'tangki industri', pendukung: ['panduan tangki industri', 'perawatan tangki', 'memilih tangki'] },
    en: { utama: 'industrial tank guides', pendukung: ['tank maintenance', 'choosing a tank'] },
  },
};

export const kataKunciProduk: Record<ProdukKey, PerBahasa> = {
  'fuel-tank': {
    id: { utama: 'tangki solar', pendukung: ['tangki BBM', 'tangki solar genset', 'tangki solar custom'] },
    en: { utama: 'fuel tank', pendukung: ['diesel fuel tank', 'generator fuel tank'] },
  },
  'air-receiver-tank': {
    id: { utama: 'tangki udara bertekanan', pendukung: ['air receiver tank', 'tangki kompresor'] },
    en: { utama: 'air receiver tank', pendukung: ['compressed air tank', 'compressor tank'] },
  },
  'sand-filter-tank': {
    id: { utama: 'tangki filter pasir', pendukung: ['sand filter tank', 'filter pasir silika'] },
    en: { utama: 'sand filter tank', pendukung: ['pressure sand filter', 'water filtration'] },
  },
  'activated-carbon-filter-tank': {
    id: { utama: 'tangki filter karbon aktif', pendukung: ['carbon filter tank', 'filter karbon'] },
    en: { utama: 'activated carbon filter tank', pendukung: ['carbon filter', 'water filtration'] },
  },
  'hot-water-tank': {
    id: { utama: 'tangki air panas', pendukung: ['hot water tank', 'tangki pemanas air'] },
    en: { utama: 'hot water tank', pendukung: ['hot water storage tank', 'calorifier'] },
  },
  'water-storage-tank': {
    id: { utama: 'tangki penyimpanan air', pendukung: ['tangki air besi', 'tangki air stainless'] },
    en: { utama: 'water storage tank', pendukung: ['steel water tank', 'stainless water tank'] },
  },
  'industrial-storage-tank': {
    id: { utama: 'tangki penyimpanan industri', pendukung: ['storage tank industri', 'tangki timbun'] },
    en: { utama: 'industrial storage tank', pendukung: ['bulk storage tank', 'process storage tank'] },
  },
  'wastewater-treatment-tank': {
    id: { utama: 'tangki pengolahan air limbah', pendukung: ['tangki IPAL', 'tangki limbah'] },
    en: { utama: 'wastewater treatment tank', pendukung: ['effluent treatment tank', 'WWTP tank'] },
  },
};

/** Kunci terjemahan artikel → kata kunci. */
export const kataKunciArtikel: Record<string, PerBahasa> = {
  'memilih-tangki-solar': {
    id: { utama: 'tangki solar', pendukung: ['genset', 'kapasitas tangki solar'] },
    en: { utama: 'fuel tank', pendukung: ['generator', 'fuel tank capacity'] },
  },
  'perbedaan-filter-pasir-karbon-aktif': {
    id: { utama: 'filter pasir dan karbon aktif', pendukung: ['tangki filter', 'pengolahan air'] },
    en: { utama: 'sand filter vs activated carbon filter', pendukung: ['filter tank', 'water treatment'] },
  },
  'perawatan-air-receiver-tank': {
    id: { utama: 'perawatan air receiver tank', pendukung: ['tangki udara bertekanan', 'kompresor'] },
    en: { utama: 'air receiver tank maintenance', pendukung: ['compressed air tank', 'compressor'] },
  },
};

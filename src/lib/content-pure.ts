import { locales, type Locale } from '../i18n/ui';

export const produkKeys = [
  'fuel-tank',
  'air-receiver-tank',
  'sand-filter-tank',
  'activated-carbon-filter-tank',
  'water-softener-tank',
  'mixing-tank',
  'water-storage-tank',
  'industrial-storage-tank',
  'wastewater-treatment-tank',
] as const;
export type ProdukKey = (typeof produkKeys)[number];

export const slugId: Record<ProdukKey, string> = {
  'fuel-tank': 'tangki-solar',
  'air-receiver-tank': 'tangki-udara-bertekanan',
  'sand-filter-tank': 'tangki-filter-pasir',
  'activated-carbon-filter-tank': 'tangki-filter-karbon-aktif',
  'water-softener-tank': 'tangki-pelunak-air',
  'mixing-tank': 'tangki-pencampur',
  'water-storage-tank': 'tangki-penyimpanan-air',
  'industrial-storage-tank': 'tangki-penyimpanan-industri',
  'wastewater-treatment-tank': 'tangki-pengolahan-air-limbah',
};

export const POSTS_PER_PAGE = 9;

export const localeOf = (entryId: string): Locale => {
  const prefix = entryId.split('/')[0];
  const found = locales.find((l) => l === prefix);
  if (!found) throw new Error(`Entry "${entryId}" is not under a locale folder (id/ or en/)`);
  return found;
};

export interface PairInput {
  kunci?: string;
  locale: Locale;
  slug: string;
}

/**
 * Validates translation pairing and slug uniqueness. Returns error messages.
 * `required`: every kunci must exist in all locales.
 * `produk` (defaults to `required`): enforce product slug rules (ID = slugId[kunci], EN = kunci).
 */
export function checkPairs(entries: PairInput[], required: boolean, produk = required): string[] {
  const errors: string[] = [];
  const seenKunci = new Map<string, Set<Locale>>();
  const seenSlug = new Map<string, string>();

  for (const e of entries) {
    const slugKey = `${e.locale}:${e.slug}`;
    if (seenSlug.has(slugKey)) errors.push(`Duplicate slug "${e.slug}" in locale ${e.locale}`);
    seenSlug.set(slugKey, e.kunci ?? '');

    if (e.kunci) {
      const set = seenKunci.get(e.kunci) ?? new Set<Locale>();
      if (set.has(e.locale)) errors.push(`Duplicate kunci "${e.kunci}" in locale ${e.locale}`);
      set.add(e.locale);
      seenKunci.set(e.kunci, set);

      if (produk) {
        const expected = e.locale === 'id' ? slugId[e.kunci as ProdukKey] : e.kunci;
        if (e.slug !== expected) {
          errors.push(`Slug for "${e.kunci}" (${e.locale}) must be "${expected}", got "${e.slug}"`);
        }
      }
    }
  }

  if (required) {
    for (const [kunci, set] of seenKunci) {
      for (const l of locales) {
        if (!set.has(l)) errors.push(`Entry "${kunci}" is missing locale ${l}`);
      }
    }
  }
  return errors;
}

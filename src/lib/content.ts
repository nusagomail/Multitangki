import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/ui';
import { locales } from '../i18n/ui';
import { blogPath, productPath, type Alternates } from '../i18n/routes';
import { checkPairs, localeOf, slugId, type ProdukKey } from './content-pure';

export * from './content-pure';

export type ProdukEntry = CollectionEntry<'produk'>;
export type PostEntry = CollectionEntry<'blog'>;

export const postSlug = (post: PostEntry): string => post.id.split('/').slice(1).join('/');

export async function getProduk(locale: Locale): Promise<ProdukEntry[]> {
  const all = await getCollection('produk', (e) => localeOf(e.id) === locale);
  return all.sort((a, b) => a.data.urutan - b.data.urutan);
}

export async function getProdukByKey(key: ProdukKey, locale: Locale): Promise<ProdukEntry | undefined> {
  return (await getProduk(locale)).find((e) => e.data.kunci === key);
}

export async function getPosts(locale: Locale): Promise<PostEntry[]> {
  const all = await getCollection('blog', (e) => localeOf(e.id) === locale && (import.meta.env.DEV || !e.data.draft));
  return all.sort((a, b) => b.data.terbit.valueOf() - a.data.terbit.valueOf());
}

export const POSTS_PER_PAGE = 9;

/** Number of blog index pages for a locale (at least 1). */
export async function blogPageCount(locale: Locale): Promise<number> {
  return Math.max(1, Math.ceil((await getPosts(locale)).length / POSTS_PER_PAGE));
}

export function produkAlternates(key: ProdukKey): Alternates {
  return { id: productPath(slugId[key], 'id'), en: productPath(key, 'en') };
}

/** Alternate-language URLs for a post: only locales that have a post with the same `kunci`. */
export async function postAlternates(post: PostEntry): Promise<Alternates> {
  const alt: Alternates = { [localeOf(post.id)]: blogPath(postSlug(post), localeOf(post.id)) };
  const kunci = post.data.kunci;
  if (!kunci) return alt;
  for (const l of locales) {
    const match = (await getPosts(l)).find((p) => p.data.kunci === kunci);
    if (match) alt[l] = blogPath(postSlug(match), l);
  }
  return alt;
}

/** Call from getStaticPaths of product/blog pages so the build fails on broken pairing. */
export async function assertContentValid(): Promise<void> {
  const produk = await getCollection('produk');
  const blog = await getCollection('blog');
  const errors = [
    ...checkPairs(
      produk.map((e) => ({ kunci: e.data.kunci, locale: localeOf(e.id), slug: e.data.slug })),
      true,
    ).map((m) => `[produk] ${m}`),
    ...checkPairs(
      blog.map((e) => ({ kunci: e.data.kunci, locale: localeOf(e.id), slug: e.id.split('/').slice(1).join('/') })),
      false,
    ).map((m) => `[blog] ${m}`),
  ];
  if (errors.length) throw new Error(`Content validation failed:\n- ${errors.join('\n- ')}`);
}

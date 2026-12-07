import type { Locale } from './ui';

export type PageKey = 'home' | 'products' | 'about' | 'contact' | 'blog' | 'privacy';
export type Alternates = Partial<Record<Locale, string>>;

const pages: Record<PageKey, Record<Locale, string>> = {
  home: { id: '/', en: '/en/' },
  products: { id: '/produk/', en: '/en/products/' },
  about: { id: '/tentang-kami/', en: '/en/about/' },
  contact: { id: '/kontak/', en: '/en/contact/' },
  blog: { id: '/blog/', en: '/en/blog/' },
  privacy: { id: '/kebijakan-privasi/', en: '/en/privacy-policy/' },
};

export const pagePath = (key: PageKey, locale: Locale): string => pages[key][locale];
export const productPath = (slug: string, locale: Locale): string =>
  `${pagePath('products', locale)}${slug}/`;
export const blogPath = (slug: string, locale: Locale): string =>
  `${pagePath('blog', locale)}${slug}/`;
export const blogIndexPath = (locale: Locale, page = 1): string =>
  page <= 1
    ? pagePath('blog', locale)
    : `${pagePath('blog', locale)}${locale === 'id' ? 'halaman' : 'page'}/${page}/`;

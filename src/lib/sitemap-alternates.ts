// Sitemap hreflang alternates. @astrojs/sitemap's i18n option only pairs identical paths, but our
// ID/EN slugs differ, so we build the pairs from the route map, product slugId and blog `kunci`.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { locales, type Locale } from '../i18n/ui';
import { blogIndexPath, blogPath, pagePath, productPath, type Alternates, type PageKey } from '../i18n/routes';
import { POSTS_PER_PAGE, produkKeys, slugId } from './content-pure';

export interface BlogMeta {
  locale: Locale;
  slug: string;
  kunci?: string;
}

export interface SitemapLink {
  lang: string;
  url: string;
}

const pageKeys: PageKey[] = ['home', 'products', 'about', 'contact', 'blog', 'privacy'];

/** Every set of pages that are translations of each other (only sets with 2+ locales). */
export function alternateGroups(posts: BlogMeta[]): Alternates[] {
  const groups: Alternates[] = [
    ...pageKeys.map((k) => ({ id: pagePath(k, 'id'), en: pagePath(k, 'en') })),
    ...produkKeys.map((k) => ({ id: productPath(slugId[k], 'id'), en: productPath(k, 'en') })),
  ];

  const byKunci = new Map<string, Alternates>();
  for (const p of posts) {
    if (!p.kunci) continue;
    const g = byKunci.get(p.kunci) ?? {};
    g[p.locale] = blogPath(p.slug, p.locale);
    byKunci.set(p.kunci, g);
  }
  groups.push(...byKunci.values());

  const pages = (l: Locale) => Math.max(1, Math.ceil(posts.filter((p) => p.locale === l).length / POSTS_PER_PAGE));
  const shared = Math.min(...locales.map(pages));
  for (let n = 2; n <= shared; n++) {
    groups.push(Object.fromEntries(locales.map((l) => [l, blogIndexPath(l, n)])) as Alternates);
  }
  return groups.filter((g) => Object.keys(g).length > 1);
}

/** xhtml:link entries (id, en, x-default→id) for a sitemap URL, or undefined if it has no counterpart. */
export function sitemapLinks(url: string, site: URL, groups: Alternates[]): SitemapLink[] | undefined {
  const path = new URL(url).pathname;
  const g = groups.find((x) => Object.values(x).includes(path));
  if (!g) return undefined;
  const links: SitemapLink[] = locales.filter((l) => g[l]).map((l) => ({ lang: l, url: new URL(g[l]!, site).href }));
  if (g.id) links.push({ lang: 'x-default', url: new URL(g.id, site).href });
  return links;
}

function walkMdx(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return walkMdx(p);
    return /\.mdx?$/.test(n) ? [p] : [];
  });
}

/** Reads locale/slug/kunci of non-draft posts from `<root>/<locale>/<slug>.mdx` files. */
export function readBlogMeta(roots: string[]): BlogMeta[] {
  const out: BlogMeta[] = [];
  for (const root of roots) {
    for (const file of walkMdx(root)) {
      const rel = file.slice(root.length + 1).split('\\').join('/');
      const [locale, ...rest] = rel.replace(/\.mdx?$/, '').split('/');
      if (!locales.includes(locale as Locale)) continue;
      const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'))?.[1] ?? '';
      if (/^draft:\s*true\s*$/m.test(fm)) continue;
      const kunci = /^kunci:\s*["']?([^"'\r\n]+?)["']?\s*$/m.exec(fm)?.[1];
      out.push({ locale: locale as Locale, slug: rest.join('/'), ...(kunci ? { kunci } : {}) });
    }
  }
  return out;
}

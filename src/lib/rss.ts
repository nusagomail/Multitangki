import rss from '@astrojs/rss';
import type { Locale } from '../i18n/ui';
import { blogPath } from '../i18n/routes';
import { getPosts, postSlug } from './content';
import { getSiteUrl } from './site';

const feed = {
  id: { title: 'Blog Multitangki', description: 'Artikel seputar tangki custom dari Multitangki.' },
  en: { title: 'Multitangki Blog', description: 'Articles about custom tanks from Multitangki.' },
};

/** RSS feed of published posts for a locale, with absolute links. */
export async function buildRss(locale: Locale): Promise<Response> {
  const site = getSiteUrl();
  const posts = await getPosts(locale);
  return rss({
    title: feed[locale].title,
    description: feed[locale].description,
    site: site.href,
    trailingSlash: true,
    customData: `<language>${locale}</language>`,
    items: posts.map((p) => ({
      title: p.data.judul,
      description: p.data.deskripsi,
      pubDate: p.data.terbit,
      link: new URL(blogPath(postSlug(p), locale), site).href,
    })),
  });
}

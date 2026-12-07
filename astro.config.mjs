import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { getSiteUrl } from './src/lib/site.ts';
import { multitangkiHeaders } from './integrations/headers.ts';

export default defineConfig({
  output: 'static',
  site: getSiteUrl().href,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    mdx(),
    sitemap({
      i18n: { defaultLocale: 'id', locales: { id: 'id-ID', en: 'en-US' } },
      filter: (page) => !/\/404\/?$/.test(page),
    }),
    multitangkiHeaders(),
  ],
  vite: { plugins: [tailwindcss()] },
});

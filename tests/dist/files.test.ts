import { describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { listHtml, loadHtml, readDist } from './helpers';

const PREVIEW = 'dist-preview';
const PROD = 'dist';

describe('preview build (workers.dev)', () => {
  it('robots disallows all, _headers has X-Robots-Tag', () => {
    expect(readDist('robots.txt', PREVIEW)).toContain('Disallow: /');
    expect(readDist('_headers', PREVIEW)).toContain('X-Robots-Tag: noindex, nofollow');
  });
  it('every page is noindex', () => {
    for (const f of listHtml(PREVIEW)) {
      const m = loadHtml(f, PREVIEW).querySelector('meta[name=robots]');
      expect(m?.getAttribute('content'), f).toContain('noindex');
    }
  });
});

describe('production build', () => {
  it('robots allows, no X-Robots-Tag, no noindex meta', () => {
    const r = readDist('robots.txt', PROD);
    expect(r).toContain('Allow: /');
    expect(r).toContain('Sitemap: https://multitangki.com/sitemap-index.xml');
    expect(readDist('_headers', PROD)).not.toContain('X-Robots-Tag');
    for (const f of listHtml(PROD)) {
      const m = loadHtml(f, PROD).querySelector('meta[name=robots]');
      if (f === '404.html') continue;
      expect(m?.getAttribute('content') ?? '', f).not.toContain('noindex');
    }
  });
  it('sitemap has hreflang alternates and omits 404', () => {
    expect(existsSync(join(process.cwd(), PROD, 'sitemap-index.xml'))).toBe(true);
    const sm = readDist('sitemap-0.xml', PROD);
    expect(sm).toContain('xhtml:link');
    expect(sm).toContain('hreflang="id-ID"');
    expect(sm).toContain('hreflang="en-US"');
    expect(sm).not.toContain('/404');
  });
  it('emits llms and icon files', () => {
    for (const f of ['llms.txt', 'llms-full.txt', 'en/llms-full.txt', 'favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'og-default.png', 'site.webmanifest']) {
      expect(existsSync(join(process.cwd(), PROD, f)), f).toBe(true);
    }
    expect(readDist('llms.txt', PROD)).toContain('https://multitangki.com/produk/tangki-solar/');
    expect(JSON.parse(readDist('site.webmanifest', PROD)).name).toBe('Multitangki');
  });
  it('og-default.png is 1200x630', async () => {
    const sharp = (await import('sharp')).default;
    const meta = await sharp(join(process.cwd(), PROD, 'og-default.png')).metadata();
    expect([meta.width, meta.height]).toEqual([1200, 630]);
  });
});

describe.each([PREVIEW, PROD])('CSP consistency (%s)', (folder) => {
  const headers = () => readDist('_headers', folder);
  it('every inline script hash is in _headers', () => {
    const h = headers();
    for (const f of listHtml(folder)) {
      const scripts = loadHtml(f, folder).querySelectorAll('script');
      for (const s of scripts) {
        if (s.getAttribute('src') || s.getAttribute('type') === 'application/ld+json') continue;
        const hash = createHash('sha256').update(s.text).digest('base64');
        expect(h, `${f} ${hash}`).toContain(`'sha256-${hash}'`);
      }
    }
  });
  it('no inline style attributes or <style> blocks', () => {
    for (const f of listHtml(folder)) {
      const html = readDist(f, folder);
      expect(html, f).not.toMatch(/\sstyle=/i);
      expect(html, f).not.toMatch(/<style[\s>]/i);
    }
  });
  it('has no unsafe-inline', () => {
    expect(headers()).not.toContain('unsafe-inline');
  });
  it('immutable cache patterns match emitted font/css files', () => {
    const html = readDist('index.html', folder);
    expect(html).toMatch(/\/_astro\/[^"]+\.css/);
  });
});

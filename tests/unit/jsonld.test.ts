import { describe, it, expect } from 'vitest';
import {
  orgJsonLd, websiteJsonLd, breadcrumbJsonLd, faqJsonLd, productJsonLd, blogPostingJsonLd,
} from '../../src/lib/jsonld';

const site = new URL('https://x.com');
const rt = (x: unknown) => JSON.parse(JSON.stringify(x));

describe('jsonld', () => {
  it('org', () => {
    const o: any = orgJsonLd(site, 'id');
    expect(o['@type']).toEqual(['Organization', 'LocalBusiness']);
    expect(o['@id']).toBe('https://x.com/#organization');
    expect(o.telephone).toBe('+6285186800193');
    expect(o.openingHours).toBe('Mo-Sa 08:00-17:00');
    expect(o.logo).toBe('https://x.com/icon-512.png');
    expect(o.address.addressLocality).toBe('Gunung Sindur');
    expect(o).not.toHaveProperty('geo');
    expect(o).not.toHaveProperty('sameAs');
    expect(rt(o)).toEqual(o);
    expect((orgJsonLd(site, 'en') as any).description).toContain('custom tank fabricator');
  });
  it('website', () => {
    const w: any = websiteJsonLd(site, 'en');
    expect(w.inLanguage).toBe('en');
    expect(w.url).toBe('https://x.com/en/');
    expect(rt(w)).toEqual(w);
  });
  it('breadcrumb', () => {
    const b: any = breadcrumbJsonLd(site, [{ name: 'A', path: '/' }, { name: 'B', path: '/produk/' }]);
    expect(b.itemListElement.map((i: any) => i.position)).toEqual([1, 2]);
    expect(b.itemListElement[1].item).toBe('https://x.com/produk/');
    expect(rt(b)).toEqual(b);
  });
  it('faq', () => {
    const f: any = faqJsonLd([{ tanya: 'q', jawab: 'a' }]);
    expect(f.mainEntity[0].acceptedAnswer.text).toBe('a');
    expect(rt(f)).toEqual(f);
  });
  it('product', () => {
    const p: any = productJsonLd(site, { nama: 'N', ringkasan: 'R', path: '/produk/n/', gambar: ['/a.png'], locale: 'id' });
    expect(p).not.toHaveProperty('offers');
    expect(p.brand['@id']).toBe('https://x.com/#organization');
    expect(p.url).toBe('https://x.com/produk/n/');
    expect(p.image[0]).toBe('https://x.com/a.png');
    expect(rt(p)).toEqual(p);
  });
  it('product and blog images fall back to og-default.png for SVG', () => {
    const p: any = productJsonLd(site, { nama: 'N', ringkasan: 'R', path: '/produk/n/', gambar: ['/_astro/p.abc.svg', '/a.png'], locale: 'id' });
    expect(p.image).toEqual(['https://x.com/og-default.png', 'https://x.com/a.png']);
    const b: any = blogPostingJsonLd(site, { judul: 'J', deskripsi: 'D', path: '/blog/j/', terbit: new Date(), gambar: '/_astro/c.def.svg', locale: 'id' });
    expect(b.image).toBe('https://x.com/og-default.png');
  });
  it('org description derives workshop cities from bisnis', () => {
    expect((orgJsonLd(site, 'id') as any).description).toContain('Bogor dan Tangerang');
  });
  it('blog', () => {
    const d = new Date('2026-01-02T00:00:00Z');
    const b: any = blogPostingJsonLd(site, { judul: 'J', deskripsi: 'D', path: '/blog/j/', terbit: d, gambar: '/i.png', locale: 'id' });
    expect(b.author.name).toBe('Tim Multitangki');
    expect(b.datePublished).toBe(d.toISOString());
    expect(b.dateModified).toBe(d.toISOString());
    expect(b.inLanguage).toBe('id');
    expect(b.publisher['@id']).toBe('https://x.com/#organization');
    expect(rt(b)).toEqual(b);
  });
});

import { describe, it, expect } from 'vitest';
import { buildLlmsTxt, buildLlmsFull, type LlmsProduct } from '../../src/lib/llms';
import { produkKeys, slugId } from '../../src/lib/content-pure';

const site = new URL('https://multitangki.com');
const mk = (locale: 'id' | 'en'): LlmsProduct[] =>
  produkKeys.map((k) => ({
    nama: `Nama ${k}`,
    ringkasan: `Ringkasan ${k}`,
    path: locale === 'id' ? `/produk/${slugId[k]}/` : `/en/products/${k}/`,
    aplikasi: ['A1', 'A2'],
    bisaDisesuaikan: ['B1'],
    faq: [{ tanya: 'Q?', jawab: 'J.' }],
    body: `Isi badan ${k}.`,
  }));

describe('buildLlmsTxt', () => {
  const txt = buildLlmsTxt(site, { id: mk('id'), en: mk('en') });
  it('has heading and sections', () => {
    expect(txt.startsWith('# Multitangki')).toBe(true);
    expect(txt).toContain('## Produk');
    expect(txt).toContain('## Products');
  });
  it('links 9 ID and 9 EN products with absolute urls', () => {
    expect(txt.match(/\]\(https:\/\/multitangki\.com\/produk\//g)).toHaveLength(9);
    expect(txt.match(/\]\(https:\/\/multitangki\.com\/en\/products\//g)).toHaveLength(9);
  });
  it('contains contact info', () => {
    for (const s of ['+62 851-8680-0193', 'Bogor', 'Tangerang']) expect(txt).toContain(s);
  });
});

describe('buildLlmsFull', () => {
  it('renders each product with faq', () => {
    const out = buildLlmsFull(site, 'id', mk('id'));
    expect(out).toContain('# Multitangki');
    expect(out.match(/^## /gm)).toHaveLength(9);
    expect(out).toContain('Q?');
    expect(out).toContain('Isi badan fuel-tank.');
    expect(out).toContain('https://multitangki.com/produk/tangki-solar/');
  });
});

import { describe, it, expect } from 'vitest';
import { checkPairs, localeOf, produkKeys, slugId } from '../../src/lib/content-pure';

describe('localeOf', () => {
  it('derives locale from entry id prefix', () => {
    expect(localeOf('id/tangki-solar')).toBe('id');
    expect(localeOf('en/fuel-tank')).toBe('en');
  });
  it('throws on unknown prefix', () => {
    expect(() => localeOf('fr/x')).toThrow();
  });
});

describe('slugId', () => {
  it('has a slug for every key', () => {
    for (const k of produkKeys) expect(slugId[k]).toBeTruthy();
  });
});

describe('checkPairs', () => {
  it('accepts a complete pair', () => {
    expect(
      checkPairs(
        [
          { kunci: 'fuel-tank', locale: 'id', slug: 'tangki-solar' },
          { kunci: 'fuel-tank', locale: 'en', slug: 'fuel-tank' },
        ],
        true,
      ),
    ).toEqual([]);
  });
  it('reports missing translation when required', () => {
    expect(checkPairs([{ kunci: 'fuel-tank', locale: 'id', slug: 'tangki-solar' }], true)[0]).toMatch(/fuel-tank.*en/);
  });
  it('allows single-language when not required', () => {
    expect(checkPairs([{ kunci: 'x', locale: 'id', slug: 'a' }], false)).toEqual([]);
  });
  it('reports duplicate slug in one locale', () => {
    expect(
      checkPairs([{ kunci: 'a', locale: 'id', slug: 's' }, { kunci: 'b', locale: 'id', slug: 's' }], false)[0],
    ).toMatch(/slug.*s/);
  });
  it('reports duplicate kunci in one locale', () => {
    expect(
      checkPairs([{ kunci: 'a', locale: 'id', slug: 's1' }, { kunci: 'a', locale: 'id', slug: 's2' }], false)[0],
    ).toMatch(/kunci.*a/);
  });
  it('enforces product slug rules', () => {
    const errs = checkPairs(
      [
        { kunci: 'fuel-tank', locale: 'id', slug: 'salah' },
        { kunci: 'fuel-tank', locale: 'en', slug: 'salah-en' },
      ],
      true,
      true,
    );
    expect(errs.length).toBe(2);
  });
});

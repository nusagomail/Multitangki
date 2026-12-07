import { describe, it, expect } from 'vitest';
import { getSiteUrl, isIndexable } from '../../src/lib/site';

describe('site', () => {
  it('getSiteUrl default and env', () => {
    expect(getSiteUrl({}).href).toBe('http://localhost:4321/');
    expect(getSiteUrl({ SITE_URL: 'https://multitangki.com' }).href).toBe('https://multitangki.com/');
    expect(() => getSiteUrl({ SITE_URL: 'bukan-url' })).toThrow();
  });
  it('isIndexable', () => {
    expect(isIndexable(new URL('https://multitangki.abc.workers.dev'))).toBe(false);
    expect(isIndexable(new URL('http://localhost:4321'))).toBe(false);
    expect(isIndexable(new URL('http://127.0.0.1:4321'))).toBe(false);
    expect(isIndexable(new URL('https://multitangki.com'))).toBe(true);
  });
});

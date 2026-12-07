import { describe, it, expect } from 'vitest';
import { buildHeaders, hashInlineScripts } from '../../integrations/headers';

describe('buildHeaders', () => {
  const base = { indexable: true, scriptHashes: ["'sha256-AAA='", "'sha256-BBB='"], analytics: false };
  it('lists hashes in script-src and never allows unsafe-inline', () => {
    const h = buildHeaders(base);
    expect(h).toMatch(/script-src 'self' 'sha256-AAA=' 'sha256-BBB=';/);
    expect(h).not.toContain('unsafe-inline');
    expect(h).toContain("style-src 'self';");
    expect(h).toContain("frame-src https://www.youtube-nocookie.com;");
    expect(h).toContain('Strict-Transport-Security: max-age=31536000; includeSubDomains');
    expect(h).toContain('Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  });
  it('adds X-Robots-Tag only when not indexable', () => {
    expect(buildHeaders(base)).not.toContain('X-Robots-Tag');
    expect(buildHeaders({ ...base, indexable: false })).toContain('X-Robots-Tag: noindex, nofollow');
  });
  it('adds two analytics hosts when enabled', () => {
    const h = buildHeaders({ ...base, analytics: true });
    expect(h).toContain('https://static.cloudflareinsights.com');
    expect(h).toContain("connect-src 'self' https://cloudflareinsights.com;");
    const off = buildHeaders(base);
    expect(off).not.toContain('cloudflareinsights');
  });
  it('detaches cache-control for immutable assets', () => {
    const h = buildHeaders(base);
    expect(h).toMatch(/\/_astro\/\*\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable/);
    expect(h).toMatch(/\/fonts\/\*\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable/);
    expect(h).toContain('Cache-Control: public, max-age=0, must-revalidate');
  });
});

describe('hashInlineScripts', () => {
  it('hashes inline non-ld+json scripts, dedupes, ignores src scripts', () => {
    const html = `<script>a()</script><script src="/x.js"></script><script type="application/ld+json">{}</script><script>a()</script><script type="module">b()</script>`;
    const hs = hashInlineScripts(html);
    expect(hs).toHaveLength(2);
    expect(hs[0]).toMatch(/^'sha256-[A-Za-z0-9+/]+=*'$/);
  });
});

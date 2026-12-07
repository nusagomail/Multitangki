export function getSiteUrl(
  env: Record<string, string | undefined> = process.env,
): URL {
  const raw = env.SITE_URL?.trim() || 'http://localhost:4321';
  return new URL(raw);
}

export function isIndexable(site: URL): boolean {
  const h = site.hostname;
  return !(h === 'localhost' || h === '127.0.0.1' || h.endsWith('workers.dev'));
}

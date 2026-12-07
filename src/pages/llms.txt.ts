import { buildLlmsTxt } from '../lib/llms';
import { loadLlmsProducts } from '../lib/llms-data';
import { getSiteUrl } from '../lib/site';

export const GET = async () =>
  new Response(
    buildLlmsTxt(getSiteUrl(), { id: await loadLlmsProducts('id'), en: await loadLlmsProducts('en') }),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );

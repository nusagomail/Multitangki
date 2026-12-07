import type { Locale } from '../i18n/ui';
import { productPath } from '../i18n/routes';
import { getProduk } from './content';
import type { LlmsProduct } from './llms';

/** Collection entries -> llms product shape. */
export async function loadLlmsProducts(locale: Locale): Promise<LlmsProduct[]> {
  const entries = await getProduk(locale);
  return entries.map((e) => ({
    nama: e.data.nama,
    ringkasan: e.data.ringkasan,
    path: productPath(e.data.slug, locale),
    aplikasi: e.data.aplikasi,
    bisaDisesuaikan: e.data.bisaDisesuaikan,
    body: e.body,
    faq: e.data.faq.map((f) => ({ tanya: f.tanya, jawab: f.jawab })),
  }));
}

import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';

export interface LlmsProduct {
  nama: string;
  ringkasan: string;
  /** Site-relative path with trailing slash. */
  path: string;
  aplikasi: string[];
  bisaDisesuaikan: string[];
  faq: { tanya: string; jawab: string }[];
  /** Markdown body text of the product page. */
  body?: string;
}

const abs = (site: URL, path: string) => new URL(path, site).href;

export function buildLlmsTxt(site: URL, data: Record<Locale, LlmsProduct[]>): string {
  const list = (items: LlmsProduct[]) =>
    items.map((p) => `- [${p.nama}](${abs(site, p.path)}): ${p.ringkasan}`).join('\n');
  return `# ${bisnis.nama}

> ${bisnis.nama} adalah pembuat tangki industri custom (dibuat sesuai pesanan) di Indonesia, dengan workshop di ${bisnis.workshop.join(' dan ')}. ${bisnis.nama} makes custom-built industrial tanks, delivered across Indonesia.

## Produk

${list(data.id)}

## Products

${list(data.en)}

## Kontak / Contact

- WhatsApp: [${bisnis.teleponTampil}](https://wa.me/${bisnis.waNumber})
- Jam kerja / Hours: ${bisnis.jam.id} / ${bisnis.jam.en}
- Alamat / Address: ${bisnis.alamatSatuBaris}
- Workshop: ${bisnis.workshop.join(', ')}
- Area layanan / Service area: seluruh Indonesia / all of Indonesia
- Website: ${abs(site, '/')}
- English: ${abs(site, '/en/')}
- Teks lengkap / Full text: ${abs(site, '/llms-full.txt')} , ${abs(site, '/en/llms-full.txt')}
`;
}

const labels: Record<Locale, { uses: string; custom: string; faq: string; intro: string }> = {
  id: {
    uses: 'Kegunaan',
    custom: 'Yang bisa disesuaikan',
    faq: 'Pertanyaan umum',
    intro: `Tangki industri custom, dibuat sesuai pesanan. Workshop di ${bisnis.workshop.join(' dan ')}, pengiriman ke seluruh Indonesia.`,
  },
  en: {
    uses: 'Uses',
    custom: 'What can be customized',
    faq: 'FAQ',
    intro: `Custom industrial tanks, made to order. Workshops in ${bisnis.workshop.join(' and ')}, delivery across Indonesia.`,
  },
};

export function buildLlmsFull(site: URL, locale: Locale, produk: LlmsProduct[]): string {
  const l = labels[locale];
  const sections = produk.map((p) => {
    const faq = p.faq.map((f) => `**${f.tanya}**\n${f.jawab}`).join('\n\n');
    const body = p.body?.trim() ? `\n${p.body.trim()}\n` : '';
    return `## ${p.nama}

${abs(site, p.path)}

${p.ringkasan}
${body}
### ${l.uses}

${p.aplikasi.map((a) => `- ${a}`).join('\n')}

### ${l.custom}

${p.bisaDisesuaikan.map((a) => `- ${a}`).join('\n')}

### ${l.faq}

${faq}`;
  });
  return `# ${bisnis.nama}\n\n> ${l.intro}\n\nWhatsApp: ${bisnis.teleponTampil}\n\n${sections.join('\n\n')}\n`;
}

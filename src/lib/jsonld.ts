import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';

const abs = (site: URL, p: string): string => new URL(p, site).href;
const orgId = (site: URL): string => abs(site, '/#organization');

const orgDesc: Record<Locale, string> = {
  id: 'Multitangki adalah fabrikator tangki custom dengan workshop di Bogor dan Tangerang, melayani seluruh Indonesia.',
  en: 'Multitangki is a custom tank fabricator with workshops in Bogor and Tangerang, serving all of Indonesia.',
};

export function orgJsonLd(site: URL, locale: Locale): object {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': orgId(site),
    name: bisnis.nama,
    url: abs(site, '/'),
    logo: abs(site, '/icon-512.png'),
    telephone: '+' + bisnis.waNumber,
    address: {
      '@type': 'PostalAddress',
      streetAddress: bisnis.alamat.jalan,
      addressLocality: bisnis.alamat.kecamatan,
      addressRegion: bisnis.alamat.provinsi,
      addressCountry: bisnis.alamat.negara,
    },
    openingHours: bisnis.jam.schema,
    areaServed: { '@type': 'Country', name: bisnis.areaServed },
    description: orgDesc[locale],
    ...(bisnis.sameAs.length > 0 ? { sameAs: [...bisnis.sameAs] } : {}),
  };
}

export function websiteJsonLd(site: URL, locale: Locale): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: bisnis.nama,
    url: abs(site, locale === 'id' ? '/' : '/en/'),
    inLanguage: locale,
    publisher: { '@id': orgId(site) },
  };
}

export function breadcrumbJsonLd(site: URL, items: { name: string; path: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(site, it.path),
    })),
  };
}

export function faqJsonLd(items: { tanya: string; jawab: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.tanya,
      acceptedAnswer: { '@type': 'Answer', text: it.jawab },
    })),
  };
}

export function productJsonLd(
  site: URL,
  p: { nama: string; ringkasan: string; path: string; gambar: string[]; locale: Locale },
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.nama,
    description: p.ringkasan,
    url: abs(site, p.path),
    image: p.gambar.map((g) => abs(site, g)),
    inLanguage: p.locale,
    brand: { '@id': orgId(site) },
    manufacturer: { '@id': orgId(site) },
  };
}

export function blogPostingJsonLd(
  site: URL,
  p: {
    judul: string; deskripsi: string; path: string; terbit: Date;
    diperbarui?: Date; gambar: string; locale: Locale;
  },
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.judul,
    description: p.deskripsi,
    url: abs(site, p.path),
    mainEntityOfPage: abs(site, p.path),
    image: abs(site, p.gambar),
    datePublished: p.terbit.toISOString(),
    dateModified: (p.diperbarui ?? p.terbit).toISOString(),
    inLanguage: p.locale,
    author: { '@type': 'Organization', name: 'Tim Multitangki' },
    publisher: { '@id': orgId(site) },
  };
}

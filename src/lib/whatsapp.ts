import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';

export function waLink(locale: Locale, productName?: string): string {
  const text =
    locale === 'id'
      ? productName
        ? `Halo Multitangki, saya tertarik dengan *${productName}*. Mohon info lebih lanjut.`
        : 'Halo Multitangki, saya ingin bertanya tentang tangki.'
      : productName
        ? `Hello Multitangki, I'm interested in *${productName}*. Please send more information.`
        : 'Hello Multitangki, I would like to ask about tanks.';
  return `https://wa.me/${bisnis.waNumber}?text=${encodeURIComponent(text)}`;
}

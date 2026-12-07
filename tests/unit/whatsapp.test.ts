import { describe, it, expect } from 'vitest';
import { waLink } from '../../src/lib/whatsapp';

const text = (u: string) => new URL(u).searchParams.get('text');

describe('waLink', () => {
  it('uses the business number', () => {
    expect(waLink('id').startsWith('https://wa.me/6285186800193?text=')).toBe(true);
  });
  it('id messages', () => {
    expect(text(waLink('id'))).toBe('Halo Multitangki, saya ingin bertanya tentang tangki.');
    expect(text(waLink('id', 'Tangki Solar (Fuel Tank)'))).toBe(
      'Halo Multitangki, saya tertarik dengan *Tangki Solar (Fuel Tank)*. Mohon info lebih lanjut.',
    );
  });
  it('en messages', () => {
    expect(text(waLink('en'))).toBe('Hello Multitangki, I would like to ask about tanks.');
    expect(text(waLink('en', 'Fuel Tank'))).toBe(
      "Hello Multitangki, I'm interested in *Fuel Tank*. Please send more information.",
    );
  });
});

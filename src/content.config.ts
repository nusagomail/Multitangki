import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { produkKeys } from './lib/content-pure';

// Keep entry ids as `<locale>/<file>` (e.g. `id/tangki-solar`). The glob loader's default
// generateId would use the frontmatter `slug` field as the id, so we override it.
const generateId = ({ entry }: { entry: string }) =>
  entry.replace(/^(src\/content\/blog|tests\/fixtures\/blog)\//, '').replace(/\.(md|mdx)$/, '');

const produk = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/produk', generateId }),
  schema: ({ image }) =>
    z.object({
      kunci: z.enum(produkKeys),
      slug: z.string(),
      nama: z.string(),
      namaAlternatif: z.string(),
      urutan: z.number().int(),
      judulSeo: z.string().max(70),
      h1: z.string(),
      ringkasan: z.string().max(320),
      deskripsiMeta: z.string().min(50).max(160),
      gambar: z.array(z.object({ src: image(), alt: z.string().min(5) })).min(1),
      aplikasi: z.array(z.string()).min(3),
      bisaDisesuaikan: z.array(z.string()).min(3),
      infoKonsultasi: z.array(z.string()).min(3),
      faq: z.array(z.object({ tanya: z.string(), jawab: z.string() })).min(2).max(6),
      cta: z.string(),
      youtube: z.string().regex(/^[A-Za-z0-9_-]{11}$/).optional(),
      terkait: z.array(z.enum(produkKeys)).max(3).default([]),
    }),
});

const blog = defineCollection({
  // Test fixtures (e.g. a single-language post) are only loaded when INCLUDE_FIXTURES=1.
  loader: glob({
    pattern:
      process.env.INCLUDE_FIXTURES === '1'
        ? ['src/content/blog/**/*.mdx', 'tests/fixtures/blog/**/*.mdx']
        : ['src/content/blog/**/*.mdx'],
    base: '.',
    generateId,
  }),
  schema: ({ image }) =>
    z.object({
      kunci: z.string().optional(),
      judul: z.string(),
      judulSeo: z.string().max(75).optional(),
      deskripsi: z.string().min(50).max(160),
      terbit: z.coerce.date(),
      diperbarui: z.coerce.date().optional(),
      sampul: image(),
      sampulAlt: z.string(),
      tag: z.array(z.string()).default([]),
      produkTerkait: z.array(z.enum(produkKeys)).default([]),
      draft: z.boolean().default(false),
      cta: z.string().optional(),
    }),
});

export const collections = { produk, blog };

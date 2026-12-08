import { bisnis } from '../data/bisnis';

export const id = {
  meta: { skipToContent: 'Lewati ke konten utama' },
  nav: {
    home: 'Beranda',
    products: 'Produk',
    about: 'Tentang Kami',
    contact: 'Kontak',
    blog: 'Blog',
    privacy: 'Kebijakan Privasi',
    main: 'Navigasi utama',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    breadcrumb: 'Jejak halaman',
  },
  buttons: {
    whatsapp: 'Konsultasi via WhatsApp',
    viewProducts: 'Lihat Produk',
    readMore: 'Baca Selengkapnya',
    call: 'Telepon',
  },
  content: {
    playVideo: 'Putar video',
    videoTitle: 'Video',
    toc: 'Daftar Isi',
    pagination: 'Navigasi halaman',
    prev: 'Sebelumnya',
    next: 'Berikutnya',
    page: 'Halaman',
    ctaTitle: 'Siap membahas tangki untuk proyek Anda?',
    ctaText: 'Sampaikan kebutuhan Anda melalui WhatsApp. Tim kami siap membantu menentukan rancangan yang tepat.',
    ctaTextProduct: 'Sampaikan kebutuhan {product} Anda melalui WhatsApp. Tim kami siap membantu.',
  },
  theme: {
    light: 'Mode terang',
    dark: 'Mode gelap',
    toggle: 'Ganti tema',
  },
  language: {
    label: 'Bahasa',
    id: 'Bahasa Indonesia',
    en: 'English',
  },
  product: {
    uses: 'Kegunaan',
    customizable: 'Spesifikasi yang Dapat Disesuaikan',
    prepare: 'Informasi untuk Konsultasi',
    orderFlow: 'Alur Pemesanan',
    faq: 'Pertanyaan Umum',
    relatedProducts: 'Produk Terkait',
    relatedArticles: 'Artikel Terkait',
  },
  footer: {
    tagline: `Fabrikator tangki custom dengan workshop di ${bisnis.workshop.join(' dan ')}, melayani seluruh Indonesia.`,
    pages: 'Halaman',
    hours: 'Jam Operasional',
    serviceArea: 'Area Layanan',
    serviceAreaValue: 'Seluruh Indonesia',
    workshop: 'Workshop',
    workshopValue: bisnis.workshop.join(' & '),
    address: 'Alamat',
    contact: 'Kontak',
    rights: 'Hak cipta dilindungi.',
  },
  notFound: {
    title: 'Halaman Tidak Ditemukan',
    text: 'Maaf, halaman yang Anda cari tidak ada atau sudah dipindahkan.',
    backHome: 'Kembali ke Beranda',
  },
} as const;

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };
export type Dict = Widen<typeof id>;

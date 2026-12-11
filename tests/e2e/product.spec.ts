import { test, expect } from '@playwright/test';

const WA = 'a[href^="https://wa.me/6285186800193"]';

test('product page asks about the product on WhatsApp', async ({ page }) => {
  await page.goto('/produk/tangki-solar/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tangki Solar (Fuel Tank) Custom');

  const ask = page.locator(`main ${WA}`, { hasText: 'Tangki Solar' }).first();
  await expect(ask).toBeVisible();
  await expect(ask).toHaveAttribute('target', '_blank');
  await expect(ask).toHaveAttribute('rel', 'noopener noreferrer');
  const href = decodeURIComponent((await ask.getAttribute('href')) ?? '');
  expect(href).toContain('*Tangki Solar (Fuel Tank)*');

  // Hero image is the LCP candidate: eager + high priority.
  const hero = page.locator('main figure img').first();
  await expect(hero).toHaveAttribute('loading', 'eager');
  await expect(hero).toHaveAttribute('fetchpriority', 'high');
});

test('english product page uses the english name in WhatsApp text', async ({ page }) => {
  await page.goto('/en/products/fuel-tank/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Custom Fuel Tank');
  const ask = page.locator(`main ${WA}`, { hasText: 'Fuel Tank' }).first();
  const href = decodeURIComponent((await ask.getAttribute('href')) ?? '');
  expect(href).toContain("I'm interested in *Fuel Tank*");
});

test('breadcrumb and related products navigate', async ({ page }) => {
  await page.goto('/produk/tangki-solar/');
  const crumb = page.getByRole('navigation', { name: 'Jejak halaman' });
  await expect(crumb.locator('[aria-current="page"]')).toHaveText('Tangki Solar');
  await crumb.getByRole('link', { name: 'Produk' }).click();
  await expect(page).toHaveURL(/\/produk\/$/);

  await page.goto('/produk/tangki-solar/');
  await page.getByRole('link', { name: 'Tangki Penyimpanan Industri', exact: true }).click();
  await expect(page).toHaveURL(/\/produk\/tangki-penyimpanan-industri\/$/);
});

test('language switcher keeps the same product', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/produk/tangki-filter-pasir/');
  await page.locator('header nav[aria-label="Bahasa"] a[hreflang="en"]:visible').click();
  await expect(page).toHaveURL(/\/en\/products\/sand-filter-tank\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('home lists all eight products and cards are fully clickable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fabrikasi Tangki Custom untuk Kebutuhan Industri');
  const cards = page.locator('main article').filter({ has: page.locator('a[href^="/produk/"]') });
  await expect(cards).toHaveCount(8);

  // Clicking the card's image area (not the title) still opens the product.
  const card = cards.filter({ hasText: 'Tangki Air Panas' });
  await card.scrollIntoViewIfNeeded();
  const box = (await card.locator('img').boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page).toHaveURL(/\/produk\/tangki-air-panas\/$/);
});

test('home lists the latest articles', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Custom Tank Fabrication for Industrial Applications');
  await expect(page.getByRole('heading', { name: 'Industrial Tank Guides' })).toHaveCount(1);
  await expect(
    page.getByRole('link', { name: 'How to Choose a Fuel Tank for Generators and Industry' }),
  ).toHaveAttribute('href', '/en/blog/choose-fuel-tank-generators-industry/');
  await expect(page.locator('.yt')).toHaveCount(0);
});

test('faq items expand', async ({ page }) => {
  await page.goto('/produk/tangki-solar/');
  const item = page.locator('main details').first();
  await expect(item).not.toHaveAttribute('open', '');
  await item.locator('summary').click();
  await expect(item).toHaveAttribute('open', '');
  await expect(item.locator('p')).toBeVisible();
});

test('contact page offers WhatsApp and phone without a map', async ({ page }) => {
  await page.goto('/kontak/');
  await expect(page.locator(`main ${WA}`)).toBeVisible();
  await expect(page.locator('main a[href="tel:+6285186800193"]')).toBeVisible();
  await expect(page.locator('main address')).toContainText('Kunciran Indah');
  await expect(page.locator('iframe')).toHaveCount(0);
});

test('unknown url shows the bilingual 404 page', async ({ page }) => {
  const res = await page.goto('/tidak-ada-halaman-ini/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Halaman Tidak Ditemukan');
  await expect(page.getByRole('link', { name: 'Kembali ke Beranda' })).toHaveAttribute('href', '/');
  await expect(page.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/en/');
});

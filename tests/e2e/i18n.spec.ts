import { test, expect } from '@playwright/test';

test('language switcher keeps the page', async ({ page }) => {
  await page.goto('/produk/tangki-solar/');
  await page.locator('nav[aria-label] a[hreflang="en"]:visible').first().click();
  await expect(page).toHaveURL(/\/en\/products\/fuel-tank\/$/);

  await page.goto('/en/about/');
  await page.locator('nav[aria-label] a[hreflang="id"]:visible').first().click();
  await expect(page).toHaveURL(/\/tentang-kami\/$/);
});

test('language switcher falls back to blog index', async ({ page }) => {
  await page.goto('/blog/satu-bahasa/');
  await page.locator('nav[aria-label] a[hreflang="en"]:visible').first().click();
  await expect(page).toHaveURL(/\/en\/blog\/$/);
});

import { test, expect } from '@playwright/test';

test('SEO validation', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Urology|Clinic/);

  const meta = await page.locator('meta[name="description"]').getAttribute('content');

  expect(meta.length).toBeGreaterThan(50);
});
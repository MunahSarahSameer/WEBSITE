import { test, expect } from '@playwright/test';

test('CONTACT US - form works', async ({ page }) => {
  await page.goto('/contact-us/');

  const form = page.locator('form.kb-advanced-form');

  await expect(form).toBeVisible();

  await form.locator('input[type="text"]').first().fill('QA User');

  await form.locator('input[type="email"]').first().fill('qa@test.com');

  const textarea = form.locator('textarea');

  if (await textarea.count()) {
    await textarea.fill('Automated Playwright test');
  }

  await expect(
    form.locator('button[type="submit"], input[type="submit"]')
  ).toBeVisible();
});
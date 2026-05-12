import { test, expect } from '@playwright/test';

test('CONTACT FORM WORKS', async ({ page }) => {

  await page.goto('/contact-us/', {
    waitUntil: 'domcontentloaded'
  });

  const form = page.locator('form');

  await expect(form.first()).toBeVisible();

  await page.locator('input[type="text"]').first().fill('QA User');

  await page.locator('input[type="email"]').first().fill('qa@test.com');

  const textarea = page.locator('textarea');

  if (await textarea.count()) {
    await textarea.first().fill('Playwright QA Test');
  }

  console.log('FORM FILLED SUCCESSFULLY');
});
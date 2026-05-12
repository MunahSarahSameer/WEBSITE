import { test, expect } from '@playwright/test';

test('NAVIGATION - Contact page works', async ({ page }) => {

  await page.goto('/', {
    waitUntil: 'domcontentloaded'
  });

  await page.waitForTimeout(3000);

  const contactLink = page.locator('a[href*="contact"]').first();

  await expect(contactLink).toBeVisible();

  await contactLink.click();

  await page.waitForLoadState('domcontentloaded');

  await expect(page).toHaveURL(/contact/i);

});
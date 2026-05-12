const { test, expect } = require('@playwright/test');

test('MOBILE TEST', async ({ page }) => {

  await page.goto('/', { waitUntil: 'domcontentloaded' });

  await page.waitForTimeout(1500);

  const body = page.locator('body');
  await expect(body).toBeVisible();

  await page.screenshot({
    path: 'reports/screenshots/mobile.png'
  });

});
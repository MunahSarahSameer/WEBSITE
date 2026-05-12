const { test, expect } = require('@playwright/test');

test('COMPATIBILITY - homepage renders', async ({ page }) => {

  await page.goto('/');

  await expect(
    page.locator('body')
  ).toBeVisible();

});
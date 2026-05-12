const { test, expect } = require('@playwright/test');

test('SMOKE - homepage loads', async ({ page }) => {

  await page.goto('/');

  await expect(page).toHaveTitle(/Tees Urology/i);

  await expect(page.locator('body')).toBeVisible();

});
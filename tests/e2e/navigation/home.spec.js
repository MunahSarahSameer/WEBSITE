const { test, expect } = require('@playwright/test');
const { safeGoto } = require('../utils/safeGoto');

test('Navigate to contact page', async ({ page }) => {

  test.setTimeout(90000);

  await safeGoto(page, '/');

  await page.click('a[href*="contact"]');

  await expect(page).toHaveURL(/contact/i);
});
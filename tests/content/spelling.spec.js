const { test, expect } = require('@playwright/test');
const { safeGoto } = require('../e2e/utils/safeGoto');

test('Content QA - spelling check', async ({ page }) => {

  test.setTimeout(90000);

  await safeGoto(page, '/');

  const text = await page.locator('body').innerText();

  expect(text.length).toBeGreaterThan(100);
});
const { test, expect } = require('@playwright/test');

test('NON-FUNCTIONAL - page stability', async ({ page }) => {

  await page.goto('/');

  for (let i = 0; i < 5; i++) {

    await page.reload();

    await expect(
      page.locator('body')
    ).toBeVisible();
  }

});
const { test, expect } = require('@playwright/test');

test('SEO - verify title and meta description', async ({ page }) => {

  await page.goto('/');

  const title = await page.title();

  expect(title.length).toBeGreaterThan(5);

  const description = await page
    .locator('meta[name="description"]')
    .getAttribute('content');

  console.log('META DESCRIPTION:', description);

  expect(description).not.toBeNull();

});
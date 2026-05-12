const { test, expect } = require('@playwright/test');

test('PERFORMANCE CHECK', async ({ page }) => {
  const start = Date.now();

  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const loadTime = Date.now() - start;

  console.log('LOAD TIME:', loadTime);

  expect(loadTime).toBeLessThan(10000);
});
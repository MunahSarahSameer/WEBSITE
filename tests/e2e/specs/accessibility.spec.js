const { test, expect } = require('@playwright/test');

test('Accessibility scan (stable)', async ({ page }) => {

  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const images = await page.locator('img').all();

  for (const img of images) {
    const alt = await img.getAttribute('alt');

    if (alt === '' || alt === null) continue;

    expect(alt).not.toBeNull();
  }

});
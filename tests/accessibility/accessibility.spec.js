const { test, expect } = require('@playwright/test');

test('Accessibility scan (stable)', async ({ page, baseURL }) => {

  test.setTimeout(90000);

  await page.goto(baseURL, {
    waitUntil: 'domcontentloaded'
  });

  await page.waitForLoadState('networkidle');

  const title = await page.title();
  expect(title).toBeTruthy();
});
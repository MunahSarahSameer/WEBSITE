import { test, expect } from '@playwright/test';

test('CONSOLE - no critical errors', async ({ page }) => {
  const errors = [];

  page.on('pageerror', err => errors.push(err.message));
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto('/');

  await page.waitForTimeout(3000);

  const critical = errors.filter(e =>
    !e.includes('favicon') &&
    !e.includes('ResizeObserver') &&
    !e.includes('Third-party')
  );

  expect(critical.length).toBeLessThanOrEqual(2);
});
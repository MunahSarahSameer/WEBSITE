import { test, expect } from '@playwright/test';

test.describe('Performance', () => {

  test('Homepage Performance', async ({ page }) => {

    const start = Date.now();

    await page.goto('https://teesurology.org/');

    const end = Date.now();

    expect(end - start).toBeLessThan(5000);

  });

});
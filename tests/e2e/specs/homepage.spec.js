import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {

  test('Homepage loads successfully', async ({ page }) => {

    await page.goto('https://teesurology.org/');

    await expect(page).toHaveTitle(/Tees Urology/i);

    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();

    await expect(page.getByRole('button', { name: 'Main Services', exact: true })).toBeVisible();

  });

});
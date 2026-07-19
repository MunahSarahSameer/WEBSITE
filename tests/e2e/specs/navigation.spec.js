import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {

  test('Home Navigation', async ({ page }) => {

    await page.goto('https://teesurology.org/');

    await page.getByRole('link', { name: 'Home' }).click();

    await expect(page).toHaveURL('https://teesurology.org/');

  });

  test('Open Contact Page', async ({ page }) => {

    await page.goto('https://teesurology.org/');

    await page.getByRole('link', { name: 'Contact' }).click();

    await expect(page).toHaveURL(/contact/);

  });

});
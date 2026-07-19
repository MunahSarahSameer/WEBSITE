import { test, expect } from '@playwright/test';

test.describe('Contact Us', () => {

  test('Contact page opens', async ({ page }) => {

    await page.goto('https://teesurology.org/');

    await page.getByRole('link', { name: 'Contact' }).click();

    await expect(page).toHaveURL(/contact/);

  });

});
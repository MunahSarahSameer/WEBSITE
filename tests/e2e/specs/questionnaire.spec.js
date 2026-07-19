import { test, expect } from '@playwright/test';

test.describe('Questionnaires', () => {

  test('Aquablation Questionnaire', async ({ page }) => {

    await page.goto('https://teesurology.org/');

    await page.getByRole('button', {
      name: 'Main Services',
      exact: true
    }).click();

    const aquablationLink = page.getByRole('link', {
      name: 'Aquablation'
    }).first();

    await expect(aquablationLink).toBeVisible();

    await aquablationLink.click();

    await page.getByRole('link', {
      name: 'Begin Questionnaire'
    }).click();

    await expect(
      page.getByRole('button', { name: 'Next' })
    ).toBeVisible();

    await page.getByRole('button', {
      name: 'Next'
    }).click();

  });

  test('Vasectomy Questionnaire', async ({ page }) => {

    await page.goto('https://teesurology.org/');

    await page.getByRole('button', {
      name: 'Main Services',
      exact: true
    }).click();

    const vasectomyLink = page.getByRole('link', {
      name: 'Vasectomy',
      exact: true
    });

    await expect(vasectomyLink).toBeVisible({
      timeout: 10000
    });

    await vasectomyLink.click();

    await expect(page).toHaveURL(/vasectomy/i);

    await page.getByRole('link', {
      name: 'Begin Questionnaire'
    }).click();

    await expect(
      page.getByRole('button', { name: 'Next' })
    ).toBeVisible();

    await page.getByRole('button', {
      name: 'Next'
    }).click();

  });

  test('Vasectomy Reversal Questionnaire', async ({ page }) => {

    await page.goto('https://teesurology.org/');

    await page.getByRole('button', {
      name: 'Main Services',
      exact: true
    }).click();

    const reversalLink = page.getByRole('link', {
      name: 'Vasectomy Reversal'
    }).first();

    await expect(reversalLink).toBeVisible();

    await reversalLink.click();

    await page.getByRole('link', {
      name: 'Begin Questionnaire'
    }).click();

    await expect(
      page.getByRole('button', { name: 'Next' })
    ).toBeVisible();

    await page.getByRole('button', {
      name: 'Next'
    }).click();

  });

  test('Urodynamics Questionnaire', async ({ page }) => {

    await page.goto('https://teesurology.org/');

    await page.getByRole('button', {
      name: 'Main Services',
      exact: true
    }).click();

    const urodynamicsLink = page.getByRole('link', {
      name: 'Urodynamics'
    }).first();

    await expect(urodynamicsLink).toBeVisible();

    await urodynamicsLink.click();

    await page.getByRole('link', {
      name: 'Begin Questionnaire'
    }).click();

    await expect(
      page.getByRole('button', { name: 'Next' })
    ).toBeVisible();

    await page.getByRole('button', {
      name: 'Next'
    }).click();

  });

});
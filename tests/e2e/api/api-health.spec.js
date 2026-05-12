const { test, expect } = require('@playwright/test');

test('API HEALTH CHECK', async ({ request }) => {

  const res = await request.get('https://teesurology.org/');

  expect(res.status()).toBeLessThan(400);
});
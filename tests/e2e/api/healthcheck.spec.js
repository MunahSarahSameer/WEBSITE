const { test, expect } = require('@playwright/test');

test('API - homepage is alive', async ({ request }) => {
  const res = await request.get('https://teesurology.org/');

  expect(res.status()).toBe(200);

  const body = await res.text();
  expect(body).toContain('Tees Urology');
});
const { test, expect } = require('@playwright/test');

test('API health check', async ({ request }) => {

  test.setTimeout(30000);

  const response = await request.get(
    'https://teesurology.org',
    {
      timeout: 15000
    }
  );

  expect(response.status()).toBeLessThan(500);
});
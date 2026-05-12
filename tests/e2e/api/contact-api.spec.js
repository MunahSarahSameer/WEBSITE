const { test, expect } = require('@playwright/test');

test('CONTACT API - form endpoint health', async ({ request }) => {
  const response = await request.post('https://teesurology.org/contact-us', {
    data: {
      name: 'QA User',
      email: 'qa@test.com',
      message: 'Testing API contact submission'
    }
  });

  // Accept 200 or redirect (real-world websites vary)
  expect([200, 201, 302]).toContain(response.status());
});
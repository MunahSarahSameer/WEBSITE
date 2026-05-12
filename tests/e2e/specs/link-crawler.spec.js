const { test, expect } = require('@playwright/test');

test('Site crawler safe mode', async ({ page, request }) => {

  test.setTimeout(120000);

  await page.goto('/', {
    waitUntil: 'domcontentloaded'
  });

  const links = await page.locator('a').evaluateAll(elements =>
    elements.map(el => el.href).filter(Boolean)
  );

  const seen = new Set();
  const broken = [];

  const MAX_LINKS = 20;

  for (const href of links.slice(0, MAX_LINKS)) {

    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:')
    ) {
      continue;
    }

    if (seen.has(href)) continue;
    seen.add(href);

    try {

      const response = await request.get(href, {
        timeout: 5000
      });

      const status = response.status();

      console.log(`${status} -> ${href}`);

      if (![200, 301, 302, 403, 429].includes(status)) {
        broken.push({
          href,
          status
        });
      }

    } catch (err) {

      console.log('SKIPPED:', href);

      broken.push({
        href,
        error: err.message
      });
    }
  }

  console.log('BROKEN LINKS:', broken);

  expect(broken).toEqual([]);
});
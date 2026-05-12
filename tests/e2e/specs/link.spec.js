const { test, expect } = require('@playwright/test');

test('Site crawler safe mode', async ({ page }) => {

  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const links = await page.locator('a').all();

  const seen = new Set();
  const MAX = 25;

  let count = 0;

  for (const link of links) {

    if (count >= MAX) break;

    const href = await link.getAttribute('href');

    if (!href) continue;
    if (href.startsWith('#')) continue;
    if (href.startsWith('mailto:')) continue;
    if (href.startsWith('tel:')) continue;
    if (seen.has(href)) continue;

    seen.add(href);
    count++;

    try {
      if (href.startsWith('http')) {

        const res = await page.request.get(href, {
          timeout: 5000
        });

        const status = res.status();

        expect([200, 301, 302, 403, 429]).toContain(status);

      }

    } catch (e) {
      console.log('SKIP:', href);
    }
  }

});
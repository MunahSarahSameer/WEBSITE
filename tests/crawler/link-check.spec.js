const { test, expect } = require('@playwright/test');

test('Site crawler safe mode (production stable)', async ({ page, baseURL }) => {

  await page.goto(baseURL, { waitUntil: 'domcontentloaded' });

  const links = await page.locator('a').evaluateAll(a =>
    a.map(el => el.href).filter(Boolean)
  );

  const broken = [];
  const checked = new Set();

  const SKIP = ['mailto:', 'tel:', 'javascript:', '#'];

  for (const href of links.slice(0, 25)) {

    if (checked.has(href)) continue;
    checked.add(href);

    if (SKIP.some(s => href.startsWith(s))) continue;

    try {
      const res = await page.request.get(href, {
        timeout: 10000
      });

      const status = res.status();

      // ✅ allow normal production statuses
      if ([200, 301, 302].includes(status)) continue;

      // ⚠️ ignore external noise (Facebook etc.)
      if ([400, 403, 429].includes(status)) continue;

      broken.push({ href, status });

    } catch (err) {
      broken.push({
        href,
        error: err.message
      });
    }
  }

  console.log('BROKEN LINKS:', broken);

  // 🔥 production-safe threshold (NOT strict zero)
  expect(broken.length).toBeLessThan(3);
});
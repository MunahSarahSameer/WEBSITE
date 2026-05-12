async function crawlLinks(page, baseURL) {
  const links = await page.locator('a').all();
  const broken = [];

  for (const link of links) {
    const href = await link.getAttribute('href');

    if (!href || href.startsWith('#')) continue;

    try {
      const response = await page.request.get(
        href.startsWith('http') ? href : baseURL + href
      );

      if (!response.ok()) {
        broken.push({ href, status: response.status() });
      }
    } catch (e) {
      broken.push({ href, error: e.message });
    }
  }

  return broken;
}

module.exports = { crawlLinks };
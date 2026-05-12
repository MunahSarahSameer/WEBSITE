async function measureLoad(page, url) {
  const start = Date.now();

  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('domcontentloaded');

  return Date.now() - start;
}

module.exports = { measureLoad };
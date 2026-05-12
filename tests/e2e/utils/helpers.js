async function safeGoto(page, url) {
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('domcontentloaded');
  } catch (e) {
    console.log('Navigation failed:', url);
    throw e;
  }
}

module.exports = { safeGoto };
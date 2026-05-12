async function safeGoto(page, url, retries = 3) {

  for (let i = 0; i < retries; i++) {

    try {

      await page.goto(url, {
        waitUntil: 'domcontentloaded',
        timeout: 45000
      });

      return;

    } catch (err) {

      console.log(`Retry ${i + 1}: ${url}`);

      if (i === retries - 1) {
        throw err;
      }

      await page.waitForTimeout(3000);
    }
  }
}

module.exports = { safeGoto };
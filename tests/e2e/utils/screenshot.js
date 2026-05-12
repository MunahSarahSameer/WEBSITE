async function safeScreenshot(page, name) {
  await page.screenshot({
    path: `reports/screenshots/${name}.png`,
    fullPage: false   // IMPORTANT FIX
  });
}

module.exports = { safeScreenshot };
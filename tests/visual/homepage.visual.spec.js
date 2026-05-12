const { test, expect } = require('@playwright/test');

test('Visual regression suite - homepage', async ({ page }) => {

  test.setTimeout(90000);

  await page.goto('/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  // wait for page stability
  await page.waitForLoadState('networkidle');

  // remove dynamic elements
  await page.addStyleTag({
    content: `
      iframe,
      video,
      .cookie-banner,
      .popup,
      .newsletter,
      .chat-widget,
      .elementor-sticky,
      .adsbygoogle {
        display: none !important;
      }

      * {
        animation: none !important;
        transition: none !important;
      }
    `
  });

  await page.waitForTimeout(2000);

  // stable viewport
  await page.setViewportSize({
    width: 1280,
    height: 720
  });

  // screenshot comparison
  await expect(page).toHaveScreenshot('homepage.png', {
    fullPage: true,
    animations: 'disabled',

    // enterprise tolerance
    maxDiffPixelRatio: 0.20,
    threshold: 0.6
  });

});
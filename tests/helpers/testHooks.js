import { test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // 🔥 stop animations (fix visual + accessibility failures)
  await page.addStyleTag({
    content: `
      * {
        animation: none !important;
        transition: none !important;
      }
    `,
  });
});
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\specs\non-functional.spec.js >> NON-FUNCTIONAL - page stability
- Location: tests\e2e\specs\non-functional.spec.js:3:1

# Error details

```
Error: Assertion error
```

```
Error: page.reload: Test ended.
Call log:
  - waiting for navigation until "load"

```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test('NON-FUNCTIONAL - page stability', async ({ page }) => {
  4  | 
  5  |   await page.goto('/');
  6  | 
  7  |   for (let i = 0; i < 5; i++) {
  8  | 
> 9  |     await page.reload();
     |                ^ Error: page.reload: Test ended.
  10 | 
  11 |     await expect(
  12 |       page.locator('body')
  13 |     ).toBeVisible();
  14 |   }
  15 | 
  16 | });
```
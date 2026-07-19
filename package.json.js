{
  "type": "commonjs",

  "scripts": {
    "test": "playwright test",

    "test:ui": "playwright test --ui",

    "test:headed": "playwright test --headed",

    "smoke": "playwright test tests/e2e/specs/smoke.spec.js",

    "api": "playwright test tests/api",

    "visual": "playwright test tests/visual",

    "accessibility": "playwright test tests/accessibility",

    "mobile": "playwright test --project=mobile",

    "report": "playwright show-report"
  }
}
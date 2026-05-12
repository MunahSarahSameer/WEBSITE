{
  "type": "commonjs",

  "scripts": {
    "test": "playwright test",
    "test:ui": "playwright test --ui",
    "test:headed": "playwright test --headed",

    "smoke": "playwright test tests/e2e/smoke",
    "regression": "playwright test tests/e2e/regression",

    "api": "playwright test tests/api",
    "visual": "playwright test tests/visual",
    "accessibility": "playwright test tests/accessibility",

    "mobile": "playwright test --project=mobile",

    "report": "playwright show-report",

    "allure:generate": "allure generate reports/allure-results --clean -o reports/allure-report",
    "allure:open": "allure open reports/allure-report",

    "k6": "k6 run performance/k6-test.js"
  }
}
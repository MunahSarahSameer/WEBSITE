module.exports = {
  testDir: './tests',

  use: {
    baseURL: 'https://teesurology.org',
    actionTimeout: 15000,
    navigationTimeout: 45000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  timeout: 60000,

  retries: process.env.CI ? 2 : 1,

  expect: {
    timeout: 10000,
  },

  reporter: [
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never'
    }],
    ['json', {
      outputFile: 'qa-dashboard/results.json'
    }],
    ['list']
  ],
};
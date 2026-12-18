
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Test discovery
  testDir: './tests',

  // Execution settings
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,

  // Timeouts
  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  // Test reports
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  // Shared browser settings
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',

    headless: true,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  // Browser projects
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

});

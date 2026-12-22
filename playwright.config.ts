import { defineConfig, devices } from '@playwright/test';

import dotenv from 'dotenv';
dotenv.config({ quiet: true });

const baseURL = process.env.BASE_URL ?? 'https://automationexercise.com';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({

// grep: /@sanity/,
  // timeout:40000
  testDir: './tests',
  globalSetup: './tests/utils/global-setup.ts',
  /* Run tests in files in parallel */
   fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  workers: 3,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html'],['github'],['allure-playwright']],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
       
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
 use: {
  headless: !!process.env.CI,
  actionTimeout: 15000,
  navigationTimeout: 45000,
  ignoreHTTPSErrors: true,
   baseURL,
  
   
  launchOptions: {
    slowMo: 20,
    // Google ads rewrite page text into ad links and cover the page, so keep their hosts from resolving
    args: [
      '--host-resolver-rules=' + [
        '*.googlesyndication.com',
        '*.doubleclick.net',
        '*.googleadservices.com',
        '*.adtrafficquality.google',
        'fundingchoicesmessages.google.com',
      ].map(host => `MAP ${host} ~NOTFOUND`).join(','),
    ],
  },

  trace:'retain-on-failure',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure'

},

});

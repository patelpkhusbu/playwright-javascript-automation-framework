// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect : {
    timeout: 30 * 1000,
  },
  reporter: [
    ['html'],
    ['allure-playwright']
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    browserName: 'chromium',
    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },
});


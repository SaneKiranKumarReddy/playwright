// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout : 30*1000, // playwright by default has 30 seconds of timeout for each test execution
  expect : {
    timeout : 3000// timwout for each assertion , they can retry within overall timeout
  },
  reporter: 'html',
  
  use: {
    browserName : 'chromium',
    headless : false
  }

   
});


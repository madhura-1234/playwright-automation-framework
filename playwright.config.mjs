import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests', // path to your tests folder
  timeout: 30000,
  retries: 0,
  use: {
    browserName: 'chromium', // Force use of Chrome (Chromium engine)
    headless: false,          // Optional: Show the browser while testing
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
});

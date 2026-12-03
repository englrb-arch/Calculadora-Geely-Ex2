import { defineConfig, devices } from '@playwright/test';

const port = 4173;

/**
 * End-to-end tests against the exported web build (`npm run build:web` first).
 * Runs on a phone-sized Chromium, the main way the web version is used.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'off',
  },
  projects: [{ name: 'mobile-chromium', use: { ...devices['Pixel 7'] } }],
  webServer: {
    command: `npx serve --single --listen ${port} dist`,
    port,
    reuseExistingServer: !process.env.CI,
  },
});

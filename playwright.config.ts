import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: 'tests',
  retries: 1,
  timeout: 60000,
  expect: { timeout: 10000 },
  fullyParallel: true,
  reporter: [['html', { open: 'never' }], ['json', { outputFile: 'results.json' }], ['list']],
  use: { trace: 'retain-on-failure', video: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'Firefox', testMatch: ['**/checkout.spec.ts', '**/pricing.spec.ts'], use: { ...devices['Desktop Firefox'] } },
    { name: 'WebKit', testMatch: ['**/checkout.spec.ts', '**/pricing.spec.ts'], use: { ...devices['Desktop Safari'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});

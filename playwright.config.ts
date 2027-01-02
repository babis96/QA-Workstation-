import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';
const runDir = process.env.QA_PILOT_RUN_DIR;
const runFile = (name: string) => runDir ? path.resolve(runDir, name) : name;
export default defineConfig({
  outputDir: runFile('test-results'),
  testDir: 'tests',
  retries: 1,
  timeout: 60000,
  expect: { timeout: 10000 },
  fullyParallel: true,
  reporter: [['html', { open: 'never', outputFolder: runFile('playwright-report') }], ['json', { outputFile: runFile('results.json') }], ['list']],
  use: { trace: 'off', video: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'Firefox', testMatch: ['**/checkout.spec.ts', '**/pricing.spec.ts', '**/browser-evidence.spec.ts'], use: { ...devices['Desktop Firefox'] } },
    { name: 'WebKit', testMatch: ['**/checkout.spec.ts', '**/pricing.spec.ts', '**/browser-evidence.spec.ts'], use: { ...devices['Desktop Safari'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});

import evidence from '../lib/qbe-private-evidence.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const specPath = path.join(repoRoot, 'templates', 'smoke.spec.mjs');
const targetsPath = path.join(repoRoot, 'qa.targets.example.json');
const targetUrl = process.env.QA_TARGET_URL || '';

if (!targetUrl) {
  console.log(JSON.stringify({
    gate: 'TB-041-playwright-smoke',
    specPresent: fs.existsSync(specPath),
    targetsTemplatePresent: fs.existsSync(targetsPath),
    targetUrlConfigured: false,
    status: 'SKIP_ENV',
    reason: 'QA_TARGET_URL not set (safe dry-run skip)',
  }, null, 2));
  process.exit(0);
}

const screenshotPath = process.env.QBE_SCREENSHOT_PATH;
if(screenshotPath) privatePath.assertPrivatePath(screenshotPath);
const { chromium } = await import('playwright');
const consoleErrors = [];
const pageErrors = [];
await withReservedRunner(targetUrl, async ({guard})=>{
const browser = await chromium.launch();
try {
  const context = await browser.newContext({serviceWorkers:'block'});
  await guard(context);
  const page = await context.newPage();
  page.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
  page.on('pageerror', err => pageErrors.push(err.message));
  const started = Date.now();
  const res = await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
  const durationMs = Date.now() - started;
  const httpStatus = res ? res.status() : 0;
  const title = await page.title();
  if(screenshotPath) await evidence.capturePrivateScreenshot(page,screenshotPath);
  const ok = httpStatus >= 200 && httpStatus < 400 && pageErrors.length === 0;
  const report = {
    gate: 'TB-041-playwright-smoke',
    url: targetUrl,
    httpStatus,
    title,
    durationMs,
    consoleErrorsCount: consoleErrors.length,
    pageErrorsCount: pageErrors.length,
    consoleErrors: consoleErrors.slice(0, 5),
    pageErrors: pageErrors.slice(0, 5),
    status: ok ? (consoleErrors.length === 0 ? 'PASS' : 'WARN') : 'FAIL',
  };
  console.log(JSON.stringify(report, null, 2));
  if (!ok) process.exitCode=1;
} finally {
  await browser.close();
}

});

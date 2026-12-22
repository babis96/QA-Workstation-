import evidence from '../lib/qbe-private-evidence.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const a11yLibPath = path.join(repoRoot, 'lib', 'a11y-consent.cjs');

assert.ok(fs.existsSync(a11yLibPath), 'Missing lib/a11y-consent.cjs');
const a11yLib = require(a11yLibPath);
assert.ok(a11yLib && typeof a11yLib === 'object', 'Invalid export in lib/a11y-consent.cjs');

const targetUrl = process.env.QA_TARGET_URL || '';
if (!targetUrl) {
  console.log(JSON.stringify({
    gate: 'TB-042-a11y-audit',
    standard: 'WCAG-2.2-AA',
    a11yLibPresent: true,
    targetUrlConfigured: false,
    status: 'SKIP_ENV',
    reason: 'QA_TARGET_URL not set (safe dry-run skip)',
  }, null, 2));
  process.exit(0);
}

const screenshotPath = process.env.QBE_SCREENSHOT_PATH;
if(screenshotPath) privatePath.assertPrivatePath(screenshotPath);
const { chromium } = await import('playwright');
const { default: AxeBuilder } = await import('@axe-core/playwright');

await withReservedRunner(targetUrl, async ({guard})=>{
const browser = await chromium.launch();
try {
  const context = await browser.newContext({serviceWorkers:'block'});
  await guard(context);
  const page = await context.newPage();
  await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
  const title = await page.title();
  if(screenshotPath) await evidence.capturePrivateScreenshot(page,screenshotPath);
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  const report = {
    gate: 'TB-042-a11y-audit',
    standard: 'WCAG-2.2-AA',
    url: targetUrl,
    title,
    passes: results.passes.length,
    violationsCount: results.violations.length,
    violations: results.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help })),
    status: results.violations.length === 0 ? 'PASS' : 'WARN',
  };
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}

});

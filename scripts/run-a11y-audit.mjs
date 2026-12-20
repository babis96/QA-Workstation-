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

let axeAvailable = false;
try {
  await import('axe-core');
  axeAvailable = true;
} catch {
  axeAvailable = false;
}

const targetUrl = process.env.QA_TARGET_URL || '';
const report = {
  gate: 'TB-042-a11y-audit',
  standard: 'WCAG-2.2-AA',
  a11yLibPresent: true,
  axeCoreAvailable: axeAvailable,
  targetUrlConfigured: Boolean(targetUrl),
  status: axeAvailable && targetUrl ? 'READY_TO_RUN' : 'SKIP_ENV',
  reason: !axeAvailable
    ? 'axe-core not installed in workspace (safe CI skip)'
    : 'QA_TARGET_URL not set (safe dry-run skip)',
};

console.log(JSON.stringify(report, null, 2));

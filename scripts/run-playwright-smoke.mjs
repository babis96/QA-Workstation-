import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const specPath = path.join(repoRoot, 'templates', 'smoke.spec.mjs');
const targetsPath = path.join(repoRoot, 'qa.targets.example.json');

const hasSpec = fs.existsSync(specPath);
const targetUrl = process.env.QA_TARGET_URL || '';

let playwrightAvailable = false;
try {
  await import('playwright');
  playwrightAvailable = true;
} catch {
  playwrightAvailable = false;
}

const report = {
  gate: 'TB-041-playwright-smoke',
  specPresent: hasSpec,
  targetsTemplatePresent: fs.existsSync(targetsPath),
  playwrightAvailable,
  targetUrlConfigured: Boolean(targetUrl),
  status: !hasSpec ? 'FAIL' : playwrightAvailable && targetUrl ? 'READY_TO_RUN' : 'SKIP_ENV',
  reason: !hasSpec
    ? 'missing templates/smoke.spec.mjs'
    : !playwrightAvailable
      ? 'playwright package not installed in workspace (safe CI skip)'
      : !targetUrl
        ? 'QA_TARGET_URL not set (safe dry-run skip)'
        : 'ready',
};

console.log(JSON.stringify(report, null, 2));
if (report.status === 'FAIL') process.exit(1);

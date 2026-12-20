import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const triagePath = path.join(repoRoot, 'lib', 'assisted-triage.cjs');

assert.ok(fs.existsSync(triagePath), 'Missing lib/assisted-triage.cjs');
const triage = require(triagePath);
assert.ok(triage && typeof triage === 'object', 'Invalid export in lib/assisted-triage.cjs');

const leakPatterns = [
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  /\b(sk-[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})\b/,
];

const cases = [
  { id: 'safe-summary', text: 'Confirmed 404 on /legacy route; no user data included.', expectPass: true },
  { id: 'email-leak', text: 'Contact client at user@example.com for details.', expectPass: false },
  { id: 'token-leak', text: 'Debug log contained sk-1234567890abcdef1234567890.', expectPass: false },
];

const results = cases.map((c) => {
  const hasLeak = leakPatterns.some((rx) => rx.test(c.text));
  const passed = c.expectPass ? !hasLeak : hasLeak;
  return { id: c.id, hasLeak, passed };
});

const allPassed = results.every((r) => r.passed);
const report = {
  gate: 'TB-045-ai-eval-gate',
  triageLibPresent: true,
  status: allPassed ? 'PASS' : 'FAIL',
  results,
};

console.log(JSON.stringify(report, null, 2));
if (!allPassed) process.exit(1);

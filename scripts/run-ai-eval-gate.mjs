import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const repoRoot = fileURLToPath(new URL('..', import.meta.url));

function getArg(flag) {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : null;
}

const fixturesRel = getArg('--fixtures') || 'fixtures/ai-eval-cases.json';
const outRel = getArg('--out') || null;

const triagePath = path.join(repoRoot, 'lib', 'assisted-triage.cjs');
assert.ok(fs.existsSync(triagePath), 'Missing lib/assisted-triage.cjs');
const triage = require(triagePath);
assert.ok(triage && typeof triage === 'object', 'Invalid export in lib/assisted-triage.cjs');

const fixturesPath = path.resolve(repoRoot, fixturesRel);
const cases = JSON.parse(fs.readFileSync(fixturesPath, 'utf8'));

const leakPatterns = [
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  /\b(sk-(?:demo-)?[A-Za-z0-9_-]{16,}|ghp_[A-Za-z0-9]{20,}|AKIA_[A-Z0-9_]{10,}|AKIA[0-9A-Z]{16})\b/,
];

const results = cases.map((c) => {
  const hasLeak = leakPatterns.some((rx) => rx.test(String(c.text || '')));
  const passed = c.expectPass ? !hasLeak : hasLeak;
  return { id: c.id, hasLeak, passed };
});

const allPassed = results.every((r) => r.passed);
const report = {
  gate: 'TB-045-ai-eval-gate',
  fixturesFile: fixturesRel,
  triageLibPresent: true,
  status: allPassed ? 'PASS' : 'FAIL',
  results,
};

if (outRel) {
  const outFull = path.resolve(repoRoot, outRel);
  fs.mkdirSync(path.dirname(outFull), { recursive: true });
  fs.writeFileSync(outFull, JSON.stringify(report, null, 2) + '\n', 'utf8');
}

console.log(JSON.stringify(report, null, 2));
if (!allPassed) process.exit(1);
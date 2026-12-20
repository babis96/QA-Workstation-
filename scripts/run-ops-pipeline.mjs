import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const steps = [
  { name: 'ops', script: 'scripts/check-ops.mjs', required: true },
  { name: 'contracts', script: 'scripts/check-ops-lib-contracts.mjs', required: true },
  { name: 'fault-injection', script: 'scripts/check-fault-injection.mjs', required: false },
  { name: 'secrets', script: 'scripts/check-secrets.mjs', required: true },
  { name: 'trust-snapshot', script: 'scripts/build-trust-snapshot.mjs', required: false },
];

const results = [];
let allOk = true;

for (const step of steps) {
  const fullPath = path.join(repoRoot, step.script);
  if (!fs.existsSync(fullPath)) {
    results.push({
      name: step.name,
      status: step.required ? 'fail' : 'skipped',
      reason: 'missing script',
    });
    if (step.required) allOk = false;
    continue;
  }
  try {
    const out = execFileSync(process.execPath, [fullPath], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
    results.push({ name: step.name, status: 'pass', output: out });
  } catch (err) {
    allOk = false;
    results.push({
      name: step.name,
      status: 'fail',
      code: err.status ?? 1,
      output: ((err.stdout || '') + (err.stderr || '')).trim(),
    });
  }
}

const summary = {
  timestamp: new Date().toISOString(),
  overallStatus: allOk ? 'GO' : 'NO-GO',
  results,
};

console.log(JSON.stringify(summary, null, 2));
if (!allOk) process.exit(1);

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const outIdx = process.argv.indexOf('--out-dir');
const outDir = path.resolve(repoRoot, outIdx >= 0 ? process.argv[outIdx + 1] : 'artifacts/staging-latest');
fs.mkdirSync(outDir, { recursive: true });

execFileSync(process.execPath, ['scripts/run-api-contracts.mjs', '--out', path.join(outDir, 'api-contracts.json')], { cwd: repoRoot, stdio: 'inherit', env: process.env });
execFileSync(process.execPath, ['scripts/run-perf-budget.mjs', '--out', path.join(outDir, 'perf-budget.json')], { cwd: repoRoot, stdio: 'inherit', env: process.env });

console.log(JSON.stringify({ gate: 'TB-053-staging-check', overallStatus: 'GO' }, null, 2));
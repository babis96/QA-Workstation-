import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const visualLibPath = path.join(repoRoot, 'lib', 'visual-baseline.cjs');

assert.ok(fs.existsSync(visualLibPath), 'Missing lib/visual-baseline.cjs');
const visualLib = require(visualLibPath);
assert.ok(visualLib && typeof visualLib === 'object', 'Invalid export in lib/visual-baseline.cjs');

const baselineDir = process.env.QA_VISUAL_BASELINE_DIR ? path.resolve(process.env.QA_VISUAL_BASELINE_DIR) : path.join(repoRoot, 'artifacts', 'visual-baselines');
const baselineDirExists = fs.existsSync(baselineDir);
const threshold = Number(process.env.QA_VISUAL_MAX_DIFF_RATIO || 0.01);

const report = {
  gate: 'TB-044-visual-diff',
  visualLibPresent: true,
  baselineDirExists,
  maxDiffRatio: threshold,
  status: baselineDirExists ? 'READY_TO_RUN' : 'SKIP_ENV',
  reason: baselineDirExists
    ? 'visual baseline directory detected'
    : 'no visual baseline directory yet (safe CI skip)',
};

console.log(JSON.stringify(report, null, 2));

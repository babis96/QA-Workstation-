import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));

function getArg(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const summaryRel = getArg('--summary', 'artifacts/pipeline-latest/summary.json');
const outRel = getArg('--out', null);

const requiredPaths = [
  'lib/gate-report.cjs',
  'lib/api-contract.cjs',
  'lib/security-headers.cjs',
  'scripts/run-ops-pipeline.mjs',
  'scripts/build-evidence-report.mjs',
  'scripts/run-staging-check.mjs',
  'config/qa.targets.staging.example.json',
  'docs/CLIENT_ONBOARDING.md',
  '.github/workflows/qa-gates.yml',
];

const missingFiles = requiredPaths.filter((p) => !fs.existsSync(path.join(repoRoot, p)));

let secretsOk = true;
try {
  execFileSync(process.execPath, [path.join(repoRoot, 'scripts/check-secrets.mjs')], {
    cwd: repoRoot,
    stdio: 'pipe',
    encoding: 'utf8',
  });
} catch {
  secretsOk = false;
}

const summaryFull = path.resolve(repoRoot, summaryRel);
let pipelineSummary = null;
if (fs.existsSync(summaryFull)) {
  try {
    pipelineSummary = JSON.parse(fs.readFileSync(summaryFull, 'utf8'));
  } catch {
    pipelineSummary = { overallStatus: 'NO-GO', parseError: true };
  }
}

const pipelineStatus = pipelineSummary ? pipelineSummary.overallStatus : 'MISSING_SUMMARY';
const readiness = missingFiles.length === 0 && secretsOk && pipelineStatus !== 'NO-GO'
  ? 'GO'
  : 'NO-GO';

const report = {
  gate: 'TB-055-release-readiness',
  readiness,
  secretsOk,
  missingFiles,
  pipelineSummaryPath: summaryRel,
  pipelineStatus,
  counts: pipelineSummary
    ? {
        total: pipelineSummary.total ?? 0,
        passed: pipelineSummary.passed ?? 0,
        skipped: pipelineSummary.skipped ?? 0,
        failed: pipelineSummary.failed ?? 0,
      }
    : null,
};

if (outRel) {
  const outFull = path.resolve(repoRoot, outRel);
  fs.mkdirSync(path.dirname(outFull), { recursive: true });
  fs.writeFileSync(outFull, JSON.stringify(report, null, 2) + '\n', 'utf8');
}

console.log(JSON.stringify(report, null, 2));
if (readiness !== 'GO') process.exit(1);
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
import {decision,read,digest} from '../lib/pipeline-proof.mjs';
const pipelineSummary=read(summaryFull);
const pipelineStatus=decision(pipelineSummary);
const readiness=missingFiles.length || !secretsOk?'NO-GO':pipelineStatus;
const report = {
  summaryHash:digest(pipelineSummary),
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
if (readiness !== 'GO') process.exit(readiness==='INCOMPLETE'?2:1);
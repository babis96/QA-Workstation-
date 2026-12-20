import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));

function getArg(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const outDirRel = getArg('--out-dir', 'artifacts/handoff-latest');
const outDir = path.resolve(repoRoot, outDirRel);
fs.mkdirSync(outDir, { recursive: true });

let sha = 'unknown';
try {
  sha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: repoRoot, encoding: 'utf8' }).trim();
} catch {}

let secretsStatus = 'PASS';
try {
  execFileSync(process.execPath, [path.join(repoRoot, 'scripts/check-secrets.mjs')], {
    cwd: repoRoot,
    stdio: 'pipe',
    encoding: 'utf8',
  });
} catch {
  secretsStatus = 'FAIL';
}

const summaryPath = path.join(repoRoot, 'artifacts/pipeline-latest/summary.json');
const summary = fs.existsSync(summaryPath)
  ? JSON.parse(fs.readFileSync(summaryPath, 'utf8'))
  : { overallStatus: 'MISSING_SUMMARY', passed: 0, skipped: 0, failed: 0, total: 0, gates: [] };

const readinessPath = path.join(repoRoot, 'artifacts/tb055-readiness.json');
const readiness = fs.existsSync(readinessPath)
  ? JSON.parse(fs.readFileSync(readinessPath, 'utf8'))
  : { readiness: 'UNKNOWN', missingFiles: [] };

const verdict = secretsStatus === 'FAIL' || summary.overallStatus === 'NO-GO' ? 'NO-GO' : 'GO';

const payload = {
  generatedAt: new Date().toISOString(),
  commit: sha,
  verdict,
  secretsStatus,
  pipelineStatus: summary.overallStatus,
  readiness: readiness.readiness,
  counts: {
    passed: summary.passed ?? 0,
    skipped: summary.skipped ?? 0,
    failed: summary.failed ?? 0,
    total: summary.total ?? 0,
  },
};

fs.writeFileSync(path.join(outDir, 'handoff.json'), JSON.stringify(payload, null, 2) + '\n', 'utf8');

const md = [
  '# QA Workstation — Client Handoff Summary',
  '',
  `- **Commit:** \`${sha}\``,
  `- **Generated:** ${payload.generatedAt}`,
  `- **Release Verdict:** **${verdict}**`,
  `- **Secrets Guard:** ${secretsStatus}`,
  `- **Readiness Gate:** ${readiness.readiness}`,
  `- **Pipeline Counts:** ${payload.counts.passed} PASS / ${payload.counts.skipped} SKIP_ENV / ${payload.counts.failed} FAIL`,
  '',
  '## Scope & Caveats',
  '- Gates with `SKIP_ENV` were not executed in the current environment and must be explicitly scoped per client engagement.',
  '- Live production runs require `QA_ALLOW_LIVE_PROD=1` and redaction verification prior to delivery.',
  '',
].join('\n');

fs.writeFileSync(path.join(outDir, 'HANDOFF.md'), md, 'utf8');
console.log(JSON.stringify(payload, null, 2));
if (verdict !== 'GO') process.exit(1);
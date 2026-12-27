import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {assertClientArtifactValues,assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';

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
import {read,handoff} from '../lib/pipeline-proof.mjs';
import {publicCount,publicDecision} from '../lib/public-report-text.mjs';
const summary=read(summaryPath);
const readiness=read(path.join(repoRoot,'artifacts/tb055-readiness.json'));
const verdict=handoff(summary,readiness,secretsStatus==='PASS');
const payload = {
  generatedAt: new Date().toISOString(),
  commit: sha,
  verdict,
  secretsStatus,
  pipelineStatus: publicDecision(summary.overallStatus),
  readiness: publicDecision(readiness.readiness),
  counts: {
    passed: publicCount(summary.passed),
    skipped: publicCount(summary.skipped),
    failed: publicCount(summary.failed),
    total: publicCount(summary.total),
  },
};


const md = [
  '# QA Workstation — Client Handoff Summary',
  '',
  `- **Commit:** \`${sha}\``,
  `- **Generated:** ${payload.generatedAt}`,
  `- **Release Verdict:** **${verdict}**`,
  `- **Secrets Guard:** ${secretsStatus}`,
  `- **Readiness Gate:** ${payload.readiness}`,
  `- **Pipeline Counts:** ${payload.counts.passed} PASS / ${payload.counts.skipped} SKIP_ENV / ${payload.counts.failed} FAIL`,
  '',
  '## Scope & Caveats',
  '- Gates with `SKIP_ENV` were not executed in the current environment and must be explicitly scoped per client engagement.',
  '- Live access requires an independently approved scope and a supported adapter.',
  '',
].join('\n');

assertClientArtifactValues(payload);
assertClientArtifactText(md);
fs.writeFileSync(path.join(outDir, 'handoff.json'), JSON.stringify(payload, null, 2) + '\n', {encoding:'utf8',mode:0o600});
fs.writeFileSync(path.join(outDir, 'HANDOFF.md'), md, {encoding:'utf8',mode:0o600});
console.log(JSON.stringify(payload, null, 2));
if (verdict !== 'GO') process.exit(verdict==='INCOMPLETE'?2:1);

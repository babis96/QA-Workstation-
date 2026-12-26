import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import {scrub} from '../lib/phase-privacy.mjs';
import {publicMarkdownText} from '../lib/public-report-text.mjs';
import {assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';

const require = createRequire(import.meta.url);
const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const { summarizeGates } = require(path.join(repoRoot, 'lib', 'gate-report.cjs'));

const outArgIdx = process.argv.indexOf('--out-dir');
const outDirRel = outArgIdx >= 0 && process.argv[outArgIdx + 1]
  ? process.argv[outArgIdx + 1]
  : 'artifacts/pipeline-latest';
const outDir = path.resolve(repoRoot, outDirRel);
fs.mkdirSync(outDir, { recursive: true });

const steps = [
  { id: 'TB-OPS', name: 'ops', script: 'scripts/check-ops.mjs', required: true, args: [] },
  { id: 'TB-036', name: 'contracts', script: 'scripts/check-ops-lib-contracts.mjs', required: true, args: [] },
  { id: 'TB-037', name: 'fault-injection', script: 'scripts/check-fault-injection.mjs', required: true, args: [] },
  { id: 'TB-SEC', name: 'secrets', script: 'scripts/check-secrets.mjs', required: true, args: [] },
  { id: 'TB-039', name: 'trust-snapshot', script: 'scripts/build-trust-snapshot.mjs', required: true, args: [] },
  { id: 'TB-040', name: 'api-contracts', script: 'scripts/run-api-contracts.mjs', required: false, args: ['--out', path.join(outDir, 'api-contracts.json')] },
  { id: 'TB-041', name: 'playwright-smoke', script: 'scripts/run-playwright-smoke.mjs', required: false, args: [] },
  { id: 'TB-042', name: 'a11y-audit', script: 'scripts/run-a11y-audit.mjs', required: false, args: [] },
  { id: 'TB-043', name: 'perf-budget', script: 'scripts/run-perf-budget.mjs', required: false, args: ['--out', path.join(outDir, 'perf-budget.json')] },
  { id: 'TB-044', name: 'visual-diff', script: 'scripts/run-visual-diff.mjs', required: false, args: [] },
  { id: 'TB-045', name: 'ai-eval-gate', script: 'scripts/run-ai-eval-gate.mjs', required: false, args: ['--out', path.join(outDir, 'ai-eval.json')] },
];

import {revision} from '../lib/pipeline-proof.mjs';
fs.rmSync(path.join(outDir,'summary.json'),{force:true});
const results = [];

for (const step of steps) {
  const fullPath = path.join(repoRoot, step.script);
  const start = Date.now();

  if (!fs.existsSync(fullPath)) {
    results.push({
      id: step.id,
      name: step.name,
      status: step.required ? 'FAIL' : 'SKIP_ENV',
      mode: 'missing',
      durationMs: 0,
      reason: 'script not present on base branch',
      artifacts: [],
    });
    continue;
  }

  const outIdx = step.args.indexOf('--out');
  const expectedArtifact = outIdx >= 0 ? step.args[outIdx + 1] : null;

  try {
    const stdout = execFileSync(process.execPath, [fullPath, ...step.args], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();

    let parsed = null;
    try {
      const jsonStart = stdout.indexOf('{');
      if (jsonStart >= 0) parsed = JSON.parse(stdout.slice(jsonStart));
    } catch {
      parsed = null;
    }

    const status = parsed?.status ?? parsed?.overallStatus;
    const isSkipEnv = ['SKIP_ENV','READY_TO_RUN'].includes(status);
    if ((status && !isSkipEnv && !['PASS','GO','OK'].includes(status)) ||
        (isSkipEnv && step.required)) throw new Error('Unsuccessful gate');
    const artifacts = expectedArtifact && fs.existsSync(expectedArtifact)
      ? [path.relative(repoRoot, expectedArtifact).replace(/\\/g, '/')]
      : [];

    results.push({
      id: step.id,
      name: step.name,
      status: isSkipEnv ? 'SKIP_ENV' : 'PASS',
      mode: (parsed && parsed.mode) || (isSkipEnv ? 'env-gated' : 'executed'),
      durationMs: Date.now() - start,
      reason: (parsed && parsed.reason) || '',
      artifacts,
    });
  } catch (err) { const isInc = err && err.status === 2; results.push({
      id: step.id,
      name: step.name,
      status: isInc ? 'SKIP_ENV' : 'FAIL',
      mode: 'executed',
      durationMs: Date.now() - start,
      reason: `exit ${err.status ?? 1}`,
      artifacts: [],
    });
  }
}

const summary = scrub({
  revision: revision(),
  scope: 'Technical verification only. Skipped capabilities are not certified.',
  timestamp: new Date().toISOString(),
  ...summarizeGates(results),
});
if (summary.failed > 0) summary.overallStatus = 'NO-GO';
else if (summary.skipped > 0) summary.overallStatus = 'INCOMPLETE';



const mdLines = [
  '# QA Workstation Unified Pipeline Report',
  '',
  `- **Timestamp:** ${summary.timestamp}`,
  `- **Overall Status:** **${summary.overallStatus}**`,
  `- **Counts:** ${summary.passed} PASS / ${summary.skipped} SKIP_ENV / ${summary.failed} FAIL (total ${summary.total})`,
  '',
  '| Gate | Check | Status | Mode | Duration (ms) | Artifacts | Notes |',
  '|---|---|---|---|---:|---|---|',
  ...summary.gates.map(
    (g) => `| ${publicMarkdownText(g.id)} | ${publicMarkdownText(g.name)} | ${g.status} | ${publicMarkdownText(g.mode)} | ${g.durationMs} | ${publicMarkdownText((g.artifacts || []).join(', '))} | ${publicMarkdownText(g.reason)} |`
  ),
  '',
];
// Validate both the structured fields and the actual Markdown before writing.
for(const gate of summary.gates){
  for(const value of [gate.id,gate.name,gate.status,gate.mode,gate.reason,...gate.artifacts])
    assertClientArtifactText(value);
}
const markdown=mdLines.join('\n');
assertClientArtifactText(markdown);
fs.writeFileSync(path.join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(outDir, 'evidence.md'), markdown, 'utf8');

console.log(JSON.stringify(summary, null, 2));
if (summary.overallStatus !== 'GO') process.exit(summary.overallStatus==='NO-GO'?1:2);

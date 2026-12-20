import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const outArgIdx = process.argv.indexOf('--out');
const outPath = outArgIdx >= 0 ? process.argv[outArgIdx + 1] : null;
const summaryArgIdx = process.argv.indexOf('--summary');
const summaryRel = summaryArgIdx >= 0 ? process.argv[summaryArgIdx + 1] : 'artifacts/pipeline-latest/summary.json';
const summaryPath = path.resolve(repoRoot, summaryRel);

let commit = 'unknown';
try {
  commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: repoRoot, encoding: 'utf8' }).trim();
} catch {}

let md = '';
let verdict = 'GO';

if (fs.existsSync(summaryPath)) {
  const summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
  verdict = summary.overallStatus || 'GO';
  md = [
    '# QA Workstation — Client Evidence Report',
    '',
    `- **Commit:** \`${commit}\``,
    `- **Generated:** ${new Date().toISOString()}`,
    `- **Verdict:** **${verdict}**`,
    `- **Summary:** ${summary.passed ?? 0} PASS / ${summary.skipped ?? 0} SKIP_ENV / ${summary.failed ?? 0} FAIL`,
    '',
    '| Gate | Check | Status | Mode | Notes |',
    '|---|---|---|---|---|',
    ...(summary.gates || []).map(
      (g) => `| ${g.id} | ${g.name} | ${g.status} | ${g.mode || '-'} | ${g.reason || '-'} |`
    ),
    '',
  ].join('\n');
} else {
  const gates = [
    { id: 'TB-040', name: 'api-contracts', script: 'scripts/run-api-contracts.mjs' },
    { id: 'TB-041', name: 'playwright-smoke', script: 'scripts/run-playwright-smoke.mjs' },
    { id: 'TB-042', name: 'a11y-audit', script: 'scripts/run-a11y-audit.mjs' },
    { id: 'TB-043', name: 'perf-budget', script: 'scripts/run-perf-budget.mjs' },
    { id: 'TB-044', name: 'visual-diff', script: 'scripts/run-visual-diff.mjs' },
    { id: 'TB-045', name: 'ai-eval-gate', script: 'scripts/run-ai-eval-gate.mjs' },
  ];
  const rows = gates.map((g) => {
    const full = path.join(repoRoot, g.script);
    if (!fs.existsSync(full)) return { ...g, status: 'PENDING_MERGE' };
    try {
      execFileSync(process.execPath, [full], { cwd: repoRoot, stdio: 'pipe', encoding: 'utf8' });
      return { ...g, status: 'PASS' };
    } catch {
      return { ...g, status: 'FAIL' };
    }
  });
  verdict = rows.some((r) => r.status === 'FAIL') ? 'NO-GO' : 'GO';
  md = [
    '# QA Workstation — Client Evidence Report',
    '',
    `- **Commit:** \`${commit}\``,
    `- **Generated:** ${new Date().toISOString()}`,
    `- **Verdict:** **${verdict}**`,
    '',
    '| Gate | Check | Status |',
    '|---|---|---|',
    ...rows.map((r) => `| ${r.id} | ${r.name} | ${r.status} |`),
    '',
  ].join('\n');
}

if (outPath) {
  const absOut = path.resolve(repoRoot, outPath);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  fs.writeFileSync(absOut, md, 'utf8');
}

console.log(md);
if (verdict === 'NO-GO') process.exit(1);

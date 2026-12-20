import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const outArgIdx = process.argv.indexOf('--out');
const outPath = outArgIdx >= 0 ? process.argv[outArgIdx + 1] : null;

const gates = [
  { id: 'TB-040', name: 'api-contracts', script: 'scripts/run-api-contracts.mjs' },
  { id: 'TB-041', name: 'playwright-smoke', script: 'scripts/run-playwright-smoke.mjs' },
  { id: 'TB-042', name: 'a11y-audit', script: 'scripts/run-a11y-audit.mjs' },
  { id: 'TB-043', name: 'perf-budget', script: 'scripts/run-perf-budget.mjs' },
  { id: 'TB-044', name: 'visual-diff', script: 'scripts/run-visual-diff.mjs' },
  { id: 'TB-045', name: 'ai-eval-gate', script: 'scripts/run-ai-eval-gate.mjs' },
];

let commit = 'unknown';
try {
  commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: repoRoot, encoding: 'utf8' }).trim();
} catch {}

const rows = gates.map((g) => {
  const full = path.join(repoRoot, g.script);
  if (!fs.existsSync(full)) {
    return { ...g, status: 'PENDING_MERGE', exitCode: null };
  }
  try {
    execFileSync(process.execPath, [full], { cwd: repoRoot, stdio: 'pipe', encoding: 'utf8' });
    return { ...g, status: 'PASS', exitCode: 0 };
  } catch (err) {
    return { ...g, status: 'FAIL', exitCode: err.status ?? 1 };
  }
});

const failed = rows.filter((r) => r.status === 'FAIL').length;
const verdict = failed > 0 ? 'NO-GO' : 'GO';

const md = [
  '# QA Workstation — Client Evidence Report (TB-040..TB-046)',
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

if (outPath) {
  fs.mkdirSync(path.dirname(path.resolve(repoRoot, outPath)), { recursive: true });
  fs.writeFileSync(path.resolve(repoRoot, outPath), md, 'utf8');
}

console.log(md);
if (failed > 0) process.exit(1);

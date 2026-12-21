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
import {decision,read} from '../lib/pipeline-proof.mjs';
const summary=read(summaryPath);
const verdict=decision(summary);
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
    ...(Array.isArray(summary.gates)?summary.gates.filter(Boolean):[]).map(
      (g) => `| ${g.id} | ${g.name} | ${g.status} | ${g.mode || '-'} | ${g.reason || '-'} |`
    ),
    '',
  ].join('\n');
if (outPath) {
  const absOut = path.resolve(repoRoot, outPath);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  fs.writeFileSync(absOut, md, 'utf8');
}

console.log(md);
if(verdict!=='GO')process.exit(verdict==='INCOMPLETE'?2:1);

import {writePrivateExport} from '../lib/legacy-private-output.mjs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const outArgIdx = process.argv.indexOf('--out');
const outPath = outArgIdx >= 0 ? process.argv[outArgIdx + 1] : null;
if(!outPath)throw Error('LEGACY_PRIVATE_OUTPUT_REQUIRED');
const summaryArgIdx = process.argv.indexOf('--summary');
const summaryRel = summaryArgIdx >= 0 ? process.argv[summaryArgIdx + 1] : 'artifacts/pipeline-latest/summary.json';
const summaryPath = path.resolve(repoRoot, summaryRel);

let commit = 'unknown';
try {
  commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: repoRoot, encoding: 'utf8' }).trim();
} catch {}

let md = '';
import {decision,read} from '../lib/pipeline-proof.mjs';
import {publicMarkdownText,publicCount,publicGateId} from '../lib/public-report-text.mjs';
import {assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';
const summary=read(summaryPath);
const verdict=decision(summary);
  md = [
    '# QA Workstation — Client Evidence Report',
    '',
    `- **Commit:** \`${commit}\``,
    `- **Generated:** ${new Date().toISOString()}`,
    `- **Verdict:** **${verdict}**`,
    `- **Summary:** ${publicCount(summary.passed)} PASS / ${publicCount(summary.skipped)} SKIP_ENV / ${publicCount(summary.failed)} FAIL`,
    '',
    '| Gate | Check | Status | Mode | Notes |',
    '|---|---|---|---|---|',
    ...(Array.isArray(summary.gates)?summary.gates.filter(Boolean):[]).map(
      (g) => `| ${publicGateId(g.id)} | ${publicMarkdownText(g.name)} | ${['PASS','SKIP_ENV','FAIL'].includes(g.status)?g.status:'FAIL'} | ${publicMarkdownText(g.mode)} | ${publicMarkdownText(g.reason)} |`
    ),
    '',
  ].join('\n');
// Check the actual rendered report before either file or console output.
assertClientArtifactText(md);
const absOut=path.resolve(repoRoot,outPath);
writePrivateExport(absOut,Buffer.from(md,'utf8'));
console.log('Evidence report: '+verdict);
if(verdict!=='GO')process.exit(verdict==='INCOMPLETE'?2:1);

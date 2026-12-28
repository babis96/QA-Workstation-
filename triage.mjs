import fs from 'fs';
import path from 'node:path';
import {writePrivateExport} from './lib/legacy-private-output.mjs';
import {classifyFailure} from './lib/competitive-triage.mjs';
import {scrub,cleanText} from './lib/phase-privacy.mjs';
import {publicCount,publicMarkdownText} from './lib/public-report-text.mjs';
import {assertClientArtifactText} from './lib/client-artifact-privacy.mjs';

if(process.env.QA_ENABLE_PAID_TRIAGE==='1'){
 console.error('LEGACY_PAID_TRIAGE_DISABLED');process.exit(2);
}
const r = JSON.parse(fs.readFileSync('results.json', 'utf8'));
const fails = [];
const warns = [];
const walk = s => {
  for (const sp of s.specs || []) for (const t of sp.tests) {
    for (const a of t.annotations || []) if (a.type === 'προειδοποίηση') warns.push({ title: sp.title, project: t.projectName, text: a.description });
    if (t.status === 'unexpected' || t.status === 'flaky') {
      const last = t.results?.at(-1) ?? {};
      const err = (last.error?.message || '').replace(/\u001b\[[0-9;]*m/g, '').slice(0, 900);
      fails.push({ title: sp.title, project: t.projectName, status: t.status, err });
    }
  }
  for (const c of s.suites || []) walk(c);
};
for (const s of r.suites || []) walk(s);
// Local classification uses redacted observations.
const shown = scrub(fails.slice(0, 20));

const st = r.stats || {};
let md = `## Αποτέλεσμα QA\n\nΠέρασαν: ${publicCount(st.expected)} · Απέτυχαν: ${publicCount(st.unexpected ?? fails.filter(f => f.status === 'unexpected').length)} · Ασταθή: ${publicCount(st.flaky)} · Παραλείφθηκαν: ${publicCount(st.skipped)}\n\n`;
shown.forEach(f => {
  md += `### ${f.status === 'flaky' ? '⚠️ Ασταθές' : '❌ Αποτυχία'}: ${publicMarkdownText(f.title)} (${publicMarkdownText(f.project)})\n`;
  const local=classifyFailure(f);
  md += 'Offline υπόθεση: '+local.category+' · '+local.severity+' · '+local.reason+' (μη επιβεβαιωμένη)\n\n';
  md += '```\n' + cleanText(f.err).replace(/```/g,'[REDACTED]') + '\n```\n';
});
if (warns.length) {
  md += '\n### ⚠️ Προειδοποιήσεις (δεν μετρούν ως αποτυχία)\n';
  for (const w of [...new Map(warns.map(w => [w.title + w.text, w])).values()]) md += `- ${publicMarkdownText(w.title)} (${publicMarkdownText(w.project)}): ${publicMarkdownText(w.text)}\n`;
}
if (fails.length > shown.length) md += `\n...και ${fails.length - shown.length} ακόμα.\n`;
md += '\nΒίντεο, screenshots και trace: δες το artifact "playwright-report" στο run.\n';
// Keep the report out of repository files, CI summaries and console logs.
assertClientArtifactText(md);
const outIndex=process.argv.indexOf('--out');
const out=outIndex>=0?process.argv[outIndex+1]:
 (process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT?path.join(process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT,'report.md'):null);
if(!out)throw Error('LEGACY_PRIVATE_OUTPUT_REQUIRED');
writePrivateExport(path.resolve(out),Buffer.from(md,'utf8'));
console.log('Local triage report saved.');

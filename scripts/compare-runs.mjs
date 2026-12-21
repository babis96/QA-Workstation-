// ΤΒ-025/033 · Σύγκριση δύο εκτελέσεων, πρόταση go/no-go, κύκλος ζωής και SLA ευρημάτων.
// node scripts/compare-runs.mjs prev.json curr.json [--required checkout.spec.ts,pricing.spec.ts] [--state state.json] [--write-state] [--json] [--gate] [--issues]
// Για πρώτη εκτέλεση χωρίς προηγούμενη: χρησιμοποίησε "-" στη θέση του prev.json.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const F = createRequire(import.meta.url)('../lib/findings.cjs');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const [prevFile, currFile] = args.filter((a, i) => !a.startsWith('--') && !['--required', '--state'].includes(args[i - 1]));
if (!prevFile || !currFile) { console.error('Χρήση: node scripts/compare-runs.mjs <prev.json|-> <curr.json> [--required a.spec.ts,b.spec.ts] [--state s.json] [--write-state] [--json] [--gate] [--issues]'); process.exit(2); }
const load = f => {
  try { return JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')); }
  catch { console.error('INCOMPLETE: unreadable report or state'); process.exit(2); }
};
const currReport = load(currFile), curr = F.extractFindings(currReport), prev = prevFile === '-' ? [] : F.extractFindings(load(prevFile));
const required = (opt('required') || '').split(',').filter(Boolean), cov = F.coverage(currReport, required);
const proof = F.evidence(currReport);
const cmp = F.compare(prev, curr, proof);
const nowIso = new Date().toISOString(), stateFile = opt('state');
const saved=stateFile && fs.existsSync(stateFile) ? load(stateFile) : { findings:{} };
const before=F.updateState(saved,prev.filter(f=>!saved.findings[f.id]),nowIso).state;
const { state, events }=F.updateState(before,curr,nowIso,proof);
const pending=events.filter(e=>e.type==='pending-retest');
const v=F.verdict({curr,cov,pending,incomplete:!proof.size || [...proof.values()].some(ps=>[...ps.values()].includes(false))});
const sla = Object.entries(state.findings).filter(([, e]) => e.status !== 'fixed').map(([id, e]) => ({ id, severity: e.severity, title: e.title, ...F.slaStatus(e, Date.now()) }));
if (args.includes('--write-state') && stateFile) fs.writeFileSync(stateFile, JSON.stringify(state, null, 2));
const out = { verdict: v.verdict, reasons: v.reasons, coverage: cov, new: cmp.new, recurring: cmp.recurring, fixed: events.filter(e=>e.type==='fixed'), pending, events, sla };
if (args.includes('--json')) console.log(JSON.stringify(out, null, 2));
else {
  console.log(`Πρόταση: ${v.verdict.toUpperCase()}${v.reasons.length ? ' · ' + v.reasons.join(' · ') : ''}  (η τελική απόφαση είναι ανθρώπινη)`);
  console.log(`Νέα: ${cmp.new.length} · επανερχόμενα/ανοιχτά: ${cmp.recurring.length} · διορθώθηκαν: ${cmp.fixed.length}`);
  for (const c of cov) console.log(`  κάλυψη ${c.file}: ${c.state}`);
  for (const f of cmp.new) console.log(`  ΝΕΟ [${f.severity}] ${f.title}`);
  for (const s of sla.filter(s => s.overdue)) console.log(`  ΕΚΠΡΟΘΕΣΜΟ [${s.severity}] ${s.title} (προθεσμία ${s.due})`);
}
if (args.includes('--issues')) for (const [id, e] of Object.entries(state.findings).filter(([, e]) => e.status !== 'fixed')) console.log('ISSUE ' + JSON.stringify(F.issueDraft(id, e)));
process.exit(args.includes('--gate') ? v.code : 0);
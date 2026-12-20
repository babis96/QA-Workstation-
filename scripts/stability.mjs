// ΤΒ-016 · Ταξινόμηση σταθερότητας από πολλές εκτελέσεις: node scripts/stability.mjs run1.json run2.json [run3.json] [--quarantine quarantine.json] [--confirm-at 2] [--json] [--strict]
import fs from 'node:fs';
import { createRequire } from 'node:module';
const { readResults, classify } = createRequire(import.meta.url)('../lib/stability.cjs');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const files = args.filter((a, i) => !a.startsWith('--') && !['--quarantine', '--confirm-at'].includes(args[i - 1]));
if (files.length < 1) { console.error('Χρήση: node scripts/stability.mjs run1.json run2.json [...] [--quarantine q.json] [--confirm-at 2] [--json] [--strict]'); process.exit(2); }
const runs = files.map(f => readResults(JSON.parse(fs.readFileSync(f, 'utf8'))));
const quarantine = opt('quarantine') ? JSON.parse(fs.readFileSync(opt('quarantine'), 'utf8')) : [];
const r = classify(runs, { confirmAt: Number(opt('confirm-at') || 2), quarantine });
if (args.includes('--json')) console.log(JSON.stringify(r, null, 2));
else {
  const c = r.counts;
  console.log(`Εκτελέσεις: ${r.runs} · έλεγχοι: ${r.total} · σταθεροί: ${c['stable-pass']} · επιβεβαιωμένες βλάβες: ${c.confirmed} · μη επιβεβαιωμένες: ${c.unconfirmed} · ασταθείς: ${c.unstable} · σε καραντίνα: ${c.quarantined}`);
  for (const i of r.items) console.log(`  ${i.category.toUpperCase()} · ${i.key} · αποτυχία ${Math.round(i.failRate * 100)}% (${i.runs.join(', ')})`);
  for (const s of r.staleQuarantine) console.log(`  ΚΑΡΑΝΤΙΝΑ · ${s.key} · ${s.reason}`);
}
process.exit(args.includes('--strict') && (r.counts.confirmed || r.counts.unstable || r.staleQuarantine.length) ? 1 : 0);
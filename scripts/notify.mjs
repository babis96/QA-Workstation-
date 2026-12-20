// ΤΒ-023 · Ειδοποιήσεις από γεγονότα ευρημάτων (έξοδος του compare-runs --json). Προεπιλογή: dry-run, δεν στέλνει τίποτα.
// node scripts/notify.mjs --events out.json --policy policy.json --state notify-state.json [--send]
// Webhooks μόνο από μεταβλητές περιβάλλοντος: QA_SLACK_WEBHOOK, QA_TEAMS_WEBHOOK (ποτέ σε αρχεία).
import fs from 'node:fs';
import { createRequire } from 'node:module';
const N = createRequire(import.meta.url)('../lib/notify.cjs');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
if (!opt('events')) { console.error('Χρήση: node scripts/notify.mjs --events out.json [--policy p.json] [--state s.json] [--send]'); process.exit(2); }
const read = (f, d) => f && fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d;
const events = read(opt('events'), {}).events || [];
const r = N.plan({ events, state: read(opt('state'), {}), policy: read(opt('policy'), {}) });
let failed = 0;
for (const m of r.messages) {
  console.log(`${args.includes('--send') ? 'ΑΠΟΣΤΟΛΗ' : 'DRY-RUN'} · ${m.kind} → ${m.to}\n${N.text(m)}\n`);
  if (!args.includes('--send')) continue;
  for (const [env, fmt] of [['QA_SLACK_WEBHOOK', N.slackPayload], ['QA_TEAMS_WEBHOOK', N.teamsPayload]]) {
    if (!process.env[env]) continue;
    try { const s = await N.post(process.env[env], fmt(m)); if (s >= 300) { failed++; console.error(`${env}: απάντηση ${s}`); } } catch (e) { failed++; console.error(`${env}: ${e.name}`); }
  }
}
if (r.skipped.length) console.log(`Παραλείφθηκαν ως διπλότυπα: ${r.skipped.length}`);
if (args.includes('--send') && opt('state') && !failed) fs.writeFileSync(opt('state'), JSON.stringify(r.state, null, 2));
process.exit(failed ? 1 : 0);
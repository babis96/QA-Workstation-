// ΤΒ-023 · Ειδοποιήσεις από γεγονότα ευρημάτων (έξοδος του compare-runs --json). Προεπιλογή: dry-run, δεν στέλνει τίποτα.
// node scripts/notify.mjs --events out.json --policy policy.json --state notify-state.json [--send]
// Webhooks μόνο από μεταβλητές περιβάλλοντος: QA_SLACK_WEBHOOK, QA_TEAMS_WEBHOOK (ποτέ σε αρχεία).
import fs from 'node:fs';
import {scrub} from '../lib/phase-privacy.mjs';
import {assertClientArtifactValues,assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';
import { createRequire } from 'node:module';
const N = createRequire(import.meta.url)('../lib/notify.cjs');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
if (!opt('events')) { console.error('Χρήση: node scripts/notify.mjs --events out.json [--policy p.json] [--state s.json] [--send]'); process.exit(2); }
const read = (f, d) => {
  try{return f && fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d;}
  catch{throw Error('NOTIFICATION_INPUT_INVALID');}
};
const events = scrub(read(opt('events'), {}).events || []);
let r;
try{r=N.plan({events,state:scrub(read(opt('state'),{})),policy:read(opt('policy'),{})});}
catch{throw Error('NOTIFICATION_PLAN_INVALID');}
// Prepare and validate every message before any optional external send.
const prepared=r.messages.map(m=>({message:m,slack:N.slackPayload(m),teams:N.teamsPayload(m)}));
assertClientArtifactValues({result:r,payloads:prepared});
for(const p of prepared)assertClientArtifactText(N.text(p.message));
let failed = 0;
for (const p of prepared) {
  const m=p.message;
  console.log(`${args.includes('--send') ? 'ΑΠΟΣΤΟΛΗ' : 'DRY-RUN'} · ${m.kind} → ${m.to}\n${N.text(m)}\n`);
  if (!args.includes('--send')) continue;
  for (const [env, fmt] of [['QA_SLACK_WEBHOOK', p.slack], ['QA_TEAMS_WEBHOOK', p.teams]]) {
    if (!process.env[env]) continue;
    try { const s = await N.post(process.env[env], fmt); if (s >= 300) { failed++; console.error(`${env}: απάντηση ${s}`); } } catch (e) { failed++; console.error(`${env}: ${e.name}`); }
  }
}
if (r.skipped.length) console.log(`Παραλείφθηκαν ως διπλότυπα: ${r.skipped.length}`);
if (args.includes('--send') && opt('state') && !failed) fs.writeFileSync(opt('state'), JSON.stringify(r.state, null, 2),{mode:0o600});
process.exit(failed ? 1 : 0);
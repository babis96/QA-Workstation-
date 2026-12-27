// ΤΒ-023 · Ειδοποιήσεις από γεγονότα ευρημάτων (έξοδος του compare-runs --json). Προεπιλογή: dry-run, δεν στέλνει τίποτα.
// node scripts/notify.mjs --events out.json --policy policy.json --state notify-state.json
// Live sending requires a separate approved delivery integration.
import fs from 'node:fs';
import {scrub} from '../lib/phase-privacy.mjs';
import {assertClientArtifactValues,assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';
import { createRequire } from 'node:module';
const N = createRequire(import.meta.url)('../lib/notify.cjs');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
if(args.includes('--send')){
 console.error('NOTIFICATION_SEND_REQUIRES_APPROVED_DELIVERY');process.exit(2);
}
if (!opt('events')) { console.error('Χρήση: node scripts/notify.mjs --events out.json [--policy p.json] [--state s.json]'); process.exit(2); }
const read = (f, d) => {
  try{return f && fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d;}
  catch{throw Error('NOTIFICATION_INPUT_INVALID');}
};
const events = scrub(read(opt('events'), {}).events || []);
let r;
try{r=N.plan({events,state:scrub(read(opt('state'),{})),policy:read(opt('policy'),{})});}
catch{throw Error('NOTIFICATION_PLAN_INVALID');}
// Prepare and validate every dry-run message.
const prepared=r.messages.map(m=>({message:m,slack:N.slackPayload(m),teams:N.teamsPayload(m)}));
assertClientArtifactValues({result:r,payloads:prepared});
for(const p of prepared)assertClientArtifactText(N.text(p.message));
for(const p of prepared){
 const m=p.message;
 console.log(`DRY-RUN · ${m.kind} → ${m.to}\n${N.text(m)}\n`);
}
if(r.skipped.length)console.log(`Παραλείφθηκαν ως διπλότυπα: ${r.skipped.length}`);


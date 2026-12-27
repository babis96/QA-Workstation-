'use strict';
// ΤΒ-023 · Ειδοποιήσεις: κατάργηση διπλότυπων, δρομολόγηση ανά σοβαρότητα, ώρες ησυχίας, περιοδική σύνοψη.
// Καθαρή λογική: δέχεται γεγονότα και κατάσταση, επιστρέφει μηνύματα και νέα κατάσταση. Δεν στέλνει τίποτα μόνη της.
const hourIn = (now, tz) => Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: tz }).format(now)) % 24;
const inQuiet = (h, { from, to }) => from === to ? false : from < to ? h >= from && h < to : h >= from || h < to;

function plan({ events, state, policy, now = new Date() }) {
  const p = { dedupeHours: 168, digestHours: 24, immediate: ['critical'], quiet: { from: 22, to: 7, tz: 'UTC' }, ...policy };
  const next = { sent: { ...(state?.sent || {}) }, pending: { ...(state?.pending || {}) }, lastDigest: state?.lastDigest || null };
  const nowMs = now.getTime(), quiet = inQuiet(hourIn(now, p.quiet.tz), p.quiet), messages = [], skipped = [];
  const rank = s => ['critical', 'high', 'medium', 'low'].indexOf(s);
  for (const e of events.filter(e => e.type !== 'fixed')) {
    const prior = next.sent[e.id], fresh = !prior || nowMs - Date.parse(prior.at) > p.dedupeHours * 36e5;
    const escalated = prior && rank(e.severity) < rank(prior.severity);
    if (e.type === 'recurring' && !fresh && !escalated) { skipped.push({ id: e.id, reason: 'διπλότυπο μέσα στο όριο' }); continue; }
    if (p.immediate.includes(e.severity)) {
      messages.push({ kind: 'immediate', to: quiet ? 'onCall' : 'default', severity: e.severity, items: [e] });
      next.sent[e.id] = { at: now.toISOString(), severity: e.severity }; delete next.pending[e.id];
    } else if (!(e.id in next.pending) || e.type !== 'recurring') next.pending[e.id] = e;
  }
  const due = !next.lastDigest || nowMs - Date.parse(next.lastDigest) >= p.digestHours * 36e5;
  const items = Object.values(next.pending);
  if (items.length && due && !quiet) {
    messages.push({ kind: 'digest', to: 'default', severity: 'digest', items });
    for (const i of items) next.sent[i.id] = { at: now.toISOString(), severity: i.severity };
    next.pending = {}; next.lastDigest = now.toISOString();
  }
  return { messages, skipped, state: next, quiet };
}

const labelOf = e => ({ new: 'νέο', reopened: 'επανήλθε', recurring: 'ανοιχτό' }[e.type] || e.type);
function text(m) {
  const head = m.kind === 'immediate' ? `ΚΡΙΣΙΜΟ εύρημα QA` : `Σύνοψη ευρημάτων QA (${m.items.length})`;
  return `${head}\n` + m.items.map(i => `• [${i.severity}] ${i.title} · ${labelOf(i)}`).join('\n');
}
const slackPayload = m => ({ text: text(m) });
const teamsPayload = m => ({ '@type': 'MessageCard', '@context': 'http://schema.org/extensions', summary: text(m).split('\n')[0], themeColor: m.kind === 'immediate' ? 'D13438' : '0078D4', title: text(m).split('\n')[0], text: text(m).split('\n').slice(1).join('\n\n') });

// Only a server owned by this process can receive a fixture notification.
// Production delivery requires a separately approved integration.
async function post(url,payload,server){
 const {Server}=require('node:http');
 const target=new URL(url),address=server instanceof Server&&server.listening?server.address():null;
 if(!address||typeof address!=='object'||address.address!=='127.0.0.1'||
  target.protocol!=='http:'||target.hostname!=='127.0.0.1'||Number(target.port)!==address.port||
  target.username||target.password||target.search||target.hash)
  throw Error('NOTIFICATION_FIXTURE_SERVER_REQUIRED');
 const body=JSON.stringify(payload);
 if(typeof body!=='string'||Buffer.byteLength(body)>65536)throw Error('NOTIFICATION_PAYLOAD_INVALID');
 const r=await fetch(target,{method:'POST',headers:{'content-type':'application/json'},
  body,redirect:'error',signal:AbortSignal.timeout(10000)});
 return r.status;
}

module.exports = { plan, slackPayload, teamsPayload, text, post, inQuiet };
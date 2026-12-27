// Έλεγχος ετοιμότητας ανάθεσης πελάτη πριν από οποιοδήποτε τρέξιμο. Δεν εκτελεί δοκιμές.
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {randomUUID} from 'node:crypto';
import {assertFixtureTarget} from '../lib/qbe-execution-gateway.mjs';
const require=createRequire(import.meta.url);
export async function reservedPreflightHead(url) {
  assertFixtureTarget(url);
  const policyPath=process.env.QBE_LOCAL_POLICY;
  if (!policyPath) throw Error('QBE_RESERVATION_POLICY_REQUIRED');
  const policy=JSON.parse(fs.readFileSync(policyPath,'utf8'));
  if (!path.isAbsolute(policy.storePath || '')) throw Error('QBE_ABSOLUTE_STORE_REQUIRED');
  if (!Number.isSafeInteger(policy.request?.requests) || policy.request.requests < 1) throw Error('QBE_INVALID_REQUEST_BUDGET');
  const {openStore}=require('../lib/qbe-store.cjs');
  const {runReservedClient}=require('../lib/client-scheduler.cjs');
  const store=openStore(policy.storePath);
  try {
    const outcome=await runReservedClient({store,scope:policy.scope,token:randomUUID(),request:policy.request,limits:policy.limits,execute:monitor=>fetch(url,{method:'HEAD',redirect:'manual',signal:AbortSignal.any([monitor.signal,AbortSignal.timeout(10000)])})});
    if(outcome.status!=='EXECUTED') throw Error('QBE_RESERVATION_DENIED');
    return outcome.result;
  } finally {store.close();}
}

import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ID_RE = /^[a-z0-9][a-z0-9-]{1,40}$/;
export const ENV_RE = /^[a-z0-9][a-z0-9-]{1,19}$/;
export const SELECTORS = ['search', 'product', 'variant', 'quantity', 'add', 'cart', 'sku', 'cartVariant', 'cartQuantity', 'subtotal', 'currency', 'checkout', 'form'];
const PROD_RE = /^(prod|production|live)$/;
const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);
const SECRET_RE = /(api[_-]?key|secret|token|passw(or)?d)\s*[:=]\s*\S+/i;

function strings(v, p = '$', out = []) {
  if (typeof v === 'string') out.push([p, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => strings(x, `${p}[${i}]`, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) strings(x, `${p}.${k}`, out);
  return out;
}

export function checkBaseUrl(raw) {
  let u;
  try { u = new URL(raw); } catch { return { error: 'άκυρο baseURL' }; }
  if (u.username || u.password) return { error: 'το baseURL δεν επιτρέπεται να περιέχει στοιχεία σύνδεσης' };
  const loop = LOOPBACK.has(u.hostname);
  if (u.protocol !== 'https:' && !(u.protocol === 'http:' && loop)) return { error: 'το baseURL πρέπει να είναι https (http μόνο σε loopback)' };
  return { url: u, loopback: loop };
}

export async function preflight(dir, { online = false } = {}) {
  const errors = [], warnings = [];
  const read = f => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { errors.push(`${f}: δεν διαβάζεται (${e.code || 'άκυρο JSON'})`); return null; } };
  const cfg = read('sites.json'), pilot = read('pilot.json');
  if (!cfg || !pilot) return { errors, warnings };
  if (!Array.isArray(cfg.sites) || cfg.sites.length !== 1) { errors.push('sites.json: μία ανάθεση ανά αρχείο (ένα site), για απομόνωση πελατών'); return { errors, warnings }; }
  const site = cfg.sites[0], scope = site.checkoutScope;
  for (const [p, v] of strings(cfg)) {
    if (/\bTODO\b/.test(v)) errors.push(`ανολοκλήρωτο πεδίο ${p}`);
    if (SECRET_RE.test(v)) warnings.push(`πιθανό μυστικό σε ${p}: χρησιμοποίησε secrets, όχι αρχεία`);
  }
  const b = checkBaseUrl(site.baseURL);
  if (b.error) errors.push(b.error); else if (b.loopback) warnings.push('loopback baseURL: κατάλληλο μόνο για fixture');
  if (!scope) { errors.push('λείπει το checkoutScope'); return { errors, warnings }; }
  if (!ID_RE.test(scope.clientId || '')) errors.push('άκυρο clientId');
  if (!ENV_RE.test(scope.environment || '')) errors.push('άκυρο environment');
  else if (PROD_RE.test(scope.environment)) errors.push('το περιβάλλον παραγωγής δεν επιτρέπεται: ιδιωτικό staging μόνο');
  if (!scope.revision) errors.push('λείπει το revision');
  const journeys = Array.isArray(scope.journeys) ? scope.journeys : [];
  if (!journeys.length) errors.push('καμία διαδρομή στο checkoutScope');
  const seen = new Set();
  for (const j of journeys) {
    const id = j?.id || '(χωρίς id)';
    if (!j?.id || seen.has(j.id)) errors.push(`διπλότυπο ή κενό id διαδρομής: ${id}`);
    seen.add(j?.id);
    if (typeof j?.required !== 'boolean') errors.push(`${id}: το required πρέπει να είναι true/false`);
    for (const k of ['sku', 'variant', 'subtotal']) if (!String(j?.[k] ?? '').trim()) errors.push(`${id}: λείπει το ${k}`);
    if (!/^[A-Z]{3}$/.test(j?.currency || '')) errors.push(`${id}: άκυρο νόμισμα`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(j?.approvedOn || '')) errors.push(`${id}: άκυρη ημερομηνία έγκρισης`);
    if (!Number.isInteger(j?.quantity) || j.quantity < 1) errors.push(`${id}: άκυρη ποσότητα`);
    for (const k of SELECTORS) if (!String(j?.selectors?.[k] ?? '').trim()) errors.push(`${id}: λείπει selector ${k}`);
    if (b.url) { try { if (new URL(j.path, b.url).origin !== b.url.origin) errors.push(`${id}: η διαδρομή βγαίνει εκτός origin`); } catch { errors.push(`${id}: άκυρο path`); } }
  }
  for (const k of ['clientId', 'environment', 'revision']) if (pilot[k] !== scope[k]) errors.push(`το ${k} διαφέρει μεταξύ sites.json και pilot.json`);
  const required = journeys.filter(j => j.required === true).map(j => j.id).sort();
  const agreed = [...(pilot.agreedJourneys || [])].sort();
  if (JSON.stringify(required) !== JSON.stringify(agreed)) errors.push('οι υποχρεωτικές διαδρομές του sites.json διαφέρουν από το agreedJourneys του pilot.json');
  if (!required.length) warnings.push('καμία υποχρεωτική διαδρομή: δεν υπάρχει κάλυψη προς αγορά');
  if (pilot.consent?.customerConsented !== true || pilot.consent?.privateStaging !== true) errors.push('δεν έχει καταγραφεί συναίνεση πελάτη και ιδιωτικό staging στο pilot.json');
  if (site.login && !process.env.QA_USER) warnings.push('ορίστηκε login αλλά λείπει το secret QA_USER');
  if (online && b.url && errors.length === 0 && warnings.every(w => w === 'loopback baseURL: κατάλληλο μόνο για fixture')) {
    try {
      const r = await reservedPreflightHead(b.url);
      const loc = r.headers.get('location');
      if (r.status >= 300 && r.status < 400 && loc && new URL(loc, b.url).origin !== b.url.origin) errors.push('QBE_REDIRECT_BLOCKED');
      else if ([401, 403, 429].includes(r.status)) errors.push(`QBE_ACCESS_BLOCKED_${r.status}`);
      else if (r.status < 200 || r.status >= 300) errors.push(`το site απάντησε ${r.status}`);
    } catch (e) { errors.push('το site δεν είναι προσβάσιμο: ' + (e.cause?.code || e.message || e.name)); }
  }
  return { errors, warnings };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const dir = process.argv[2];
  if (!dir) { console.error('Χρήση: node scripts/preflight.mjs clients/<πελάτης>-<περιβάλλον> [--online]'); process.exit(2); }
  const r = await preflight(dir, { online: process.argv.includes('--online') });
  r.warnings.forEach(w => console.log('ΠΡΟΣΟΧΗ · ' + w));
  r.errors.forEach(e => console.log('ΛΑΘΟΣ · ' + e));
  console.log(r.errors.length ? `ΔΕΝ είναι έτοιμο (${r.errors.length} εκκρεμότητες).` : 'Έτοιμο για εκτέλεση.');
  process.exit(r.errors.length ? 1 : 0);
}
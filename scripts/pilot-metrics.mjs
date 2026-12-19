// ΤΒ-015 · Μετρικές και πύλη αποδοχής πιλότου. Οι άγνωστες τιμές παραμένουν άγνωστες.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

export const UNKNOWN = 'άγνωστο';
const STATES = ['examined', 'confirmed', 'rejected'];
const CAUSES = ['store-fault', 'missing-data', 'access-blocked', 'runner-fault'];
const isoOk = v => v === null || (typeof v === 'string' && !Number.isNaN(Date.parse(v)));
const boolOrNull = v => v === null || typeof v === 'boolean';
const strList = v => Array.isArray(v) && v.every(x => typeof x === 'string' && x.trim());

export function validate(p) {
  const e = [];
  if (!p || typeof p !== 'object') return ['το αρχείο πιλότου δεν είναι αντικείμενο JSON'];
  for (const k of ['clientId', 'environment', 'revision']) if (typeof p[k] !== 'string' || !p[k].trim()) e.push(`λείπει το ${k}`);
  if (!strList(p.agreedJourneys) || !p.agreedJourneys.length) e.push('agreedJourneys: μη κενή λίστα id');
  if (!strList(p.completedJourneys)) e.push('completedJourneys: λίστα id');
  if (!Array.isArray(p.blockedJourneys)) e.push('blockedJourneys: λίστα');
  if (!Array.isArray(p.findings)) e.push('findings: λίστα');
  if (e.length) return e;
  const agreed = new Set(p.agreedJourneys);
  if (agreed.size !== p.agreedJourneys.length) e.push('διπλότυπα στο agreedJourneys');
  for (const id of p.completedJourneys) if (!agreed.has(id)) e.push(`ολοκληρωμένη διαδρομή εκτός συμφωνίας: ${id}`);
  for (const b of p.blockedJourneys) {
    if (!agreed.has(b?.id)) e.push(`μπλοκαρισμένη διαδρομή εκτός συμφωνίας: ${b?.id}`);
    if (!CAUSES.includes(b?.cause)) e.push(`άγνωστη αιτία για ${b?.id}`);
    if (p.completedJourneys.includes(b?.id)) e.push(`η ${b?.id} δεν μπορεί να είναι και ολοκληρωμένη και μπλοκαρισμένη`);
  }
  const ids = new Set();
  for (const f of p.findings) {
    if (!f?.id || ids.has(f.id)) e.push(`εύρημα χωρίς μοναδικό id: ${f?.id}`);
    ids.add(f?.id);
    if (!STATES.includes(f?.state)) e.push(`άκυρη κατάσταση ευρήματος ${f?.id}`);
    if (!(f?.triageMinutes === null || (Number.isFinite(f?.triageMinutes) && f.triageMinutes >= 0))) e.push(`άκυρος χρόνος διαλογής ${f?.id}`);
    if (!boolOrNull(f?.reproducedByDeveloper)) e.push(`άκυρο reproducedByDeveloper ${f?.id}`);
    if (f?.reproducedByDeveloper === true && f?.state !== 'confirmed') e.push(`αναπαραγωγή από developer σε μη επιβεβαιωμένο εύρημα ${f.id}`);
  }
  const t = p.timeline || {};
  if (!isoOk(t.agreedAt ?? null) || !isoOk(t.deliveredAt ?? null)) e.push('timeline: άκυρη ημερομηνία');
  else if (t.agreedAt && t.deliveredAt && Date.parse(t.deliveredAt) < Date.parse(t.agreedAt)) e.push('timeline: η παράδοση προηγείται της ανάθεσης');
  if (p.retest != null) {
    const f = p.findings.find(x => x?.id === p.retest.findingId);
    if (!f || f.state !== 'confirmed') e.push('retest: το εύρημα πρέπει να είναι επιβεβαιωμένο');
    if (!boolOrNull(p.retest.cleanRepeat)) e.push('retest.cleanRepeat: true, false ή null');
  }
  if (!boolOrNull(p.ownerExplainedOutOfCoverage ?? null)) e.push('ownerExplainedOutOfCoverage: true, false ή null');
  return e;
}

const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

export function compute(p) {
  const errors = validate(p);
  if (errors.length) return { errors };
  const done = new Set(p.completedJourneys);
  const uncovered = p.agreedJourneys.filter(id => !done.has(id));
  const confirmed = p.findings.filter(f => f.state === 'confirmed');
  const triage = p.findings.map(f => f.triageMinutes).filter(v => v !== null);
  const t = p.timeline || {};
  const hours = t.agreedAt && t.deliveredAt ? (Date.parse(t.deliveredAt) - Date.parse(t.agreedAt)) / 36e5 : null;
  const metrics = {
    journeys: `${done.size}/${p.agreedJourneys.length}`,
    uncovered,
    blocked: p.blockedJourneys,
    findings: `${confirmed.length}/${p.findings.length}`,
    triageMedianMinutes: triage.length ? median(triage) : UNKNOWN,
    triageKnown: `${triage.length}/${p.findings.length}`,
    hoursToDelivery: hours === null ? UNKNOWN : Math.round(hours * 10) / 10,
    developerReproduced: `${confirmed.filter(f => f.reproducedByDeveloper === true).length}/${confirmed.length}`,
    developerUnknown: confirmed.filter(f => f.reproducedByDeveloper === null).length,
  };
  const sameFindingRetested = p.retest?.cleanRepeat === true &&
    confirmed.some(f => f.id === p.retest.findingId && f.reproducedByDeveloper === true);
  const criteria = [
    ['Συναίνεση πελάτη και ιδιωτικό staging', p.consent?.customerConsented === true && p.consent?.privateStaging === true],
    ['Όλες οι συμφωνημένες διαδρομές ολοκληρώθηκαν', uncovered.length === 0],
    ['Ο developer του πελάτη αναπαρήγαγε επιβεβαιωμένο εύρημα', confirmed.some(f => f.reproducedByDeveloper === true)],
    ['Έγινε παράδοση αναφοράς', Boolean(t.deliveredAt)],
    ['Καθαρός επανέλεγχος του ίδιου ευρήματος που αναπαρήγαγε ο developer', sameFindingRetested],
    ['Ο ιδιοκτήτης εξήγησε τι έμεινε εκτός κάλυψης', p.ownerExplainedOutOfCoverage === true],
  ].map(([name, ok]) => ({ name, ok }));
  return { errors: [], metrics, criteria, passed: criteria.every(c => c.ok) };
}

export function render(r) {
  if (r.errors.length) return 'ΑΚΥΡΟ αρχείο πιλότου:\n' + r.errors.map(x => ' - ' + x).join('\n');
  const m = r.metrics;
  return [
    `Διαδρομές ολοκληρωμένες/συμφωνημένες: ${m.journeys}` + (m.uncovered.length ? ` (ακάλυπτες: ${m.uncovered.join(', ')})` : ''),
    ...m.blocked.map(b => `  μπλοκαρισμένη: ${b.id} · αιτία ${b.cause}`),
    `Ευρήματα επιβεβαιωμένα/εξετασμένα: ${m.findings}`,
    `Χρόνος διαλογής (διάμεσος): ${m.triageMedianMinutes} λεπτά · γνωστές τιμές ${m.triageKnown}`,
    `Χρόνος έως παράδοση: ${m.hoursToDelivery} ώρες`,
    `Αναπαραγωγή από developer: ${m.developerReproduced}` + (m.developerUnknown ? ` · άγνωστο σε ${m.developerUnknown}` : ''),
    '', 'Πύλη ΤΒ-015:', ...r.criteria.map(c => `  [${c.ok ? 'x' : ' '}] ${c.name}`),
    ...(m.findings === '0/0' ? ['Δεν παρατηρήθηκε κύκλος διόρθωσης: δεν καταγράφηκαν ευρήματα.'] : []),
    '', r.passed ? 'ΠΕΡΑΣΕ η πύλη του πιλότου.' : 'ΔΕΝ πέρασε η πύλη του πιλότου (εκκρεμούν κριτήρια).',
  ].join('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [file, ...flags] = process.argv.slice(2);
  if (!file) { console.error('Χρήση: node scripts/pilot-metrics.mjs pilot/pilot.json [--json] [--strict]'); process.exit(2); }
  const r = compute(JSON.parse(fs.readFileSync(file, 'utf8')));
  console.log(flags.includes('--json') ? JSON.stringify(r, null, 2) : render(r));
  if (r.errors.length || (flags.includes('--strict') && !r.passed)) process.exit(1);
}
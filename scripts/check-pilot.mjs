// Αποδεικνύει ότι η πύλη του ΤΒ-015 δεν περνά χωρίς πραγματικά στοιχεία πιλότου.
import assert from 'node:assert/strict';
import { compute, render, UNKNOWN } from './pilot-metrics.mjs';

const base = () => ({
  clientId: 'c1', environment: 'staging', revision: 'v1',
  consent: { customerConsented: true, privateStaging: true },
  agreedJourneys: ['a', 'b'], completedJourneys: ['a', 'b'], blockedJourneys: [],
  findings: [
    { id: 'F1', state: 'confirmed', triageMinutes: 10, reproducedByDeveloper: true },
    { id: 'F2', state: 'rejected', triageMinutes: 30, reproducedByDeveloper: null },
    { id: 'F3', state: 'examined', triageMinutes: null, reproducedByDeveloper: null },
  ],
  timeline: { agreedAt: '2026-12-01T09:00:00Z', deliveredAt: '2026-12-03T21:00:00Z' },
  retest: { findingId: 'F1', cleanRepeat: true }, ownerExplainedOutOfCoverage: true,
});

let r = compute(base());
assert.deepEqual(r.errors, []); assert.equal(r.passed, true);
assert.equal(r.metrics.findings, '1/3'); assert.equal(r.metrics.triageMedianMinutes, 20);
assert.equal(r.metrics.triageKnown, '2/3'); assert.equal(r.metrics.hoursToDelivery, 60);

const fails = (mut, name) => { const p = base(); mut(p); const x = compute(p); assert.equal(x.passed, false, name); return x; };
fails(p => { p.consent.customerConsented = false; }, 'χωρίς συναίνεση');
let x = fails(p => { p.completedJourneys = ['a']; p.blockedJourneys = [{ id: 'b', cause: 'runner-fault' }]; }, 'ακάλυπτη διαδρομή');
assert.deepEqual(x.metrics.uncovered, ['b']);
fails(p => { p.findings[0].reproducedByDeveloper = null; }, 'άγνωστη αναπαραγωγή');
fails(p => { p.timeline.deliveredAt = null; }, 'χωρίς παράδοση');
fails(p => { p.retest.cleanRepeat = null; }, 'άγνωστος επανέλεγχος');
fails(p => { p.ownerExplainedOutOfCoverage = null; }, 'χωρίς εξήγηση κάλυψης');

const mismatch = base();
mismatch.findings[1] = { ...mismatch.findings[1], state: 'confirmed', reproducedByDeveloper: false };
mismatch.retest.findingId = 'F2';
assert.equal(compute(mismatch).passed, false, 'η αναπαραγωγή και ο επανέλεγχος αφορούν διαφορετικά ευρήματα');
mismatch.findings[1].reproducedByDeveloper = true;
assert.equal(compute(mismatch).passed, true, 'ο επανέλεγχος αφορά το ίδιο εύρημα που αναπαρήγαγε ο developer');
const clean = base();
clean.findings = [];
clean.retest = null;
assert.equal(compute(clean).passed, false, 'καθαρή παράδοση δεν πιστοποιεί κύκλο διόρθωσης');
assert.match(render(compute(clean)), /Δεν παρατηρήθηκε κύκλος διόρθωσης/);

x = fails(p => { p.findings.forEach(f => { f.triageMinutes = null; }); p.timeline.deliveredAt = null; }, 'άγνωστα');
assert.equal(x.metrics.triageMedianMinutes, UNKNOWN); assert.equal(x.metrics.hoursToDelivery, UNKNOWN);

for (const [mut, name] of [
  [p => { p.completedJourneys = ['zzz']; }, 'διαδρομή εκτός συμφωνίας'],
  [p => { p.findings[1].reproducedByDeveloper = true; }, 'αναπαραγωγή σε μη επιβεβαιωμένο'],
  [p => { p.timeline.deliveredAt = '2026-11-01T00:00:00Z'; }, 'παράδοση πριν την ανάθεση'],
  [p => { p.retest.findingId = 'F2'; }, 'επανέλεγχος σε μη επιβεβαιωμένο'],
  [p => { p.findings.unshift(null); }, 'κενό εύρημα με επανέλεγχο'],
  [p => { p.findings.push({ ...p.findings[0] }); }, 'διπλότυπο id'],
]) { const p = base(); mut(p); assert.ok(compute(p).errors.length > 0, name); }

console.log('PASS · πύλη ΤΒ-015: 2 θετικά σενάρια, διαφορετικά ευρήματα απορρίπτονται, καθαρή παράδοση χωρίς ψευδές PASS, 6 ανεξάρτητα κριτήρια, 6 άκυρες είσοδοι');
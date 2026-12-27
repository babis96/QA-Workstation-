'use strict';
// ΤΒ-016 · Σταθερότητα ελέγχων. Ταξινομεί κάθε έλεγχο από πολλές εκτελέσεις: σταθερός, επιβεβαιωμένη βλάβη, ασταθής.
// Κανόνας: μόνο αναπαραγώγιμη αποτυχία (σε όλες τις εκτελέσεις, τουλάχιστον confirmAt) είναι επιβεβαιωμένη.
// Η καραντίνα κρύβει ΜΟΝΟ ασταθείς ελέγχους και ποτέ σταθερή βλάβη.
const STATUS = { expected: 'passed', unexpected: 'failed', flaky: 'flaky', skipped: 'skipped' };

function readResults(report) {
  const out = new Map();
  const walk = (suite, path) => {
    const here = suite.title && suite.title !== suite.file ? [...path, suite.title] : path;
    for (const spec of suite.specs || []) for (const t of spec.tests || []) {
      const key = [t.projectName || '', spec.file || suite.file || '', ...here, spec.title].filter(Boolean).join(' › ');
      out.set(key, STATUS[t.status] || 'failed');
    }
    for (const c of suite.suites || []) walk(c, here);
  };
  for (const s of report.suites || []) walk(s, []);
  return out;
}

function classify(runs, { confirmAt = 2, quarantine = [], now = Date.now() } = {}) {
  const keys = [...new Set(runs.flatMap(r => [...r.keys()]))].sort();
  const items = [], counts = { 'stable-pass': 0, confirmed: 0, unconfirmed: 0, unstable: 0, quarantined: 0, skipped: 0 };
  const byKey = new Map(quarantine.map(q => [q.key, q]));
  const staleQuarantine = [];
  for (const key of keys) {
    const seen = runs.map(r => r.get(key)).filter(Boolean).filter(s => s !== 'skipped');
    const fails = seen.filter(s => s === 'failed').length, passes = seen.filter(s => s === 'passed').length, flaky = seen.filter(s => s === 'flaky').length;
    let category;
    if (!seen.length) category = 'skipped';
    else if (!fails && !flaky) category = 'stable-pass';
    else if (flaky || passes) category = 'unstable';
    else category = seen.length >= confirmAt ? 'confirmed' : 'unconfirmed';
    const q = byKey.get(key), active = q && Date.parse(q.expires) > now;
    if (category === 'unstable' && active) category = 'quarantined';
    else if (q && category === 'unstable') staleQuarantine.push({ key, reason: 'η καραντίνα έληξε και ο έλεγχος παραμένει ασταθής', expires: q.expires });
    else if (q && category === 'stable-pass') staleQuarantine.push({ key, reason: 'ο έλεγχος είναι πλέον σταθερός: η καραντίνα μπορεί να κλείσει', expires: q.expires });
    counts[category]++;
    if (category !== 'stable-pass' && category !== 'skipped') items.push({ key, category, runs: seen, failRate: seen.length ? fails / seen.length : 0 });
  }
  return { runs: runs.length, total: keys.length, counts, items, staleQuarantine };
}

module.exports = { readResults, classify };
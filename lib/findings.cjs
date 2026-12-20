'use strict';
// ΤΒ-025 και ΤΒ-033 · Ευρήματα από αποτελέσματα Playwright: αποτύπωμα, σύγκριση εκδόσεων, πρόταση go/no-go, κύκλος ζωής και SLA.
// Η πρόταση είναι πάντα πρόταση: η απόφαση και η υπογραφή release είναι ανθρώπινες.
const crypto = require('node:crypto');
const SEVERITY = ['critical', 'high', 'medium'];
const SEVERITY_RULES = [[/^(checkout|pricing|sandbox|journey)/, 'critical'], [/^(api|security|login|accessibility|a11y-pages|privacy|http|forms)/, 'high'], [/./, 'medium']];
const SLA_HOURS = { critical: 24, high: 72, medium: 168 };
const severityOf = file => SEVERITY_RULES.find(([re]) => re.test(file.split('/').pop()))[1];

function walkTests(report, fn) {
  const walk = (suite, path) => {
    const here = suite.title && suite.title !== suite.file ? [...path, suite.title] : path;
    for (const spec of suite.specs || []) for (const t of spec.tests || []) fn({ file: spec.file || suite.file || '', titlePath: [...here, spec.title].join(' › '), project: t.projectName || '', status: t.status, test: t });
    for (const c of suite.suites || []) walk(c, here);
  };
  for (const s of report.suites || []) walk(s, []);
}

const fingerprint = (file, titlePath) => crypto.createHash('sha1').update(`${file.split('/').pop()}|${titlePath}`).digest('hex').slice(0, 10);

function extractFindings(report) {
  const map = new Map();
  walkTests(report, ({ file, titlePath, project, status, test }) => {
    if (status !== 'unexpected') return;
    const id = fingerprint(file, titlePath), cur = map.get(id) || { id, file: file.split('/').pop(), title: titlePath, severity: severityOf(file), projects: [], message: '' };
    if (project && !cur.projects.includes(project)) cur.projects.push(project);
    const msg = (test.results || []).flatMap(r => r.errors || []).map(e => String(e.message || '').replace(/\x1b\[[0-9;]*m/g, '')).find(Boolean);
    if (msg && !cur.message) cur.message = msg.split('\n')[0].slice(0, 200);
    map.set(id, cur);
  });
  return [...map.values()].sort((a, b) => SEVERITY.indexOf(a.severity) - SEVERITY.indexOf(b.severity) || a.id.localeCompare(b.id));
}

function coverage(report, required) {
  return required.map(name => {
    let total = 0, ran = 0, failed = 0;
    walkTests(report, ({ file, status }) => { if (file.split('/').pop() !== name) return; total++; if (status !== 'skipped') ran++; if (status === 'unexpected') failed++; });
    return { file: name, state: total === 0 ? 'missing' : ran === 0 ? 'uncovered' : failed ? 'failing' : 'covered', total, ran };
  });
}

function compare(prev, curr) {
  const p = new Map(prev.map(f => [f.id, f])), c = new Map(curr.map(f => [f.id, f]));
  return { new: curr.filter(f => !p.has(f.id)), recurring: curr.filter(f => p.has(f.id)), fixed: prev.filter(f => !c.has(f.id)) };
}

function verdict({ curr, cov }) {
  const reasons = [];
  for (const c of cov) if (c.state === 'missing' || c.state === 'uncovered') reasons.push(`ακάλυπτο υποχρεωτικό βήμα: ${c.file} (${c.state === 'missing' ? 'δεν βρέθηκε' : 'όλοι οι έλεγχοι παραλείφθηκαν'})`);
  const critical = curr.filter(f => f.severity === 'critical'), high = curr.filter(f => f.severity === 'high');
  if (critical.length) reasons.push(`${critical.length} ανοιχτά κρίσιμα ευρήματα`);
  if (reasons.length) return { verdict: 'no-go', reasons };
  if (high.length) return { verdict: 'go-with-risk', reasons: [`${high.length} ανοιχτά ευρήματα υψηλής σοβαρότητας`] };
  return { verdict: 'go', reasons: [] };
}

function updateState(state, current, nowIso) {
  const next = { findings: { ...(state?.findings || {}) } }, events = [];
  const ids = new Set(current.map(f => f.id));
  for (const f of current) {
    const old = next.findings[f.id];
    if (!old) { next.findings[f.id] = { firstSeen: nowIso, lastSeen: nowIso, status: 'open', severity: f.severity, title: f.title, reopened: 0, dueFrom: nowIso }; events.push({ id: f.id, type: 'new', severity: f.severity, title: f.title }); }
    else if (old.status === 'fixed') { next.findings[f.id] = { ...old, status: 'reopened', lastSeen: nowIso, reopened: (old.reopened || 0) + 1, dueFrom: nowIso, severity: f.severity }; events.push({ id: f.id, type: 'reopened', severity: f.severity, title: f.title }); }
    else { next.findings[f.id] = { ...old, lastSeen: nowIso, severity: f.severity }; events.push({ id: f.id, type: 'recurring', severity: f.severity, title: f.title }); }
  }
  for (const [id, old] of Object.entries(next.findings)) if (!ids.has(id) && old.status !== 'fixed') { next.findings[id] = { ...old, status: 'fixed', fixedAt: nowIso }; events.push({ id, type: 'fixed', severity: old.severity, title: old.title }); }
  return { state: next, events };
}

function slaStatus(entry, nowMs) {
  if (entry.status === 'fixed') return { due: null, overdue: false };
  const due = Date.parse(entry.dueFrom || entry.firstSeen) + SLA_HOURS[entry.severity] * 36e5;
  return { due: new Date(due).toISOString(), overdue: nowMs > due };
}

function issueDraft(id, entry) {
  return { title: `[${entry.severity}] ${entry.title}`.slice(0, 120), labels: ['qa-finding', entry.severity], body: `Αυτόματο εύρημα QA Workstation.\n\nΑνοιχτό από: ${entry.firstSeen}\nΕπανανοίξεις: ${entry.reopened || 0}\n\n<!-- qa-fingerprint:${id} -->` };
}

module.exports = { extractFindings, coverage, compare, verdict, updateState, slaStatus, issueDraft, fingerprint, SLA_HOURS, SEVERITY };
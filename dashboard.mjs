import fs from 'fs';
if (!fs.existsSync('results.json')) { console.log('δεν υπάρχει results.json'); process.exit(0); }
const r = JSON.parse(fs.readFileSync('results.json', 'utf8'));
const strip = s => String(s || '').replace(/\u001b\[[0-9;]*m/g, '');
const failures = [], warns = [], perf = {}, crawl = {}, slow = {};
const walk = (s, path) => {
  const p = s.title && !s.title.endsWith('.ts') ? s.title : path;
  for (const sp of s.specs || []) for (const t of sp.tests) {
    const last = t.results[t.results.length - 1] || {};
    if (t.status === 'unexpected' || t.status === 'flaky') {
      const msg = (last.errors || []).map(e => e.message).join(' | ') || last.error?.message;
      failures.push({ name: `${p} › ${sp.title} (${t.projectName})`, status: t.status, error: strip(msg).slice(0, 300) });
    }
    for (const a of t.annotations || []) {
      const site = p.split(' · ')[0];
      if (a.type === 'προειδοποίηση') warns.push(`${p} › ${a.description}`);
      if (a.type === 'μετρήσεις') {
        const m = /LCP (\d+)ms, CLS ([\d.]+), TTFB (\d+)ms/.exec(a.description || '');
        if (m) perf[`${site} (${t.projectName})`] = { lcp: +m[1], cls: +m[2], ttfb: +m[3] };
      }
      if (a.type === 'slow') { try { slow[site] = JSON.parse(a.description); } catch {} }
      if (a.type === 'crawl') { const m = /(\d+)/.exec(a.description || ''); if (m) crawl[site] = +m[1]; }
    }
  }
  for (const c of s.suites || []) walk(c, p);
};
for (const s of r.suites || []) walk(s, '');

const st = r.stats || {};
const run = { t: new Date().toISOString(), sha: (process.env.GITHUB_SHA || '').slice(0, 7),
  passed: st.expected || 0, failed: st.unexpected || 0, flaky: st.flaky || 0, skipped: st.skipped || 0,
  warns: new Set(warns).size, perf, crawl, slow, fails: failures.map(f => f.name) };
let hist = [];
try { hist = JSON.parse(fs.readFileSync('docs/history.json', 'utf8')); } catch {}
const prevFails = hist.length ? (hist[hist.length - 1].fails || []) : [];
const hard = failures.filter(f => f.status === 'unexpected').map(f => f.name);
run.newFails = hard.filter(n => !prevFails.includes(n));
run.fixed = prevFails.filter(n => !failures.some(f => f.name === n));
hist = [...hist, run].slice(-200);
fs.mkdirSync('docs', { recursive: true });
fs.writeFileSync('docs/history.json', JSON.stringify(hist));
const data = { history: hist, failures, warns: [...new Set(warns)], repo: process.env.GITHUB_REPOSITORY || '' };
const json = JSON.stringify(data).replace(/</g, '\\u003c');
fs.writeFileSync('docs/index.html', fs.readFileSync('dashboard.template.html', 'utf8').split('__DATA__').join(json));
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `new_failures=${run.newFails.length}\nfixed=${run.fixed.length}\nfailed=${run.failed}\n`);
console.log('dashboard: docs/index.html,', hist.length, 'τρεξίματα, νέες αποτυχίες:', run.newFails.length, ', διορθώθηκαν:', run.fixed.length);

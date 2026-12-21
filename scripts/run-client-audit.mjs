import fs from 'node:fs';
import path from 'node:path';
const cfgPath = process.argv[2];
if (!cfgPath || !fs.existsSync(cfgPath)) { console.error('Usage: node scripts/run-client-audit.mjs <client-config.json>'); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const outDir = path.join(path.dirname(cfgPath), 'reports');
fs.mkdirSync(outDir, { recursive: true });
const REQ = ['content-security-policy','strict-transport-security','x-content-type-options','x-frame-options','referrer-policy'];
const url = (p) => new URL(p, cfg.baseUrl).toString();
async function hit(u) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), 12000); const s = Date.now();
  try { const r = await fetch(u, { signal: c.signal, headers: { 'user-agent': 'QA-Workstation-ClientAudit/1.1' } }); const body = await r.text(); const h = {}; r.headers.forEach((v,k) => h[k.toLowerCase()] = v); return { ok: true, st: r.status, ms: Date.now() - s, h, body }; }
  catch (e) { return { ok: false, st: 0, ms: Date.now() - s, h: {}, body: '', err: e.message }; } finally { clearTimeout(t); }
}
const rows = [];
if (cfg.healthPath) {
  const hp = await hit(url(cfg.healthPath));
  if (!hp.ok) rows.push({ id: 'HEALTH', status: 'FAIL', level: 'BLOCKER', http: 0, ms: hp.ms, details: hp.err });
  else { const ok = hp.st >= 200 && hp.st < 300; rows.push({ id: 'HEALTH', status: ok ? 'PASS' : 'FAIL', level: ok ? 'HEALTHY' : 'BLOCKER', http: hp.st, ms: hp.ms, details: ok ? 'health-ok' : 'health-fail' }); }
}
cfg.checks = cfg.checks || {
  product: (cfg.apiChecks && cfg.apiChecks[0] && cfg.apiChecks[0].path) || '/products/1',
  list: '/products?limit=3',
  notFound: '/products/999999'
};
const p1 = await hit(url(cfg.checks.product));
if (!p1.ok) rows.push({ id: 'API-PRODUCT', status: 'FAIL', level: 'BLOCKER', http: 0, ms: p1.ms, details: p1.err });
else { let ok = p1.st === 200; try { JSON.parse(p1.body); } catch { ok = false; } const miss = REQ.filter(k => !p1.h[k]); rows.push({ id: 'API-PRODUCT', status: !ok ? 'FAIL' : (miss.length ? 'WARN' : 'PASS'), level: !ok ? 'BLOCKER' : (miss.length ? 'CONDITION' : 'HEALTHY'), http: p1.st, ms: p1.ms, details: ok ? 'miss=' + (miss.join(',') || 'none') : 'bad-json' }); }
if (cfg.checks && cfg.checks.list) {
  const lst = await hit(url(cfg.checks.list));
  if (!lst.ok) rows.push({ id: 'API-LIST', status: 'FAIL', level: 'BLOCKER', http: 0, ms: lst.ms, details: lst.err });
  else { let arr = null; try { arr = JSON.parse(lst.body); } catch {} const ok = lst.st === 200 && Array.isArray(arr) && arr.length > 0; rows.push({ id: 'API-LIST', status: ok ? 'PASS' : 'FAIL', level: ok ? 'HEALTHY' : 'BLOCKER', http: lst.st, ms: lst.ms, details: ok ? 'items=' + arr.length : 'bad-list' }); }
}
const nf = await hit(url(cfg.checks.notFound));
if (!nf.ok) rows.push({ id: 'API-404', status: 'FAIL', level: 'BLOCKER', http: 0, ms: nf.ms, details: nf.err });
else { const ok = nf.st === 404 || (nf.st === 200 && (nf.body.trim() === '' || nf.body.trim() === 'null')); rows.push({ id: 'API-404', status: ok ? 'PASS' : 'WARN', level: ok ? 'HEALTHY' : 'CONDITION', http: nf.st, ms: nf.ms, details: '404check' }); }
const blockers = rows.filter(r => r.level === 'BLOCKER').length;
const conditions = rows.filter(r => r.level === 'CONDITION').length;
const decision = blockers > 0 ? 'NO-GO' : (conditions > 0 ? 'GO WITH CONDITIONS' : 'GO');
const summary = { client: cfg.name, baseUrl: cfg.baseUrl, decision, blockers, conditions, timestamp: new Date().toISOString(), rows };
fs.writeFileSync(path.join(outDir, 'client-summary.json'), JSON.stringify(summary, null, 2) + '\n', 'utf8');
const md = ['# Client Audit: ' + cfg.name, '', '- **Decision:** **' + decision + '**', '- **Blockers:** ' + blockers + ' | **Conditions:** ' + conditions, '', '|ID|Status|Impact|HTTP|ms|Details|','|---|---|---|---:|---:|---|',...rows.map(r => '|'+r.id+'|**'+r.status+'**|'+r.level+'|'+r.http+'|'+r.ms+'|'+r.details+'|')].join('\n');
fs.writeFileSync(path.join(outDir, 'CLIENT_REPORT.md'), md + '\n', 'utf8');
console.log(md);

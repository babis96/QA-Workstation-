import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('..', import.meta.url));
const outDir = path.join(root, 'artifacts', 'demo-audit');
fs.mkdirSync(outDir, { recursive: true });
let evalHdr = null;
const secPath = path.join(root, 'lib', 'security-headers.cjs');
if (fs.existsSync(secPath)) { try { const m = require(secPath); evalHdr = m.evaluateSecurityHeaders || m.checkSecurityHeaders || null; } catch {} }
const REQ = ['content-security-policy','strict-transport-security','x-content-type-options','x-frame-options','referrer-policy'];
async function hit(url) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), 12000); const s = Date.now();
  try { const r = await fetch(url, { signal: c.signal, headers: { 'user-agent': 'QA-Workstation-Audit/1.2' } }); const body = await r.text(); const h = {}; r.headers.forEach((v,k) => h[k.toLowerCase()] = v); return { ok: true, st: r.status, ms: Date.now() - s, h, body }; }
  catch (e) { return { ok: false, st: 0, ms: Date.now() - s, h: {}, body: '', err: e.message }; } finally { clearTimeout(t); }
}
function missingHeaders(h) {
  const base = REQ.filter((k) => !h[k]);
  let lib = [];
  if (typeof evalHdr === 'function') { try { const rep = evalHdr(h); if (rep && Array.isArray(rep.missing)) lib = rep.missing.map((x) => String(x).toLowerCase()); } catch {} }
  return Array.from(new Set([...lib, ...base]));
}
const results = [];
const p1 = await hit('https://fakestoreapi.com/products/1');
if (!p1.ok) results.push({ id: 'DEMO-API', status: 'SKIP_ENV', http: 0, ms: p1.ms, missing: [], details: p1.err });
else { let j = null; try { j = JSON.parse(p1.body); } catch {} const ok = p1.st === 200 && j && typeof j.price === 'number'; const miss = missingHeaders(p1.h); results.push({ id: 'DEMO-API', status: !ok ? 'FAIL' : (miss.length ? 'WARN' : 'PASS'), http: p1.st, ms: p1.ms, missing: miss, details: ok ? 'price=' + j.price + ' miss=' + miss.join(',') : 'bad-json' }); }
const list = await hit('https://fakestoreapi.com/products?limit=3');
if (!list.ok) results.push({ id: 'DEMO-API-LIST', status: 'SKIP_ENV', http: 0, ms: list.ms, missing: [], details: list.err });
else { let arr = null; try { arr = JSON.parse(list.body); } catch {} const ok = list.st === 200 && Array.isArray(arr) && arr.length > 0; results.push({ id: 'DEMO-API-LIST', status: ok ? 'PASS' : 'FAIL', http: list.st, ms: list.ms, missing: [], details: ok ? 'items=' + arr.length : 'bad-list' }); }
const nf = await hit('https://fakestoreapi.com/products/99999999');
if (!nf.ok) results.push({ id: 'DEMO-API-404', status: 'SKIP_ENV', http: 0, ms: nf.ms, missing: [], details: nf.err });
else { const ok = nf.st === 404 || (nf.st === 200 && (nf.body.trim() === '' || nf.body.trim() === 'null')); results.push({ id: 'DEMO-API-404', status: ok ? 'PASS' : 'WARN', http: nf.st, ms: nf.ms, missing: [], details: '404check' }); }
const shop = await hit('https://demo.owasp-juice.shop');
if (!shop.ok) results.push({ id: 'DEMO-SHOP', status: 'SKIP_ENV', http: 0, ms: shop.ms, missing: [], details: shop.err });
else { const miss = missingHeaders(shop.h); results.push({ id: 'DEMO-SHOP', status: shop.st !== 200 ? 'FAIL' : (miss.length ? 'WARN' : 'PASS'), http: shop.st, ms: shop.ms, missing: miss, details: 'miss=' + miss.join(',') }); }
const summary = { timestamp: new Date().toISOString(), results };
fs.writeFileSync(path.join(outDir, 'live-demo-summary.json'), JSON.stringify(summary, null, 2) + '\\n', 'utf8');
const md = ['# Live Demo Audit','','|ID|Status|HTTP|ms|Details|','|---|---|---:|---:|---|',...results.map((r) => '|'+r.id+'|**'+r.status+'**|'+r.http+'|'+r.ms+'|'+r.details+'|')].join('\\n');
fs.writeFileSync(path.join(outDir, 'LIVE_DEMO_REPORT.md'), md + '\\n', 'utf8');
console.log(md);

import {checkFixtureHygiene} from '../lib/fixture-hygiene.mjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import { assertFixtureTarget } from '../lib/qbe-execution-gateway.mjs';
import {archiveRun, cleanPath, evidenceContext} from '../dashboard/report-evidence.mjs';
import { randomUUID } from 'node:crypto';
import { evaluateReportContract } from '../dashboard/report-contract.mjs';
import {assertClientArtifactValues,assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';
import {publicMarkdownText} from '../lib/public-report-text.mjs';
import { digest } from '../dashboard/report-view.mjs';
import fs from 'node:fs';
import path from 'node:path';
const cfgPath = process.argv[2];
if (!cfgPath || !fs.existsSync(cfgPath)) { console.error('Usage: node scripts/run-client-audit.mjs <client-config.json>'); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8').replace(/^\uFEFF/,''));
try{
const target=assertFixtureTarget(cfg.baseUrl);
if(target.search||target.hash)throw Error('QBE_BASE_URL_COMPONENT_BLOCKED');
await withReservedRunner(target.href,async runner=>{
 if(!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(cfg.slug||'')||runner.scope.tenantId!==cfg.slug)
  throw Error('QBE_RESERVATION_SCOPE_MISMATCH');
runner.check();
const outDir = path.join(path.dirname(cfgPath), 'reports');
fs.mkdirSync(outDir, { recursive: true, mode:0o700 });
let prior;
try { prior=JSON.parse(fs.readFileSync(path.join(outDir,'client-summary.json'),'utf8')); } catch {}
if(process.argv[3]){
  const id=process.argv[3];
  if(!/^[a-f0-9-]{36}$/.test(id))throw Error('Invalid run ID');
  prior=JSON.parse(fs.readFileSync(path.join(outDir,'runs',id+'.json'),'utf8'));
  if(prior.runId!==id || prior.slug!==cfg.slug || prior.baseUrl!==cfg.baseUrl || prior.client!==cfg.name)
    throw Error('Run does not match the selected client');
}
// An interrupted rerun must never leave the previous result marked as current.
fs.writeFileSync(path.join(outDir,'client-summary.json'),JSON.stringify({rows:[],decision:'INCOMPLETE'}),{mode:0o600});
fs.rmSync(path.join(outDir,'CLIENT_REPORT.md'),{force:true});
const REQ = ['content-security-policy','strict-transport-security','x-content-type-options','x-frame-options','referrer-policy'];
const url = p => {
  const target = assertFixtureTarget(new URL(p,cfg.baseUrl));
  if (target.origin !== new URL(cfg.baseUrl).origin) throw new Error('Unexpected target');
  return target.href;
};
async function hit(u) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), 12000); const s = Date.now();
  try { const r = await runner.fetch(u, { signal: c.signal, redirect:'manual', headers: { 'user-agent': 'QA-Workstation-ClientAudit/1.1' } }); const body = await r.text(); const h = {}; r.headers.forEach((v,k) => h[k.toLowerCase()] = v); return { ok: true, st: r.status, ms: Date.now() - s, h, body }; }
  catch (e) { if(/^QBE_/.test(e.message||''))throw e; return { ok: false, st: 0, ms: Date.now() - s, h: {}, body: '', err: 'request_failed' }; } finally { clearTimeout(t); }
}
const rows = [];
if (cfg.healthPath) {
  const hp = await hit(url(cfg.healthPath));
  if (!hp.ok) rows.push({ id: 'HEALTH', status: 'FAIL', level: 'BLOCKER', http: 0, ms: hp.ms, details: hp.err });
  else { const ok = hp.st >= 200 && hp.st < 300; rows.push({ id: 'HEALTH', status: ok ? 'PASS' : 'FAIL', level: ok ? 'HEALTHY' : 'BLOCKER', http: hp.st, ms: hp.ms, details: ok ? 'health-ok' : 'health-fail' }); }
}
for (const check of cfg.apiChecks || []) {
  if (!check.path || (check.method || 'GET') !== 'GET' || !Number.isInteger(check.expectedStatus)) {
    rows.push({id:check.name || 'API',status:'ERROR',details:'Expected GET path and numeric expectedStatus'});
    continue;
  }
  const r = await hit(url(check.path));
  const ok = r.st === check.expectedStatus && r.ok;
  rows.push({id:check.name || check.path,status:ok?'PASS':'FAIL',level:ok?'HEALTHY':'BLOCKER',
    http:r.st,ms:r.ms,details:'Expected HTTP '+check.expectedStatus});
}
if (cfg.checks?.product) {
const p1 = await hit(url(cfg.checks.product));
if (!p1.ok) rows.push({ id: 'API-PRODUCT', status: 'FAIL', level: 'BLOCKER', http: 0, ms: p1.ms, details: p1.err });
else { let ok = p1.st === 200; try { JSON.parse(p1.body); } catch { ok = false; } const miss = REQ.filter(k => !p1.h[k]); rows.push({ id: 'API-PRODUCT', status: !ok ? 'FAIL' : (miss.length ? 'WARN' : 'PASS'), level: !ok ? 'BLOCKER' : (miss.length ? 'CONDITION' : 'HEALTHY'), http: p1.st, ms: p1.ms, details: ok ? 'miss=' + (miss.join(',') || 'none') : 'bad-json' }); }
}
if (cfg.checks?.list) {
  const lst = await hit(url(cfg.checks.list));
  if (!lst.ok) rows.push({ id: 'API-LIST', status: 'FAIL', level: 'BLOCKER', http: 0, ms: lst.ms, details: lst.err });
  else { let arr = null; try { arr = JSON.parse(lst.body); } catch {} const ok = lst.st === 200 && Array.isArray(arr) && arr.length > 0; rows.push({ id: 'API-LIST', status: ok ? 'PASS' : 'FAIL', level: ok ? 'HEALTHY' : 'BLOCKER', http: lst.st, ms: lst.ms, details: ok ? 'items=' + arr.length : 'bad-list' }); }
}
if (cfg.checks?.notFound) {
const nf = await hit(url(cfg.checks.notFound));
if (!nf.ok) rows.push({ id: 'API-404', status: 'FAIL', level: 'BLOCKER', http: 0, ms: nf.ms, details: nf.err });
else {
  const expected = cfg.checks?.expectedNotFoundStatus ?? 404;
  const ok = nf.st === expected && (expected !== 200 || ['', 'null'].includes(nf.body.trim()));
  rows.push({id:'API-404',status:ok?'PASS':'WARN',level:ok?'HEALTHY':'CONDITION',
    http:nf.st,ms:nf.ms,details:'Expected '+expected+' for unknown ID'});
}
}
if (cfg.includeHygiene === true) {
  const hygiene=await checkFixtureHygiene(runner,target.href);
  if(!hygiene.ok||!hygiene.checks.length)throw Error('QBE_HYGIENE_INCOMPLETE');
  rows.push(...hygiene.checks);
}
const visual = path.join(path.dirname(cfgPath),'visual-baseline');
let referenceHash;
if (fs.existsSync(path.join(visual,'reference.json'))) {
  const ref = JSON.parse(fs.readFileSync(path.join(visual,'reference.json')));
  if (ref.slug===cfg.slug && ref.baseUrl===cfg.baseUrl &&
      ref.hash===digest(fs.readFileSync(path.join(visual,'desktop-home.png')))) referenceHash=ref.hash;
}
const routes = {'HEALTH':cfg.healthPath,'API-404':cfg.checks?.notFound,'API-PRODUCT':cfg.checks?.product,'API-LIST':cfg.checks?.list};
for (const row of rows) {
  const spec = cfg.apiChecks?.find(x=>(x.name || x.path)===row.id);
  const route=spec?.path ?? routes[row.id];
  if (typeof route==='string') {
    row.path=cleanPath(route,cfg.baseUrl);
    row.scopeHash=digest(JSON.stringify([cfg.environment,cfg.scopeRevision,route,spec?.expectedStatus,
      row.id==='API-404'?cfg.checks?.expectedNotFoundStatus??404:null]));
  }
  if (row.path) row.method='GET';
  if (spec) {
    row.expected='HTTP '+spec.expectedStatus;
    for(const k of ['owner','effort','due','title','steps','impact','close']) if(spec[k]) row[k]=spec[k];
  }
}
let visualComparison;
const comparisonFile=path.join(visual,'comparison.json');
if (referenceHash && fs.existsSync(comparisonFile)) {
  const pair=JSON.parse(fs.readFileSync(comparisonFile));
  const candidateFile=path.join(visual,'candidate.png');
  if (pair.baseline.hash===referenceHash && pair.candidate.slug===cfg.slug &&
      pair.candidate.baseUrl===cfg.baseUrl && fs.existsSync(candidateFile) &&
      digest(fs.readFileSync(candidateFile))===pair.candidate.hash) {
    visualComparison=pair;
    const status=pair.comparison.status==='PASS'?'PASS':pair.comparison.canCompare?'WARN':'ERROR';
    rows.push({id:'VISUAL',status,level:status==='PASS'?'HEALTHY':'CONDITION',
      details:pair.comparison.status,impact:'Review the recorded page changes before replacing the reference.'});
  }
}
const blockers = rows.filter(r => r.level === 'BLOCKER').length;
const conditions = rows.filter(r => r.level === 'CONDITION').length;
const summary = {slug:cfg.slug,client:cfg.name,baseUrl:cfg.baseUrl,runId:randomUUID(),
  timestamp:new Date().toISOString(),rows,blockers,conditions,referenceHash,visualComparison,context:evidenceContext(cfg,rows,prior),
  hasApprovedPlan:cfg.hasApprovedPlan===true,plannedTotal:cfg.plannedTotal,requiredIds:cfg.requiredIds};
const contract = evaluateReportContract({...summary,clientName:cfg.name});
runner.check();
const decision = summary.decision = contract.policyDecision;
process.exitCode = contract.exitCode;
if (!contract.exportAllowed) {
  fs.writeFileSync(path.join(outDir,'client-summary.json'),JSON.stringify({rows:[],decision:'INCOMPLETE'}),{mode:0o600});
  fs.rmSync(path.join(outDir,'CLIENT_REPORT.md'),{force:true});
  console.error('Audit blocked:',contract.blockers.join(', '));
  process.exitCode=2;return;
}
const md = ['# Client Audit: ' + publicMarkdownText(cfg.name), '', '- **Decision:** **' + decision + '**', '- **Blockers:** ' + blockers + ' | **Conditions:** ' + conditions, '', '|ID|Status|Impact|HTTP|ms|Details|','|---|---|---|---:|---:|---|',...rows.map(r => '|'+[r.id,r.status,r.level,r.http,r.ms,r.details].map(v=>publicMarkdownText(v==null?'':String(v))).join('|')+'|')].join('\n');
assertClientArtifactValues(summary);
assertClientArtifactText(md);
runner.check();
archiveRun(outDir,summary);
fs.writeFileSync(path.join(outDir, 'client-summary.json'), JSON.stringify(summary, null, 2) + '\n', {mode:0o600});
fs.writeFileSync(path.join(outDir, 'CLIENT_REPORT.md'), md + '\n', {mode:0o600});
console.log(md);

},{requireTargetBinding:true});
}catch(error){
 console.error('Client audit blocked:',/^QBE_[A-Z_]+$/.test(error.message||'')?error.message:'AUDIT_REVIEW_REQUIRED');
 process.exitCode=2;
}

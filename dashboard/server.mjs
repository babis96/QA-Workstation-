import {discoverOnboarding} from '../lib/competitive-onboarding-discovery.mjs';
import {saveOnboarding,loadOnboarding,saveOnboardingReview,loadOnboardingReviews,loadExceptionDesk,saveExceptionDecision} from '../lib/competitive-onboarding-store.mjs';
import {loadRevision,compareRevisions} from '../lib/competitive-retest.mjs';
import {developerHandoff} from '../lib/competitive-handoff.mjs';
import {listVerifiedScreenshots} from '../lib/competitive-exploratory-evidence.mjs';
import {saveScreenshot,readScreenshot} from '../lib/competitive-exploratory-evidence.mjs';
import {saveExploratory,loadExploratory} from '../lib/competitive-exploratory-store.mjs';
import crypto from 'node:crypto';
import { recordManualQa,manualQaRequestStatus,MANUAL_QA_BODY_LIMIT } from '../scripts/record-manual-qa.mjs';
import { loadTestPlans } from '../scripts/test-plans.mjs';
import { buildPortalView } from '../scripts/build-portal-view.mjs';
import { listScheduledClients } from '../scripts/run-scheduler.mjs';
import { validSlug } from './report-contract.mjs';
import { loadReport, renderReport } from './report-view.mjs';
import { execFileSync } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const root = path.resolve(__dirname, '..');
const engDir = process.env.QA_ENG_DIR || path.join(root, 'engagements');
const PORT = Number(process.env.QA_DASH_PORT || 4173);

function json(res, code, data) {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function listClients() {
  if (!fs.existsSync(engDir)) return [];
  return fs.readdirSync(engDir, { withFileTypes: true })
    .filter(d => d.isDirectory() && validSlug(d.name))
    .map(d => {
      const slug = d.name;
      const base = path.join(engDir, slug);
      const cfgPath = path.join(base, 'client-config.json');
      const report = loadReport(engDir,slug);
      let cfg;
      try { cfg = JSON.parse(fs.readFileSync(cfgPath,'utf8')); } catch {}
      const rows = (report?.contract.checks || []).map(c=>({...c,level:c.severity,ms:c.latencyMs,details:c.observation}));
      return {
        slug, name:cfg?.name || slug, baseUrl:cfg?.baseUrl || '',
        decision:report?.contract.policyDecision || 'NO DATA / BLOCKED',
        blockers:rows.filter(c=>c.severity==='BLOCKER'||c.status==='FAIL').length,
        conditions:rows.filter(c=>c.severity==='CONDITION'||c.status==='WARN').length,
        timestamp:report?.contract.measuredAt, rows,
        hasBaseline:!!report?.image,
        baselineUrl:report?.image ? '/api/clients/'+slug+'/baseline' : null
      };
    });
}

function runCommandStream(res, cmd, args) {
  res.writeHead(200, {
    'content-type': 'text/event-stream; charset=utf-8',
    'cache-control': 'no-cache',
    'connection': 'keep-alive'
  });
  const send = (type, data) => res.write(`event: ${type}\ndata: ${JSON.stringify(data)}\n\n`);
  send('log', `$ ${cmd} ${args.join(' ')}`);
  const child = spawn(cmd, args, { cwd: root, shell: false });
  child.stdout.on('data', d => send('log', String(d)));
  child.stderr.on('data', d => send('log', String(d)));
  child.on('close', code => {
    send('done', { exitCode: code });
    res.end();
  });
  child.on('error', err => {
    send('log', `ERROR: ${err.message}`);
    send('done', { exitCode: 1 });
    res.end();
  });
}

const server = http.createServer((req, res) => {
  res.setHeader('Cache-Control','no-store');
  const url = new URL(req.url || '/', 'http://127.0.0.1');
  if (url.pathname === '/' || url.pathname === '/index.html') {
    const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }
  if (req.method === 'GET' && ['/modules/competitive-exploratory-form.mjs','/modules/competitive-exploratory.mjs'].includes(url.pathname)) {
    res.writeHead(200,{'content-type':'text/javascript; charset=utf-8','X-Content-Type-Options':'nosniff'});
    return res.end(fs.readFileSync(path.join(root,'lib',path.basename(url.pathname)),'utf8'));
  }
  if (url.pathname === '/report') {
    const report = loadReport(engDir,url.searchParams.get('slug'));
    if (!report) return json(res,404,{error:'NO DATA / BLOCKED'});
    const html = renderReport(report);
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }
  if (url.pathname === '/portal/onboarding.html' || url.pathname === '/portal/operator-queue.html') { const f=path.join(process.cwd(),url.pathname.slice(1)); if(fs.existsSync(f)){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(fs.readFileSync(f));} res.writeHead(404);return res.end('Not found'); }
  if (url.pathname === '/api/brand') {
    const bp = path.join(path.resolve(__dirname, '..'), 'brand.json');
    const brand = fs.existsSync(bp) ? JSON.parse(fs.readFileSync(bp, 'utf8')) : { name: 'QA Workstation', tagline: 'Independent Verification Suite', email: '', website: '', accent: '#2563eb', validityDays: 14 };
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(brand));
    return;
  }
  if (url.pathname.startsWith('/api/hygiene/')) {
    const slug = url.pathname.replace('/api/hygiene/', '');
    if (!validSlug(slug)) return json(res,400,{error:'invalid_slug'});
    const cfgPath = path.join(engDir, slug, 'client-config.json');
    if (!fs.existsSync(cfgPath)) {
      res.writeHead(404, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'client_not_found' }));
      return;
    }
    const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    try {
      const out = execFileSync(process.execPath, [path.join(path.resolve(__dirname, '..'), 'scripts', 'run-hygiene-check.mjs'), cfg.baseUrl], { encoding: 'utf8', timeout: 15000 });
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(out);
    } catch (e) {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, checks: [] }));
    }
    return;
  }
  if (url.pathname.startsWith('/api/history/')) {
    const slug = url.pathname.replace('/api/history/', '');
    if (!validSlug(slug)) return json(res,400,{error:'invalid_slug'});
    const hp = path.join(engDir, slug, 'history.json');
    const hist = fs.existsSync(hp) ? JSON.parse(fs.readFileSync(hp, 'utf8')) : [];
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ history: hist }));
    return;
  }
  const retestMatch=url.pathname.match(/^\/api\/clients\/([^/]+)\/retest$/);
  if(retestMatch){
    const tenantId=retestMatch[1],orderId=url.searchParams.get('orderId'),baseline=url.searchParams.get('baseline'),current=url.searchParams.get('current');
    if(req.method!=='GET'||![tenantId,orderId,baseline,current].every(v=>typeof v==='string'&&validSlug(v)))return json(res,400,{error:'INVALID_RETEST_REQUEST'});
    if(!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress)||! /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host||'')||req.headers['sec-fetch-site']!=='same-origin')return json(res,403,{error:'LOCAL_SAME_ORIGIN_REQUIRED'});
    if(!fs.existsSync(path.join(engDir,tenantId,'client-config.json')))return json(res,404,{error:'client_not_found'});
    const storage=process.env.QA_RETEST_ROOT;
    if(!storage||!path.isAbsolute(storage))return json(res,503,{error:'PRIVATE_STORAGE_NOT_CONFIGURED'});
    try{const scope={tenantId,orderId};return json(res,200,{baseline,current,rows:compareRevisions(loadRevision(storage,scope,baseline),loadRevision(storage,scope,current))});}
    catch{return json(res,404,{error:'RETEST_REVISION_UNAVAILABLE'});}
  }
  const onboardingMatch=url.pathname.match(/^\/api\/clients\/([^/]+)\/onboarding-drafts$/);
  if(onboardingMatch){
    const tenantId=onboardingMatch[1],orderId=url.searchParams.get('orderId');
    if(![tenantId,orderId].every(v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(v)))return json(res,400,{error:'INVALID_SCOPE'});
    if(!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress)||! /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host||'')||req.headers['sec-fetch-site']!=='same-origin')return json(res,403,{error:'LOCAL_SAME_ORIGIN_REQUIRED'});
    if(!fs.existsSync(path.join(engDir,tenantId,'client-config.json')))return json(res,404,{error:'client_not_found'});
    const root=process.env.QA_ONBOARDING_ROOT,scope={tenantId,orderId};
    if(!root||!path.isAbsolute(root))return json(res,503,{error:'PRIVATE_STORAGE_NOT_CONFIGURED'});
    res.setHeader('Cache-Control','no-store');
    if(req.method==='GET'){try{if(url.searchParams.has('exceptionDraft'))return json(res,200,loadExceptionDesk(root,scope,url.searchParams.get('exceptionDraft')));return json(res,200,{drafts:loadOnboarding(root,scope),reviews:loadOnboardingReviews(root,scope)});}catch{return json(res,400,{error:'DRAFT_READ_FAILED'});}}
    if(req.method!=='POST'||req.headers.origin!=='http://'+req.headers.host||req.headers['content-type']?.split(';')[0]!=='application/json')return json(res,403,{error:'SAME_ORIGIN_JSON_REQUIRED'});
    let size=0,chunks=[],rejected=false;
    req.on('data',c=>{if(rejected)return;size+=c.length;if(size>50000){rejected=true;chunks=[];return json(res,413,{error:'REQUEST_TOO_LARGE'});}chunks.push(c);});
    req.on('end',async()=>{if(rejected)return;try{
 const input=JSON.parse(Buffer.concat(chunks).toString('utf8'));
 if(url.searchParams.has('exceptionDraft'))return json(res,201,saveExceptionDecision(root,scope,url.searchParams.get('exceptionDraft'),input));
 if(url.searchParams.has('reviewId'))return json(res,201,saveOnboardingReview(root,scope,url.searchParams.get('reviewId'),input));
 if(url.searchParams.get('discover')==='1'){
 if(process.env.QA_ONBOARDING_DISCOVERY!=='1')return json(res,403,{error:'DISCOVERY_DISABLED'});
 let saved;await discoverOnboarding(input,scope,{onObserved:observations=>{saved=saveOnboarding(root,scope,input,observations);}});
 return json(res,201,saved);
 }
 return json(res,201,saveOnboarding(root,scope,input));
 }catch{return json(res,400,{error:'DRAFT_SAVE_FAILED'});}});
    return;
  }
  const exploratoryMatch = url.pathname.match(/^\/api\/clients\/([^/]+)\/exploratory$/);
  if (exploratoryMatch) {
    const slug = exploratoryMatch[1];
    const orderId = url.searchParams.get('orderId'), runId = url.searchParams.get('runId');
    if (!validSlug(slug) || !orderId || !runId || !validSlug(orderId) || !validSlug(runId) || [slug,orderId,runId].some(v=>v.length>128)) return json(res,400,{error:'INVALID_EXPLORATORY_SCOPE'});
    if (!fs.existsSync(path.join(engDir,slug,'client-config.json'))) return json(res,404,{error:'client_not_found'});
    const privateRoot = process.env.QA_EXPLORATORY_PRIVATE_ROOT;
    if (!privateRoot || !path.isAbsolute(privateRoot)) return json(res,503,{error:'PRIVATE_STORAGE_NOT_CONFIGURED'});
    // Local operator endpoint only; never expose through a public proxy.
    if (!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress) || !/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host || '')) return json(res,403,{error:'LOCAL_OPERATOR_REQUIRED'});
    const scope = {tenantId:slug,orderId,runId};
    const format=url.searchParams.get('handoff');
    if(format!==null){
      if(req.method!=='GET'||!['json','csv','markdown'].includes(format)||! /^[a-f0-9]{64}$/.test(runId))return json(res,400,{error:'INVALID_HANDOFF_REQUEST'});
      if(req.headers['sec-fetch-site']!=='same-origin')return json(res,403,{error:'SAME_ORIGIN_REQUIRED'});
      try{
        const secrets=JSON.parse(process.env.QA_HANDOFF_SECRETS_JSON||'[]');
        const findings=loadExploratory(privateRoot,scope).filter(r=>r.status==='failed').map(r=>({site:slug,runKey:runId,findingId:r.id,title:r.charterId,steps:r.steps,expected:r.expected,actual:r.actual,impact:r.impact,evidence:listVerifiedScreenshots(privateRoot,scope,r.id).map(e=>({site:slug,runKey:runId,findingId:r.id,kind:'screenshot',sha256:e.sha256}))}));
        const output=developerHandoff({site:slug,runKey:runId,findings,secrets});
        const ext=format==='markdown'?'md':format;
        res.writeHead(200,{'content-type':format==='json'?'application/json; charset=utf-8':'text/plain; charset=utf-8','content-disposition':'attachment; filename="developer-handoff.'+ext+'"','X-Content-Type-Options':'nosniff'});
        return res.end(output[format]);
      }catch{return json(res,400,{error:'HANDOFF_EXPORT_FAILED'});}
    }
    const recordId=url.searchParams.get('recordId'), evidenceId=url.searchParams.get('evidenceId');
    if(recordId){
      if(req.method==='GET' && evidenceId){
        try{const {bytes}=readScreenshot(privateRoot,scope,recordId,evidenceId);res.writeHead(200,{'content-type':'image/png','X-Content-Type-Options':'nosniff','content-disposition':'attachment; filename="evidence.png"'});return res.end(bytes);}
        catch{return json(res,404,{error:'EVIDENCE_UNAVAILABLE'});}
      }
      if(req.method!=='POST'||evidenceId)return json(res,405,{error:'METHOD_NOT_ALLOWED'});
      if(req.headers.origin!=='http://'+req.headers.host||req.headers['content-type']!=='image/png')return json(res,403,{error:'SAME_ORIGIN_PNG_REQUIRED'});
      let size=0,chunks=[],rejected=false;
      req.on('data',chunk=>{if(rejected)return;size+=chunk.length;if(size>5*1024*1024){rejected=true;chunks=[];return json(res,413,{error:'EVIDENCE_TOO_LARGE'});}chunks.push(chunk);});
      req.on('end',()=>{if(rejected)return;try{return json(res,201,saveScreenshot(privateRoot,scope,recordId,Buffer.concat(chunks)));}catch{return json(res,400,{error:'EVIDENCE_SAVE_FAILED'});}});
      return;
    }
    if (req.method === 'GET') {
      try { return json(res,200,{records:loadExploratory(privateRoot,scope)}); }
      catch { return json(res,500,{error:'EXPLORATORY_READ_FAILED'}); }
    }
    if (req.method !== 'POST') return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    if (req.headers.origin !== 'http://'+req.headers.host || req.headers['content-type']?.split(';')[0] !== 'application/json') return json(res,403,{error:'SAME_ORIGIN_JSON_REQUIRED'});
    let size=0, chunks=[], rejected=false;
    req.on('data',chunk=>{
      if(rejected)return;
      size+=chunk.length;
      if(size>50000){rejected=true;chunks=[];json(res,413,{error:'REQUEST_TOO_LARGE'});return;}
      chunks.push(chunk);
    });
    req.on('end',()=>{
      if(rejected)return;
      try { const id=saveExploratory(privateRoot,scope,JSON.parse(Buffer.concat(chunks).toString('utf8')));return json(res,201,{id}); }
      catch { return json(res,400,{error:'EXPLORATORY_SAVE_FAILED'}); }
    });
    return;
  }
  const latestMatch = url.pathname.match(/^\/api\/clients\/([^/]+)\/latest$/);
  if (latestMatch) {
    const slug = latestMatch[1];
    if (!validSlug(slug)) return json(res, 400, { error: 'invalid_slug' });
    const report = loadReport(engDir, slug);
    if (!report) return json(res, 404, { error: 'NO DATA / BLOCKED' });
    return json(res, 200, {
      slug,
      contract: report.contract,
      hasImage: !!report.image
    });
  }
  const bugsMatch = url.pathname.match(/^\/api\/clients\/([^/]+)\/bugs$/);
  if (bugsMatch) {
    const slug = bugsMatch[1];
    if (!validSlug(slug)) return json(res, 400, { error: 'invalid_slug' });
    const report = loadReport(engDir, slug);
    if (!report) return json(res, 404, { error: 'NO DATA / BLOCKED', bugs: [] });
    const bugs = (report.contract.checks || [])
      .filter(c => c.status === 'FAIL' || c.status === 'WARN' || c.severity === 'BLOCKER' || c.severity === 'CONDITION')
      .map(c => ({
        id: c.id || c.name || 'UNKNOWN',
        status: c.status,
        severity: c.severity || (c.status === 'FAIL' ? 'BLOCKER' : 'CONDITION'),
        observation: c.observation || '',
        retestCmd: '.\\qa.ps1 retest ' + slug + ' -RunId ' + (c.runId || report.contract.runId || report.contract.reportId || '<RUN_ID>')
      }));
    return json(res, 200, { slug, bugs, total: bugs.length });
  }
  const exportMatch = url.pathname.match(/^\/api\/clients\/([^/]+)\/export$/);
  if (exportMatch && req.method === 'POST') {
    const slug = exportMatch[1];
    if (!validSlug(slug)) return json(res, 400, { error: 'invalid_slug' });
    const report = loadReport(engDir, slug);
    if (!report) return json(res, 404, { error: 'NO DATA / BLOCKED' });
    if (!report.contract.exportAllowed) {
      return json(res, 409, {
        error: 'EXPORT_BLOCKED',
        blockers: report.contract.blockers || [],
        policyDecision: report.contract.policyDecision
      });
    }
    const html = renderReport(report);
    res.writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
      'content-disposition': 'attachment; filename="QA-Audit-Report-' + slug + '.html"'
    });
    return res.end(html);
  }
  // --- Phase 2: Test Plans & Manual QA ---
  const planMatch = url.pathname.match(/^\/api\/clients\/([a-zA-Z0-9._-]+)\/plan$/);
  if (planMatch) {
    const slug = planMatch[1];
    const planFile = path.join(process.cwd(), 'engagements', slug, 'test-plan.json');
    if (req.method === 'GET') {
      const data = fs.existsSync(planFile) ? JSON.parse(fs.readFileSync(planFile, 'utf8')) : { version: 0, checks: [] };
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
      return;
    }
    if (req.method === 'PUT') {
      let body = '';
      req.on('data', (ch) => { body += ch; });
      req.on('end', () => {
        try {
          const incoming = JSON.parse(body || '{}');
          fs.mkdirSync(path.dirname(planFile), { recursive: true });
          const prev = fs.existsSync(planFile) ? JSON.parse(fs.readFileSync(planFile, 'utf8')) : { version: 0 };
          const next = { version: (prev.version || 0) + 1, updatedAt: new Date().toISOString(), checks: Array.isArray(incoming.checks) ? incoming.checks : [] };
          fs.writeFileSync(planFile, JSON.stringify(next, null, 2), 'utf8');
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(next));
        } catch (e) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: e.message }));
        }
      });
      return;
    }
  }
  const mqaMatch = url.pathname.match(/^\/api\/clients\/([a-zA-Z0-9._-]+)\/manual-qa$/);
  if (mqaMatch && req.method === 'POST') {
    const slug=mqaMatch[1],status=manualQaRequestStatus(req.headers);
    if(status)return json(res,status,{ok:false,error:'MANUAL_QA_REQUEST_DENIED'});
    if(!validSlug(slug))return json(res,400,{ok:false,error:'MANUAL_QA_SCOPE_INVALID'});
    let size=0,overflow=false;const chunks=[];
    req.on('data',chunk=>{
      size+=chunk.length;
      if(size>MANUAL_QA_BODY_LIMIT){overflow=true;chunks.length=0;return;}
      if(!overflow)chunks.push(chunk);
    });
    req.on('error',()=>{if(!res.writableEnded)json(res,400,{ok:false,error:'MANUAL_QA_REQUEST_INVALID'});});
    req.on('end',()=>{
      if(res.writableEnded)return;
      if(overflow)return json(res,413,{ok:false,error:'MANUAL_QA_BODY_TOO_LARGE'});
      try{
        const item=JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const entry=recordManualQa(engDir,slug,item);
        return json(res,200,{ok:true,entry});
      }catch(error){
        return json(res,error.message==='MANUAL_QA_BUSY'?409:400,
          {ok:false,error:error.message==='MANUAL_QA_BUSY'?'MANUAL_QA_BUSY':'MANUAL_QA_REVIEW_REQUIRED'});
      }
    });
    return;
  }
  // --- Phase 4: Client Portal (Path Guard & Tamper-Evident Manifest) ---
  const portalMatch = url.pathname.match(/^\/api\/portal\/([^/]+)\/manifest$/);
  if (portalMatch && req.method === 'GET') {
    const rawSlug = decodeURIComponent(portalMatch[1]);
    if (!/^[a-zA-Z0-9._-]+$/.test(rawSlug) || rawSlug.includes('..')) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'INVALID_TENANT_SLUG' }));
      return;
    }
    const baseDir = path.resolve(process.cwd(), 'engagements');
    const tenantDir = path.resolve(baseDir, rawSlug);
    if (!tenantDir.startsWith(baseDir + path.sep)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'PATH_TRAVERSAL_BLOCKED' }));
      return;
    }
    const sha256File = (f) => fs.existsSync(f) ? crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex') : null;
    const planFile = path.join(tenantDir, 'test-plan.json');
    const histFile = path.join(tenantDir, 'history.json');
    const history = fs.existsSync(histFile) ? JSON.parse(fs.readFileSync(histFile, 'utf8')) : [];
    const manifest = {
      tenantSlug: rawSlug,
      generatedAt: new Date().toISOString(),
      planHash: sha256File(planFile),
      historyHash: sha256File(histFile),
      historyCount: Array.isArray(history) ? history.length : 0,
      latestEntry: Array.isArray(history) && history.length > 0 ? history[history.length - 1] : null,
    };
    manifest.manifestHash = crypto.createHash('sha256').update(JSON.stringify(manifest)).digest('hex');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(manifest, null, 2));
    return;
  }
  if (url.pathname === '/api/clients') {
    return json(res, 200, { clients: listClients() });
  }
  const imgMatch = url.pathname.match(/^\/api\/clients\/([^/]+)\/baseline$/);
  if (imgMatch) {
    const slug = imgMatch[1];
    if (!validSlug(slug)) return json(res,400,{error:'invalid_slug'});
    const image = loadReport(engDir,slug)?.image;
    if (!image) return json(res,404,{error:'missing_reference'});
    res.writeHead(200,{'Content-Type':'image/png'});
    return res.end(image);
  }
  if (url.pathname === '/api/run/verify') {
    return runCommandStream(res, process.execPath, [path.join(root, 'scripts', 'run-ops-pipeline.mjs')]);
  }
  const auditMatch = url.pathname.match(/^\/api\/run\/audit\/([^/]+)$/);
  if (auditMatch) {
    const slug = auditMatch[1];
    if (!validSlug(slug)) return json(res,400,{error:'invalid_slug'});
    const cfg = path.join(engDir, slug, 'client-config.json');
    if (!fs.existsSync(cfg)) return json(res, 404, { error: 'missing_config' });
    return runCommandStream(res, process.execPath, [path.join(root, 'scripts', 'run-client-audit.mjs'), cfg]);
  }
  const baseMatch = url.pathname.match(/^\/api\/run\/baseline\/([^/]+)$/);
  if (baseMatch) {
    const slug = baseMatch[1];
    if (!validSlug(slug)) return json(res,400,{error:'invalid_slug'});
    const cfg = path.join(engDir, slug, 'client-config.json');
    if (!fs.existsSync(cfg)) return json(res, 404, { error: 'missing_config' });
    return runCommandStream(res, process.execPath, [path.join(root, 'scripts', 'init-visual-baseline.mjs'), cfg]);
  }
  if (url.pathname === '/api/run/intake' && req.method === 'POST') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      try {
        const input = JSON.parse((body || '{}').replace(/^\uFEFF/,''));
        const { slug, name, baseUrl } = input;
        if (!validSlug(slug) || typeof baseUrl !== 'string' || !/^https?:\/\//i.test(baseUrl)) return json(res, 400, { error: 'slug and baseUrl required' });
        const parsed = new URL(baseUrl);
        if (parsed.username || parsed.password || parsed.search || parsed.hash) return json(res,400,{error:'Use a base URL without credentials, query or fragment'});
        const target = path.join(engDir, slug);
        fs.mkdirSync(target, { recursive: true });
        if (fs.existsSync(path.join(target,'client-config.json'))) return json(res,409,{error:'client_exists'});
        const cfg = { mode:input.mode, environment:input.environment, scopeRevision:input.scopeRevision,
          expiresAt:input.expiresAt, approvedTargets:input.approvedTargets, scope:input.scope,limits:input.limits,build:input.build,includeHygiene:input.includeHygiene===true,
          requiredIds:input.requiredIds, plannedTotal:input.plannedTotal,
          hasApprovedPlan:input.hasApprovedPlan===true, checks:input.checks, apiChecks:input.apiChecks?.length || input.checks || input.healthPath ? input.apiChecks :
            [{name:'HOME',method:'GET',path:baseUrl,expectedStatus:200}], healthPath:input.healthPath,
          slug, name: name || slug, baseUrl: baseUrl.replace(/\/+$/, '') };
        fs.writeFileSync(path.join(target, 'client-config.json'), JSON.stringify(cfg, null, 2) + '\n', 'utf8');
        return json(res, 200, { ok: true, client: cfg });
      } catch (e) {
        return json(res, 500, { error: e.message });
      }
    });
    return;
  }
  const pm=url.pathname.match(/^\/api\/clients\/([^/]+)\/plans$/);if(pm){return validSlug(pm[1])?json(res,200,{slug:pm[1],plans:loadTestPlans(engDir,pm[1])}):json(res,400,{error:'invalid_slug'});}
  const ptm=url.pathname.match(/^\/api\/clients\/([^/]+)\/portal$/);if(ptm){if(!validSlug(ptm[1]))return json(res,400,{error:'invalid_slug'});const rep=loadReport(engDir,ptm[1]);const bugs=(rep?.contract?.checks||[]).filter(c=>c.status==='FAIL'||c.status==='WARN');return json(res,200,buildPortalView(ptm[1],rep?.contract,bugs));}
  if(url.pathname==='/api/scheduler/clients'){return json(res,200,{clients:listScheduledClients(engDir)});}
  return json(res, 404, { error: 'not_found' });
});

export {server};
if (process.argv[1] === fileURLToPath(import.meta.url)) server.listen(PORT, '127.0.0.1', () => {
  console.log(`QA Workstation Dashboard running at http://127.0.0.1:${PORT}`);
});
// TB-060..068 server contract & manifest wiring
import { evaluateReportContract } from './report-contract.mjs';
import { inspectExportPrivacy } from './privacy-guard.mjs';
import { buildReleaseManifest } from './release-bundle.mjs';
export function buildServerReleaseCheck(input = {}) {
  const contract = evaluateReportContract(input);
  const privacy = inspectExportPrivacy(input);
  const manifest = buildReleaseManifest({ reportId: contract.reportId, revision: contract.revision, buildId: input.buildId || 'HEAD', measuredAt: contract.measuredAt, exportedAt: contract.exportedAt, clientName: input.clientName, foreignRun: !contract.exportAllowed || !privacy.safe, blockers: [...contract.blockers, ...privacy.findings] });
  return { contract, privacy, manifest };
}

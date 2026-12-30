import {createPublicAuditStore} from '../lib/dashboard-public-audits.mjs';
import {productGateDecision} from '../lib/product-gate-attestation.mjs';
import {dashboardAccess,readDashboardJson} from '../lib/dashboard-local-access.mjs';
import {privateArtifactDirectory} from '../lib/private-artifact-files.mjs';
import {readDashboardClientConfig,readDashboardPlan,saveDashboardPlan,createDashboardDraft,readDashboardHistory,dashboardManifest} from '../lib/dashboard-client-records.mjs';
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
import { listScheduledClients,planScheduledRuns } from '../scripts/run-scheduler.mjs';
import { validSlug } from './report-contract.mjs';
import { loadReport, renderPrivateReport } from './report-view.mjs';
import { execFileSync } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {createOperatorJobs} from '../lib/dashboard-operator-jobs.mjs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const root = path.resolve(__dirname, '..');
const engDir = process.env.QA_ENG_DIR || path.join(root, 'engagements');
const PORT = Number(process.env.QA_DASH_PORT || 4173);
const operatorJobs=createOperatorJobs({engDir:process.env.QA_ENG_DIR,repoRoot});
const previewMode=process.env.QA_DASH_PREVIEW==='1';
const publicAudits=createPublicAuditStore({engDir:process.env.QA_ENG_DIR});

function json(res, code, data) {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function hasClient(slug){
 try{readDashboardClientConfig(engDir,slug);return true;}catch{return false;}
}
const privateReport=slug=>loadReport(engDir,slug,{privateOnly:true});
function listClients() {
  privateArtifactDirectory(engDir);
  return fs.readdirSync(engDir, { withFileTypes: true })
    .filter(d => d.isDirectory() && validSlug(d.name))
    .map(d => {
      const slug = d.name;
      let cfg;
      try { cfg=readDashboardClientConfig(engDir,slug); } catch { return null; }
      const report=privateReport(slug);
      const rows = (report?.contract.checks || []).map(c=>({...c,level:c.severity,ms:c.latencyMs,details:c.observation}));
      return {
        slug, name:cfg?.name || slug, baseUrl:cfg?.baseUrl || '',
        decision:report?.contract.policyDecision || 'NO DATA / BLOCKED',
        blockers:rows.filter(c=>c.severity==='BLOCKER'||c.status==='FAIL').length,
        conditions:rows.filter(c=>c.severity==='CONDITION'||c.status==='WARN').length,
        timestamp:report?.contract.measuredAt, rows,
        canExecute:cfg.executionAuthorized===true&&cfg.hasApprovedPlan===true&&/^(?:https?:\/\/)(?:127\.0\.0\.1|\[::1\])(?::\d+)?(?:\/|$)/i.test(cfg.baseUrl||''),
        hasBaseline:!!report?.image,
        baselineUrl:report?.image ? '/api/clients/'+slug+'/baseline' : null
      };
    }).filter(Boolean);
}

const server = http.createServer((req, res) => {
  res.setHeader('Cache-Control','no-store');
  const url = new URL(req.url || '/', 'http://127.0.0.1');
  if(url.pathname.startsWith('/api/')||url.pathname==='/report'){
    const action=/^\/api\/(?:run\/(?:verify|audit\/|baseline\/)|hygiene\/)/.test(url.pathname)||
      (url.pathname.startsWith('/api/operator/jobs')&&req.method!=='GET');
    if(!dashboardAccess(req,{action}))return json(res,403,{error:'LOCAL_SAME_ORIGIN_REQUIRED'});
  }
  if(req.method==='GET'&&['/live.html','/live.mjs'].includes(url.pathname)){
    res.writeHead(200,{'content-type':url.pathname.endsWith('.mjs')?'text/javascript; charset=utf-8':'text/html; charset=utf-8',
      'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"});
    return res.end(fs.readFileSync(path.join(__dirname,url.pathname.slice(1))));
  }
  if(url.pathname==='/api/live/profile'&&req.method==='GET'){
    try{return json(res,200,{profile:publicAudits.getProfile()});}
    catch{return json(res,503,{error:'PUBLIC_AUDIT_STORAGE_UNAVAILABLE'});}
  }
  if(url.pathname==='/api/live/profile'&&req.method==='POST'){
    if(previewMode)return json(res,403,{error:'PREVIEW_EXECUTION_DISABLED'});
    readDashboardJson(req,64).then(input=>{
      if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).length!==1)
        return json(res,400,{error:'INVALID_REQUEST'});
      try{return json(res,200,{profile:publicAudits.updateProfile(input.action)});}
      catch(e){
        const code=e.message==='INVALID_REQUEST'?400:e.message==='PROFILE_REQUIRED'||e.message==='PRIVATE_ARTIFACT_BUSY'?409:503;
        return json(res,code,{error:code===400?'INVALID_REQUEST':code===409?'PROFILE_REQUIRED_OR_BUSY':'PUBLIC_AUDIT_STORAGE_UNAVAILABLE'});
      }
    }).catch(()=>{if(!res.writableEnded)json(res,400,{error:'INVALID_REQUEST'});});
    return;
  }
  if(url.pathname==='/api/live/runs'&&req.method==='GET'){
    try{return json(res,200,{runs:publicAudits.list()});}
    catch{return json(res,503,{error:'PUBLIC_AUDIT_STORAGE_UNAVAILABLE'});}
  }
  if(url.pathname==='/api/live/audit'&&req.method==='POST'){
    if(previewMode)return json(res,403,{error:'PREVIEW_EXECUTION_DISABLED'});
    readDashboardJson(req,2).then(async input=>{
      if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).length)
        return json(res,400,{error:'INVALID_REQUEST'});
      try{return json(res,200,{run:await publicAudits.start()});}
      catch(e){
        const code=e.message==='RATE_LIMIT_60_SECONDS'?429:e.message==='PRIVATE_ARTIFACT_BUSY'?409:e.message==='APPROVED_PLAN_REQUIRED'?403:503;
        return json(res,code,{error:code===429?'RATE_LIMIT_60_SECONDS':code===409?'PUBLIC_AUDIT_BUSY':code===403?'APPROVED_PLAN_REQUIRED':'PUBLIC_AUDIT_STORAGE_UNAVAILABLE'});
      }
    }).catch(()=>{if(!res.writableEnded)json(res,400,{error:'INVALID_REQUEST'});});
    return;
  }
  if(previewMode&&(url.pathname.startsWith('/api/hygiene/')||
    (url.pathname.endsWith('/onboarding-drafts')&&url.searchParams.get('discover')==='1')))
    return json(res,403,{error:'PREVIEW_EXECUTION_DISABLED'});
  // Client routes never fall back to a repository directory or shared storage.
  const clientRoute=url.pathname==='/report' || url.pathname.startsWith('/api/operator/jobs') ||
    /^\/api\/(?:clients(?:\/|$)|history\/|hygiene\/|portal\/|scheduler\/|run\/(?:audit\/|baseline\/|intake))/.test(url.pathname);
  if(clientRoute){
    try{
      if(!process.env.QA_ENG_DIR||!path.isAbsolute(process.env.QA_ENG_DIR))throw Error('PRIVATE_ROOT_REQUIRED');
      privateArtifactDirectory(engDir);
    }catch{return json(res,503,{error:'PRIVATE_STORAGE_NOT_CONFIGURED'});}
  }
  if (url.pathname === '/' || url.pathname === '/index.html') {
    const html = fs.readFileSync(path.join(__dirname, 'operator.html'), 'utf8');
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'" });
    res.end(html);
    return;
  }
  if(req.method==='GET'&&url.pathname==='/advanced'){
    res.writeHead(200,{'content-type':'text/html; charset=utf-8'});
    return res.end(fs.readFileSync(path.join(__dirname,'index.html')));
  }
  if(req.method==='GET'&&['/operator.mjs','/operator.css'].includes(url.pathname)){
    res.writeHead(200,{'content-type':url.pathname.endsWith('.mjs')?'text/javascript; charset=utf-8':'text/css; charset=utf-8','X-Content-Type-Options':'nosniff'});
    return res.end(fs.readFileSync(path.join(__dirname,url.pathname.slice(1))));
  }
  if(url.pathname==='/api/operator/jobs'){
    if(req.method==='GET'){
      try{return json(res,200,{jobs:operatorJobs.list(),preview:previewMode});}
      catch{return json(res,503,{error:'JOB_STORAGE_REVIEW_REQUIRED'});}
    }
    if(req.method!=='POST')return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    if(previewMode)return json(res,403,{error:'PREVIEW_EXECUTION_DISABLED'});
    readDashboardJson(req,4096).then(input=>{
      try{return json(res,202,{job:operatorJobs.start(input)});}
      catch(error){
        const code=error.message==='JOB_BUSY'?409:error.message==='EXECUTION_APPROVAL_REQUIRED'||error.message==='QBE_EXTERNAL_EXECUTION_BLOCKED'?403:400;
        return json(res,code,{error:code===409?'JOB_BUSY':code===403?'EXECUTION_APPROVAL_REQUIRED':'JOB_REQUEST_REJECTED'});
      }
    }).catch(error=>{if(!res.writableEnded)json(res,error.message==='BODY_TOO_LARGE'?413:400,{error:'INVALID_JOB_REQUEST'});});
    return;
  }
  const cancelJob=url.pathname.match(/^\/api\/operator\/jobs\/([^/]+)\/cancel$/);
  if(cancelJob){
    if(req.method!=='POST')return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    readDashboardJson(req,4096).then(input=>{
      if(!input||Object.keys(input).length!==1||input.confirmed!==true)return json(res,400,{error:'CONFIRMATION_REQUIRED'});
      try{return json(res,202,operatorJobs.cancel(cancelJob[1]));}
      catch{return json(res,409,{error:'JOB_NOT_ACTIVE'});}
    }).catch(()=>{if(!res.writableEnded)json(res,400,{error:'INVALID_JOB_REQUEST'});});
    return;
  }
  if (req.method === 'GET' && ['/modules/competitive-exploratory-form.mjs','/modules/competitive-exploratory.mjs','/modules/dashboard-clipboard.mjs'].includes(url.pathname)) {
    res.writeHead(200,{'content-type':'text/javascript; charset=utf-8','X-Content-Type-Options':'nosniff'});
    return res.end(fs.readFileSync(path.join(root,'lib',path.basename(url.pathname)),'utf8'));
  }
  if (url.pathname === '/report') {
    const report = privateReport(url.searchParams.get('slug'));
    if (!report) return json(res,404,{error:'NO DATA / BLOCKED'});
    let html;
    try { html = renderPrivateReport(report); }
    catch { return json(res,409,{error:'REPORT_PRIVACY_REVIEW_REQUIRED'}); }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }
  if (url.pathname === '/portal/onboarding.html' || url.pathname === '/portal/operator-queue.html') { const f=path.join(process.cwd(),url.pathname.slice(1)); if(fs.existsSync(f)){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(fs.readFileSync(f));} res.writeHead(404);return res.end('Not found'); }
  if (url.pathname === '/api/product-gates') {
    if(req.method!=='GET')return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    return json(res,200,productGateDecision(process.env,root));
  }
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
    if (!hasClient(slug)) {
      res.writeHead(404, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'client_not_found' }));
      return;
    }
    const cfg = readDashboardClientConfig(engDir,slug);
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
    if(req.method!=='GET')return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    const slug=url.pathname.slice('/api/history/'.length);
    if(!validSlug(slug))return json(res,400,{error:'invalid_slug'});
    try{return json(res,200,{history:readDashboardHistory(engDir,slug)});}
    catch{return json(res,400,{error:'HISTORY_REVIEW_REQUIRED'});}
  }
  const retestMatch=url.pathname.match(/^\/api\/clients\/([^/]+)\/retest$/);
  if(retestMatch){
    const tenantId=retestMatch[1],orderId=url.searchParams.get('orderId'),baseline=url.searchParams.get('baseline'),current=url.searchParams.get('current');
    if(req.method!=='GET'||![tenantId,orderId,baseline,current].every(v=>typeof v==='string'&&validSlug(v)))return json(res,400,{error:'INVALID_RETEST_REQUEST'});
    if(!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress)||! /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host||'')||req.headers['sec-fetch-site']!=='same-origin')return json(res,403,{error:'LOCAL_SAME_ORIGIN_REQUIRED'});
    if(!hasClient(tenantId))return json(res,404,{error:'client_not_found'});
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
    if(!hasClient(tenantId))return json(res,404,{error:'client_not_found'});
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
    if (!hasClient(slug)) return json(res,404,{error:'client_not_found'});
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
    const report = privateReport(slug);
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
    const report = privateReport(slug);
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
    const report = privateReport(slug);
    if (!report) return json(res, 404, { error: 'NO DATA / BLOCKED' });
    if (!report.contract.exportAllowed) {
      return json(res, 409, {
        error: 'EXPORT_BLOCKED',
        blockers: report.contract.blockers || [],
        policyDecision: report.contract.policyDecision
      });
    }
    let html;
    try { html = renderPrivateReport(report); }
    catch { return json(res,409,{error:'REPORT_PRIVACY_REVIEW_REQUIRED'}); }
    res.writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
      'content-disposition': 'attachment; filename="QA-Audit-Report-' + slug + '.html"'
    });
    return res.end(html);
  }
  // --- Phase 2: Test Plans & Manual QA ---
  const planMatch = url.pathname.match(/^\/api\/clients\/([a-zA-Z0-9._-]+)\/plan$/);
  if (planMatch) {
    const slug=planMatch[1];
    if(!validSlug(slug))return json(res,400,{error:'invalid_slug'});
    if(req.method==='GET'){
      try{return json(res,200,readDashboardPlan(engDir,slug));}
      catch{return json(res,400,{error:'PLAN_REVIEW_REQUIRED'});}
    }
    if(req.method!=='PUT')return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    readDashboardJson(req,900000).then(input=>{
      try{return json(res,200,saveDashboardPlan(engDir,slug,input));}
      catch(error){return json(res,error.message==='DASHBOARD_CLIENT_NOT_FOUND'?404:400,{error:'PLAN_REVIEW_REQUIRED'});}
    }).catch(error=>{if(!res.writableEnded)json(res,error.message==='BODY_TOO_LARGE'?413:400,{error:'INVALID_PLAN_REQUEST'});});
    return;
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
  if(portalMatch){
    const slug=portalMatch[1];
    if(req.method!=='GET')return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    if(!validSlug(slug))return json(res,400,{error:'invalid_slug'});
    try{return json(res,200,dashboardManifest(engDir,slug));}
    catch{return json(res,400,{error:'MANIFEST_REVIEW_REQUIRED'});}
  }
  if (url.pathname === '/api/clients') {
    return json(res, 200, { clients: listClients() });
  }
  const imgMatch = url.pathname.match(/^\/api\/clients\/([^/]+)\/baseline$/);
  if (imgMatch) {
    const slug = imgMatch[1];
    if (!validSlug(slug)) return json(res,400,{error:'invalid_slug'});
    const image = privateReport(slug)?.image;
    if (!image) return json(res,404,{error:'missing_reference'});
    res.writeHead(200,{'Content-Type':'image/png'});
    return res.end(image);
  }
  if (url.pathname === '/api/run/verify') {
    return json(res,410,{error:'USE_OPERATOR_JOB_ENDPOINT'});
  }
  const auditMatch = url.pathname.match(/^\/api\/run\/audit\/([^/]+)$/);
  if (auditMatch) {
    const slug = auditMatch[1];
    if (!validSlug(slug)) return json(res,400,{error:'invalid_slug'});
    const cfg = path.join(engDir, slug, 'client-config.json');
    if (!hasClient(slug)) return json(res, 404, { error: 'missing_config' });
    return json(res,410,{error:'USE_OPERATOR_JOB_ENDPOINT'});
  }
  const baseMatch = url.pathname.match(/^\/api\/run\/baseline\/([^/]+)$/);
  if (baseMatch) {
    const slug = baseMatch[1];
    if (!validSlug(slug)) return json(res,400,{error:'invalid_slug'});
    const cfg = path.join(engDir, slug, 'client-config.json');
    if (!hasClient(slug)) return json(res, 404, { error: 'missing_config' });
    return json(res,410,{error:'USE_OPERATOR_JOB_ENDPOINT'});
  }
  if (url.pathname === '/api/run/intake') {
    if(req.method!=='POST')return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    readDashboardJson(req,16384).then(input=>{
      try{return json(res,200,{ok:true,client:createDashboardDraft(engDir,input)});}
      catch(error){return json(res,error.message==='DASHBOARD_CLIENT_EXISTS'?409:400,{error:'DRAFT_REVIEW_REQUIRED'});}
    }).catch(error=>{if(!res.writableEnded)json(res,error.message==='BODY_TOO_LARGE'?413:400,{error:'INVALID_DRAFT_REQUEST'});});
    return;
  }
  const pm=url.pathname.match(/^\/api\/clients\/([^/]+)\/plans$/);
  if(pm){
    if(req.method!=='GET')return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    if(!validSlug(pm[1]))return json(res,400,{error:'invalid_slug'});
    try{return json(res,200,{slug:pm[1],plans:loadTestPlans(engDir,pm[1])});}
    catch{return json(res,400,{error:'PLAN_REVIEW_REQUIRED'});}
  }
  const ptm=url.pathname.match(/^\/api\/clients\/([^/]+)\/portal$/);if(ptm){if(!validSlug(ptm[1]))return json(res,400,{error:'invalid_slug'});const rep=privateReport(ptm[1]);const bugs=(rep?.contract?.checks||[]).filter(c=>c.status==='FAIL'||c.status==='WARN');return json(res,200,buildPortalView(ptm[1],rep?.contract,bugs));}
  if(url.pathname==='/api/scheduler/plan'){
    if(req.method!=='GET')return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    try{return json(res,200,planScheduledRuns(engDir));}
    catch{return json(res,400,{error:'SCHEDULER_REVIEW_REQUIRED'});}
  }
  if(url.pathname==='/api/scheduler/clients'){
    if(req.method!=='GET')return json(res,405,{error:'METHOD_NOT_ALLOWED'});
    try{return json(res,200,{clients:listScheduledClients(engDir)});}
    catch{return json(res,400,{error:'SCHEDULER_REVIEW_REQUIRED'});}
  }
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

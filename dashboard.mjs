import resultModelChecks from './lib/qa-result-model.cjs';
import legacyModel from './lib/legacy-result-model.cjs';
import legacyJson from './lib/legacy-json-ingestion.cjs';
import browserEvidence from './lib/browser-evidence.cjs';
import accessibilityEvidence from './lib/accessibility-evidence.cjs';
import labComparison from './lib/lab-comparison.cjs';
import {buildLegacyJourneyEvidence} from './dashboard/journey-evidence.mjs';
import {saveRevision,loadRevision,compareRevisions} from './lib/competitive-retest.mjs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import privatePath from './lib/qbe-private-path.cjs';
import {requirePrivateClientRender} from './lib/private-render-stage.mjs';
import {requirePrivateOutputDirectory} from './lib/legacy-private-output.mjs';
import {readPrivateBytes} from './lib/private-record-store.mjs';
import {loadExploratory} from './lib/competitive-exploratory-store.mjs';
import {exploratoryPlan} from './lib/competitive-exploratory.mjs';
import {listVerifiedScreenshots} from './lib/competitive-exploratory-evidence.mjs';
import fs from 'fs';
import {groupFailures} from './lib/competitive-triage.mjs';
import { coverageLedger } from './lib/competitive-coverage.mjs';
import { createHash } from 'node:crypto';
const client=process.env.QA_REPORT_SITE;
if(typeof client!=='string'||!client.trim()||client.length>200||/[\r\n\0]/.test(client))
  throw Error('DASHBOARD_SITE_REQUIRED');
const resultBytes=readPrivateBytes(path.resolve('results.json'),50000000);
function parsePrivateJson(bytes){
 try{return JSON.parse(bytes.toString('utf8'));}catch{throw Error('INVALID_PRIVATE_JSON');}
}
function readPrivateJsonFile(file){return parsePrivateJson(readPrivateBytes(path.resolve(file),50000000));}
const r=parsePrivateJson(resultBytes);
const strip = s => String(s || '').replace(/\u001b\[[0-9;]*m/g, '');
const runKey=createHash('sha256').update(resultBytes).digest('hex');
const failures = [], warns = [], perf = {}, crawl = {}, slow = {};
const coverage = [], pricing = [], performance = [], legacyRows=[],renderScopes=[],quarantinedAnnotations=[];
function optionalAnnotation(kind,description,validate=x=>x){
 const result=legacyJson.ingestLegacyObject(kind,description);
 if(!result.ok){quarantinedAnnotations.push(result.quarantine);return null;}
 try{return validate(result.value);}catch{
  const sha256=createHash('sha256').update(description||'').digest('hex');
  quarantinedAnnotations.push({kind,sha256,reason:'INVALID_SCHEMA'});return null;
 }
}
const passed = new Set();
const walk = (s, path) => {
  const p = s.title && !s.title.endsWith('.ts') ? s.title : path;
  for (const sp of s.specs || []) for (const t of sp.tests) {
    const last = t.results[t.results.length - 1] || {};
    const annotation = (t.annotations || []).find(a => a.type === 'checkout-scope');
    const scope = annotation && legacyJson.requireLegacyObject('checkout-scope',annotation.description);
    const fixture = process.env.QA_SYNTHETIC_DEMO==='1' &&
      (t.annotations || []).find(a=>a.type==='fixture-render-scope');
    renderScopes.push(scope || (fixture && legacyJson.requireLegacyObject('fixture-render-scope',fixture.description)) || null);
    const identity = scope && JSON.stringify([scope.client, scope.environment, scope.origin, scope.id, scope.variant, t.projectName]);
    const name = `${p} › ${sp.title} (${t.projectName})`;
    const legacyRow={identity:identity||null,name,specId:sp.id??null,project:t.projectName??null,
      references:[identity||name],expectedStatus:t.expectedStatus??'passed',attempts:t.results.map(result=>({
       status:result.status,error:result.status==='failed'?strip((result.errors||[]).map(e=>e.message).join(' | ')||result.error?.message).slice(0,16384):undefined
      }))};
    legacyRows.push(legacyRow);
    const legacyBase=legacyModel.legacyCase(legacyRow);
    const resultRefs=Array.from({length:Math.max(1,t.results.length)},(_,i)=>({...legacyBase,attempt:i+1}));
    const reason = (t.annotations || []).find(a => a.type === 'skip' || a.type === 'fixme')?.description;
    const browserAnnotation=(t.annotations||[]).find(a=>a.type==='browser-evidence');
    const observedBrowser=browserAnnotation?optionalAnnotation('browser-evidence',browserAnnotation.description,browserEvidence.normalizeBrowserEvidence):null;
    coverage.push({ resultRefs,scope, identity, site: p.split(' · ')[0], project: t.projectName, name, status: t.status, reason, attempts: t.results.length, browserEvidence:observedBrowser,
      browserStatus:t.expectedStatus==='failed'&&last.status==='failed'?'expected-failure':last.status??'untested',
      browserCaseKey:scope?JSON.stringify([scope.client,scope.environment,scope.origin,scope.id,scope.variant]):JSON.stringify([p,sp.id??sp.title]) });
    if (t.status === 'expected' && last.status === 'passed') passed.add(identity || name);
    if (t.status === 'unexpected' || t.status === 'flaky') {
      const attempt = t.results.findLast(result => result.error || result.errors?.length) || last;
      const msg = (attempt.errors || []).map(e => e.message).join(' | ') || attempt.error?.message;
      failures.push({ identity, name, project:t.projectName, scopeKey:scope && JSON.stringify([scope.client,scope.environment,scope.origin,scope.id,scope.variant]), status: t.status, error: strip(msg) });
    }
    for (const a of t.annotations || []) {
      const site = p.split(' · ')[0];
      if (a.type === 'προειδοποίηση') warns.push(`${p} › ${a.description}`);
      if (a.type === 'μετρήσεις') {
        const m = /LCP (\d+)ms, CLS ([\d.]+), TTFB (\d+)ms/.exec(a.description || '');
        if (m) perf[`${site} (${t.projectName})`] = { lcp: +m[1], cls: +m[2], ttfb: +m[3] };
      }
      if (a.type === 'performance-samples') {
        const sample=optionalAnnotation('performance-samples',a.description,v=>labComparison.normalizeLabSample({...v,site}));
        if(sample)performance.push({...sample,status:t.status});
      }
      if (a.type === 'pricing') {
        const value=optionalAnnotation('pricing',a.description);
        if(value)pricing.push({...value,site,project:t.projectName});
      }
      if (a.type === 'slow') {
        const value=optionalAnnotation('slow',a.description);if(value)slow[site]=value;
      }
      if (a.type === 'crawl') { const m = /(\d+)/.exec(a.description || ''); if (m) crawl[site] = +m[1]; }
    }
  }
  for (const c of s.suites || []) walk(c, p);
};
for (const s of r.suites || []) walk(s, '');

const privateReport=process.env.QA_EXPLORATORY_REPORT_ROOT;
if (client && (!coverage.length || coverage.some(c => c.site !== client))) {
  throw Error('Το αρχείο αποτελεσμάτων πρέπει να περιέχει αποκλειστικά το επιλεγμένο site.');
}
if (client && new Set(coverage.filter(c => c.scope).map(c => JSON.stringify([c.scope.client,c.scope.environment,c.scope.origin]))).size > 1)
  throw Error('Ανάμειξη πελατών ή περιβαλλόντων με ίδιο όνομα site.');
const st = r.stats || {};
if (client && !Number.isFinite(Date.parse(st.startTime))) throw Error('Λείπει η ώρα της εκτέλεσης.');
// Client data may only be rendered in an approved private staging directory.
if(client&&!privateReport)requirePrivateClientRender({cwd:process.cwd(),site:client,runKey,
 scopes:renderScopes});
if(!privateReport){
 const docs=path.resolve('docs');
 fs.mkdirSync(docs,{recursive:true,mode:0o700});
 requirePrivateOutputDirectory(docs,{root:docs});
}

const run = { schemaVersion: 2, runKey, t: new Date(st.startTime ?? Date.now()).toISOString(), sha: (process.env.GITHUB_SHA || '').slice(0, 7),
  passed: st.expected || 0, failed: st.unexpected || 0, flaky: st.flaky || 0, skipped: st.skipped || 0,
  warns: new Set(warns).size, perf, performance, crawl, slow, quarantinedAnnotations,
 browserMatrix:browserEvidence.summarizeObservedBrowsers(coverage.map(c=>({caseKey:c.browserCaseKey,evidence:c.browserEvidence,status:c.browserStatus}))) };
let hist = [];
if (!privateReport && fs.existsSync('docs/history.json'))
  hist = JSON.parse(readPrivateBytes(path.resolve('docs/history.json'),50000000).toString('utf8'));
const duplicateIndex = hist.findIndex(x => x.runKey === runKey);
if (duplicateIndex >= 0 && duplicateIndex !== hist.length - 1) throw Error('Παλαιά εκτέλεση: δεν επιτρέπεται η αντικατάσταση νεότερου ιστορικού.');
if (duplicateIndex >= 0) hist = hist.slice(0,duplicateIndex);
const previous = hist.at(-1);
for (const sample of performance) {
  const prior = (previous?.performance || []).find(p => p.key === sample.key);
  const changed = (previous?.performance || []).some(p => p.site === sample.site && p.target === sample.target && p.project === sample.project);
  sample.comparison=labComparison.compareLabSamples(prior,sample);
  if(sample.comparison.reason)sample.comparison.reason=changed?'Άλλαξαν οι συνθήκες ή δεν υπάρχει έγκυρη επιτυχής μέτρηση':'Δεν υπάρχει συγκρίσιμη προηγούμενη μέτρηση';
}
run.scopes = [...new Map(coverage.filter(c => c.scope).map(c => [c.identity, c.scope])).entries()];
const currentScopes = new Map(run.scopes);
const previousScopes = new Map(previous?.scopes || []);
run.scopeChanges = run.scopes.flatMap(([id, current]) => {
  const prior = previousScopes.get(id);
  return prior ? Object.keys(current).filter(k => current[k] !== prior[k]).map(k => ({ id, field: k, before: prior[k], after: current[k] })) : [];
});
if (previous?.scopes) {
  for (const [id] of currentScopes) if (!previousScopes.has(id)) run.scopeChanges.push({ id, field: 'διαδρομή', before: 'εκτός ανάθεσης', after: 'προστέθηκε' });
  for (const [id] of previousScopes) if (!currentScopes.has(id)) run.scopeChanges.push({ id, field: 'διαδρομή', before: 'εντός ανάθεσης', after: 'αφαιρέθηκε' });
}
const prevFails = previous?.openFindings ?? previous?.fails ?? [];
const hard = failures.filter(f => f.status === 'unexpected').map(f => f.identity || f.name);
run.newFails = hard.filter(n => !prevFails.includes(n));
run.fails = hard;
run.fixed = prevFails.filter(n => passed.has(n) && !failures.some(f => (f.identity || f.name) === n));
run.pending = prevFails.filter(n => !run.fixed.includes(n) && !hard.includes(n));
run.openFindings = [...new Set([...hard, ...run.pending])];
hist = [...hist, run].slice(-200);
let manual = [];
if (process.env.QA_MANUAL_FILE) {
  const notes = legacyJson.requireLegacyObject('manual-notes',readPrivateBytes(path.resolve(process.env.QA_MANUAL_FILE),50000000));
  if (!client || notes.version !== 1 || notes.site !== client || notes.run !== runKey || !Array.isArray(notes.bugs))
    throw Error('MANUAL_SCOPE_MISMATCH');
  for (const bug of notes.bugs) {
    for (const key of ['title','steps','expected','actual','impact']) {
      if (typeof bug[key] !== 'string' || !bug[key].trim()) throw Error('Ελλιπές εύρημα: ' + key);
    }
    if (bug.source && (typeof bug.source !== 'string' || !failures.some(f => (f.identity || f.name) === bug.source))) throw Error('MANUAL_SOURCE_MISMATCH');
    if (bug.decision && !['confirmed','needs-retest','not-a-bug'].includes(bug.decision)) throw Error('Μη έγκυρη απόφαση QA');
    if (bug.image && bug.evidenceApproved !== true) throw Error('Screenshot χωρίς ρητή έγκριση κοινοποίησης');
    if (bug.image && !/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(bug.image)) throw Error('Μη έγκυρη εικόνα');
  }
  manual = notes.bugs;
}
// Delivery milestones, independently of any customer's test outcomes.
const roadmap = [
  [
    "001 · Έκδοση ανάθεσης",
    true
  ],
  [
    "002 · Υποχρεωτικό checkout και εξαιρέσεις",
    true
  ],
  [
    "003 · Ελεγχόμενες βλάβες καλαθιού",
    true
  ],
  [
    "004 · Αναζήτηση έως φόρμα checkout",
    true
  ],
  [
    "005 · Ταυτότητα και μεταφορά ιστορικού",
    true
  ],
  [
    "006 · Πλήρης διαλογή και απόφαση QA",
    true
  ],
  [
    "007 · Πλήρης αξιολόγηση HTML και πολυσέλιδου PDF",
    true
  ],
  [
    "008 · Απομόνωση και διάρκεια διατήρησης τεκμηρίων",
    true
  ],
  [
    "009 · Διακοπή, ταυτόχρονη εκτέλεση και ανάκτηση",
    true
  ],
  [
    "010 · Μεταφορικά, φόροι και κουπόνια",
    true
  ],
  [
    "011 · Προσβασιμότητα κρίσιμων διαδρομών",
    true
  ],
  [
    "012 · Συγκρίσιμες μετρήσεις απόδοσης",
    true
  ],
  [
    "013 · Τοπικό sandbox πληρωμής και παραγγελίας",
    true
  ],
  [
    "015 · Πιλότος με πραγματικό πελάτη",
    false
  ],
  [
    "Cross-browser · checkout σε Chromium, Firefox και WebKit",
    true
  ]
];
let competitiveCoverage = null;
if (process.env.QA_APPROVED_COVERAGE_FILE) {
  const approved = readPrivateJsonFile(process.env.QA_APPROVED_COVERAGE_FILE);
  if (!client || approved.site !== client || approved.runKey !== runKey || !Array.isArray(approved.requirements)) throw Error('COVERAGE_SCOPE_MISMATCH');
  const observations = coverage.filter(c => c.identity).map(c => ({id:c.identity,project:c.project,status:c.status === 'unexpected' || c.status === 'flaky' ? 'failed' : c.status === 'expected' && passed.has(c.identity) ? 'passed' : c.status === 'skipped' ? 'skipped' : 'blocked'}));
  competitiveCoverage = coverageLedger(approved.requirements, observations);
}
let financialDiscrepancies = null;
if(process.env.QA_FINANCIAL_FILE){
 const evidence=readPrivateJsonFile(process.env.QA_FINANCIAL_FILE);
 if(!client||evidence.site!==client||evidence.runKey!==runKey||!Array.isArray(evidence.rows))throw Error('FINANCIAL_SCOPE_MISMATCH');
 financialDiscrepancies=evidence.rows.map(row=>{
 if(!['ui','api'].includes(row.source)||!['subtotalMinor','discountMinor','shippingMinor','taxMinor','totalMinor'].includes(row.field)||!Number.isSafeInteger(row.expected)||!Number.isSafeInteger(row.actual)||row.expected<0||row.actual<0||row.expected===row.actual)throw Error('INVALID_FINANCIAL_EVIDENCE');
 return {source:row.source,field:row.field,expected:row.expected,actual:row.actual};
 });
}
let evidenceMetadata=null;
if(process.env.QA_EVIDENCE_FILE){
 const manifest=readPrivateJsonFile(process.env.QA_EVIDENCE_FILE);
 if(!client||manifest.version!==1||manifest.site!==client||manifest.runKey!==runKey||!Array.isArray(manifest.items))throw Error('EVIDENCE_SCOPE_MISMATCH');
 const ids=new Set();
 evidenceMetadata=manifest.items.map(e=>{
 if(!e||typeof e.id!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(e.id)||ids.has(e.id)||!failures.some(f=>(f.identity||f.name)===e.findingId)||!['screenshot','trace','video'].includes(e.kind)||typeof e.sha256!=='string'||!/^[a-f0-9]{64}$/.test(e.sha256)||!Number.isSafeInteger(e.size)||e.size<=0||e.size>50000000||e.exportStatus!=='private-review-required')throw Error('INVALID_EVIDENCE_METADATA');
 ids.add(e.id);
 return {...(e.kind==='trace'?{events:Object.values(e.summary||{}).filter(Number.isSafeInteger).reduce((a,b)=>a+b,0)}:{}),kind:e.kind,sha256:e.sha256,size:e.size,exportStatus:e.exportStatus};
 });
}
let accessibilityAudits=null;
if(process.env.QA_ACCESSIBILITY_FILE){
 const a=readPrivateJsonFile(process.env.QA_ACCESSIBILITY_FILE);
 if(!client||a.site!==client||a.runKey!==runKey||!Array.isArray(a.audits)||a.audits.length>30)throw Error('ACCESSIBILITY_SCOPE_MISMATCH');
 accessibilityAudits=a.audits.map(x=>{
 if(!['search','filters','product','checkout','account'].includes(x.route)||x.audit?.complianceCertified!==false||!Array.isArray(x.audit.violations)||!Array.isArray(x.audit.keyboard))throw Error('INVALID_ACCESSIBILITY_AUDIT');
 return {route:x.route,violations:x.audit.violations.map(v=>{if(!/^[a-z0-9-]{1,100}$/.test(v.id)||![null,'minor','moderate','serious','critical'].includes(v.impact)||!Number.isSafeInteger(v.count)||v.count<1)throw Error('INVALID_ACCESSIBILITY_VIOLATION');return accessibilityEvidence.normalizeViolations([v])[0];}),keyboardFailures:x.audit.keyboard.filter(k=>k.status==='failed').length,keyboardChecks:x.audit.keyboard.length};
 });
}
let performanceLab=null;
if(process.env.QA_PERFORMANCE_LAB_FILE){
 const a=readPrivateJsonFile(process.env.QA_PERFORMANCE_LAB_FILE);
 if(!client||a.site!==client||a.runKey!==runKey||!Array.isArray(a.audits)||a.audits.length>30)throw Error('PERFORMANCE_SCOPE_MISMATCH');
 performanceLab=a.audits.map(({route,lab})=>{
 if(!['search','filters','product'].includes(route)||lab?.measurementType!=='lab'||lab.fieldData!==false||!['baseline','slow'].includes(lab.profile)||lab.contextMode!=='reused-cache-disabled'||![3,5,7].includes(lab.sampleCount)||!Array.isArray(lab.runs)||lab.runs.length!==lab.sampleCount)throw Error('INVALID_LAB_AUDIT');
 const medians={};for(const k of ['lcp','cls','ttfb']){const values=lab.runs.map(r=>r[k]);if(values.some(v=>!Number.isFinite(v)||v<0||(k!=='cls'&&v===0)))throw Error('INVALID_LAB_METRIC');values.sort((a,b)=>a-b);medians[k]=values[values.length>>1];}
 const thresholds={},findings=[];for(const k of ['lcp','cls','ttfb']){const limit=lab.thresholds?.[k];if(!Number.isFinite(limit)||limit<=0)throw Error('INVALID_LAB_THRESHOLD');thresholds[k]=limit;if(medians[k]>=limit)findings.push({metric:k,median:medians[k],threshold:limit});}
 return {route,profile:lab.profile,sampleCount:lab.sampleCount,medians,thresholds,findings,contextMode:lab.contextMode,measurementType:'lab',fieldData:false};
 });
}
let visualAudits=null;
if(process.env.QA_VISUAL_FILE){
 const a=readPrivateJsonFile(process.env.QA_VISUAL_FILE);
 if(!client||a.site!==client||a.runKey!==runKey||!Array.isArray(a.audits)||a.audits.length>30)throw Error('VISUAL_SCOPE_MISMATCH');
 visualAudits=a.audits.map(({route,device,result:r})=>{
 if(!['search','filters','product'].includes(route)||!['desktop','mobile'].includes(device)||r?.baselineAccepted!==false||r.comparison!=='exact-rgba-pixels'||!Number.isSafeInteger(r.changedPixels)||r.changedPixels<0||r.totalPixels!==(device==='desktop'?1280*800:390*844)||r.changedPixels>r.totalPixels||!Number.isFinite(r.tolerance)||r.tolerance<0||r.tolerance>0.02)throw Error('INVALID_VISUAL_AUDIT');
 const ratio=r.changedPixels/r.totalPixels;return {route,device,changedPixels:r.changedPixels,totalPixels:r.totalPixels,ratio,tolerance:r.tolerance,status:ratio>r.tolerance?'changed':'unchanged'};
 });
}
let localizationAudits=null;
if(process.env.QA_LOCALIZATION_FILE){
 const a=readPrivateJsonFile(process.env.QA_LOCALIZATION_FILE);
 if(!client||a.site!==client||a.runKey!==runKey||!Array.isArray(a.audits)||a.audits.length>30)throw Error('LOCALIZATION_SCOPE_MISMATCH');
 localizationAudits=a.audits.map(({route,audit:r})=>{
 if(!['search','filters','product'].includes(route)||typeof r?.locale!=='string'||r.locale.length>64||Intl.getCanonicalLocales(r.locale)[0]!==r.locale||!['ltr','rtl'].includes(r.direction)||r.translationQuality!=='manual-review-required'||!Array.isArray(r.findings)||r.findings.length>53)throw Error('INVALID_LOCALIZATION_AUDIT');
 const findings=r.findings.map(f=>{if(!['locale-mismatch','direction-mismatch','missing-price','currency-format-mismatch','missing-text','text-overflow','page-overflow'].includes(f.kind)||f.selector!==undefined&&!/^#[a-zA-Z][a-zA-Z0-9_-]{0,63}$/.test(f.selector))throw Error('INVALID_LOCALIZATION_FINDING');return {kind:f.kind,selector:f.selector};});
 return {route,locale:r.locale,direction:r.direction,findings,translationQuality:r.translationQuality};
 });
}
let exploratoryFindings=null,manualScopeDigest=null,manualPlan=[];

if(privateReport){
 const scope={tenantId:process.env.QA_EXPLORATORY_TENANT,orderId:process.env.QA_EXPLORATORY_ORDER,runId:process.env.QA_EXPLORATORY_RUN};
 const storage=process.env.QA_EXPLORATORY_PRIVATE_ROOT;
 if(!client||scope.tenantId!==client||scope.runId!==runKey||!scope.orderId||!storage||!path.isAbsolute(storage)||!path.isAbsolute(privateReport))throw Error('EXPLORATORY_REPORT_SCOPE_MISMATCH');
 privatePath.assertPrivatePath(privateReport);
 manualScopeDigest=createHash('sha256').update(JSON.stringify([runKey,scope])).digest('hex');
 manualPlan=exploratoryPlan();
 exploratoryFindings=loadExploratory(storage,scope).map(record=>({...record,evidence:listVerifiedScreenshots(storage,scope,record.id).map(e=>({sha256:e.sha256,bytes:e.bytes,source:e.source}))}));
}
let retestComparison=null;
if(process.env.QA_RETEST_ROOT){
 if(!privateReport||!client||!process.env.QA_EXPLORATORY_ORDER)throw Error('RETEST_PRIVATE_SCOPE_REQUIRED');
 const scope={tenantId:client,orderId:process.env.QA_EXPLORATORY_ORDER};
 const rows=coverage.filter(c=>c.identity).map(c=>{
 const browser=c.browserEvidence?.engine;
 if(!browser)throw Error('RETEST_UNKNOWN_BROWSER');
 return {caseId:createHash('sha256').update(JSON.stringify([c.identity,c.browserEvidence])).digest('hex'),browser,status:c.status==='unexpected'?'failed':c.status==='expected'&&passed.has(c.identity)?'passed':c.status==='skipped'?'skipped':'blocked'};
 });
 if(!rows.length)throw Error('RETEST_NO_SCOPED_RESULTS');
 const prior=process.env.QA_RETEST_BASELINE?loadRevision(process.env.QA_RETEST_ROOT,scope,process.env.QA_RETEST_BASELINE):null;
 saveRevision(process.env.QA_RETEST_ROOT,scope,runKey,rows);
 retestComparison={baseline:process.env.QA_RETEST_BASELINE||null,current:runKey,rows:prior?compareRevisions(prior,rows):[]};
}
const resultModel=legacyModel.legacyResultModel(manualScopeDigest??runKey,legacyRows,manual,{plan:manualPlan,records:exploratoryFindings??[]});
resultModelChecks.assertResultView(resultModel,coverage);
const journeyEvidence=buildLegacyJourneyEvidence(coverage,failures);
const data = { resultModel, journeyEvidence, retestComparison, exploratoryFindings, localizationAudits, visualAudits, performanceLab, accessibilityAudits, evidenceMetadata, triageGroups:groupFailures(failures), financialDiscrepancies, competitiveCoverage, schemaVersion: 2, pricing, roadmap: client ? undefined : roadmap, roadmapEvidence: client ? undefined : {commit:'86898411ed69f3494ab2f3f213dedaa76eee570f', run:50445828075, crm:'Τοπικό sandbox CRM και read-only API: επαληθευμένα fixtures, όχι πραγματικός πάροχος'}, runKey, manual, client, coverage, errors: (r.errors || []).map(e => strip(e.message || e.stack || '').slice(0, 500)), history: hist, failures, warns: [...new Set(warns)], repo: process.env.GITHUB_REPOSITORY || '' };
import {scrub} from './lib/phase-privacy.mjs';
import {renderLocalizedPremium as renderPremium} from './dashboard/render-localized-premium.mjs';
const safe=scrub(data);
if(process.env.QA_PREMIUM_REPORT==='1'&&!privateReport){
 if(!client)throw Error('Single client required');
 safe.synthetic=process.env.QA_SYNTHETIC_DEMO==='1';
 for(const lang of ['el','en'])fs.writeFileSync('docs/premium-'+lang+'.html',renderPremium(safe,lang),{mode:0o600,flag:'wx'});
 fs.writeFileSync('docs/premium-technical-evidence.json',JSON.stringify(scrub({runKey,client,failures,coverage})),{mode:0o600,flag:'wx'});
}
const json = JSON.stringify(safe).replace(/</g, '\\u003c');
const html=readPrivateBytes(path.resolve('dashboard.template.html'),50000000).toString('utf8').split('__DATA__').join(json);
if(privateReport){
 fs.mkdirSync(privateReport,{recursive:true,mode:0o700});
 requirePrivateOutputDirectory(privateReport,{root:privateReport});
 const file=privatePath.assertPrivatePath(path.join(privateReport,'exploratory-'+runKey+'-'+randomUUID()+'.html'));
 fs.writeFileSync(file,html,{flag:'wx',mode:0o600});
 console.log('Private report generated');
 process.exit(0);
}
for (const [file, body] of [['docs/index.html', html], ['docs/history.json', JSON.stringify(scrub(hist))]]) {
  const temp = file + '.' + process.pid + '.tmp';
  try { fs.writeFileSync(temp, body, { flag: 'wx',mode:0o600 }); fs.renameSync(temp, file); }
  finally { fs.rmSync(temp, { force: true }); }
}
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `open_findings=${run.openFindings.length}\nnew_failures=${run.newFails.length}\nfixed=${run.fixed.length}\nfailed=${run.failed}\n`);
console.log('dashboard: docs/index.html,', hist.length, 'τρεξίματα, νέες αποτυχίες:', run.newFails.length, ', διορθώθηκαν:', run.fixed.length);


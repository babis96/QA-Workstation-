import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import delivery from '../lib/qbe-delivery.cjs';
import storeModule from '../lib/qbe-store.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
import {assertClientDeliveryPdfs} from '../lib/client-artifact-privacy.mjs';
import {clientDeliverySource,assertClientDeliveryLayout} from '../lib/client-delivery-layout.mjs';
import {privateArtifactDirectory} from '../lib/private-artifact-files.mjs';
import {readPrivateBytes,readPrivateJson} from '../lib/private-record-store.mjs';
import {clientRenderEnvironment,isLoopbackReportFixture} from '../lib/client-render-environment.mjs';
import {requireClientReview} from '../lib/private-client-delivery-review.mjs';
import {checkScope,checkEvidence,cleanText} from '../lib/phase-privacy.mjs';

try {
const [input, site, destination, notes] = process.argv.slice(2);
if (!input || !site?.trim() || !destination) throw Error('Usage: npm run client-report -- results.json "Site name" new-folder');
privatePath.assertPrivatePath(path.resolve(destination));
const policyPath=privatePath.assertPrivatePath(process.env.QBE_LOCAL_POLICY);
const policy=readPrivateJson(policyPath,65536);
const policyScope=readPrivateJson(privatePath.assertPrivatePath(policy.testScopePath),1000000);
const scopeDigest=delivery.canonicalScopeDigest(policyScope);
const root = fileURLToPath(new URL('../', import.meta.url));
const dest = privatePath.assertPrivatePath(path.resolve(destination));
const lock = dest + '.qa-lock';
const pending=privatePath.assertPrivatePath(dest+'.pending');
const publish=process.env.QBE_PUBLISH_APPROVED==='1';
const lang=process.env.QA_REPORT_LANG||'el';
if(!['el','en'].includes(lang)||cleanText(site)!==site)throw Error('INVALID_REPORT_METADATA');
// Client deliveries always use the reviewed premium layout. A renderer or
// quality-gate failure stops the draft instead of falling back to the dashboard.
const premium=true;
let stage;
function exists(file) { try { fs.lstatSync(file); return true; } catch (e) { if (e.code === 'ENOENT') return false; throw e; } }
// Explicit operator recovery: only after confirming the prior exporter has stopped.
if(process.env.QBE_RECOVER_DELIVERY==='1'){
 if(!publish||!exists(dest)||exists(pending))throw Error('invalid_recovery_state');
 const recoveryLock=privatePath.assertPrivatePath(dest+'.recovery-lock');
 fs.mkdirSync(recoveryLock,{mode:0o700});
 let store;
 try{
 if(exists(lock)){
 const owner=Number(fs.readFileSync(path.join(lock,'pid'),'utf8'));
 if(!Number.isSafeInteger(owner)||owner<1)throw Error('unknown_exporter_owner');
 try{process.kill(owner,0);throw Error('exporter_still_running');}catch(e){if(e.code!=='ESRCH')throw e;}
 }
 store=storeModule.openStore(policy.storePath);
 const digest=requireClientReview({store,directory:dest,scope:policy.scope,scopeDigest,recovery:true});
 const manifest=JSON.parse(fs.readFileSync(path.join(dest,'receipt.json'),'utf8'));
 if(manifest.scopeDigest!==scopeDigest||JSON.stringify(manifest.scope)!==JSON.stringify(policy.scope))throw Error('delivery_scope_mismatch');
 assertClientDeliveryLayout(manifest);
 assertClientDeliveryPdfs(dest,manifest);
 store.recordDelivery(policy.scope,digest,scopeDigest,{requireIntent:true});
 if(exists(lock)){fs.unlinkSync(path.join(lock,'pid'));fs.rmdirSync(privatePath.assertPrivatePath(lock));}
 console.log(JSON.stringify({state:'delivered'}));
 }finally{store?.close();fs.rmdirSync(recoveryLock);}
 process.exit(0);
}
if (exists(dest)) throw Error('Ο φάκελος παράδοσης υπάρχει ήδη.');
fs.mkdirSync(lock, { mode: 0o700 });
try {
  fs.writeFileSync(path.join(lock,'pid'),String(process.pid),{flag:'wx',mode:0o600});
  if (exists(dest)) throw Error('Ο φάκελος παράδοσης υπάρχει ήδη.');
  if(publish){
    const store=storeModule.openStore(policy.storePath);
    try{
      const digest=requireClientReview({store,directory:pending,scope:policy.scope,scopeDigest});
      const manifest=JSON.parse(fs.readFileSync(path.join(pending,'receipt.json'),'utf8'));
      if(manifest.scopeDigest!==scopeDigest||JSON.stringify(manifest.scope)!==JSON.stringify(policy.scope))throw Error('delivery_scope_mismatch');
      assertClientDeliveryLayout(manifest);
      assertClientDeliveryPdfs(pending,manifest);
      store.beginReviewedPublication(policy.scope,digest,scopeDigest,manifest.files['premium-'+manifest.premiumLanguage+'.html']);
      fs.renameSync(pending,dest);
      try{store.recordDelivery(policy.scope,digest,scopeDigest,{requireIntent:true});}
      catch(e){fs.renameSync(dest,pending);throw e;}
      console.log(JSON.stringify({state:'delivered'}));
    }finally{store.close();}
  }else{
  if(exists(pending))throw Error('pending_delivery_exists');
  const inputFile=path.resolve(input);
  privateArtifactDirectory(path.dirname(inputFile));
  const inputBytes=readPrivateBytes(inputFile,50000000);
  const syntheticRequested=process.env.QA_SYNTHETIC_DEMO==='1';
  if(syntheticRequested&&!isLoopbackReportFixture(JSON.parse(inputBytes.toString('utf8')),policyScope))
    throw Error('SYNTHETIC_SCOPE_REQUIRED');
  stage = fs.mkdtempSync(path.join(path.dirname(dest), '.qa-export-'));
  const env=clientRenderEnvironment(process.env,{site,stage,scopeDigest,policyPath,lang,synthetic:syntheticRequested});
  fs.chmodSync(stage, 0o700);
  fs.writeFileSync(path.join(stage,'results.json'),inputBytes,{flag:'wx',mode:0o600});
  fs.copyFileSync(path.join(root, 'dashboard.template.html'), path.join(stage, 'dashboard.template.html'));
  if(notes){
    const payload=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(path.resolve(notes)),'utf8'));
    checkScope(payload,policy.scope);
    for(const bug of payload.bugs)checkScope(bug,policy.scope,Boolean(bug.image));
    env.QA_MANUAL_FILE=path.join(stage,'notes.json');
    fs.writeFileSync(env.QA_MANUAL_FILE,JSON.stringify(payload),{flag:'wx',mode:0o600});
  }
  if(policy.financialObservationPath){
    env.QA_FINANCIAL_FILE=path.join(stage,'financial.json');
    execFileSync(process.execPath,[path.join(root,'scripts/competitive-financial-runner.mjs'),path.join(stage,'results.json'),privatePath.assertPrivatePath(policy.financialObservationPath)],{cwd:stage,env,stdio:'pipe',timeout:30000});
  }else{delete env.QA_FINANCIAL_FILE;}
  delete env.QA_LOCALIZATION_FILE;
  if(policy.localizationObservationPath){
    const observation=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(policy.localizationObservationPath),'utf8'));
    const runKey=createHash('sha256').update(fs.readFileSync(path.join(stage,'results.json'))).digest('hex');
    if(observation.site!==site||observation.runKey!==runKey||observation.discovery?.kind!=='competitive-discovery-v1'||!Array.isArray(observation.discovery.journeyExecution?.functionalChecks))throw Error('LOCALIZATION_SCOPE_MISMATCH');
    const audits=observation.discovery.journeyExecution.functionalChecks.filter(x=>x.status==='localization-audit').map(x=>({route:x.id,audit:x.audit}));
    env.QA_LOCALIZATION_FILE=path.join(stage,'localization.json');
    fs.writeFileSync(env.QA_LOCALIZATION_FILE,JSON.stringify({site,runKey,audits}),{mode:0o600,flag:'wx'});
  }
  delete env.QA_VISUAL_FILE;
  if(policy.visualObservationPath){
    const observation=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(policy.visualObservationPath),'utf8'));
    const runKey=createHash('sha256').update(fs.readFileSync(path.join(stage,'results.json'))).digest('hex');
    if(observation.site!==site||observation.runKey!==runKey||observation.discovery?.kind!=='competitive-discovery-v1'||!Array.isArray(observation.discovery.journeyExecution?.functionalChecks))throw Error('VISUAL_SCOPE_MISMATCH');
    const audits=observation.discovery.journeyExecution.functionalChecks.filter(x=>x.status==='visual-audit').map(x=>({route:x.id,device:x.device,result:x.result}));
    env.QA_VISUAL_FILE=path.join(stage,'visual.json');
    fs.writeFileSync(env.QA_VISUAL_FILE,JSON.stringify({site,runKey,audits}),{mode:0o600,flag:'wx'});
  }
  delete env.QA_PERFORMANCE_LAB_FILE;
  if(policy.performanceObservationPath){
    const observation=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(policy.performanceObservationPath),'utf8'));
    const runKey=createHash('sha256').update(fs.readFileSync(path.join(stage,'results.json'))).digest('hex');
    if(observation.site!==site||observation.runKey!==runKey||observation.discovery?.kind!=='competitive-discovery-v1'||!Array.isArray(observation.discovery.journeyExecution?.functionalChecks))throw Error('PERFORMANCE_SCOPE_MISMATCH');
    const audits=observation.discovery.journeyExecution.functionalChecks.filter(x=>x.status==='performance-audit').map(x=>({route:x.id,lab:x.lab}));
    env.QA_PERFORMANCE_LAB_FILE=path.join(stage,'performance-lab.json');
    fs.writeFileSync(env.QA_PERFORMANCE_LAB_FILE,JSON.stringify({site,runKey,audits}),{mode:0o600,flag:'wx'});
  }
  delete env.QA_ACCESSIBILITY_FILE;
  if(policy.accessibilityObservationPath){
    const observation=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(policy.accessibilityObservationPath),'utf8'));
    const runKey=createHash('sha256').update(fs.readFileSync(path.join(stage,'results.json'))).digest('hex');
    if(observation.site!==site||observation.runKey!==runKey||observation.discovery?.kind!=='competitive-discovery-v1'||!Array.isArray(observation.discovery.journeyExecution?.functionalChecks))throw Error('ACCESSIBILITY_SCOPE_MISMATCH');
    const audits=observation.discovery.journeyExecution.functionalChecks.filter(x=>x.status==='accessibility-audit').map(x=>({route:x.id,audit:x.audit}));
    env.QA_ACCESSIBILITY_FILE=path.join(stage,'accessibility.json');
    fs.writeFileSync(env.QA_ACCESSIBILITY_FILE,JSON.stringify({site,runKey,audits}),{mode:0o600,flag:'wx'});
  }
  delete env.QA_EVIDENCE_FILE;
  if(policy.evidenceManifestPath){
    const source=privatePath.assertPrivatePath(policy.evidenceManifestPath);
    const manifest=JSON.parse(fs.readFileSync(source,'utf8'));
    if(manifest.site!==site||manifest.runKey!==createHash('sha256').update(fs.readFileSync(path.join(stage,'results.json'))).digest('hex'))throw Error('EVIDENCE_SCOPE_MISMATCH');
    checkEvidence(manifest,policy.scope,site,manifest.runKey);
    for(const item of manifest.items){
      if(item.kind!=='trace')continue;
      const bytes=fs.readFileSync(privatePath.assertPrivatePath(policy.tracePaths?.[item.id]));
      if(bytes.length!==item.size||bytes.length>50000000||createHash('sha256').update(bytes).digest('hex')!==item.sha256)throw Error('TRACE_CHECKSUM_MISMATCH');
      item.summary=JSON.parse(execFileSync('python3',['-I',path.join(root,'scripts/phase-trace.py')],{input:bytes,timeout:15000,stdio:['pipe','pipe','ignore']}));
    }
    env.QA_EVIDENCE_FILE=path.join(stage,'evidence.json');
    fs.writeFileSync(env.QA_EVIDENCE_FILE,JSON.stringify(manifest),{mode:0o600,flag:'wx'});
  }
  for (const script of ['dashboard.mjs', 'report-pdf.mjs']) {
    execFileSync(process.execPath, [path.join(root, script)], { cwd: stage, env, stdio: 'pipe', timeout: 120000 });
  }
  const output = path.join(stage,'delivery');
  fs.mkdirSync(output, { mode: 0o700 });
  const sha = f => createHash('sha256').update(fs.readFileSync(f)).digest('hex');
  const files = {};
  for (const file of ['index.html', 'report.pdf',...(premium?['premium-'+lang+'.html','premium-'+lang+'.pdf']:[])]) {
    const source = path.join(stage,'docs',clientDeliverySource(file,lang));
    if (!fs.statSync(source).size) throw Error('Κενό αρχείο παράδοσης: ' + file);
    const target = path.join(output,file);
    fs.copyFileSync(source,target,fs.constants.COPYFILE_EXCL);
    fs.chmodSync(target,0o600);
    const fd = fs.openSync(target,'r+'); try { fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    files[file] = sha(target);
  }
  const manifest={ version:1,premiumLanguage:lang,scope:policy.scope,scopeDigest,site,run:sha(path.join(stage,'results.json')),files };
  assertClientDeliveryLayout(manifest);
  fs.writeFileSync(path.join(output,'receipt.json'), JSON.stringify(manifest,null,2), {mode:0o600,flag:'wx'});
  if (exists(dest)) throw Error('Ο φάκελος παράδοσης υπάρχει ήδη.');
  // Same-filesystem directory rename publishes the completed package in one operation.
  fs.renameSync(output,pending);
  console.log(JSON.stringify({state:'approval_required',digest:delivery.inspectPackage(pending)}));
  }
} finally {
  if (stage) fs.rmSync(stage,{recursive:true,force:true});
  if(exists(path.join(lock,'pid')))fs.unlinkSync(path.join(lock,'pid'));
  fs.rmdirSync(lock);
}
} catch (error) {
 // Report only known codes. Child process errors and filesystem messages can
 // contain private paths, input values or rendered content.
 const codes=['DELIVERY_REVIEW_REQUIRED','DELIVERY_REVIEW_REJECTED','DELIVERY_REVIEW_SCOPE_INVALID','DELIVERY_REVIEW_SIGNATURE_INVALID','MANUAL_SCOPE_MISMATCH','MANUAL_SOURCE_MISMATCH','EVIDENCE_SCOPE_MISMATCH','approval_required','delivery_scope_mismatch','QBE_PRIVATE_GIT_WORKTREE_BLOCKED',
  'CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED','FINANCIAL_SCOPE_MISMATCH','FINANCIAL_OBSERVATION_INVALID',
  'FINANCIAL_PRIVATE_REVIEW_REQUIRED','EVIDENCE_SCOPE_MISMATCH','INVALID_EVIDENCE_METADATA',
  'ACCESSIBILITY_SCOPE_MISMATCH','LOCALIZATION_SCOPE_MISMATCH','VISUAL_SCOPE_MISMATCH',
  'PERFORMANCE_SCOPE_MISMATCH','TRACE_CHECKSUM_MISMATCH'];
 const message=String(error.message||'')+'\n'+String(error.stderr||'');
 const browserMissing=message.includes("browserType.launch: Executable doesn't exist");
 console.error(codes.find(code=>message.includes(code))||(browserMissing?'CLIENT_RENDER_BROWSER_UNAVAILABLE':'CLIENT_REPORT_REVIEW_REQUIRED'));
 process.exitCode=1;
}

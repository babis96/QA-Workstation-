// Local evidence integrity only. A digest is not an independent certification.
import {createHash} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import privatePath from './qbe-private-path.cjs';
import {privateArtifactDirectory} from './private-artifact-files.mjs';
import {planLocalEcjaCoverage,runLocalEcjaCoverage} from './ecja-local-coverage.mjs';
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const commit=s=>typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);
const check=(ok,code)=>{if(!ok)throw Error(code);};
function canonical(v){
 if(v===null||typeof v==='string'||typeof v==='boolean'||Number.isFinite(v))return v;
 if(Array.isArray(v))return v.map(canonical);
 if(v&&Object.getPrototypeOf(v)===Object.prototype)
  return Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]));
 throw Error('LEDGER_VALUE_INVALID');
}
const encode=v=>JSON.stringify(canonical(v));
const hash=v=>createHash('sha256').update(typeof v==='string'?v:encode(v)).digest('hex');
export function localEcjaSourceIdentity(){
 const root=fs.realpathSync(new URL('../',import.meta.url));
 const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
 check(git('status','--porcelain','--untracked-files=normal')==='','LEDGER_CLEAN_CHECKOUT_REQUIRED');
 const sourceCommit=git('rev-parse','HEAD');
 const digestFiles=files=>hash(files.map(p=>[p,createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex')]));
 return {sourceCommit,ruleDigest:digestFiles(['lib/ecja-catalog.json','lib/ecja-specifications.json']),
  storeBuild:digestFiles(['fixtures/ecja-journey.mjs','fixtures/ecja-storefront.mjs',
   'fixtures/commerce-sandbox.mjs','lib/fixture-commerce-sandbox.cjs'])};
}
function bindingFor(input){
 check(input&&Object.keys(input).sort().join(',')==='orderId,plan,ruleDigest,runId,sourceCommit,storeBuild,tenantId'&&
  ['tenantId','orderId','runId'].every(k=>id(input[k]))&&commit(input.sourceCommit)&&
  hex(input.ruleDigest)&&hex(input.storeBuild),'LEDGER_BINDING_INVALID');
 const plan=planLocalEcjaCoverage(input.plan);
 const binding={tenantId:input.tenantId,orderId:input.orderId,runId:input.runId,
  sourceCommit:input.sourceCommit,ruleDigest:input.ruleDigest,storeBuild:input.storeBuild,
  viewport:plan.viewport,engines:plan.engines,caseIds:plan.cases.map(c=>c.id)};
 return {...binding,scopeRevision:hash(binding)};
}
export function buildLocalEcjaLedger(report,input){
 const binding=bindingFor(input),plan=planLocalEcjaCoverage(input.plan);
 check(report?.version===1&&report.scope==='owned-synthetic-only'&&report.independentlyCertified===false&&
  report.releaseAuthorized===false&&encode(report.viewport)===encode(binding.viewport)&&
  encode(report.engines)===encode(binding.engines)&&Array.isArray(report.rows)&&
  report.rows.length===plan.cases.length,'LEDGER_REPORT_INVALID');
 const counts={planned:report.rows.length,observedLocal:0,blocked:0,failed:0};
 const rows=report.rows.map((row,i)=>{
  const expected=plan.cases[i];
  check(row&&['id','runner','executionType','planReason'].every(k=>row[k]===expected[k])&&
   ['observed-local','blocked','failed'].includes(row.status)&&Array.isArray(row.projects),
   'LEDGER_CASE_MISMATCH');
  if(row.projects.length){
   check(row.projects.length===binding.engines.length&&row.projects.every((p,j)=>
    p.engine===binding.engines[j]&&['observed','blocked','failed'].includes(p.status)&&
    (p.status!=='observed'||p.evidence?.cleanupVerified===true)), 'LEDGER_PROJECT_MISMATCH');
   if(row.status==='observed-local')check(binding.engines.length===3&&
    row.projects.every(p=>p.status==='observed'),'LEDGER_FALSE_OBSERVATION');
  }else if(row.status==='observed-local'){
   check(['owned-boundary','owned-payment','owned-performance'].includes(row.runner)&&
    row.evidence?.cleanupVerified===true||['owned-boundary'].includes(row.runner)&&!!row.evidence,
    'LEDGER_EVIDENCE_MISSING');
  }
  counts[row.status==='observed-local'?'observedLocal':row.status]++;
  return {id:row.id,runner:row.runner,status:row.status,reason:row.reason??null,
   projects:row.projects.map(p=>({engine:p.engine,status:p.status,reason:p.reason??null,
    evidenceSha256:p.evidence?hash(p.evidence):null})),evidenceSha256:row.evidence?hash(row.evidence):null};
 });
 check(report.complete===(counts.observedLocal===counts.planned),'LEDGER_COUNT_MISMATCH');
 const body={version:1,scope:'local-synthetic-only',binding,counts,rows,reportSha256:hash(report),
  independentlyCertified:false,releaseAuthorized:false};
 return {...body,sha256:hash(body)};
}
export function verifyLocalEcjaLedger(ledger,report,expected){
 const rebuilt=buildLocalEcjaLedger(report,expected);
 check(encode(ledger)===encode(rebuilt),'LEDGER_INTEGRITY_MISMATCH');
 return rebuilt;
}
// Only this entry point runs the fixed local plan. The database is private and
// append-only, and a reused run identifier cannot be assigned different bytes.
export async function recordLocalEcjaRun(file,input){
 const binding=bindingFor(input);
 const identity=localEcjaSourceIdentity();
 check(['sourceCommit','ruleDigest','storeBuild'].every(k=>input[k]===identity[k]),'LEDGER_SOURCE_MISMATCH');
 check(typeof file==='string'&&path.isAbsolute(file),'LEDGER_PRIVATE_PATH_REQUIRED');
 privatePath.assertPrivatePath(file);
 privateArtifactDirectory(path.dirname(file));
 if(fs.existsSync(file)){
  const st=fs.lstatSync(file);
  check(st.isFile()&&st.nlink===1&&(process.platform==='win32'||(st.mode&0o077)===0&&st.uid===process.getuid()),
   'LEDGER_PRIVATE_FILE_INVALID');
  try{
   const prior=readLocalEcjaRun(file,input);
   return {runId:binding.runId,counts:prior.counts,sha256:prior.sha256,replayed:true,
    independentlyCertified:false,releaseAuthorized:false};
  }catch(error){if(error.message!=='LEDGER_RUN_NOT_FOUND')throw error;}
 }
 const report=await runLocalEcjaCoverage(input.plan),ledger=buildLocalEcjaLedger(report,input);
 check(encode(identity)===encode(localEcjaSourceIdentity()),'LEDGER_SOURCE_CHANGED');
 const db=new DatabaseSync(file);fs.chmodSync(file,0o600);
 try{
  db.exec(`PRAGMA busy_timeout=5000;
   CREATE TABLE IF NOT EXISTS ecja_runs(tenant TEXT NOT NULL,ord TEXT NOT NULL,run TEXT NOT NULL,
    ledger TEXT NOT NULL,report TEXT NOT NULL,PRIMARY KEY(tenant,ord,run));
   CREATE TRIGGER IF NOT EXISTS ecja_runs_no_update BEFORE UPDATE ON ecja_runs BEGIN SELECT RAISE(ABORT,'LEDGER_IMMUTABLE'); END;
   CREATE TRIGGER IF NOT EXISTS ecja_runs_no_delete BEFORE DELETE ON ecja_runs BEGIN SELECT RAISE(ABORT,'LEDGER_IMMUTABLE'); END;`);
  db.exec('BEGIN IMMEDIATE');
  try{
   const prior=db.prepare('SELECT ledger FROM ecja_runs WHERE tenant=? AND ord=? AND run=?')
    .get(binding.tenantId,binding.orderId,binding.runId);
   if(prior)check(prior.ledger===encode(ledger),'LEDGER_RUN_REPLAY_CONFLICT');
   else db.prepare('INSERT INTO ecja_runs VALUES(?,?,?,?,?)')
    .run(binding.tenantId,binding.orderId,binding.runId,encode(ledger),encode(report));
   db.exec('COMMIT');
  }catch(e){db.exec('ROLLBACK');throw e;}
 }finally{db.close();}
 return {runId:binding.runId,counts:ledger.counts,sha256:ledger.sha256,replayed:false,independentlyCertified:false,releaseAuthorized:false};
}
export function readLocalEcjaRun(file,expected){
 const binding=bindingFor(expected);
 check(typeof file==='string'&&path.isAbsolute(file)&&fs.existsSync(file),'LEDGER_PRIVATE_PATH_REQUIRED');
 privatePath.assertPrivatePath(file);
 privateArtifactDirectory(path.dirname(file));
 const st=fs.lstatSync(file);
 check(st.isFile()&&st.nlink===1&&(process.platform==='win32'||(st.mode&0o077)===0&&st.uid===process.getuid()),
  'LEDGER_PRIVATE_FILE_INVALID');
 const db=new DatabaseSync(file,{readOnly:true});
 try{
  const row=db.prepare('SELECT ledger,report FROM ecja_runs WHERE tenant=? AND ord=? AND run=?')
   .get(binding.tenantId,binding.orderId,binding.runId);
  check(row,'LEDGER_RUN_NOT_FOUND');
  return verifyLocalEcjaLedger(JSON.parse(row.ledger),JSON.parse(row.report),expected);
 }finally{db.close();}
}

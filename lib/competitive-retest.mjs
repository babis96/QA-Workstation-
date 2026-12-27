import path from 'node:path';
import {createHash} from 'node:crypto';
import {privateArtifactDirectory,readPrivateArtifact} from './private-artifact-files.mjs';
import {writePrivateBytes} from './private-record-store.mjs';
const hash=s=>createHash('sha256').update(s).digest('hex');
const slug=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(s);
// Privacy requires private ownership of both the root and each scoped directory.
function directory(root,scope,{create=false}={}){
 if(typeof root!=='string'||!path.isAbsolute(root)||!slug(scope?.tenantId)||!slug(scope?.orderId))
  throw Error('INVALID_RETEST_SCOPE');
 const base=privateArtifactDirectory(root,{create});
 return privateArtifactDirectory(path.join(base,hash(JSON.stringify([scope.tenantId,scope.orderId]))),{create});
}
function normalize(rows){
 if(!Array.isArray(rows)||rows.length>10000)throw Error('INVALID_RETEST_ROWS');
 const map=new Map();
 for(const r of rows){
 if(!slug(r?.caseId)||!['chromium','firefox','webkit','manual','api'].includes(r.browser)||!['passed','failed','blocked','skipped','untested'].includes(r.status))throw Error('INVALID_RETEST_ROW');
 const key=JSON.stringify([r.caseId,r.browser]);
 if(map.has(key))throw Error('DUPLICATE_RETEST_CASE');
 map.set(key,{caseId:r.caseId,browser:r.browser,status:r.status});
 }
 return [...map.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([,r])=>r);
}
export function compareRevisions(previous,current){
 const a=new Map(normalize(previous).map(r=>[JSON.stringify([r.caseId,r.browser]),r]));
 const b=new Map(normalize(current).map(r=>[JSON.stringify([r.caseId,r.browser]),r]));
 return [...new Set([...a.keys(),...b.keys()])].sort().map(key=>{
 const old=a.get(key),next=b.get(key),before=old?.status||'untested',after=next?.status||'untested';
 const state=after==='passed'?(before==='failed'?'fixed':'passed'):after==='failed'?(before==='failed'?'recurring':before==='passed'?'new':'unconfirmed-new'):'untested';
 return {caseId:(next||old).caseId,browser:(next||old).browser,before,after,state};
 });
}
export function saveRevision(root,scope,revision,rows){
 if(!slug(revision))throw Error('INVALID_REVISION');
 const normalized=normalize(rows),dir=directory(root,scope,{create:true});
 const data={version:1,scopeKey:path.basename(dir),revision,rows:normalized};
 const file=path.join(dir,revision+'.json'),body=Buffer.from(JSON.stringify(data));
 if(body.length>5000000)throw Error('REVISION_TOO_LARGE');
 try{writePrivateBytes(file,body,5000000);}
 catch(error){
  if(error.message!=='PRIVATE_RECORD_EXISTS')throw error;
  const previous=readPrivateArtifact(file,5000000);
  if(!previous||!previous.equals(body))throw Error('REVISION_IMMUTABLE');
 }
 return hash(body);
}
export function loadRevision(root,scope,revision){
 if(!slug(revision))throw Error('INVALID_REVISION');
 const dir=directory(root,scope),bytes=readPrivateArtifact(path.join(dir,revision+'.json'),5000000);
 if(!bytes)throw Error('REVISION_MISSING');
 const data=JSON.parse(bytes.toString('utf8'));
 if(!data||Object.keys(data).sort().join(',')!=='revision,rows,scopeKey,version'||
  data.version!==1||data.scopeKey!==path.basename(dir)||data.revision!==revision)throw Error('REVISION_SCOPE_MISMATCH');
 return normalize(data.rows);
}

// Stable fixture finding identities omit the observed value so a changed
// wrong value remains the same issue. The approved expectation remains bound.
function findingDigest(finding){
 if(!finding||typeof finding.field!=='string'||!/^[A-Za-z][A-Za-z0-9]{0,63}$/.test(finding.field)||
  !['ui','api','selector'].includes(finding.source)||!Object.hasOwn(finding,'expected')||
  ![null,'string','number','boolean'].includes(finding.expected===null?null:typeof finding.expected)||
  (typeof finding.expected==='number'&&!Number.isSafeInteger(finding.expected)))throw Error('RETEST_FINDING_INVALID');
 return hash(JSON.stringify([finding.field,finding.source,finding.expected]));
}
const hex64=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
export function summarizeFixtureFindings(results){
 if(!Array.isArray(results)||results.length>10000)throw Error('RETEST_ROWS_INVALID');
 const seen=new Set();
 return results.map(r=>{
  if(!r||!slug(r.id)||!['chromium','firefox','webkit'].includes(r.engine)||
   typeof r.identity!=='string'||r.identity.length>200||
   !r.viewport||!Number.isSafeInteger(r.viewport.width)||!Number.isSafeInteger(r.viewport.height)||
   !['expected','unexpected','skipped'].includes(r.status)||seen.has(r.identity))throw Error('RETEST_ROW_INVALID');
  seen.add(r.identity);
  if(r.status==='skipped')return {id:r.id,engine:r.engine,viewport:r.viewport,identity:r.identity,status:r.status,findings:[]};
  if(!Array.isArray(r.findings))throw Error('RETEST_FINDINGS_REQUIRED');
  if(r.status==='expected'&&r.findings.length)throw Error('RETEST_STATUS_INVALID');
  const findings=r.status==='unexpected'&&!r.findings.length?
   [{field:'selector',source:'selector',expected:'visible',confirmed:true}]:r.findings;
  const counts=new Map();
  for(const finding of findings){
   const key=findingDigest(finding),old=counts.get(key);
   counts.set(key,{key,confirmed:!old&&finding.confirmed===true});
  }
  return {id:r.id,engine:r.engine,viewport:{width:r.viewport.width,height:r.viewport.height},
   identity:r.identity,status:r.status,findings:[...counts.values()].sort((a,b)=>a.key.localeCompare(b.key))};
 });
}
export function fixtureRetestComparable(previous,current){
 const validScope=x=>x?.scope&&['tenantId','orderId','runId'].every(k=>slug(x.scope[k]));
 return !!(validScope(previous)&&validScope(current)&&
  previous.scope.tenantId===current.scope.tenantId&&previous.scope.orderId===current.scope.orderId&&
  previous.scope.runId!==current.scope.runId&&hex64(previous.caseDigest)&&previous.caseDigest===current.caseDigest&&
  hex64(previous.targetDigest)&&previous.targetDigest===current.targetDigest&&
  hex64(previous.oracleDigest)&&previous.oracleDigest===current.oracleDigest&&
  hex64(previous.storeVersionDigest)&&hex64(current.storeVersionDigest)&&
  previous.storeVersionDigest!==current.storeVersionDigest&&previous.summaryVersion===2&&current.summaryVersion===2);
}
export function compareFixtureFindings(previous,current){
 const comparable=fixtureRetestComparable(previous,current);
 const normalizeRows=run=>{
  if(!Array.isArray(run?.results))return new Map();
  const rows=new Map();
  for(const row of run.results){
   if(!row||!slug(row.id)||!['chromium','firefox','webkit'].includes(row.engine)||typeof row.identity!=='string'||
    !row.viewport||!Number.isSafeInteger(row.viewport.width)||!Number.isSafeInteger(row.viewport.height)||
    !['expected','unexpected','skipped'].includes(row.status)||rows.has(row.identity)||!Array.isArray(row.findings)||
    (row.status==='unexpected'&&!row.findings.length)||(row.status!=='unexpected'&&row.findings.length))throw Error('RETEST_ROW_INVALID');
   if(row.findings.some(f=>!f||!hex64(f.key)||typeof f.confirmed!=='boolean')||
    new Set(row.findings.map(f=>f.key)).size!==row.findings.length)throw Error('RETEST_FINDING_INVALID');
   rows.set(row.identity,row);
  }
  return rows;
 };
 // Legacy reports contain opaque finding hashes and lack comparable versions.
 // Do not infer a resolved state from them.
 if(previous?.summaryVersion!==2||current?.summaryVersion!==2){
  const rows=Array.isArray(previous?.results)?previous.results:[];
  return rows.length?rows.map(r=>({id:r.id,engine:r.engine,identity:r.identity,viewport:r.viewport,status:'unverified',reason:'LEGACY_OR_INCOMPLETE_BASELINE'})):[{status:'unverified',reason:'LEGACY_OR_INCOMPLETE_BASELINE'}];
 }
 const before=normalizeRows(previous),after=normalizeRows(current),out=[];
 if(!before.size&&!after.size)return [{status:'unverified',reason:'NO_OBSERVATIONS'}];
 for(const identity of new Set([...before.keys(),...after.keys()])){
  const old=before.get(identity),next=after.get(identity),row=next||old;
  const sameRow=old&&next&&old.id===next.id&&old.engine===next.engine&&
   old.viewport?.width===next.viewport?.width&&old.viewport?.height===next.viewport?.height;
  const validStatuses=sameRow&&['expected','unexpected'].includes(old.status)&&['expected','unexpected'].includes(next.status);
  const oldFindings=new Map((old?.findings||[]).map(f=>[f.key,f]));
  const newFindings=new Map((next?.findings||[]).map(f=>[f.key,f]));
  const keys=new Set([...oldFindings.keys(),...newFindings.keys()]);
  if(!keys.size){
   out.push({id:row.id,engine:row.engine,identity,viewport:row.viewport,status:comparable&&validStatuses?'unchanged':'unverified',
    ...(!comparable||!validStatuses?{reason:'INCOMPARABLE_RUNS'}:{})});
   continue;
  }
  for(const key of keys){
   const prior=oldFindings.get(key),now=newFindings.get(key);
   let status='unverified';
   if(comparable&&validStatuses&&(!prior||prior.confirmed)&&(!now||now.confirmed))
    status=prior&&now?'open':prior?'resolved':'new';
   out.push({id:row.id,engine:row.engine,identity,viewport:row.viewport,findingKey:key,status,
    ...(status==='unverified'?{reason:'INCOMPARABLE_OR_UNCONFIRMED'}:{})});
  }
 }
 return out;
}

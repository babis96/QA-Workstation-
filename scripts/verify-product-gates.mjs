import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {digest,sourceDigest,verifySuiteTap,isProductSuitePath} from '../lib/product-gate-verifier.mjs';
import {verifyProductAttestation} from '../lib/product-gate-attestation.mjs';
import {auditRuntime} from '../lib/runtime-preflight.mjs';
import {firstGateFailure,safeGateFailure} from '../lib/product-gate-diagnostics.mjs';
import {createProductGateDirectory,writeProductGateOutput} from '../lib/product-gate-output.mjs';
const [manifestSha,expectedSource,out]=process.argv.slice(2);
if(!/^[a-f0-9]{64}$/.test(manifestSha||'')||!/^[a-f0-9]{64}$/.test(expectedSource||'')||!out||!path.isAbsolute(out))
 throw Error('Usage: verify-product-gates.mjs TRUSTED_MANIFEST_SHA TRUSTED_SOURCE_SHA ABSOLUTE_NEW_OUTPUT_DIR');
const root=process.cwd(),manifestBytes=fs.readFileSync('config/product-mandatory-gates.json');
if(digest(manifestBytes)!==manifestSha||sourceDigest(root)!==expectedSource)throw Error('UNTRUSTED_INPUT');
const runtime=auditRuntime({root});
if(!runtime.ready)throw Error('RUNTIME_PREFLIGHT_FAILED '+JSON.stringify(runtime.issues));
const manifest=JSON.parse(manifestBytes);
if(manifest.version!==1||!Array.isArray(manifest.suites)||!manifest.suites.length||
 new Set(manifest.suites.map(s=>s.file)).size!==manifest.suites.length)throw Error('INVALID_MANIFEST');
createProductGateDirectory(out);
const reports=[];
for(const [index,suite] of manifest.suites.entries()){
 if(!isProductSuitePath(suite.file))throw Error('INVALID_SUITE_PATH');
 let phase='RUN';
 try{
 const env={...process.env};delete env.NODE_TEST_CONTEXT;
 const run=spawnSync(process.execPath,['--test','--test-reporter=tap','--test-concurrency=1',suite.file],
  {cwd:root,env,encoding:'utf8',timeout:1800000,maxBuffer:32*1024*1024});
 const tap=run.stdout||'',stderr=run.stderr||'';
 phase='OUTPUT';
 writeProductGateOutput(out,index+'.tap',tap);
 writeProductGateOutput(out,index+'.stderr',stderr);
 if(run.status!==0||run.error||run.signal){
  phase='SUITE';
  console.error('FIRST_SUITE_FAILURE '+suite.file+'\n'+firstGateFailure(tap,stderr));
  console.error('GATE_FAILURE_DETAIL '+JSON.stringify(safeGateFailure(tap,stderr,suite.requiredNames)));
  throw Error('SUITE_FAILED '+suite.file);
 }
 phase='TAP';
 const names=verifySuiteTap(tap,suite.requiredNames);
 reports.push({file:suite.file,names,tapSha256:digest(tap),stderrSha256:digest(stderr)});
 console.log(suite.file+' '+names.length+'/'+suite.requiredNames.length);
 }catch(error){
  const code=/^[A-Z_]{1,100}$/.test(error.message)?error.message:'GATE_ERROR';
  console.error('GATE_FAILURE '+suite.file+' '+phase+' '+code);
  throw error;
 }
}
if(sourceDigest(root)!==expectedSource||digest(fs.readFileSync('config/product-mandatory-gates.json'))!==manifestSha)
 throw Error('SOURCE_CHANGED_DURING_RUN');
const receipt=JSON.stringify({version:1,scope:manifest.scope,manifestSha,sourceSha:expectedSource,reports},null,2);
writeProductGateOutput(out,'receipt.json',receipt);
const decision=verifyProductAttestation({root,directory:out,manifestSha,sourceSha:expectedSource,receiptSha:digest(receipt)});
if(decision.localDecision!=='GO'||decision.releaseAuthorized)throw Error('INVALID_LOCAL_DECISION');
console.log('Local gate decision '+decision.localDecision+'. Release authorization remains separate.');

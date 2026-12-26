import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {digest,sourceDigest,verifySuiteTap} from '../lib/product-gate-verifier.mjs';
import {auditRuntime} from '../lib/runtime-preflight.mjs';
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
fs.mkdirSync(out,{mode:0o700});
const reports=[];
for(const [index,suite] of manifest.suites.entries()){
 if(!/^(?:tests|scripts)\/[a-zA-Z0-9._/-]+\.test\.mjs$/.test(suite.file)||suite.file.includes('..'))throw Error('INVALID_SUITE_PATH');
 const env={...process.env};delete env.NODE_TEST_CONTEXT;
 const run=spawnSync(process.execPath,['--test','--test-reporter=tap','--test-concurrency=1',suite.file],
  {cwd:root,env,encoding:'utf8',timeout:1800000,maxBuffer:32*1024*1024});
 const tap=run.stdout||'',stderr=run.stderr||'';
 fs.writeFileSync(path.join(out,index+'.tap'),tap,{flag:'wx',mode:0o600});
 fs.writeFileSync(path.join(out,index+'.stderr'),stderr,{flag:'wx',mode:0o600});
 if(run.status!==0||run.error||run.signal)throw Error('SUITE_FAILED '+suite.file);
 const names=verifySuiteTap(tap,suite.requiredNames);
 reports.push({file:suite.file,names,tapSha256:digest(tap),stderrSha256:digest(stderr)});
 console.log(suite.file+' '+names.length+'/'+suite.requiredNames.length);
}
if(sourceDigest(root)!==expectedSource||digest(fs.readFileSync('config/product-mandatory-gates.json'))!==manifestSha)
 throw Error('SOURCE_CHANGED_DURING_RUN');
fs.writeFileSync(path.join(out,'receipt.json'),JSON.stringify({version:1,scope:manifest.scope,manifestSha,sourceSha:expectedSource,reports},null,2),
 {flag:'wx',mode:0o600});
console.log('Verified local fixture suites. Release authorization remains separate.');

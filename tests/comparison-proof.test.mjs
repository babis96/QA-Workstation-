import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {comparisonIdentity,comparableProof} from '../lib/comparison-proof.mjs';

const script=fileURLToPath(new URL('../scripts/compare-runs.mjs',import.meta.url));
const scope={slug:'tenant-a',environment:'staging',baseUrl:'http://127.0.0.1:1234/',
 scopeRevision:'policy-1',baselineDigest:'a'.repeat(64),buildRevision:'build-1'};
function report(status,patch={}){
 return {...scope,...patch,suites:[{file:'checkout.spec.ts',specs:[{file:'checkout.spec.ts',title:'cart',tests:[
  {projectName:'chromium',status,results:[{status:status==='expected'?'passed':status==='unexpected'?'failed':'skipped'}]}
 ]}]}]};
}
test('comparison binds tenant, origin, policy and baseline while allowing a new build',()=>{
 const original=comparisonIdentity(report('unexpected'));
 assert.equal(comparisonIdentity(report('expected',{buildRevision:'build-2'})).scope,original.scope);
 for(const patch of [{slug:'tenant-b'},{environment:'staging-other'},{baseUrl:'http://127.0.0.1:4321/'},
  {scopeRevision:'policy-2'},{baselineDigest:'b'.repeat(64)}])
  assert.notEqual(comparisonIdentity(report('expected',patch)).scope,original.scope);
 for(const patch of [{baselineDigest:''},{buildRevision:''},{baseUrl:'https:'+'//user:pass@example.invalid/'},
  {baseUrl:'https:'+'//example.invalid/?token=x'},{metadata:{clientId:'tenant-b'}}])
  assert.throws(()=>comparisonIdentity(report('expected',patch)),/COMPARISON_SCOPE/);
 const proof=new Map([['finding',new Map([['chromium',true]])]]);
 assert.equal(comparableProof(proof,{finding:{lastFailureBuild:'build-1'}},original).size,0);
 assert.equal(comparableProof(proof,{finding:{lastFailureBuild:'build-0'}},original).size,1);
});
test('foreign or same-build retests cannot close or expose a private ledger',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-comparison-proof-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const input=path.join(root,'report.json'),state=path.join(root,'ledger.json');
 const run=(data)=>{
  fs.writeFileSync(input,JSON.stringify(data),{mode:0o600});
  return spawnSync(process.execPath,[script,'-',input,'--state',state,'--write-state','--required','checkout.spec.ts','--gate','--json'],
   {encoding:'utf8',timeout:20000});
 };
 let result=run(report('unexpected'));
 assert.equal(result.status,1,result.stderr);assert.equal(JSON.parse(result.stdout).events[0].type,'new');
 const original=fs.readFileSync(state);
 for(const patch of [{slug:'tenant-b'},{environment:'prod'},{baselineDigest:'b'.repeat(64)},{scopeRevision:'policy-2'}]){
  result=run(report('expected',{buildRevision:'build-2',...patch}));
  assert.equal(result.status,2);assert.equal(result.stdout,'');assert.deepEqual(fs.readFileSync(state),original);
 }
 result=run(report('expected'));
 assert.equal(result.status,2,result.stderr);assert.equal(JSON.parse(result.stdout).events[0].type,'pending-retest');
 result=run(report('skipped',{buildRevision:'build-2'}));
 assert.equal(result.status,2,result.stderr);assert.equal(JSON.parse(result.stdout).events[0].type,'pending-retest');
 result=run(report('expected',{buildRevision:'build-2'}));
 assert.equal(result.status,0,result.stderr+result.stdout);assert.equal(JSON.parse(result.stdout).events[0].type,'fixed');
});
test('unbound historical ledgers cannot be silently adopted',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-comparison-old-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const input=path.join(root,'report.json'),state=path.join(root,'ledger.json');
 fs.writeFileSync(input,JSON.stringify(report('expected',{buildRevision:'build-2'})),{mode:0o600});
 const original=Buffer.from(JSON.stringify({findings:{old:{status:'open',title:'private'}}}));
 fs.writeFileSync(state,original,{mode:0o600});
 const run=spawnSync(process.execPath,[script,'-',input,'--state',state,'--write-state','--json'],{encoding:'utf8'});
 assert.equal(run.status,2);assert.equal(run.stdout,'');assert.deepEqual(fs.readFileSync(state),original);
});
test('a build with a previously observed failure cannot close the finding',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-comparison-builds-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const input=path.join(root,'report.json'),state=path.join(root,'ledger.json');
 const run=(status,buildRevision)=>{
  fs.writeFileSync(input,JSON.stringify(report(status,{buildRevision})),{mode:0o600});
  return spawnSync(process.execPath,[script,'-',input,'--state',state,'--write-state',
   '--required','checkout.spec.ts','--gate','--json'],{encoding:'utf8'});
 };
 assert.equal(run('unexpected','build-1').status,1);
 assert.equal(run('unexpected','build-2').status,1);
 const repeated=run('expected','build-1');
 assert.equal(repeated.status,2);assert.equal(JSON.parse(repeated.stdout).events[0].type,'pending-retest');
 const fixed=run('expected','build-3');
 assert.equal(fixed.status,0);assert.equal(JSON.parse(fixed.stdout).events[0].type,'fixed');
});
test('comparison refuses public, linked and oversized input files',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-comparison-input-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const input=path.join(root,'report.json'),link=path.join(root,'link.json');
 fs.writeFileSync(input,JSON.stringify(report('expected')),{mode:0o600});
 const run=file=>spawnSync(process.execPath,[script,'-',file,'--json'],{encoding:'utf8'});
 fs.symlinkSync(input,link);
 assert.equal(run(link).status,2);
 fs.chmodSync(input,0o644);assert.equal(run(input).status,2);
 fs.chmodSync(input,0o600);fs.chmodSync(root,0o755);assert.equal(run(input).status,2);
 fs.chmodSync(root,0o700);
 const hard=path.join(root,'hard.json');fs.linkSync(input,hard);assert.equal(run(input).status,2);
 fs.unlinkSync(hard);fs.truncateSync(input,50000001);assert.equal(run(input).status,2);
});

test('signed build provenance rejects tampering, foreign scope and expired evidence',async()=>{
 const {generateKeyPairSync,sign}=await import('node:crypto');
 const {parseBuildTrust}=await import('../lib/comparison-proof.mjs');
 const {privateKey,publicKey}=generateKeyPairSync('ed25519');
 const publicPem=publicKey.export({type:'spki',format:'pem'});
 const config={version:1,tenantId:scope.slug,maxAgeMs:60000,keys:[{signerId:'operator',publicKey:publicPem}]};
 const trust=parseBuildTrust(config),now=Date.now();
 const record={version:1,purpose:'qa-store-build-v1',tenantId:scope.slug,environment:scope.environment,
  baseUrl:scope.baseUrl,scopeRevision:scope.scopeRevision,baselineDigest:scope.baselineDigest,
  buildRevision:scope.buildRevision,deploymentDigest:'c'.repeat(64),signerId:'operator',
  issuedAt:now-1000,expiresAt:now+30000};
 const seal=r=>({record:r,signature:sign(null,Buffer.from(JSON.stringify(r)),privateKey).toString('base64')});
 const data=report('expected',{buildAttestation:seal(record)});
 const identity=comparisonIdentity(data,{trust,requireVerifiedBuild:true});
 assert.equal(identity.build,record.deploymentDigest);
 assert.throws(()=>comparisonIdentity(data),/COMPARISON_BUILD_PROOF/);
 assert.throws(()=>comparisonIdentity(report('expected'),{trust,requireVerifiedBuild:true}),/COMPARISON_BUILD_PROOF/);
 for(const patch of [{tenantId:'tenant-b'},{environment:'prod'},{buildRevision:'other'},
  {issuedAt:now-70000},{expiresAt:now-1},{signerId:'other'}]){
  const altered={...record,...patch};
  assert.throws(()=>comparisonIdentity(report('expected',{buildAttestation:seal(altered)}),{trust}),/COMPARISON_BUILD_PROOF/);
 }
 const tampered=seal(record);tampered.record={...record,deploymentDigest:'d'.repeat(64)};
 assert.throws(()=>comparisonIdentity(report('expected',{buildAttestation:tampered}),{trust}),/COMPARISON_BUILD_PROOF/);
 assert.throws(()=>parseBuildTrust({...config,keys:[...config.keys,...config.keys]}),/COMPARISON_BUILD_PROOF/);
 assert.throws(()=>comparisonIdentity(report('expected',{baseUrl:'https://shop.example.org/'})),/COMPARISON_BUILD_PROOF/);
 assert.throws(()=>comparisonIdentity(report('expected',{environment:'prod'})),/COMPARISON_BUILD_PROOF/);
 const renamed={...record,buildRevision:'build-2'};
 const same=comparisonIdentity(report('expected',{buildRevision:'build-2',buildAttestation:seal(renamed)}),{trust});
 assert.equal(same.build,identity.build);
 assert.equal(comparableProof(new Map([['finding',new Map([['chromium',true]])]]),
  {finding:{lastFailureBuild:identity.build}},same).size,0);
});

test('comparison CLI binds signed deployments and protects the ledger from untrusted input',async t=>{
 const {generateKeyPairSync,sign}=await import('node:crypto');
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-build-proof-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const {privateKey,publicKey}=generateKeyPairSync('ed25519'),now=Date.now();
 const trust=path.join(root,'trust.json'),input=path.join(root,'report.json'),state=path.join(root,'ledger.json');
 fs.writeFileSync(trust,JSON.stringify({version:1,tenantId:scope.slug,maxAgeMs:60000,
  keys:[{signerId:'operator',publicKey:publicKey.export({type:'spki',format:'pem'})}]}),{mode:0o600});
 const seal=(buildRevision,deploymentDigest)=>{
  const record={version:1,purpose:'qa-store-build-v1',tenantId:scope.slug,environment:scope.environment,
   baseUrl:scope.baseUrl,scopeRevision:scope.scopeRevision,baselineDigest:scope.baselineDigest,
   buildRevision,deploymentDigest,signerId:'operator',issuedAt:now-1000,expiresAt:now+30000};
  return {record,signature:sign(null,Buffer.from(JSON.stringify(record)),privateKey).toString('base64')};
 };
 const run=(status,buildRevision,deploymentDigest)=>{
  fs.writeFileSync(input,JSON.stringify(report(status,{buildRevision,buildAttestation:seal(buildRevision,deploymentDigest)})),{mode:0o600});
  return spawnSync(process.execPath,[script,'-',input,'--state',state,'--write-state','--required','checkout.spec.ts',
   '--require-build-proof','--build-trust',trust,'--gate','--json'],{encoding:'utf8',timeout:20000});
 };
 let result=run('unexpected','build-1','a'.repeat(64));assert.equal(result.status,1,result.stderr);
 result=run('expected','renamed','a'.repeat(64));assert.equal(result.status,2,result.stderr);
 assert.equal(JSON.parse(result.stdout).events[0].type,'pending-retest');
 const before=fs.readFileSync(state);
 fs.chmodSync(trust,0o644);
 result=run('expected','build-2','b'.repeat(64));assert.equal(result.status,2);assert.equal(result.stdout,'');
 assert.deepEqual(fs.readFileSync(state),before);
 fs.chmodSync(trust,0o600);
 result=run('expected','build-2','b'.repeat(64));assert.equal(result.status,0,result.stderr+result.stdout);
 assert.equal(JSON.parse(result.stdout).events[0].type,'fixed');
});

test('offline build signing binds independently pinned bytes and refuses unsafe files',async t=>{
 const {generateKeyPairSync,createHash,verify}=await import('node:crypto');
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-build-attest-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const {privateKey,publicKey}=generateKeyPairSync('ed25519'),now=Date.now();
 const artifact=path.join(root,'deployment.bin'),claimFile=path.join(root,'claim.json'),key=path.join(root,'key.pem'),out=path.join(root,'receipt.json');
 const bytes=Buffer.from('synthetic immutable deployment bundle');
 const digest=createHash('sha256').update(bytes).digest('hex');
 const claim={tenantId:scope.slug,environment:scope.environment,baseUrl:scope.baseUrl,
  scopeRevision:scope.scopeRevision,baselineDigest:scope.baselineDigest,buildRevision:scope.buildRevision,
  signerId:'operator',issuedAt:now-1000,expiresAt:now+30000};
 fs.writeFileSync(artifact,bytes,{mode:0o600});
 fs.writeFileSync(claimFile,JSON.stringify(claim),{mode:0o600});
 fs.writeFileSync(key,privateKey.export({type:'pkcs8',format:'pem'}),{mode:0o600});
 const script=fileURLToPath(new URL('../scripts/attest-store-build.mjs',import.meta.url));
 const run=(expected=digest,destination=out,source=artifact)=>spawnSync(process.execPath,[script,
  '--artifact',source,'--claim',claimFile,'--key',key,'--expected-sha256',expected,'--out',destination],
  {encoding:'utf8',timeout:20000});
 assert.equal(run('0'.repeat(64)).status,2);assert.ok(!fs.existsSync(out));
 const linked=path.join(root,'link.bin');fs.symlinkSync(artifact,linked);
 assert.equal(run(digest,out,linked).status,2);assert.ok(!fs.existsSync(out));
 fs.chmodSync(key,0o644);assert.equal(run().status,2);fs.chmodSync(key,0o600);
 const result=run();assert.equal(result.status,0,result.stderr);
 const receipt=JSON.parse(fs.readFileSync(out,'utf8'));
 assert.equal(receipt.record.deploymentDigest,digest);
 assert.ok(verify(null,Buffer.from(JSON.stringify(receipt.record)),publicKey,Buffer.from(receipt.signature,'base64')));
 const {parseBuildTrust}=await import('../lib/comparison-proof.mjs');
 const trust=parseBuildTrust({version:1,tenantId:scope.slug,maxAgeMs:60000,
  keys:[{signerId:'operator',publicKey:publicKey.export({type:'spki',format:'pem'})}]});
 assert.equal(comparisonIdentity(report('expected',{buildAttestation:receipt}),{trust}).build,digest);
 const original=fs.readFileSync(out);assert.equal(run().status,2);assert.deepEqual(fs.readFileSync(out),original);
 fs.writeFileSync(artifact,Buffer.from('changed'));assert.equal(run(digest,path.join(root,'second.json')).status,2);
 fs.writeFileSync(claimFile,JSON.stringify({...claim,expiresAt:now-1}),{mode:0o600});
 assert.equal(run(createHash('sha256').update('changed').digest('hex'),path.join(root,'expired.json')).status,2);
});

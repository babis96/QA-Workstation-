const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {generateKeyPairSync,sign}=require('node:crypto');
const {openAdapterRegistry,adapterReviewSigningBytes,adapterEvidenceDigest}=require('../lib/qbe-adapter-registry.cjs');

function fixture(work){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-adapter-private-'));
 const previous=process.env.QA_ADAPTER_REVIEW_TRUST_PATH;
 try{return work(dir);}finally{
  if(previous===undefined)delete process.env.QA_ADAPTER_REVIEW_TRUST_PATH;
  else process.env.QA_ADAPTER_REVIEW_TRUST_PATH=previous;
  fs.rmSync(dir,{recursive:true,force:true});
 }
}
function write(file,value){fs.writeFileSync(file,JSON.stringify(value),{mode:0o600});}
function setup(dir){
 const {privateKey,publicKey}=generateKeyPairSync('ed25519');
 const reviewer={id:'reviewer',tenantId:'tenant',role:'adapter-reviewer',
  publicKey:publicKey.export({type:'spki',format:'pem'})};
 const trust=path.join(dir,'trust.json'),benchmarkFile=path.join(dir,'benchmark.json');
 write(trust,{reviewers:[reviewer]});process.env.QA_ADAPTER_REVIEW_TRUST_PATH=trust;
 const registry=openAdapterRegistry(path.join(dir,'registry.sqlite'));
 const selectors=Object.fromEntries(['account','cart','checkout','filters','product','search'].map(k=>[k,'#'+k]));
 const candidateDigest=registry.stage('tenant','Shopify','v1',selectors);
 const benchmark={total:100,recoverable:90,recovered:90,ambiguous:10,blocked:10,wrong:0,actions:0,
  changedOutcomes:0,candidateDigest};
 write(benchmarkFile,benchmark);
 const now=Date.now(),payload={tenantId:'tenant',platform:'Shopify',from:'builtin',to:'v1',action:'activate',
  candidateDigest,benchmarkSha256:adapterEvidenceDigest(benchmark),reviewerId:'reviewer',issuedAt:now-1000,expiresAt:now+60000};
 const proof={payload,signature:sign(null,adapterReviewSigningBytes(payload),privateKey).toString('base64')};
 return {registry,trust,reviewer,benchmarkFile,proof,transition:{tenant:'tenant',platform:'Shopify',from:'builtin',
  to:'v1',action:'activate',benchmarkFile,proof}};
}

test('adapter registry rejects public directories and linked or public databases',()=>fixture(dir=>{
 const file=path.join(dir,'registry.sqlite');
 fs.chmodSync(dir,0o755);
 assert.throws(()=>openAdapterRegistry(file),/PRIVATE_DIRECTORY_REQUIRED/);
 fs.chmodSync(dir,0o700);
 const registry=openAdapterRegistry(file);registry.close();
 fs.chmodSync(file,0o644);
 assert.throws(()=>openAdapterRegistry(file),/PRIVATE_DATABASE_REQUIRED/);
 fs.chmodSync(file,0o600);
 const link=path.join(dir,'linked.sqlite');fs.linkSync(file,link);
 assert.throws(()=>openAdapterRegistry(file),/PRIVATE_DATABASE_REQUIRED/);
 assert.throws(()=>openAdapterRegistry(link),/PRIVATE_DATABASE_REQUIRED/);
}));

test('adapter activation rejects public or linked benchmark files and preserves the active version',()=>fixture(dir=>{
 const {registry,benchmarkFile,transition}=setup(dir);
 try{
  fs.chmodSync(benchmarkFile,0o644);
  assert.throws(()=>registry.transition(transition),/BENCHMARK_INVALID/);
  assert.equal(registry.resolve('tenant','Shopify').version,'builtin');
  fs.chmodSync(benchmarkFile,0o600);
  const link=path.join(dir,'linked.json');fs.linkSync(benchmarkFile,link);
  assert.throws(()=>registry.transition(transition),/BENCHMARK_INVALID/);
  fs.unlinkSync(link);
  assert.equal(registry.transition(transition),'v1');
 }finally{registry.close();}
}));

test('adapter activation rejects ambiguous reviewer identities and noncanonical signatures',()=>fixture(dir=>{
 const {registry,trust,reviewer,transition,proof}=setup(dir);
 try{
  write(trust,{reviewers:[reviewer,{...reviewer}]});
  assert.throws(()=>registry.transition(transition),/SIGNATURE_INVALID/);
  write(trust,{reviewers:[reviewer]});
  assert.throws(()=>registry.transition({...transition,proof:{...proof,signature:proof.signature.replace(/=+$/,'')}}),
   /SIGNATURE_INVALID/);
  assert.equal(registry.resolve('tenant','Shopify').version,'builtin');
  assert.equal(registry.transition(transition),'v1');
 }finally{registry.close();}
}));

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {testDeliveryReviewer} from './helpers/delivery-review.mjs';
import {fixturePdf} from './helpers/fixture-pdf.mjs';
import {recoverPublication,reviewDelivery,publishDelivery} from '../lib/phase-eh-service.mjs';
import storeModule from '../lib/qbe-store.cjs';
import delivery from '../lib/qbe-delivery.cjs';
const worker=fileURLToPath(new URL('./helpers/publication-worker.mjs',import.meta.url));
const sha=b=>createHash('sha256').update(b).digest('hex');
function setup(t,pdfText='Synthetic report'){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-publication-'));
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const config={scope,database:path.join(dir,'state.sqlite'),pending:path.join(dir,'pending'),
  destination:path.join(dir,'published'),scopeDigest:'b'.repeat(64)};
 const configFile=path.join(dir,'config.json');
 fs.mkdirSync(config.pending);
 const files={};
 for(const n of ['index.html','report.pdf','premium-el.html','premium-el.pdf','premium-en.html','premium-en.pdf']){
  const bytes=n.endsWith('.pdf')?fixturePdf(pdfText):Buffer.from('synthetic '+n);
  fs.writeFileSync(path.join(config.pending,n),bytes);files[n]=sha(bytes);
 }
 fs.writeFileSync(path.join(config.pending,'receipt.json'),JSON.stringify({version:1,scope,scopeDigest:config.scopeDigest,premiumLanguages:['el','en'],files}));
 const digest=delivery.inspectPackage(config.pending);
 const store=storeModule.openStore(config.database);
 const reviewer=testDeliveryReviewer(path.join(dir,'trust.json'),scope.tenantId);
 const info={directory:config.pending,scopeDigest:config.scopeDigest};
 reviewDelivery({store,scope,pending:config.pending,scopeDigest:config.scopeDigest,proof:reviewer.proof(scope,info)});store.close();
 t.after(()=>reviewer.restore());
 fs.writeFileSync(configFile,JSON.stringify(config),{mode:0o600});
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 return {config,configFile,digest,reviewer,info};
}
function run(file,fault='none'){
 return new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,[worker,file,fault],{stdio:['ignore','pipe','pipe']});
  let stdout='',stderr='';child.stdout.on('data',b=>stdout+=b);child.stderr.on('data',b=>stderr+=b);
  child.once('error',reject);child.once('close',(code,signal)=>resolve({code,signal,stdout,stderr}));
 });
}
for(const point of ['before','after'])test('publication recovers SIGKILL '+point+' rename',async t=>{
 const {config,configFile,digest}=setup(t);
 const crash=await run(configFile,point);
 assert.equal(crash.signal,'SIGKILL',crash.stderr);
 assert.equal(fs.existsSync(config.pending),point==='before');
 assert.equal(fs.existsSync(config.destination),point==='after');
 const store=storeModule.openStore(config.database);
 try{
  assert.equal(store.getPublicationIntent(config.scope).digest,digest);
  const result=recoverPublication({...config,store});
  assert.equal(result.digest,digest);assert.equal(result.recovered,true);
  assert.equal(delivery.inspectPackage(config.destination),digest);
  assert.equal(recoverPublication({...config,store}).recovered,false);
 }finally{store.close();}
});
test('parallel publication has one winner and recovery rejects tampered or ambiguous folders',async t=>{
 // A valid signed review must never authorize a PDF with credentials.
 {
  const {config,reviewer}=setup(t,'Authorization: Bearer CANARY_119');
  const store=storeModule.openStore(config.database);
  try{
   assert.throws(()=>publishDelivery({...config,store}),/CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED/);
   assert.equal(fs.existsSync(config.pending),true);
   assert.equal(fs.existsSync(config.destination),false);
   assert.equal(store.getPublicationIntent(config.scope),null);
  }finally{store.close();reviewer.restore();}
 }
 const {config,configFile,digest,reviewer,info}=setup(t);
 const storeBefore=storeModule.openStore(config.database);
 try{
  const review=proof=>reviewDelivery({store:storeBefore,scope:config.scope,pending:config.pending,scopeDigest:config.scopeDigest,proof});
  const rejected=reviewer.proof(config.scope,info,'reject','el');
  assert.equal(review(rejected),true);
  assert.throws(()=>publishDelivery({...config,store:storeBefore}),/REVIEW_REJECTED/);
  assert.throws(()=>review({...rejected,signature:Buffer.alloc(64).toString('base64')}),/SIGNATURE_INVALID/);
  assert.throws(()=>review(reviewer.signPayload({...rejected.payload,expiresAt:1})),/SCOPE_INVALID/);
  assert.throws(()=>review(reviewer.signPayload({...rejected.payload,scope:{...config.scope,tenantId:'other'}})),/SCOPE_INVALID/);
  assert.equal(review(reviewer.proof(config.scope,info,'approve','en')),true);
  assert.throws(()=>review(rejected),/REVIEW_STALE/);
 }finally{storeBefore.close();}
 const runs=await Promise.all([run(configFile),run(configFile),run(configFile)]);
 assert.equal(runs.filter(r=>r.code===0).length,1,JSON.stringify(runs));
 assert.equal(delivery.inspectPackage(config.destination),digest);
 const store=storeModule.openStore(config.database);
 try{
  assert.throws(()=>reviewDelivery({store,scope:config.scope,pending:config.destination,scopeDigest:config.scopeDigest,
   proof:reviewer.proof(config.scope,{...info,directory:config.destination},'reject')}),/REVIEW_FROZEN/);
  assert.equal(recoverPublication({...config,store}).recovered,false);
  fs.mkdirSync(config.pending);
  assert.throws(()=>recoverPublication({...config,store}),/AMBIGUOUS/);
  fs.rmdirSync(config.pending);
  fs.writeFileSync(path.join(config.destination,'report.pdf'),'tampered');
  assert.throws(()=>recoverPublication({...config,store}),/checksum_mismatch/);
  assert.throws(()=>recoverPublication({...config,scope:{...config.scope,tenantId:'other'},store}),/INTENT_REQUIRED/);
 }finally{store.close();}
});

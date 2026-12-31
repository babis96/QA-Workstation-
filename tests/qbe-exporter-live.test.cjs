const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {spawnSync}=require('node:child_process');
const {openStore}=require('../lib/qbe-store.cjs');
const {inspectPackage,canonicalScopeDigest}=require('../lib/qbe-delivery.cjs');
test('real exporter produces PDF and requires independently signed approval before publication',{timeout:120000},async()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-export-live-'));
 const dest=path.join(dir,'delivery'),pending=dest+'.pending',input=path.join(dir,'results.json'),policyPath=path.join(dir,'policy.json'),testScopePath=path.join(dir,'scope.json'),storePath=path.join(dir,'store.sqlite');
 const scope={tenantId:'fixture',orderId:'order',runId:'run'},config={urls:['/cart'],currency:'EUR'};
 fs.writeFileSync(testScopePath,JSON.stringify(config),{mode:0o600});
 fs.writeFileSync(policyPath,JSON.stringify({scope,testScopePath,storePath}),{mode:0o600});
 fs.writeFileSync(input,JSON.stringify({stats:{startTime:new Date().toISOString(),expected:1},suites:[{title:'Synthetic',specs:[{title:'checkout',tests:[{projectName:'chromium',status:'expected',results:[{status:'passed'}]}]}]}]}));
 const preload=path.join(dir,'crash.cjs');
 fs.writeFileSync(preload,"const fs=require('node:fs');const rename=fs.renameSync;fs.renameSync=function(a,b){rename(a,b);if(a==="+JSON.stringify(pending)+"&&b==="+JSON.stringify(dest)+")process.kill(process.pid,'SIGKILL');};");
 const run=(publish,recover=false,crash=false)=>spawnSync(process.execPath,[...(crash?['--require',preload]:[]),'scripts/client-report.mjs',input,'Synthetic',dest],{encoding:'utf8',timeout:60000,env:{...process.env,QBE_LOCAL_POLICY:policyPath,QBE_PUBLISH_APPROVED:publish?'1':'0',QBE_RECOVER_DELIVERY:recover?'1':'0'}});
 const store=openStore(storePath);
 const {testDeliveryReviewer}=await import('./helpers/delivery-review.mjs');
 const reviewer=testDeliveryReviewer(path.join(dir,'review-trust.json'),scope.tenantId);
 try{
 const staged=run(false);assert.equal(staged.status,0,staged.stderr);
 assert.doesNotMatch(staged.stdout+staged.stderr,new RegExp(dir));
 assert.equal(JSON.parse(staged.stdout).state,'approval_required');
 assert.equal(fs.existsSync(dest),false);
 const pdf=fs.readFileSync(path.join(pending,'report.pdf'));assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
 const denied=run(true);assert.notEqual(denied.status,0);
 assert.doesNotMatch(denied.stdout+denied.stderr,new RegExp(dir));
 const digest=inspectPackage(pending);store.approveDelivery(scope,digest,'operator');
 // A legacy unsigned approval cannot authorize client publication.
 assert.notEqual(run(true).status,0);
 const scopeDigest=canonicalScopeDigest(config),proof=reviewer.proof(scope,{directory:pending,scopeDigest},'approve','el');
 const proofFile=path.join(dir,'proof.json');
 const review=value=>{
  fs.writeFileSync(proofFile,JSON.stringify(value),{mode:0o600});
  return spawnSync(process.execPath,['scripts/review-client-report.mjs',pending,proofFile],{
   encoding:'utf8',env:{...process.env,QBE_LOCAL_POLICY:policyPath}});
 };
 assert.notEqual(review({...proof,signature:Buffer.alloc(64).toString('base64')}).status,0);
 const accepted=review(proof);assert.equal(accepted.status,0,accepted.stderr);
 assert.equal(JSON.parse(accepted.stdout).state,'signed_review_recorded');
 fs.appendFileSync(path.join(pending,'report.pdf'),'tampered');assert.notEqual(run(true).status,0);
 fs.writeFileSync(path.join(pending,'report.pdf'),pdf);
 const published=run(true,false,true);assert.equal(published.signal,'SIGKILL');
 assert.equal(inspectPackage(dest),digest);assert.equal(fs.existsSync(pending),false);
 assert.equal(fs.existsSync(dest+'.qa-lock'),true);
 assert.throws(()=>store.claimRetest(scope,digest,'retry',canonicalScopeDigest(config)),/retest_not_eligible/);
 fs.appendFileSync(path.join(dest,'report.pdf'),'tampered');
 assert.notEqual(run(true,true).status,0);
 fs.writeFileSync(path.join(dest,'report.pdf'),pdf);
 const recovered=run(true,true);assert.equal(recovered.status,0,recovered.stderr);
 assert.equal(fs.existsSync(dest+'.qa-lock'),false);
 assert.equal(run(true,true).status,0);
 assert.equal(store.claimRetest(scope,digest,'retry',canonicalScopeDigest(config)),true);
 assert.equal(store.claimRetest(scope,digest,'retry2',canonicalScopeDigest(config)),false);
 }finally{reviewer.restore();store.close();fs.rmSync(dir,{recursive:true,force:true});}
});

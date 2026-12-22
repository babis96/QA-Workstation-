const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {spawnSync}=require('node:child_process');
const {openStore}=require('../lib/qbe-store.cjs');
const {inspectPackage,canonicalScopeDigest}=require('../lib/qbe-delivery.cjs');
test('real exporter produces PDF and requires approval before publication',{timeout:90000},()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-export-live-'));
 const dest=path.join(dir,'delivery'),pending=dest+'.pending',input=path.join(dir,'results.json'),policyPath=path.join(dir,'policy.json'),testScopePath=path.join(dir,'scope.json'),storePath=path.join(dir,'store.sqlite');
 const scope={tenantId:'tenant',orderId:'order',runId:'run'},config={urls:['/cart'],currency:'EUR'};
 fs.writeFileSync(testScopePath,JSON.stringify(config));
 fs.writeFileSync(policyPath,JSON.stringify({scope,testScopePath,storePath}));
 fs.writeFileSync(input,JSON.stringify({stats:{startTime:new Date().toISOString(),expected:1},suites:[{title:'Synthetic',specs:[{title:'checkout',tests:[{projectName:'chromium',status:'expected',results:[{status:'passed'}]}]}]}]}));
 const run=(publish,recover=false)=>spawnSync(process.execPath,['scripts/client-report.mjs',input,'Synthetic',dest],{encoding:'utf8',timeout:60000,env:{...process.env,QBE_LOCAL_POLICY:policyPath,QBE_PUBLISH_APPROVED:publish?'1':'0',QBE_RECOVER_DELIVERY:recover?'1':'0'}});
 const store=openStore(storePath);
 try{
 const staged=run(false);assert.equal(staged.status,0,staged.stderr);
 assert.equal(fs.existsSync(dest),false);
 const pdf=fs.readFileSync(path.join(pending,'report.pdf'));assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
 assert.notEqual(run(true).status,0);
 const digest=inspectPackage(pending);store.approveDelivery(scope,digest,'operator');
 fs.appendFileSync(path.join(pending,'report.pdf'),'tampered');assert.notEqual(run(true).status,0);
 fs.writeFileSync(path.join(pending,'report.pdf'),pdf);
 const published=run(true);assert.equal(published.status,0,published.stderr);
 assert.equal(inspectPackage(dest),digest);assert.equal(fs.existsSync(pending),false);
 // Inject the exact durable state left by a crash after rename and before receipt.
 const {DatabaseSync}=require('node:sqlite');
 const db=new DatabaseSync(storePath);
 try{db.exec('DELETE FROM delivery_receipts');}finally{db.close();}
 fs.mkdirSync(dest+'.qa-lock');
 fs.writeFileSync(path.join(dest+'.qa-lock','pid'),String(process.pid));
 assert.notEqual(run(true,true).status,0);
 const dead=spawnSync(process.execPath,['-e','process.kill(process.pid,"SIGKILL")']);
 assert.equal(dead.signal,'SIGKILL');
 fs.writeFileSync(path.join(dest+'.qa-lock','pid'),String(dead.pid));
 assert.throws(()=>store.claimRetest(scope,digest,'retry',canonicalScopeDigest(config)),/retest_not_eligible/);
 fs.appendFileSync(path.join(dest,'report.pdf'),'tampered');
 assert.notEqual(run(true,true).status,0);
 fs.writeFileSync(path.join(dest,'report.pdf'),pdf);
 const recovered=run(true,true);assert.equal(recovered.status,0,recovered.stderr);
 assert.equal(fs.existsSync(dest+'.qa-lock'),false);
 assert.equal(run(true,true).status,0);
 assert.equal(store.claimRetest(scope,digest,'retry',canonicalScopeDigest(config)),true);
 assert.equal(store.claimRetest(scope,digest,'retry2',canonicalScopeDigest(config)),false);
 }finally{store.close();fs.rmSync(dir,{recursive:true,force:true});}
});

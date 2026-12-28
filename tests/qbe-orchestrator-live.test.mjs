import recurringFixture from './helpers/recurring-consent-fixture.cjs';
import storeModule from '../lib/qbe-store.cjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {execFile,execFileSync} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdtempSync,writeFileSync,rmSync,realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
test('eight shards execute and shared network budget cannot be reused',{timeout:180000},async()=>{
 const dir=mkdtempSync(join(realpathSync(tmpdir()),'qbe-orchestrator-'));
 let hits=0;
 const server=createServer((req,res)=>{
 hits++;
 if(req.url==='/health'){res.setHeader('content-type','application/json');res.end('{"status":"ok"}');}
 else{res.setHeader('content-type','text/html');res.end('<!doctype html><html lang="en"><head><title>Fixture</title></head><body><main><h1>Fixture</h1></main></body></html>');}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const policy=join(dir,'policy.json');
 const testScopePath=join(dir,'scope.json');
 const config={target:'http://127.0.0.1:'+server.address().port+'/'};
 const scope={tenantId:'fixture',orderId:'order',runId:'run'};
 writeFileSync(testScopePath,JSON.stringify(config));
 const store=storeModule.openStore(join(dir,'store.sqlite'));
 const auth=recurringFixture.recurringConsentFixture(dir,scope,config);
 const oldTrust=process.env.QBE_RECURRING_TRUST_PATH;
 process.env.QBE_RECURRING_TRUST_PATH=auth.trustPath;
 writeFileSync(policy,JSON.stringify({testScopePath,recurringConsentPath:auth.proofPath,storePath:join(dir,'store.sqlite'),scope:{tenantId:'fixture',orderId:'order',runId:'run'},request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:140,bytes:7000000,active:1}}),{mode:0o600});
 const created=JSON.parse(execFileSync(process.execPath,['scripts/qbe-schedule-recurring.mjs','create'],{encoding:'utf8',env:{...process.env,QBE_LOCAL_POLICY:policy}}).toString());
 assert.equal(created.created,true);
 const run=async(recurring=false)=>JSON.parse((await promisify(execFile)(process.execPath,['scripts/qbe-execute-fixture.mjs','http://127.0.0.1:'+server.address().port,...(recurring?['--recurring']:[])],{env:{...process.env,QBE_LOCAL_POLICY:policy,QA_PERF_MAX_P95_MS:'10000'},timeout:80000,maxBuffer:1048576})).stdout);
 try{
 const tick=async()=>JSON.parse((await promisify(execFile)(process.execPath,['scripts/qbe-scheduler-tick.mjs'],{env:{...process.env,QBE_LOCAL_POLICY:policy,QA_PERF_MAX_P95_MS:'10000'},timeout:90000,maxBuffer:1048576})).stdout);
 const scheduled=await tick();assert.equal(scheduled.status,'EXECUTED');
 const first=scheduled.report;
 assert.equal(first.results.length,8);
 assert.deepEqual(first.results.map(r=>r.status),Array(8).fill('PASS'));
 assert.equal(first.customerCertified,false);
 assert.equal(first.complete,true);
 const before=hits;
 assert.equal((await tick()).status,'IDLE');
 await assert.rejects(run(true));
 assert.equal(hits,before);
 const second=await run();
 assert.equal(second.complete,false);
 assert.equal(hits,before);
 assert.equal(second.results.filter(r=>r.id!=='payment-fixture').every(r=>r.status==='FAILED_OR_BLOCKED'),true);
 }finally{store.close();await new Promise(r=>{server.close(r);server.closeAllConnections();});rmSync(dir,{recursive:true,force:true});if(oldTrust===undefined)delete process.env.QBE_RECURRING_TRUST_PATH;else process.env.QBE_RECURRING_TRUST_PATH=oldTrust;}
});

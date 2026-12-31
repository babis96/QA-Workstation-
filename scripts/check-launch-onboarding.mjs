import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createServer} from 'node:http';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {scaffold} from './new-engagement.mjs';
import {preflight,SELECTORS} from './preflight.mjs';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-synthetic-'));
let hits=0;
const server=createServer((req,res)=>{hits++;res.writeHead(200,{'content-type':'text/html'});res.end('<title>Synthetic fixture</title>');});
try {
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 const url='http://127.0.0.1:'+server.address().port;
 const args={client:'synthetic-demo',env:'fixture',url,dir:root};
 const dir=scaffold(args);
 assert.throws(()=>scaffold(args));
 assert.ok((await preflight(dir)).errors.length>0);
 const config=path.join(dir,'sites.json'),pilot=path.join(dir,'pilot.json');
 const cfg=JSON.parse(fs.readFileSync(config)),p=JSON.parse(fs.readFileSync(pilot));
 Object.assign(cfg.sites[0].checkoutScope.journeys[0],{sku:'T42',variant:'M',quantity:2,subtotal:'24.00',approvedOn:'2026-12-22',selectors:Object.fromEntries(SELECTORS.map(k=>[k,'#'+k]))});
 fs.writeFileSync(config,JSON.stringify(cfg));
 assert.ok((await preflight(dir)).errors.length>0,'missing consent must block');
 // Synthetic consent is confined to this temporary fixture, never a customer record.
 p.consent={customerConsented:true,privateStaging:true};
 fs.writeFileSync(pilot,JSON.stringify(p));
 const offline=await preflight(dir);
 assert.deepEqual(offline.errors,[]);
 const previousPolicy=process.env.QBE_LOCAL_POLICY;
 delete process.env.QBE_LOCAL_POLICY;
 let checked;
 try { checked=await preflight(dir,{online:true}); } finally { if(previousPolicy!==undefined) process.env.QBE_LOCAL_POLICY=previousPolicy; }
 assert.ok(checked.errors.some(e=>e.includes('QBE_RESERVATION_POLICY_REQUIRED')),'unreserved online preflight must fail closed');
 assert.equal(checked.warnings.length,1);
 assert.match(checked.warnings[0],/loopback/);
 assert.equal(hits,0,'unreserved preflight must not contact fixture');
 const policyPath=path.join(root,'reservation.json');
 fs.writeFileSync(policyPath,JSON.stringify({targetOrigin:url,storePath:path.join(root,'budget.sqlite'),scope:{tenantId:'synthetic-demo',orderId:'intake',runId:'preflight'},request:{requests:1,bytes:1024,costCents:0,freeVerified:true},limits:{requests:1,bytes:1024,active:1}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policyPath;
 try {
   p.consent.customerConsented=false;
   fs.writeFileSync(pilot,JSON.stringify(p));
   assert.ok((await preflight(dir,{online:true})).errors.length>0);
   assert.equal(hits,0,'missing consent must block even with valid reservation');
   p.consent.customerConsented=true;
   fs.writeFileSync(pilot,JSON.stringify(p));
   const reserved=await preflight(dir,{online:true});
   assert.deepEqual(reserved.errors,[]);
   assert.equal(hits,1);
   const exhausted=await preflight(dir,{online:true});
   assert.ok(exhausted.errors.some(e=>e.includes('QBE_RESERVATION_DENIED')));
   assert.equal(hits,1,'exhausted budget must not contact fixture');
 } finally { if(previousPolicy===undefined) delete process.env.QBE_LOCAL_POLICY; else process.env.QBE_LOCAL_POLICY=previousPolicy; }
 const runner=fileURLToPath(new URL('./pilot-run.mjs',import.meta.url));
 const denied=spawnSync(process.execPath,[runner,dir],{env:{...process.env,CI:'true'},encoding:'utf8'});
 assert.equal(denied.status,2);
 assert.match(denied.stderr,/τοπικά/);
 cfg.sites[0].checkoutScope.environment='production';p.environment='production';
 fs.writeFileSync(config,JSON.stringify(cfg));fs.writeFileSync(pilot,JSON.stringify(p));
 assert.ok((await preflight(dir)).errors.some(e=>e.includes('παραγωγής')));


 console.log('PASS synthetic intake: no overwrite, TODO and consent rejection, reserved HEAD accepted, exhausted and unreserved HEAD denied, CI pilot denial, production rejection');
} finally {await new Promise(resolve=>server.close(resolve));fs.rmSync(root,{recursive:true,force:true});}

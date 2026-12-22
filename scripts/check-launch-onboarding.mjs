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
const server=createServer((req,res)=>{res.writeHead(200,{'content-type':'text/html'});res.end('<title>Synthetic fixture</title>');});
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
 const policyPath=path.join(root,'policy.json');
 fs.writeFileSync(policyPath,JSON.stringify({storePath:path.join(root,'store.sqlite'),scope:{tenantId:'synthetic',orderId:'l02',runId:'onboarding'},request:{requests:1,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:2,bytes:2000000,active:1}}));
 const priorPolicy=process.env.QBE_LOCAL_POLICY;
 delete process.env.QBE_LOCAL_POLICY;
 assert.ok((await preflight(dir,{online:true})).errors.some(e=>e.includes('QBE_RESERVATION_POLICY_REQUIRED')));
 process.env.QBE_LOCAL_POLICY=policyPath;
 const checked=await preflight(dir,{online:true});
 if(priorPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=priorPolicy;
 assert.deepEqual(checked.errors,[]);
 assert.equal(checked.warnings.length,1);
 assert.match(checked.warnings[0],/loopback/);
 const runner=fileURLToPath(new URL('./pilot-run.mjs',import.meta.url));
 const denied=spawnSync(process.execPath,[runner,dir],{env:{...process.env,CI:'true'},encoding:'utf8'});
 assert.equal(denied.status,2);
 assert.match(denied.stderr,/τοπικά/);
 cfg.sites[0].checkoutScope.environment='production';p.environment='production';
 fs.writeFileSync(config,JSON.stringify(cfg));fs.writeFileSync(pilot,JSON.stringify(p));
 assert.ok((await preflight(dir)).errors.some(e=>e.includes('παραγωγής')));

 // Exercise the actual template count expressions for zero, one and two confirmed findings.
 const template=fs.readFileSync(new URL('../dashboard.en.template.html',import.meta.url),'utf8');
 const summary=template.match(/\(D\.manual\|\|\[\]\)\.filter\(b=>b\.decision==='confirmed'\)\.length\+\(\(D\.manual\|\|\[\]\)\.filter\(b=>b\.decision==='confirmed'\)\.length===1\?' confirmed manual finding':' confirmed manual findings'\)/)?.[0];
 const badge=template.match(/bugs\.filter\(b => b\.decision === 'confirmed'\)\.length \+ \(bugs\.filter\(b => b\.decision === 'confirmed'\)\.length === 1 \? ' confirmed manual finding · ' : ' confirmed manual findings · '\)/)?.[0];
 assert.ok(summary && badge,'both report count expressions must exist');
 for(const n of [0,1,2]){
   const bugs=[...Array.from({length:n},()=>({decision:'confirmed'})),{decision:'rejected'}];
   const expected=n+' confirmed manual finding'+(n===1?'':'s');
   assert.equal(new Function('D','return '+summary)({manual:bugs}),expected);
   assert.equal(new Function('bugs','return '+badge)(bugs),expected+' · ');
 }
 console.log('PASS English manual finding grammar: 0, 1, 2 confirmed; rejected excluded');
 console.log('PASS synthetic intake: no overwrite, TODO and consent rejection, online loopback warning, CI pilot denial, production rejection');
} finally {await new Promise(resolve=>server.close(resolve));fs.rmSync(root,{recursive:true,force:true});}

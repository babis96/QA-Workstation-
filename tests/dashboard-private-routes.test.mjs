import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createDashboardDraft} from '../lib/dashboard-client-records.mjs';
import {saveExploratory} from '../lib/competitive-exploratory-store.mjs';

test('private onboarding and handoff routes accept valid scoped drafts only',{timeout:15000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-route-check-'));
 const names={QA_ENG_DIR:'eng',QA_ONBOARDING_ROOT:'onboarding',QA_EXPLORATORY_PRIVATE_ROOT:'exploratory'};
 const previous=Object.fromEntries(Object.keys(names).map(k=>[k,process.env[k]]));
 let server;
 try{
  for(const [key,name] of Object.entries(names)){
   process.env[key]=path.join(root,name);fs.mkdirSync(process.env[key],{mode:0o700});
  }
  for(const slug of ['alpha','beta'])createDashboardDraft(process.env.QA_ENG_DIR,
   {slug,name:slug,baseUrl:'http://127.0.0.1/'});
  const scope={tenantId:'alpha',orderId:'order-a',runId:'a'.repeat(64)};
  saveExploratory(process.env.QA_EXPLORATORY_PRIVATE_ROOT,scope,{charterId:'navigation',
   status:'failed',steps:['Open page'],expected:'Works',actual:'Broken',impact:'Cannot proceed'});
  ({server}=await import('../dashboard/server.mjs'));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const headers={'sec-fetch-site':'same-origin',origin,'content-type':'application/json'};
  const handoff=origin+'/api/clients/alpha/exploratory?orderId=order-a&runId='+scope.runId+'&handoff=json';
  const response=await fetch(handoff,{headers});
  assert.equal(response.status,200);assert.equal((await response.json()).tickets.length,1);
  assert.equal((await fetch(handoff,{headers:{...headers,origin:'https://other.invalid'}})).status,403);
  const draft=await fetch(origin+'/api/clients/alpha/onboarding-drafts?orderId=order-a',{
   method:'POST',headers,body:JSON.stringify({tenantId:'alpha',orderId:'order-a',url:'https://example.invalid/'})});
  assert.equal(draft.status,201);assert.equal((await draft.json()).executionAuthorized,false);
  const foreign=await fetch(origin+'/api/clients/beta/onboarding-drafts?orderId=order-a',{headers});
  assert.equal(foreign.status,200);assert.deepEqual((await foreign.json()).drafts,[]);
 }finally{
  if(server?.listening){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
  for(const [key,value] of Object.entries(previous)){
   if(value===undefined)delete process.env[key];else process.env[key]=value;
  }
  fs.rmSync(root,{recursive:true,force:true});
 }
});

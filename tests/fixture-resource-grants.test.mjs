import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import storeModule from '../lib/qbe-store.cjs';
import {createFixtureResourceAdmission,requireFixtureEnvironment} from '../lib/fixture-resource-grants.mjs';
test('exact resource grants bind purpose, method, origin, attempts and durable scope',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-grants-')),file=path.join(dir,'state.sqlite');
 let store=storeModule.openStore(file);
 t.after(()=>{store.close();fs.rmSync(dir,{recursive:true,force:true});});
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},digest='a'.repeat(64),target='http://127.0.0.1:1234/';
 const permission={environment:'local-fixture',status:'ACTIVE',expiresAt:new Date(Date.now()+60000).toISOString(),
  allowedOrigins:[new URL(target).origin],scope,maxPages:10,resourceGrants:[
   {id:'preflight_page',purpose:'preflight',kind:'page',path:'/',methods:['GET'],maxUses:2},
   {id:'execution_api',purpose:'execution',kind:'api',path:'/api/quote',methods:['GET'],maxUses:2}]};
 const req=(url,method='GET',navigation=false,type='fetch')=>({url:()=>url,method:()=>method,
  isNavigationRequest:()=>navigation,resourceType:()=>type});
 assert.throws(()=>requireFixtureEnvironment({...permission,environment:'production'},target),/ENVIRONMENT/);
 assert.throws(()=>requireFixtureEnvironment({...permission,environment:'staging'},target),/ENVIRONMENT/);
 assert.throws(()=>createFixtureResourceAdmission({...permission,resourceGrants:[]},target,
  {purpose:'execution',scope,store,digest}),/GRANTS_REQUIRED/);
 store.saveOnboardingResult(scope,{state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,
  authorizationDigest:digest,preflightVerified:true,exceptions:[]});
 store.approveFixtureExecution(scope,digest,'reviewer');
 let admit=createFixtureResourceAdmission(permission,target,{purpose:'execution',scope,store,digest});
 assert.equal(admit(req('http://127.0.0.1:1234/api/quote','POST')),false);
 assert.equal(admit(req('http://127.0.0.1:1234/api/quote?token=x')),false);
 assert.equal(admit(req('http://127.0.0.1:1235/api/quote')),false);
 assert.equal(admit(req('http://127.0.0.1:1234/api/quote','GET',true,'document')),false);
 assert.equal(admit(req('http://127.0.0.1:1234/api/quote')),true);
 store.close();store=storeModule.openStore(file);
 admit=createFixtureResourceAdmission(permission,target,{purpose:'execution',scope,store,digest});
 assert.equal(admit(req('http://127.0.0.1:1234/api/quote')),true);
 assert.equal(admit(req('http://127.0.0.1:1234/api/quote')),false,'limit survives restart');
 const other=createFixtureResourceAdmission(permission,target,{purpose:'execution',scope:{...scope,tenantId:'tenant_b'},store,digest});
 assert.equal(other(req('http://127.0.0.1:1234/api/quote')),false);
 store.revokeFixtureExecution(scope);
 assert.equal(admit(req('http://127.0.0.1:1234/api/quote')),false);
});

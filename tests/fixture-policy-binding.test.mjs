import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createShop} from '../fixtures/phase-eh-shops.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import {prepareFixtureOrder,executeFixtureOrder} from '../lib/phase-eh-service.mjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import localPolicy from '../lib/qbe-local-policy.cjs';
import storeModule from '../lib/qbe-store.cjs';

function setup(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-policy-binding-'));
 const database=path.join(dir,'state.sqlite'),other=path.join(dir,'other.sqlite'),policy=path.join(dir,'policy.json');
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},store=storeModule.openStore(database);
 const prior=process.env.QBE_LOCAL_POLICY;
 const config={scope,storePath:database,request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}};
 const write=value=>fs.writeFileSync(policy,JSON.stringify(value),{mode:0o600});
 write(config);process.env.QBE_LOCAL_POLICY=policy;
 t.after(()=>{store.close();fs.rmSync(dir,{recursive:true,force:true});
  if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 return {dir,database,other,policy,scope,store,config,write};
}

test('fixture approval binds the database scope target and exact reservation policy',{timeout:120000},async t=>{
 const x=setup(t),shop=await createShop(0);t.after(()=>shop.close());
 const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',
  expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[new URL(shop.url).origin],scope:x.scope,maxPages:10};
 const args={store:x.store,scope:x.scope,target:shop.url,permission,cases:[{id:'cart',path:'/cart',selector:'#total'}],
  executablePaths:process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{}};
 const review=await prepareFixtureOrder(args);
 for(const e of x.store.pendingOnboardingExceptions(x.scope))x.store.resolveOnboardingException(x.scope,e.index,'reviewer');
 assert.equal(x.store.approveFixtureExecution(x.scope,review.authorizationDigest,'reviewer'),true);
 const hits=shop.hits.length;
 await assert.rejects(executeFixtureOrder({...args,target:'http://127.0.0.1:12345/'}),/approval_required/);
 await assert.rejects(executeFixtureOrder({...args,cases:[{...args.cases[0],selector:'#stock'}]}),/approval_required/);
 x.write({...x.config,scope:{...x.scope,tenantId:'other'}});
 await assert.rejects(executeFixtureOrder(args),/RESERVATION_SCOPE_MISMATCH/);
 x.write({...x.config,storePath:x.other});
 await assert.rejects(executeFixtureOrder(args),/STORE_PATH_MISMATCH/);
 const second=storeModule.openStore(x.other);
 try{await assert.rejects(executeFixtureOrder({...args,store:second}),/approval_required/);}
 finally{second.close();}
 x.write({...x.config,request:{...x.config.request,requests:31}});
 await assert.rejects(executeFixtureOrder(args),/approval_required/);
 await assert.rejects(prepareFixtureOrder(args),/ONBOARDING_SCOPE_CHANGED/);
 x.write(x.config);
 assert.equal((await prepareFixtureOrder(args)).authorizationDigest,review.authorizationDigest);
 assert.equal(shop.hits.length,hits,'all changed scopes are denied before traffic');
});

test('a changed reservation policy blocks the running transport before fetch',async t=>{
 const x=setup(t),digest=localPolicy.bindFixturePolicy(x.scope,x.store).digest;
 let called=false;
 await assert.rejects(withReservedRunner('http://127.0.0.1:12345/',async runner=>{
  x.write({...x.config,request:{...x.config.request,requests:31}});
  await assert.rejects(runner.fetch('http://127.0.0.1:12345/'),/QBE_POLICY_CHANGED/);
  called=true;
 },{expectedPolicyDigest:digest}),/QBE_POLICY_CHANGED/);
 assert.equal(called,true);
 await assert.rejects(withReservedRunner('http://127.0.0.1:12345/',()=>{throw Error('must not start');},
  {expectedPolicyDigest:digest}),/QBE_POLICY_CHANGED/);
});

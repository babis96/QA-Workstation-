import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createShop} from '../fixtures/phase-eh-shops.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import {prepareFixtureOrder,executeFixtureOrder} from '../lib/phase-eh-service.mjs';
import storeModule from '../lib/qbe-store.cjs';

test('each versioned business rule requires an explicit matching confirmation',{timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-rule-confirm-')),database=path.join(dir,'state.sqlite');
 const policy=path.join(dir,'policy.json'),config=path.join(dir,'config.json'),prior=process.env.QBE_LOCAL_POLICY;
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},shop=await createShop(0);
 let store=storeModule.openStore(database);
 t.after(async()=>{store.close();await shop.close();fs.rmSync(dir,{recursive:true,force:true});
  if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:database,request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 fs.writeFileSync(config,JSON.stringify({scope}),{mode:0o600});
 const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',
  expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
 const args={store,scope,target:shop.url,permission,
  cases:[{id:'cart',path:'/cart',selector:'#total',business:{oracleRef:'cart-quote-v1',
   expected:{totalMinor:2400,stock:5},uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'}}],
  executablePaths:process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{}};
 const review=await prepareFixtureOrder(args);
 const rules=store.pendingOnboardingExceptions(scope).filter(e=>e.code==='business_rule_confirmation_required');
 assert.deepEqual(rules.map(r=>r.field),['stock','totalMinor']);
 assert.ok(rules.every(r=>r.reference==='cart-quote-v1'&&r.revision===1&&/^[a-f0-9]{64}$/.test(r.ruleDigest)));
 assert.notEqual(rules[0].ruleDigest,rules[1].ruleDigest);
 for(const r of rules)assert.throws(()=>store.resolveOnboardingException(scope,r.index,'reviewer'),/explicit_rule_confirmation_required/);
 assert.throws(()=>store.confirmFixtureRule(scope,rules[0].index,'reviewer',review.authorizationDigest,rules[1].ruleDigest),/rule_confirmation_mismatch/);
 assert.throws(()=>store.confirmFixtureRule(scope,rules[0].index,'reviewer','0'.repeat(64),rules[0].ruleDigest),/rule_confirmation_mismatch/);
 assert.throws(()=>store.approveFixtureExecution(scope,review.authorizationDigest,'reviewer'),/exceptions_open/);
 const cli=fileURLToPath(new URL('../scripts/phase-eh-fixture.mjs',import.meta.url));
 const command=(name,r,hash=r.ruleDigest)=>spawnSync(process.execPath,[cli,name,config,'reviewer',review.authorizationDigest,String(r.index),hash],
  {encoding:'utf8',env:process.env});
 assert.notEqual(command('resolve-run',rules[0]).status,0);
 assert.notEqual(command('confirm-rule',rules[0],'0'.repeat(64)).status,0);
 const confirmed=command('confirm-rule',rules[0]);assert.equal(confirmed.status,0,confirmed.stderr);
 assert.equal(JSON.parse(confirmed.stdout).resolved,true);
 assert.throws(()=>store.approveFixtureExecution(scope,review.authorizationDigest,'reviewer'),/exceptions_open/);
 assert.equal(store.confirmFixtureRule(scope,rules[1].index,'reviewer',review.authorizationDigest,rules[1].ruleDigest),true);
 assert.equal(store.confirmFixtureRule(scope,rules[1].index,'reviewer',review.authorizationDigest,rules[1].ruleDigest),false);
 store.close();store=storeModule.openStore(database);
 assert.equal(store.pendingOnboardingExceptions(scope).length,0);
 const recorded=store.getFixtureRuleConfirmations(scope);
 assert.deepEqual(recorded.map(r=>[r.field,r.ruleDigest,r.actor]),rules.map(r=>[r.field,r.ruleDigest,'reviewer']));
 assert.ok(recorded.every(r=>r.authorizationDigest===review.authorizationDigest&&r.revision===1&&r.recordedAt));
 assert.throws(()=>store.getFixtureRuleConfirmations({...scope,tenantId:'other'}),/unknown_onboarding/);
 assert.equal(store.approveFixtureExecution(scope,review.authorizationDigest,'reviewer'),true);
 assert.throws(()=>store.confirmFixtureRule(scope,rules[0].index,'reviewer',review.authorizationDigest,rules[0].ruleDigest),/rule_confirmation_mismatch/);
 const hits=shop.hits.length;
 await assert.rejects(executeFixtureOrder({...args,store,cases:[{...args.cases[0],selector:'#stock'}]}),/approval_required/);
 assert.equal(shop.hits.length,hits);
});

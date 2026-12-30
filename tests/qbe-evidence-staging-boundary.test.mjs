import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {generateKeyPairSync} from 'node:crypto';
import {createShop} from '../fixtures/phase-eh-shops.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import {prepareFixtureOrder,executeFixtureOrder} from '../lib/phase-eh-service.mjs';
import {stageAttestedFixtureDelivery,reviewAttestedFixtureDelivery,publishAttestedFixtureDelivery} from '../lib/signed-fixture-staging.mjs';
import {verifySignedFixturePackage} from '../lib/signed-fixture-package.mjs';
import {confirmTestFixtureReview} from './helpers/fixture-review.mjs';
import {testDeliveryReviewer} from './helpers/delivery-review.mjs';
import storeModule from '../lib/qbe-store.cjs';
import delivery from '../lib/qbe-delivery.cjs';

test('mixed and old captures are rejected before staging',{timeout:600000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-attested-'));
 const oldPolicy=process.env.QBE_LOCAL_POLICY,scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const cases=[{id:'cart',path:'/cart',selector:'#total',business:{oracleRef:'cart-quote-v1',
  expected:{totalMinor:2400,stock:5},uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'}}];
 const keys=generateKeyPairSync('ed25519'),signer={signerId:'recorder_a',privateKey:keys.privateKey};
 const trust={tenantId:scope.tenantId,trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:3600000};
 let shop,store,reviewer;
 try{
  const policyFile=path.join(root,'policy.json');
  fs.writeFileSync(policyFile,JSON.stringify({scope,storePath:path.join(root,'state.sqlite'),
   request:{requests:20,bytes:5000000,costCents:0,freeVerified:true},
   limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
  process.env.QBE_LOCAL_POLICY=policyFile;
  store=storeModule.openStore(path.join(root,'state.sqlite'));
  reviewer=testDeliveryReviewer(path.join(root,'review-trust.json'),scope.tenantId);
  shop=await createShop(0,{fault:true});
  const permission={environment:'local-fixture',storeVersionDigest:'a'.repeat(64),resourceGrants:fixtureResourceGrants('cart'),
   status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
   allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
  const executablePath=process.env.QA_EH_CHROMIUM||undefined;
  const args={store,target:shop.url,scope,permission,cases,evidenceSigner:signer,
   executablePaths:executablePath?{chromium:executablePath}:{}};
  const review=await prepareFixtureOrder(args);
  confirmTestFixtureReview(store,scope,review);
  assert.equal(store.approveFixtureExecution(scope,review.authorizationDigest,'fixture_reviewer'),true);
  const {audit}=await executeFixtureOrder(args);
  assert.equal(audit.complete,true,JSON.stringify(audit.results.map(({status,reason,outcomeKind})=>({status,reason,outcomeKind}))));
  const directory=path.join(root,'pending');
  await assert.rejects(stageAttestedFixtureDelivery(audit,{cases:[{...cases[0],business:{...cases[0].business,
   oracleRef:'unknown'}}],directory,evidenceSigner:signer,evidenceTrust:trust}),/BUSINESS_ORACLE_UNKNOWN/);
  assert.equal(fs.existsSync(directory),false);
  assert.ok(audit.images.length>0);
  const originalImages=audit.images;
  for(const scopeChange of [{runId:'old_run'},{tenantId:'other_tenant'}]){
   audit.images=originalImages.map((image,index)=>index?image:{...image,
    record:{...image.record,scope:{...image.record.scope,...scopeChange}}});
   try{
    await assert.rejects(stageAttestedFixtureDelivery(audit,{cases,directory,evidenceSigner:signer,evidenceTrust:trust}));
    assert.equal(fs.existsSync(directory),false);
   }finally{audit.images=originalImages;}
  }
  const staged=await stageAttestedFixtureDelivery(audit,{cases,directory,evidenceSigner:signer,evidenceTrust:trust});
  const verify=()=>verifySignedFixturePackage(directory,{expectedScope:scope,expectedPackageDigest:staged.digest,
   evidenceTrust:trust,requirePackageAttestation:true});
  assert.equal(verify().status,'PASS');
  const receiptPath=path.join(directory,'receipt.json'),original=fs.readFileSync(receiptPath);
  const manifest=JSON.parse(original);
  assert.equal(manifest.signedEvidencePolicy,'ed25519-v2');
  assert.equal(manifest.oracleBindings[0].reference,'cart-quote-v1');
  const proof=reviewer.proof(scope,staged);
  const reviewOptions={store,scope,pending:directory,scopeDigest:staged.scopeDigest,evidenceTrust:trust,proof};
  const downgrade={...manifest,signedEvidencePolicy:'ed25519-v1'};
  delete downgrade.signedPackageReceipt;delete downgrade.oracleBindings;
  fs.writeFileSync(receiptPath,JSON.stringify(downgrade,null,2));
  assert.throws(()=>reviewAttestedFixtureDelivery(reviewOptions));
  assert.throws(()=>verifySignedFixturePackage(directory,{expectedScope:scope,
   expectedPackageDigest:delivery.inspectPackage(directory),evidenceTrust:trust,requirePackageAttestation:true}),/SCOPE_MISMATCH/);
  fs.writeFileSync(receiptPath,original);
  assert.equal(reviewAttestedFixtureDelivery(reviewOptions),true);
  const destination=path.join(root,'published');
  const published=publishAttestedFixtureDelivery({...reviewOptions,destination,expectedPackageDigest:staged.digest});
  assert.equal(published.digest,staged.digest);
  assert.equal(fs.existsSync(directory),false);
  assert.equal(verifySignedFixturePackage(destination,{expectedScope:scope,expectedPackageDigest:staged.digest,
   evidenceTrust:trust,requirePackageAttestation:true}).status,'PASS');
  assert.ok(shop.hits.every(h=>['GET','HEAD'].includes(h.method)));
 }finally{
  await shop?.close();store?.close();reviewer?.restore();
  if(oldPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=oldPolicy;
  fs.rmSync(root,{recursive:true,force:true});
 }
});

import domainFixture from './domain-control-fixture.cjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash,generateKeyPairSync,sign} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {chromium} from 'playwright';
import consent from '../../lib/qbe-intake-consent.cjs';
import billing from '../../lib/qbe-fixture-billing.cjs';
import intakeServer from '../../lib/qbe-intake-server.cjs';
import storeModule from '../../lib/qbe-store.cjs';
import {fixtureResourceGrants} from '../../fixtures/fixture-resource-grants.mjs';
import {createShop} from '../../fixtures/phase-eh-shops.mjs';
import {prepareFixtureOrder,executeFixtureOrder} from '../../lib/phase-eh-service.mjs';

const sha=b=>createHash('sha256').update(b).digest('hex');
export async function checkIntakeBoundFlow(executablePath){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-intake-bound-'));
 const scope={tenantId:'tenant_a',orderId:'bound_order',runId:'bound_run'},file=path.join(dir,'state.sqlite');
 const store=storeModule.openStore(file),shop=await createShop(0);
 const oldPolicy=process.env.QBE_LOCAL_POLICY,oldTrust=process.env.QBE_INTAKE_TRUST_PATH;
 const oldBillingTrust=process.env.QBE_FIXTURE_BILLING_TRUST_PATH;
 const rep=generateKeyPairSync('ed25519'),dns=generateKeyPairSync('ed25519'),operator=generateKeyPairSync('ed25519');
 const trust=path.join(dir,'trust.json'),policy=path.join(dir,'policy.json'),token='a'.repeat(64);
 const publicKey=k=>k.publicKey.export({type:'spki',format:'pem'});
 const signed=(payload,k)=>({payload,signature:sign(null,consent.signingBytes(payload),k.privateKey).toString('base64')});
 fs.writeFileSync(trust,JSON.stringify({signers:[
  {id:'rep',role:'authorized-representative',tenantId:scope.tenantId,domain:'https://shop.example',publicKey:publicKey(rep)},
  {id:'dns',role:'domain-verifier',tenantId:scope.tenantId,domain:'https://shop.example',publicKey:publicKey(dns)}
 ]}),{mode:0o600});
 const billingTrust=path.join(dir,'billing-trust.json');
 fs.writeFileSync(billingTrust,JSON.stringify({actors:[
  {id:'operator',role:'fixture-billing-operator',tenantId:scope.tenantId,publicKey:publicKey(operator)}
 ]}),{mode:0o600});
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:file,request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
 process.env.QBE_INTAKE_TRUST_PATH=trust;process.env.QBE_LOCAL_POLICY=policy;
 process.env.QBE_FIXTURE_BILLING_TRUST_PATH=billingTrust;
 const server=intakeServer.createIntakeServer({store,scope,token,expiresAt:Date.now()+60000});
 await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok);});
 const origin='http://127.0.0.1:'+server.address().port;
 const send=(route,method,body)=>fetch(origin+route,{method,headers:{Authorization:'Bearer '+token,Origin:origin,
  'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 try{
  const unboundConfig=path.join(dir,'unbound.json');
  fs.writeFileSync(unboundConfig,JSON.stringify({scope,target:shop.url,permission:{}}),{mode:0o600});
  for(const command of ['prepare','stage','retest','recover-retest']){
   const cli=spawnSync(process.execPath,['scripts/phase-eh-fixture.mjs',command,unboundConfig],{encoding:'utf8'});
   assert.notEqual(cli.status,0);assert.match(cli.stderr,/ACCEPTED_INTAKE_BINDING_REQUIRED/);
  }
  const details={domain:'https://shop.example/',urls:['https://shop.example/cart'],skus:['T42'],journeys:['cart'],
   language:'en',currency:'EUR',environment:'local-fixture',retests:0};
  assert.equal((await send('/api/intake','PUT',{details:{...details,skus:['a','b','c','d','e','f']},expectedRevision:0})).status,400);
  const browser=await chromium.launch(executablePath?{executablePath}:{});
  let saved,representative,now;
  try{
   const context=await browser.newContext({serviceWorkers:'block'});
   await context.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
   const page=await context.newPage();await page.goto(origin+'/#token='+token);
   await page.locator('#save:enabled').waitFor();
   await page.locator('#domain').fill(details.domain);await page.locator('#urls').fill(details.urls.join('\n'));
   await page.locator('#skus').fill(details.skus.join('\n'));await page.locator('#journeys').fill(details.journeys.join('\n'));
   await page.locator('#language').selectOption(details.language);
   await page.locator('#environment').selectOption(details.environment);
   const [response]=await Promise.all([page.waitForResponse(r=>r.url()===origin+'/api/intake'&&r.request().method()==='PUT'),
    page.locator('#save').click()]);
   assert.equal(response.status(),200);saved=await response.json();
   // A new session link restores the saved draft without putting the token in browser history.
   await page.goto('about:blank');await page.goto(origin+'/#token='+token);await page.locator('#save:enabled').waitFor();
   assert.equal(await page.locator('#domain').inputValue(),saved.draft.domain);
   assert.equal(await page.locator('#skus').inputValue(),'T42');
   const resumed=await (await send('/api/intake','GET')).json();assert.equal(resumed.draft.digest,saved.draft.digest);
   now=Date.now();
   const base={scope,digest:saved.draft.digest,domain:saved.draft.domain,revision:saved.draft.revision,
    issuedAt:now-1000,expiresAt:now+60000},source=domainFixture.fixtureDomainSource(base,'dns',dns.privateKey);
   const domainProof=signed({...base,actorId:'dns',decision:'verified',sourceSha256:sha(source)},dns);
   representative=signed({...base,actorId:'rep',decision:'accept',sourceSha256:sha(consent.signingBytes(domainProof.payload))},rep);
   await page.locator('#proof').setInputFiles({name:'signed.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({domainProof,representative,domainSource:source.toString('base64')}))});
   const [accepted]=await Promise.all([page.waitForResponse(r=>r.url()===origin+'/api/intake/accept'),page.locator('#accept').click()]);
   assert.equal(accepted.status(),200);
   await page.waitForFunction(()=>document.querySelector('#status')?.textContent.includes('Αποδεκτό'));
  }finally{await browser.close();}
  const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',
   expiresAt:new Date(now+60000).toISOString(),allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10,
   intakeBinding:{digest:saved.draft.digest,cases:[{id:'cart',sku:'T42',journey:'cart'}]}};
  const args={store,target:shop.url,scope,permission,cases:[{id:'cart',path:'/cart',selector:'#total'}],
   executablePaths:executablePath?{chromium:executablePath}:{}};
  await assert.rejects(prepareFixtureOrder({...args,cases:[{...args.cases[0],path:'/product'}]}),/INTAKE_SCOPE_MISMATCH/);
  await assert.rejects(prepareFixtureOrder({...args,permission:{...permission,intakeBinding:{
   ...permission.intakeBinding,cases:[{id:'cart',sku:'OTHER',journey:'cart'}]}}}),/INTAKE_SCOPE_MISMATCH/);
  const review=await prepareFixtureOrder(args);
  assert.deepEqual(review.quote,saved.draft.quote);
  assert.deepEqual(review.quote.scope,{domains:1,languages:1,currencies:1,environments:1,
   urls:1,skus:1,journeys:1,retests:0});
  store.approveFixtureExecution(scope,review.authorizationDigest,'fixture_reviewer');
  const beforePayment=shop.hits.length;
  await assert.rejects(executeFixtureOrder(args),/FIXTURE_BILLING_REQUIRED/);
  assert.equal(shop.hits.length,beforePayment);
  const account=store.openFixtureBilling(scope,saved.draft.digest);
  const payment={mode:'fixture',scope,intakeDigest:account.intakeDigest,quoteDigest:account.quoteDigest,
   eventId:'payment',action:'confirm',amountCents:account.amountCents,currency:account.currency,
   source:'manual',actorId:'operator',issuedAt:Date.now()-1000,expiresAt:Date.now()+60000};
  assert.equal(store.applyFixtureBillingEvent(scope,{payload:payment,
   signature:sign(null,billing.fixtureBillingSigningBytes(payment),operator.privateKey).toString('base64')}).state,'paid');
  let stoppedAt=null;
  const revoke=signed({...representative.payload,decision:'revoke'},rep);
  await assert.rejects(executeFixtureOrder({...args,onProgress(){
   if(stoppedAt===null){store.revokeIntake(scope,revoke);stoppedAt=shop.hits.length;}
  }}),/QBE_EXECUTION_STOPPED/);
  assert.notEqual(stoppedAt,null);assert.equal(store.getIntakeStatus(scope).status,'revoked');
  await assert.rejects(executeFixtureOrder(args),/CONSENT_REQUIRED/);
  assert.equal(shop.hits.length,stoppedAt);
 }finally{
  await new Promise(ok=>server.close(ok));await shop.close();store.close();
  if(oldPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=oldPolicy;
  if(oldTrust===undefined)delete process.env.QBE_INTAKE_TRUST_PATH;else process.env.QBE_INTAKE_TRUST_PATH=oldTrust;
  if(oldBillingTrust===undefined)delete process.env.QBE_FIXTURE_BILLING_TRUST_PATH;else process.env.QBE_FIXTURE_BILLING_TRUST_PATH=oldBillingTrust;
  fs.rmSync(dir,{recursive:true,force:true});
 }
}

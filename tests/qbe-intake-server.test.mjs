import domainFixture from './helpers/domain-control-fixture.cjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium} from 'playwright';
import {generateKeyPairSync,sign,createHash} from 'node:crypto';
import consent from '../lib/qbe-intake-consent.cjs';
import serverModule from '../lib/qbe-intake-server.cjs';
import storeModule from '../lib/qbe-store.cjs';
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'intake'};
const token='a'.repeat(64);
const details={domain:'https://shop.example/',urls:['https://shop.example/product'],skus:['T42'],
 journeys:['checkout'],language:'el',currency:'EUR',environment:'staging',retests:1};
async function setup(t,expiresAt=Date.now()+60000){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-intake-http-'));
 const store=storeModule.openStore(path.join(dir,'state.sqlite'));
 const server=serverModule.createIntakeServer({store,scope,token,expiresAt});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 t.after(async()=>{await new Promise(resolve=>server.close(resolve));store.close();fs.rmSync(dir,{recursive:true,force:true});});
 return {origin,store};
}
test('intake HTTP rejects unauthorized origins, missing sessions and stale revisions',async t=>{
 const {origin,store}=await setup(t);
 assert.equal((await fetch(origin+'/api/intake')).status,401);
 const headers={Authorization:'Bearer '+token,Origin:origin,'Content-Type':'application/json'};
 const put=(body,h=headers)=>fetch(origin+'/api/intake',{method:'PUT',headers:h,body:JSON.stringify(body)});
 assert.equal((await put({details,expectedRevision:0},{...headers,Origin:'https://evil.example'})).status,403);
 assert.equal((await put({details,expectedRevision:0},{Authorization:headers.Authorization,'Content-Type':'application/json'})).status,403);
 assert.equal((await put({details:{...details,urls:Array.from({length:31},(_,i)=>'https://shop.example/p'+i)},expectedRevision:0})).status,400);
 assert.equal((await put({details,expectedRevision:0})).status,200);
 assert.equal((await put({details,expectedRevision:0})).status,409);
 const status=await (await fetch(origin+'/api/intake',{headers})).json();
 assert.equal(status.status,'draft');assert.equal(status.draft.revision,1);
 assert.equal(store.getIntakeDraft({...scope,tenantId:'tenant_b'}),null);
 assert.equal((await put({details,expectedRevision:1},{...headers,Authorization:'Bearer '+('b'.repeat(64))})).status,401);
});
test('intake browser saves and resumes a localized draft without starting an audit',async t=>{
 const {origin,store}=await setup(t);
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 t.after(()=>browser.close());
 const page=await browser.newPage();
 await page.goto(origin+'/#token='+token);
 await page.locator('#save').waitFor();
 await page.waitForFunction(()=>!document.querySelector('#save').disabled);
 await page.selectOption('#displayLanguage','en');
 assert.equal(await page.locator('h2').first().textContent(),'Order scope');
 for(const k of ['domain','urls','skus','journeys'])await page.locator('#'+k).fill(Array.isArray(details[k])?details[k].join('\n'):details[k]);
 await page.selectOption('#retests','1');
 await page.check('#mobileOffer');
 await page.click('#offer');
 await page.waitForFunction(()=>document.querySelector('#offerPreview').textContent.includes('DRAFT_NOT_ISSUED'));
 assert.match(await page.locator('#offerPreview').textContent(),/390x844/);
 assert.equal(store.getIntakeStatus(scope).status,'empty');
 await page.click('#save');
 await page.waitForFunction(()=>document.querySelector('#message').textContent.includes('Draft saved'));
 assert.match(await page.locator('#quote').textContent(),/9900/);
 assert.equal(store.getIntakeStatus(scope).status,'draft');
 await page.goto(origin+'/#token='+token);
 await page.waitForFunction(()=>document.querySelector('#domain').value==='https://shop.example/');
 assert.equal(await page.locator('#urls').inputValue(),details.urls[0]);
 await page.locator('#skus').fill('T43');
 assert.equal(await page.locator('#accept').isDisabled(),true);
});

test('intake HTTP accepts only scoped signed evidence and records revocation',async t=>{
 const {origin,store}=await setup(t);
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-intake-trust-')),old=process.env.QBE_INTAKE_TRUST_PATH;
 const rep=generateKeyPairSync('ed25519'),dns=generateKeyPairSync('ed25519');
 const publicPem=k=>k.publicKey.export({type:'spki',format:'pem'});
 const file=path.join(dir,'trust.json');
 fs.writeFileSync(file,JSON.stringify({signers:[
  {id:'rep',role:'authorized-representative',tenantId:scope.tenantId,domain:'https://shop.example',publicKey:publicPem(rep)},
  {id:'dns',role:'domain-verifier',tenantId:scope.tenantId,domain:'https://shop.example',publicKey:publicPem(dns)}
 ]}),{mode:0o600});process.env.QBE_INTAKE_TRUST_PATH=file;
 t.after(()=>{fs.rmSync(dir,{recursive:true,force:true});if(old===undefined)delete process.env.QBE_INTAKE_TRUST_PATH;else process.env.QBE_INTAKE_TRUST_PATH=old;});
 const headers={Authorization:'Bearer '+token,Origin:origin,'Content-Type':'application/json'};
 const send=(route,method,body)=>fetch(origin+route,{method,headers,body:JSON.stringify(body)});
 const saved=await (await send('/api/intake','PUT',{details,expectedRevision:0})).json();
 const sha=b=>createHash('sha256').update(b).digest('hex');
 const signed=(payload,key)=>({payload,signature:sign(null,consent.signingBytes(payload),key.privateKey).toString('base64')});
 const now=Date.now(),base={scope,digest:saved.draft.digest,domain:saved.draft.domain,revision:1,issuedAt:now-1,expiresAt:now+60000};
 const source=domainFixture.fixtureDomainSource(base,'dns',dns.privateKey),domainProof=signed({...base,actorId:'dns',decision:'verified',sourceSha256:sha(source)},dns);
 const representative=signed({...base,actorId:'rep',decision:'accept',sourceSha256:sha(consent.signingBytes(domainProof.payload))},rep);
 const body={domainProof,representative,domainSource:source.toString('base64')};
 assert.equal((await send('/api/intake/accept','POST',{...body,domainSource:Buffer.from('bad').toString('base64')})).status,400);
 assert.equal((await send('/api/intake/accept','POST',body)).status,200);
 assert.equal(store.planAcceptedIntake(scope,saved.draft.digest).quote.scope.urls,1);
 const revoke=signed({...representative.payload,decision:'revoke'},rep);
 assert.equal((await send('/api/intake/revoke','POST',{proof:revoke})).status,200);
 assert.equal(store.getIntakeStatus(scope).status,'revoked');
 assert.throws(()=>store.planAcceptedIntake(scope,saved.draft.digest),/CONSENT_REQUIRED/);
});

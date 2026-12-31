import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createRequire} from 'node:module';
import {generateKeyPairSync} from 'node:crypto';
import {openOnboarding} from '../../lib/customer-onboarding.mjs';
import {createOnboardingServer} from '../../lib/onboarding-http.mjs';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');

test('client portal wizard renders and submits on desktop and mobile',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-ui-')),store=openOnboarding(path.join(root,'private'));
 const {privateKey}=generateKeyPairSync('ed25519'),signer={id:'qa-domain-service',privateKey};
 const config={origin:'http://127.0.0.1:8080',operatorToken:'b'.repeat(64),mailReady:true};
 const server=createOnboardingServer({config,store,signer});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));config.origin='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
  browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE_PATH?
   {executablePath:process.env.CHROMIUM_EXECUTABLE_PATH}:{}),args:['--no-sandbox']});
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(config.origin);
  await page.getByRole('button',{name:'EN',exact:true}).click();
  await page.getByLabel('Business email').fill('alex@example.org');
  await page.getByRole('button',{name:'Send secure link'}).click();
  await page.getByText('If the address is valid', {exact:false}).waitFor();
  const mail=store.claimMail(),token=mail.body.match(/#verify=([A-Za-z0-9_-]{43})/)[1];
  store.finishMail(mail.id,true,mail.attempts);
  await page.goto(config.origin+'/#verify='+token);
  await page.getByRole('button',{name:'New application'}).click();
  await page.getByLabel('Organization name').fill('Example Shop');
  await page.getByLabel('Contact name').fill('Alex Example');
  await page.getByLabel('Contact role').fill('QA lead');
  await page.getByLabel('Time zone (IANA)').fill('Europe/Rome');
  await page.getByRole('button',{name:'Continue'}).click();
  await page.getByLabel('Private staging HTTPS origin').fill('https://staging.example.org');
  await page.getByLabel('URL path').fill('/products/shirt');
  await page.getByLabel('Product SKU').fill('SHIRT-1');
  await page.getByLabel('Variant',{exact:true}).fill('M');
  await page.getByLabel('Subtotal in EUR').fill('24.00');
  await page.getByRole('button',{name:'Continue'}).click();
  await page.getByLabel('Tax mode').selectOption('exclusive');
  await page.getByLabel('Tax rate (%)').fill('24');
  await page.getByLabel('Tax on shipping').selectOption('false');
  await page.getByLabel('Shipping enabled').selectOption('true');
  await page.getByLabel('Shipping cost (EUR)').fill('4');
  await page.getByLabel('Free shipping threshold available').selectOption('true');
  await page.getByLabel('Free shipping threshold (EUR)').fill('50');
  await page.getByLabel('Shipping threshold basis').selectOption('after-discount');
  await page.getByLabel('Coupons enabled').selectOption('false');
  await page.getByLabel('Rounding').selectOption('half-up');
  await page.getByRole('button',{name:'Continue'}).click();
  await page.getByRole('button',{name:'Continue'}).click();
  await page.getByLabel('I am authorized', {exact:false}).check();
  await page.getByLabel('The environment is private staging', {exact:false}).check();
  await page.getByLabel('I approve the scope', {exact:false}).check();
  await page.getByRole('button',{name:'Submit and approve'}).click();
  await page.getByText('Awaiting DNS',{exact:true}).waitFor();
  await page.setViewportSize({width:390,height:844});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
  assert.deepEqual(errors,[]);
  if(process.env.ONBOARDING_SCREENSHOT)await page.screenshot({path:process.env.ONBOARDING_SCREENSHOT,fullPage:true});
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));store.close();fs.rmSync(root,{recursive:true,force:true});}
});


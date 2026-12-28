#!/usr/bin/env node
// A read-only loopback fixture diagnostic. It does not certify the product.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium,firefox,webkit} from 'playwright';
import {createShop} from '../../fixtures/phase-eh-shops.mjs';
import {withReservedRunner} from '../../lib/qbe-reserved-runner.mjs';

const engines={chromium,firefox,webkit};
const engine=process.argv[2];
if(process.argv.length!==3||!Object.hasOwn(engines,engine)){
 console.error('Usage: node scripts/qa-fixture-navigation-diagnose.mjs chromium|firefox|webkit');
 process.exitCode=2;
}else{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-navigation-diagnostic-'));
 const oldPolicy=process.env.QBE_LOCAL_POLICY;
 const scope={tenantId:'tenant_a',orderId:'diagnostic_order',runId:'diagnostic_run'};
 const started=Date.now();
 let shop,browser;
 const stage=(name,detail={})=>console.log(JSON.stringify({engine,stage:name,elapsedMs:Date.now()-started,...detail}));
 try{
  const policy=path.join(dir,'policy.json');
  fs.writeFileSync(policy,JSON.stringify({scope,storePath:path.join(dir,'state.sqlite'),
   request:{requests:100,bytes:5000000,costCents:0,freeVerified:true},
   limits:{requests:1000,bytes:50000000,active:1}}),{mode:0o600});
  process.env.QBE_LOCAL_POLICY=policy;
  shop=await createShop(0);
  stage('launch');
  browser=await engines[engine].launch();
  await withReservedRunner(shop.url,async runner=>{
   const context=await browser.newContext({serviceWorkers:'block',viewport:{width:360,height:800}});
   try{
    // Admit the same bounded GET resources used in the fixture, with no writes.
    await runner.guard(context,{authorizeRequest:req=>req.method()==='GET'&&
     ['/product','/cart','/api/quote','/favicon.ico'].includes(new URL(req.url()).pathname)});
    const page=await context.newPage();
    page.on('requestfailed',request=>stage('request-failed',{failure:request.failure()?.errorText||'unknown'}));
    stage('goto-product');
    const response=await page.goto(new URL('/product',shop.url).href,{waitUntil:'domcontentloaded',timeout:10000});
    assert.equal(response?.status(),200);
    stage('fetch-api');
    assert.equal(await page.evaluate(async()=>{const r=await fetch('/api/quote');return r.status;}),200);
    stage('click-cart');
    await Promise.all([page.waitForURL(new URL('/cart',shop.url).href,{waitUntil:'domcontentloaded',timeout:10000}),
     page.locator('a[data-cart]').click({timeout:10000})]);
    assert.ok(shop.hits.some(h=>h.path==='/cart'));
    stage('navigation-complete',{requests:shop.hits.length});
   }finally{await context.close();}
  });
  await browser.close();browser=undefined;
  stage('complete');
 }catch(error){
  console.error(JSON.stringify({engine,stage:'error',elapsedMs:Date.now()-started,message:String(error?.message||error).slice(0,3000)}));
  process.exitCode=1;
 }finally{
  if(browser)await browser.close().catch(()=>{process.exitCode=1;});
  if(shop)await shop.close();
  if(oldPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=oldPolicy;
  fs.rmSync(dir,{recursive:true,force:true});
 }
}

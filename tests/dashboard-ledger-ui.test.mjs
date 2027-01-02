import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium,firefox,webkit} from 'playwright';

// All requests stay on the owned loopback dashboard. An optional alternate
// Chromium is useful for diagnostics and does not establish pinned runtime proof.
test('dashboard distinguishes unavailable ledgers from verified empty results',
 {timeout:180000},async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-ledger-ui-'));
 fs.chmodSync(root,0o700);
 const old=process.env.QA_ENG_DIR;process.env.QA_ENG_DIR=root;
 let server;
 try{
  ({server}=await import('../dashboard/server.mjs'));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
   const browser=await engine.launch(name==='chromium'&&process.env.QA_EH_CHROMIUM
    ?{executablePath:process.env.QA_EH_CHROMIUM}:{});
   try{
    const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
    await context.route('**/*',route=>{
     const url=new URL(route.request().url());
     return url.origin===origin?route.continue():route.abort();
    });
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(origin);
    await page.getByText('No clients yet.',{exact:true}).waitFor();
    await page.locator('#newSlug').fill('draft-'+name);
    await page.locator('#newName').fill('Synthetic '+name);
    await page.locator('#newUrl').fill('http://127.0.0.1:12345/');
    await page.getByRole('button',{name:'Create Client'}).click();
    await page.getByRole('heading',{name:'Synthetic '+name}).waitFor();
    assert.equal(await page.locator('#kpiBlockers').innerText(),'—');
    await page.getByRole('button',{name:/Bug Ledger/}).click();
    await page.getByText('No verified audit data is available.',{exact:true}).waitFor();
    assert.equal(await page.getByText(/No open bugs/).count(),0);
    const ledger='**/api/clients/draft-'+name+'/bugs';
    await page.route(ledger,route=>route.fulfill({status:200,json:{bugs:[]}}));
    await page.getByRole('button',{name:/Bug Ledger/}).click();
    await page.getByText('No open bugs in the latest audit.',{exact:true}).waitFor();
    await page.unroute(ledger);
    await page.route(ledger,route=>route.fulfill({status:200,json:{bugs:[
     {id:'F-1',severity:'BLOCKER',status:'FAIL',observation:'Synthetic issue'}]}}));
    await page.getByRole('button',{name:/Bug Ledger/}).click();
    await page.getByText('Synthetic issue',{exact:true}).waitFor();
    await page.unroute(ledger);
    await page.route(ledger,route=>route.fulfill({status:503,json:{error:'unavailable'}}));
    await page.getByRole('button',{name:/Bug Ledger/}).click();
    await page.getByText('Bug ledger unavailable. Refresh to retry.',{exact:true}).waitFor();
    assert.equal(await page.getByText('Synthetic issue',{exact:true}).count(),0);
    await page.route('**/api/clients',route=>route.fulfill({status:503,json:{error:'unavailable'}}));
    await page.getByRole('button',{name:'Refresh',exact:true}).click();
    await page.getByText('Client storage unavailable. Refresh to retry.',{exact:true}).waitFor();
    assert.equal(await page.locator('#kpiClients').innerText(),'—');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    assert.deepEqual(errors,[]);
    await context.close();
    fs.rmSync(path.join(root,'draft-'+name),{recursive:true,force:true});
   }finally{await browser.close();}
  }
 }finally{
  if(server?.listening){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
  if(old===undefined)delete process.env.QA_ENG_DIR;else process.env.QA_ENG_DIR=old;
  fs.rmSync(root,{recursive:true,force:true});
 }
});

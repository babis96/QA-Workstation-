import {test,expect,chromium} from '@playwright/test';
import {createServer} from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
test('Chromium onboarding draft persists and rejects foreign import',async()=>{
 test.setTimeout(60000);
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-onboarding-'));
 const env={QA_ENG_DIR:path.join(root,'eng'),QA_ONBOARDING_ROOT:path.join(root,'private'),QA_ONBOARDING_DISCOVERY:'1',QBE_LOCAL_POLICY:path.join(root,'policy.json')};
 const old=Object.fromEntries(Object.keys(env).map(k=>[k,process.env[k]]));let server,browser,fixture;
 try{
 Object.assign(process.env,env);
 fixture=createServer((q,s)=>{s.setHeader('content-type','text/html');s.end('<meta name="generator" content="WooCommerce"><input type="search">');});
 await new Promise(r=>fixture.listen(0,'127.0.0.1',r));
 fs.writeFileSync(env.QBE_LOCAL_POLICY,JSON.stringify({storePath:path.join(root,'store.sqlite'),scope:{tenantId:'alpha',orderId:'order-a',runId:'discovery'},request:{requests:10,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:10,bytes:1000000,active:1}}));
 for(const id of ['alpha','beta']){fs.mkdirSync(path.join(env.QA_ENG_DIR,id),{recursive:true});fs.writeFileSync(path.join(env.QA_ENG_DIR,id,'client-config.json'),'{}');}
 ({server}=await import('../dashboard/server.mjs?tb022'));
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 browser=await chromium.launch();const page=await browser.newPage();
 await page.goto('http://127.0.0.1:'+server.address().port);
 async function scope(client){await page.locator('#onb-client').fill(client);await page.locator('#onb-order').fill('order-a');}
 await scope('alpha');await page.locator('#onb-url').fill('https://example.invalid/');
 await page.locator('#onb-save').click();await expect(page.locator('#onb-status')).toHaveText('Draft saved — execution blocked');
 const saved=JSON.parse(await page.locator('#onb-output').textContent());expect(saved.executionAuthorized).toBe(false);
 await page.reload();await scope('alpha');await page.locator('#onb-load').click();await expect(page.locator('#onb-output')).toContainText(saved.id);
 await page.locator('#onb-url').fill('http://127.0.0.1:'+fixture.address().port+'/');
 await page.locator('#onb-discover').click();await expect(page.locator('#onb-status')).toHaveText('Draft saved — execution blocked',{timeout:20000});
 const discovered=JSON.parse(await page.locator('#onb-output').textContent());expect(discovered.platform).toBe('WooCommerce');expect(discovered.plan.map(p=>p.id)).toEqual(['search']);
 await page.reload();await scope('alpha');await page.locator('#onb-load').click();await expect(page.locator('#onb-output')).toContainText(discovered.id);expect(JSON.parse(await page.locator('#onb-output').textContent()).drafts.find(d=>d.id===discovered.id).plan).toEqual(discovered.plan);
 await page.locator('#onb-review-id').fill(discovered.id);await page.locator('#onb-review-note').fill('Fixture plan reviewed');
 await page.locator('#onb-review').click();await expect(page.locator('#onb-status')).toHaveText('Review saved — execution blocked');
 const review=JSON.parse(await page.locator('#onb-output').textContent());expect(review.executionAuthorized).toBe(false);expect(review.draftId).toBe(discovered.id);
 await page.reload();await scope('alpha');await page.locator('#onb-load').click();await expect(page.locator('#onb-output')).toContainText(review.id);
 await page.locator('#onb-review-id').fill(discovered.id);
 await page.locator('#onb-exceptions').click();await expect(page.locator('#onb-status')).toContainText('blocking exceptions');
 const desk=JSON.parse(await page.locator('#onb-output').textContent());expect(desk.items.some(x=>x.kind==='missing-oracle')).toBe(true);
 await page.locator('#onb-operator').fill('fixture-operator');await page.locator('#onb-review-note').fill('Missing oracle requires client input');
 await page.locator('#onb-exception-save').click();await expect(page.locator('#onb-status')).toHaveText('Decision saved — execution blocked');
 const decision=JSON.parse(await page.locator('#onb-output').textContent()).decisions[0];expect(decision.blocking).toBe(true);expect(decision.executionAuthorized).toBe(false);
 await page.reload();await scope('alpha');await page.locator('#onb-review-id').fill(discovered.id);await page.locator('#onb-exceptions').click();await expect(page.locator('#onb-output')).toContainText(decision.id);
 await scope('beta');await page.locator('#onb-exceptions').click();await expect(page.locator('#onb-status')).toHaveText('Exception desk unavailable');
 await scope('beta');await page.locator('#onb-load').click();await expect(page.locator('#onb-status')).toHaveText('Drafts loaded');expect(JSON.parse(await page.locator('#onb-output').textContent()).drafts).toEqual([]);
 await page.locator('#onb-review-id').fill(discovered.id);await page.locator('#onb-review-note').fill('Foreign attempt');await page.locator('#onb-review').click();await expect(page.locator('#onb-status')).toContainText('400');
 await page.locator('#onb-file').setInputFiles({name:'foreign.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({tenantId:'alpha',orderId:'order-a',url:'https://example.invalid/'}))});
 await page.locator('#onb-save').click();await expect(page.locator('#onb-status')).toContainText('400');
 }finally{await browser?.close();if(fixture?.listening)await new Promise(r=>{fixture.close(r);fixture.closeAllConnections();});if(server?.listening){server.closeAllConnections();await new Promise(r=>server.close(r));}for(const [k,v] of Object.entries(old)){if(v===undefined)delete process.env[k];else process.env[k]=v;}fs.rmSync(root,{recursive:true,force:true});}
});

import {test,expect,chromium} from '@playwright/test';
import {saveRevision} from '../lib/competitive-retest.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
test('dashboard compares private revisions and filters states',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-retest-ui-'));
 const env={QA_ENG_DIR:path.join(root,'eng'),QA_RETEST_ROOT:path.join(root,'history')},old=Object.fromEntries(Object.keys(env).map(k=>[k,process.env[k]]));
 let server,browser;
 try{
 Object.assign(process.env,env);
 fs.mkdirSync(path.join(env.QA_ENG_DIR,'alpha'),{recursive:true});fs.writeFileSync(path.join(env.QA_ENG_DIR,'alpha','client-config.json'),'{}');
 const scope={tenantId:'alpha',orderId:'order-a'},row=(caseId,status)=>({caseId,status,browser:'chromium'});
 saveRevision(env.QA_RETEST_ROOT,scope,'old',[row('a','failed'),row('b','failed')]);saveRevision(env.QA_RETEST_ROOT,scope,'new',[row('a','passed'),row('b','failed')]);
 ({server}=await import('../dashboard/server.mjs?tb018-ui'));await new Promise(r=>server.listen(0,'127.0.0.1',r));
 browser=await chromium.launch();const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port);
 for(const [k,v] of Object.entries({client:'alpha',order:'order-a',baseline:'old',current:'new'}))await page.locator('#retest-'+k).fill(v);
 await page.locator('#retest-compare').click();await expect(page.locator('#retest-rows tr')).toHaveCount(2);
 await page.locator('#retest-filter').selectOption('fixed');await expect(page.locator('#retest-rows tr')).toHaveCount(1);await expect(page.locator('#retest-rows')).toContainText('fixed');
 await page.locator('#retest-order').fill('foreign');await expect(page.locator('#retest-rows tr')).toHaveCount(0);await page.locator('#retest-compare').click();await expect(page.locator('#retest-status')).toHaveText('Comparison unavailable');
 }finally{await browser?.close();if(server?.listening){server.closeAllConnections();await new Promise(r=>server.close(r));}for(const [k,v] of Object.entries(old)){if(v===undefined)delete process.env[k];else process.env[k]=v;}fs.rmSync(root,{recursive:true,force:true});}
});

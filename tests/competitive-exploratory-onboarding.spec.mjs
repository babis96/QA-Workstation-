import {test,expect,chromium} from '@playwright/test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
test('Chromium onboarding draft persists and rejects foreign import',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-onboarding-'));
 const env={QA_ENG_DIR:path.join(root,'eng'),QA_ONBOARDING_ROOT:path.join(root,'private')};
 const old=Object.fromEntries(Object.keys(env).map(k=>[k,process.env[k]]));let server,browser;
 try{
 Object.assign(process.env,env);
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
 await scope('beta');await page.locator('#onb-load').click();await expect(page.locator('#onb-status')).toHaveText('Drafts loaded');expect(JSON.parse(await page.locator('#onb-output').textContent()).drafts).toEqual([]);
 await page.locator('#onb-file').setInputFiles({name:'foreign.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({tenantId:'alpha',orderId:'order-a',url:'https://example.invalid/'}))});
 await page.locator('#onb-save').click();await expect(page.locator('#onb-status')).toContainText('400');
 }finally{await browser?.close();if(server?.listening){server.closeAllConnections();await new Promise(r=>server.close(r));}for(const [k,v] of Object.entries(old)){if(v===undefined)delete process.env[k];else process.env[k]=v;}fs.rmSync(root,{recursive:true,force:true});}
});

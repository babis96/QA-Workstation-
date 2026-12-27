import {test,expect,chromium} from '@playwright/test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {once} from 'node:events';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
test('Chromium guided record, PNG upload, scoped private PDF',async()=>{
 test.setTimeout(90000);
 const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-expl-browser-'));
 const env={QA_ENG_DIR:path.join(root,'engagements'),QA_EXPLORATORY_PRIVATE_ROOT:path.join(root,'private')};
 const old=Object.fromEntries(Object.keys(env).map(k=>[k,process.env[k]]));
 let server,browser;
 try{
 console.log('TB016 setup');Object.assign(process.env,env);
 fs.mkdirSync(path.join(env.QA_ENG_DIR,'alpha'),{recursive:true});
 fs.writeFileSync(path.join(env.QA_ENG_DIR,'alpha','client-config.json'),'{}');
 const results=JSON.stringify({stats:{startTime:'2026-01-01T00:00:00Z',expected:1},suites:[{title:'alpha',specs:[{title:'fixture',tests:[{projectName:'desktop',status:'expected',results:[{status:'passed'}]}]}]}]});
 const runKey=createHash('sha256').update(results).digest('hex');
 ({server}=await import('../dashboard/server.mjs?tb016-browser'));console.log('TB016 imported server');await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});console.log('TB016 listening');
 browser=await chromium.launch({timeout:15000});console.log('TB016 launched');const page=await browser.newPage();
 page.on('console',m=>{if(m.type()==='error')console.log('BROWSER:',m.text());});
 page.on('pageerror',e=>console.log('PAGE ERROR:',e.message));
 page.on('requestfailed',r=>console.log('REQUEST FAILED:',r.url(),r.failure()?.errorText));
 page.setDefaultTimeout(10000);page.setDefaultNavigationTimeout(15000);console.log('TB016 navigating');await page.goto('http://127.0.0.1:'+server.address().port);
 await page.locator('#expl-client').fill('alpha');await page.locator('#expl-order').fill('order-a');await page.locator('#expl-run').fill(runKey);
 await page.locator('#expl-form [name=steps]').fill('Open fixture');
 await page.locator('#expl-form [name=expected]').fill('Visible navigation');
 await page.locator('#expl-form [name=actual]').fill('Visible navigation');
 console.log('TB016 submitting',await page.locator('#expl-run').inputValue());const saved=page.waitForResponse(r=>r.url().includes('/exploratory?')&&r.request().method()==='POST',{timeout:10000});
 await page.getByRole('button',{name:'Save exploratory record'}).click();
 const response=await saved;console.log('TB016 POST',response.status());expect(response.status()).toBe(201);
 await expect(page.locator('#expl-form [role=status]')).toHaveText('Record saved');console.log('TB016 saved');
 const rows=JSON.parse(await page.locator('#expl-records').textContent());
 expect(rows).toHaveLength(1);
 await page.locator('#expl-record-id').fill(rows[0].id);
 console.log('TB016 screenshot');const png=await page.screenshot({timeout:10000});
 await page.locator('#expl-png').setInputFiles({name:'fixture.png',mimeType:'image/png',buffer:png});
 await page.locator('#expl-upload').click();console.log('TB016 uploaded click');
 const hash=createHash('sha256').update(png).digest('hex');
 await expect(page.locator('#expl-evidence-status')).toContainText(hash);
 await page.reload();await page.locator('#expl-client').fill('alpha');await page.locator('#expl-order').fill('order-a');await page.locator('#expl-run').fill(runKey);
 await page.locator('#expl-load').click();await expect(page.locator('#expl-records')).toContainText(rows[0].id);
 fs.writeFileSync(path.join(root,'results.json'),results);
 fs.copyFileSync(path.join(repo,'dashboard.template.html'),path.join(root,'dashboard.template.html'));
 const reportRoot=path.join(root,'reports');console.log('TB016 generating report');
 execFileSync(process.execPath,[path.join(repo,'dashboard.mjs')],{cwd:root,timeout:15000,env:{...process.env,...env,QA_REPORT_SITE:'alpha',QA_EXPLORATORY_REPORT_ROOT:reportRoot,QA_EXPLORATORY_TENANT:'alpha',QA_EXPLORATORY_ORDER:'order-a',QA_EXPLORATORY_RUN:runKey}});
 expect(fs.existsSync(path.join(root,'docs','index.html'))).toBe(false);
 const report=fs.readFileSync(path.join(reportRoot,fs.readdirSync(reportRoot)[0]),'utf8');
 console.log('TB016 rendering report');await page.setContent(report,{timeout:15000});await expect(page.locator('#app')).toContainText(hash);await expect(page.locator('#app')).toContainText('Open fixture');
 console.log('TB016 PDF');const pdf=await page.pdf({format:'A4'});expect(pdf.subarray(0,5).toString()).toBe('%PDF-');expect(pdf.length).toBeGreaterThan(1000);
 }finally{
 console.log('TB016 cleanup');await browser?.close();
 if(server?.listening){server.closeAllConnections();await new Promise(r=>server.close(r));}
 for(const [k,v] of Object.entries(old)){if(v===undefined)delete process.env[k];else process.env[k]=v;}
 fs.rmSync(root,{recursive:true,force:true});
 }
});

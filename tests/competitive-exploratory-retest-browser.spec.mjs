import {test,expect,chromium} from '@playwright/test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
test('private baseline and retest report render in Chromium PDF',async()=>{
 const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-retest-browser-'));
 let browser;
 try{
 const reportRoot=path.join(root,'reports');
 fs.copyFileSync(path.join(repo,'dashboard.template.html'),path.join(root,'dashboard.template.html'));
 function run(status,baseline){
 const scope={client:'alpha',environment:'fixture',origin:'http://127.0.0.1',id:'checkout',variant:'standard'};
 const results=JSON.stringify({stats:{startTime:'2026-01-01T00:00:00Z',expected:status==='passed'?1:0,unexpected:status==='failed'?1:0},suites:[{title:'alpha',specs:[{title:'checkout',tests:[{projectName:'desktop',status:status==='passed'?'expected':'unexpected',annotations:[{type:'checkout-scope',description:JSON.stringify(scope)},{type:'browser-evidence',description:JSON.stringify({engine:'chromium',version:'synthetic-fixture',viewport:{width:1280,height:720},context:'desktop-context'})}],results:[{status}]}]}]}]});
 const key=createHash('sha256').update(results).digest('hex');
 fs.writeFileSync(path.join(root,'results.json'),results);
 const env={...process.env,QA_REPORT_SITE:'alpha',QA_EXPLORATORY_REPORT_ROOT:reportRoot,QA_EXPLORATORY_PRIVATE_ROOT:path.join(root,'observations'),QA_EXPLORATORY_TENANT:'alpha',QA_EXPLORATORY_ORDER:'order-a',QA_EXPLORATORY_RUN:key,QA_RETEST_ROOT:path.join(root,'history'),QA_RETEST_BASELINE:baseline||''};
 execFileSync(process.execPath,[path.join(repo,'dashboard.mjs')],{cwd:root,env,timeout:15000});
 return key;
 }
 const baseline=run('failed'),current=run('passed',baseline);
 expect(fs.existsSync(path.join(root,'docs','index.html'))).toBe(false);
 const file=fs.readdirSync(reportRoot).find(n=>n.includes(current));
 browser=await chromium.launch();const page=await browser.newPage();
 await page.setContent(fs.readFileSync(path.join(reportRoot,file),'utf8'));
 await expect(page.locator('#retest-report')).toContainText('fixed');
 await expect(page.locator('#retest-report')).toContainText(baseline);
 const pdf=await page.pdf({format:'A4'});expect(pdf.subarray(0,5).toString()).toBe('%PDF-');expect(pdf.length).toBeGreaterThan(1000);
 }finally{await browser?.close();fs.rmSync(root,{recursive:true,force:true});}
});

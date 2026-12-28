import {test,expect,chromium} from '@playwright/test';
import {developerHandoff} from '../lib/competitive-handoff.mjs';
import {saveExploratory} from '../lib/competitive-exploratory-store.mjs';
import {createDashboardDraft} from '../lib/dashboard-client-records.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const site='alpha',runKey='a'.repeat(64);
const finding={site,runKey,findingId:'bug-1',title:'=SUM(1,2)',steps:['Open page token=abc123'],expected:'Works',actual:'Broken secret-value',impact:'Cannot proceed',evidence:[{site,runKey,findingId:'bug-1',kind:'screenshot',sha256:'b'.repeat(64)}]};
test('handoff deterministic IDs, deduplication, redaction and CSV safety',()=>{
 const args={site,runKey,findings:[finding,finding],secrets:['secret-value']};
 const out=developerHandoff(args);
 expect(out.tickets).toHaveLength(1);
 expect(out).toEqual(developerHandoff({...args,findings:[finding]}));
 for(const v of [out.json,out.csv,out.markdown]){expect(v).not.toContain('abc123');expect(v).not.toContain('secret-value');expect(v).toContain('b'.repeat(64));}
 expect(out.csv).toContain("'=SUM");
 expect(out.tickets[0].status).toBe('draft-review-required');
});
test('handoff rejects foreign scope, evidence and conflicting duplicate',()=>{
 const run=findings=>developerHandoff({site,runKey,findings});
 expect(()=>run([{...finding,site:'beta'}])).toThrow('INVALID_TICKET_SCOPE');
 expect(()=>run([{...finding,evidence:[{...finding.evidence[0],runKey:'c'.repeat(64)}]}])).toThrow('INVALID_TICKET_EVIDENCE');
 expect(()=>run([finding,{...finding,actual:'Different'}])).toThrow('CONFLICTING_DUPLICATE_TICKET');
});
test('Chromium downloads three scoped redacted drafts',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-handoff-'));
 const env={QA_ENG_DIR:path.join(root,'eng'),QA_EXPLORATORY_PRIVATE_ROOT:path.join(root,'private'),QA_HANDOFF_SECRETS_JSON:'["secret-value"]'};
 const old=Object.fromEntries(Object.keys(env).map(k=>[k,process.env[k]]));
 let server,browser;
 try{
 Object.assign(process.env,env);
 fs.mkdirSync(env.QA_ENG_DIR,{mode:0o700});
 fs.mkdirSync(env.QA_EXPLORATORY_PRIVATE_ROOT,{mode:0o700});
 createDashboardDraft(env.QA_ENG_DIR,{slug:site,name:'Alpha Fixture',baseUrl:'http://127.0.0.1/'});
 const record={charterId:'navigation',status:'failed',steps:['Open page'],expected:'Works',actual:'Broken secret-value',impact:'Cannot proceed'};
 saveExploratory(env.QA_EXPLORATORY_PRIVATE_ROOT,{tenantId:site,orderId:'order-a',runId:runKey},record);
 saveExploratory(env.QA_EXPLORATORY_PRIVATE_ROOT,{tenantId:site,orderId:'order-b',runId:runKey},{...record,actual:'FOREIGN-ORDER'});
 ({server}=await import('../dashboard/server.mjs?tb017'));await new Promise(r=>server.listen(0,'127.0.0.1',r));
 browser=await chromium.launch();const page=await browser.newPage({acceptDownloads:true});
 const base='http://127.0.0.1:'+server.address().port;
 await page.goto(base);
 await page.locator('#expl-client').fill(site);await page.locator('#expl-order').fill('order-a');await page.locator('#expl-run').fill(runKey);
 for(const format of ['json','csv','markdown']){
 const [download]=await Promise.all([page.waitForEvent('download',{timeout:10000}),page.locator('#handoff-'+format).click()]);
 const content=fs.readFileSync(await download.path(),'utf8');
 expect(content).toContain('Cannot proceed');expect(content).not.toContain('FOREIGN-ORDER');expect(content).not.toContain('secret-value');expect(content).not.toContain('abc123');
 if(format==='json')expect(JSON.parse(content).tickets).toHaveLength(1);
 }
 const rejected=await fetch(base+'/api/clients/alpha/exploratory?orderId=order-a&runId='+runKey+'&handoff=json');expect(rejected.status).toBe(403);
 }finally{
 await browser?.close();if(server?.listening){server.closeAllConnections();await new Promise(r=>server.close(r));}
 for(const [k,v] of Object.entries(old)){if(v===undefined)delete process.env[k];else process.env[k]=v;}
 fs.rmSync(root,{recursive:true,force:true});
 }
});

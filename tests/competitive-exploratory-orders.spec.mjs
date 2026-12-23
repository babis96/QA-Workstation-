import {test,expect} from '@playwright/test';
import {createServer} from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {saveOnboarding,loadOnboarding,loadExceptionDesk} from '../lib/competitive-onboarding-store.mjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import {saveRevision,loadRevision,compareRevisions} from '../lib/competitive-retest.mjs';
const cases=[
 ['search','empty','results'],['search','wrong','results'],['filters','all','filtered'],['filters','none','filtered'],
 ['product','missing','available'],['product','wrong-variant','available'],['cart','quantity-0','quantity-2'],['cart','quantity-3','quantity-2'],
 ['checkout','49.99:free','49.99:paid'],['checkout','50.00:paid','50.00:free'],['checkout','50.01:paid','50.01:free'],
 ['checkout','vat-wrong','vat-correct'],['checkout','coupon-wrong','coupon-correct'],['account','denied','allowed'],
 ['account','wrong-profile','correct-profile'],['product','out-of-stock','in-stock'],['cart','wrong-total','correct-total'],
 ['search','duplicate','unique'],['filters','wrong-sort','correct-sort'],['checkout','wrong-currency','EUR']
];
for(const [i,[kind,fault,expected]] of cases.entries())test('TB024 fixture order '+(i+1)+' '+kind+' '+fault,async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-tb024-'));
 const scope={tenantId:'tenant-'+i,orderId:'order-'+i},foreign={...scope,tenantId:'foreign'};
 let value=fault,hits=0;const server=createServer((q,s)=>{hits++;s.setHeader('content-type','application/json');s.end(JSON.stringify({value}));});
 const old=process.env.QBE_LOCAL_POLICY;
 try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/';
 const draft=saveOnboarding(root,scope,{...scope,url,pageTypes:[kind],businessOracles:{[kind]:expected}});
 expect(loadOnboarding(root,foreign)).toEqual([]);expect(loadExceptionDesk(root,scope,draft.id).executionAuthorized).toBe(false);
 const policy=path.join(root,'policy.json');process.env.QBE_LOCAL_POLICY=policy;
 fs.writeFileSync(policy,JSON.stringify({storePath:path.join(root,'ledger.sqlite'),scope:{...scope,runId:'fixture'},request:{requests:1,bytes:4096,costCents:0,freeVerified:true},limits:{requests:2,bytes:8192,active:1}}));
 const run=async()=>withReservedRunner(url,async({fetch})=>{const r=await fetch(url);expect(r.ok).toBe(true);return (await r.json()).value;});
 const before=await run();expect(before).toBe(fault);expect(before).not.toBe(expected);
 const rows=v=>[{caseId:'case-'+i,browser:'api',status:v===expected?'passed':'failed'}];
 saveRevision(root,scope,'baseline',rows(before));value=expected;
 const after=await run();expect(after).toBe(expected);saveRevision(root,scope,'retest',rows(after));
 expect(compareRevisions(loadRevision(root,scope,'baseline'),loadRevision(root,scope,'retest'))[0].state).toBe('fixed');
 expect(()=>loadRevision(root,foreign,'baseline')).toThrow();
 await expect(run()).rejects.toThrow();expect(hits).toBe(2);
 }finally{if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;if(server.listening){server.closeAllConnections();await new Promise(r=>server.close(r));}fs.rmSync(root,{recursive:true,force:true});}
});

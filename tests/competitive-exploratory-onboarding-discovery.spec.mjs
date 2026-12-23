import {test,expect} from '@playwright/test';
import {createServer} from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {discoverOnboarding} from '../lib/competitive-onboarding-discovery.mjs';
test('guarded onboarding discovers fixture pages and blocks redirects and exhausted budget',async()=>{
 test.setTimeout(60000);
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-discovery-')),old=process.env.QBE_LOCAL_POLICY;
 let foreignHits=0,hits=0;
 const foreign=createServer((q,s)=>{foreignHits++;s.end('foreign');});
 await new Promise(r=>foreign.listen(0,'127.0.0.1',r));
 const other='http://127.0.0.1:'+foreign.address().port;
 const server=createServer((q,s)=>{hits++;s.setHeader('content-type','text/html');if(q.url==='/redirect'){s.writeHead(302,{location:other});return s.end();}s.end(q.url==='/product'?'<div itemtype="https://schema.org/Product"></div>':'<meta name="generator" content="WooCommerce"><input type="search"><a href="/product">Product</a><a href="'+other+'">Foreign</a>');});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/',scope={tenantId:'alpha',orderId:'order-a',runId:'discovery'};
 const policy=path.join(root,'policy.json');process.env.QBE_LOCAL_POLICY=policy;
 fs.writeFileSync(policy,JSON.stringify({storePath:path.join(root,'store.sqlite'),scope,request:{requests:10,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:20,bytes:2000000,active:1}}));
 try{
 const input={tenantId:scope.tenantId,orderId:scope.orderId,url};
 const a=await discoverOnboarding(input,scope,{limit:2});expect(a.platform).toBe('WooCommerce');expect(a.plan.map(p=>p.id)).toEqual(['search','product']);expect(a.executionAuthorized).toBe(false);expect(foreignHits).toBe(0);
 await expect(discoverOnboarding({...input,url:url+'redirect'},scope,{limit:1})).rejects.toThrow();expect(foreignHits).toBe(0);
 const before=hits;await expect(discoverOnboarding(input,scope,{limit:2})).rejects.toThrow('QBE_RESERVATION_DENIED');expect(hits).toBe(before);
 }finally{for(const s of [server,foreign])await new Promise(r=>{s.close(r);s.closeAllConnections();});if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;fs.rmSync(root,{recursive:true,force:true});}
});

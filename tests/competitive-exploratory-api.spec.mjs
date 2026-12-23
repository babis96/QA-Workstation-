import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {once} from 'node:events';
test('exploratory HTTP persistence and rejection boundaries',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-exploratory-api-'));
 const previous={QA_ENG_DIR:process.env.QA_ENG_DIR,QA_EXPLORATORY_PRIVATE_ROOT:process.env.QA_EXPLORATORY_PRIVATE_ROOT};
 let server;
 try{
  process.env.QA_ENG_DIR=path.join(root,'engagements');
  process.env.QA_EXPLORATORY_PRIVATE_ROOT=path.join(root,'private');
  fs.mkdirSync(path.join(process.env.QA_ENG_DIR,'alpha'),{recursive:true});
  fs.writeFileSync(path.join(process.env.QA_ENG_DIR,'alpha','client-config.json'),'{}');
  ({server}=await import('../dashboard/server.mjs'));
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const origin='http://127.0.0.1:'+server.address().port;
  const url=origin+'/api/clients/alpha/exploratory?orderId=order-a&runId=run-a';
  const record={charterId:'navigation',status:'passed',steps:['Open homepage'],expected:'Navigation visible',actual:'Navigation visible'};
  const post=(body,from=origin)=>fetch(url,{method:'POST',headers:{origin:from,'content-type':'application/json'},body:JSON.stringify(body)});
  expect((await post(record)).status).toBe(201);
  const rows=await (await fetch(url)).json();
  expect(rows.records).toHaveLength(1);
  expect(rows.records[0]).toMatchObject({charterId:'navigation',independentlyVerified:false});
  expect((await (await fetch(url.replace('run-a','run-b'))).json()).records).toEqual([]);
  expect((await post(record,'https://foreign.example')).status).toBe(403);
  expect((await post({text:'x'.repeat(51000)})).status).toBe(413);
  expect((await post({...record,steps:[]})).status).toBe(400);
  expect((await fetch(url.replace('/alpha/','/unknown/'))).status).toBe(404);
  expect((await fetch(url.replace('order-a',''))).status).toBe(400);
 }finally{
  if(server?.listening){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
  for(const [k,v] of Object.entries(previous)){if(v===undefined)delete process.env[k];else process.env[k]=v;}
  fs.rmSync(root,{recursive:true,force:true});
 }
});

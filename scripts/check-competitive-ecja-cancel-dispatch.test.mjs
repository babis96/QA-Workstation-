import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {fileURLToPath} from 'node:url';
import storeModule from '../lib/qbe-store.cjs';
test('ECJA-T121 cancelled recurring order remains idle in real scheduler process',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ecja-dispatch-'));
 const db=path.join(dir,'store.sqlite'),policyPath=path.join(dir,'policy.json'),testScopePath=path.join(dir,'scope.json');
 let hits=0;
 const server=createServer((req,res)=>{hits++;res.end('fixture')});
 let store;
 try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const config={target:'http://127.0.0.1:'+server.address().port};
 const scope={tenantId:'tenant-a',orderId:'order-a',runId:'run-a'};
 fs.writeFileSync(testScopePath,JSON.stringify(config),{mode:0o600});
 fs.writeFileSync(policyPath,JSON.stringify({storePath:db,testScopePath,scope}),{mode:0o600});
 store=storeModule.openStore(db);
 assert.equal(store.createRecurring(scope,config,0),true);
 assert.equal(store.dueRecurring(scope.tenantId).length,1);
 assert.equal(store.cancelRecurring(scope),true);
 const result=await new Promise((resolve,reject)=>{
 const p=spawn(process.execPath,[fileURLToPath(new URL('./qbe-scheduler-tick.mjs',import.meta.url))],{env:{...process.env,QBE_LOCAL_POLICY:policyPath}});
 let out='',err='';p.stdout.on('data',d=>out+=d);p.stderr.on('data',d=>err+=d);p.on('error',reject);p.on('close',code=>{if(code!==0)return reject(Error(err));try{resolve(JSON.parse(out))}catch(e){reject(e)}});
 });
 assert.equal(result.status,'IDLE');assert.equal(hits,0);
 assert.equal(store.recurringState(scope),'cancelled');
 }finally{store?.close();server.closeAllConnections();await new Promise(r=>server.close(r));fs.rmSync(dir,{recursive:true,force:true})}
});

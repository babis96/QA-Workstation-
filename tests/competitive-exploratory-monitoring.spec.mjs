import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import storage from '../lib/qbe-store.cjs';
import {simulateMonitoring,monitoringPlan} from '../lib/competitive-monitoring.mjs';
const approval={tenantId:'alpha',orderId:'order-a',target:'http://127.0.0.1:1234',tests:['checkout','pricing'],approved:true};
const schedule={optIn:true,due:1000,intervalMinutes:60};
const request={requests:2,bytes:100,costCents:0,freeVerified:true};
const limits={requests:2,bytes:100,active:1};
async function fixture(fn){const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-monitor-'));const file=path.join(root,'store.sqlite');const store=storage.openStore(file);try{await fn(store,file);}finally{store.close();fs.rmSync(root,{recursive:true,force:true});}}
const args=store=>({store,approval,schedule,now:1000,request,limits});
test('opt-in, approval, due and loopback are mandatory',async()=>{await fixture(async store=>{
 for(const change of [{schedule:{...schedule,optIn:false}},{approval:{...approval,approved:false}},{now:999}])expect((await simulateMonitoring({...args(store),...change})).status).toBe('BLOCKED');
 expect(()=>monitoringPlan({...approval,target:'https://example.com'},schedule,1000)).toThrow('QBE_EXTERNAL_EXECUTION_BLOCKED');
 expect((await simulateMonitoring({...args(store),request:{...request,costCents:1}})).status).toBe('BLOCKED');
 const result=await simulateMonitoring(args(store));expect(result.status).toBe('EXECUTED');expect(result.result.executedTests).toBe(0);
 });});
test('quota exhaustion and duplicate slots remain blocked after reopening',async()=>{await fixture(async(store,file)=>{
 expect((await simulateMonitoring(args(store))).status).toBe('EXECUTED');
 const second=storage.openStore(file);try{
 expect((await simulateMonitoring({...args(second),limits:{requests:100,bytes:10000,active:2}})).status).toBe('BLOCKED');
 expect((await simulateMonitoring({...args(second),schedule:{...schedule,due:1001},now:1001})).status).toBe('BLOCKED');
 }finally{second.close();}
 });});
test('overlapping reservations on separate SQLite connections and emergency stop',async()=>{await fixture(async(store,file)=>{
 const second=storage.openStore(file);try{
 const results=await Promise.all([simulateMonitoring(args(store)),simulateMonitoring({...args(second),approval:{...approval,orderId:'order-b'},limits:{requests:100,bytes:10000,active:1}})]);
 expect(results.map(x=>x.status).sort()).toEqual(['BLOCKED','EXECUTED']);
 store.setExecutionStop(true);
 expect((await simulateMonitoring({...args(second),approval:{...approval,orderId:'order-c'},limits:{requests:100,bytes:10000,active:2}})).status).toBe('BLOCKED');
 }finally{second.close();}
 });});

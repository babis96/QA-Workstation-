import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {saveExploratory} from '../lib/competitive-exploratory-store.mjs';
import {saveScreenshot,readScreenshot} from '../lib/competitive-exploratory-evidence.mjs';
test('private screenshot roundtrip, isolation and tamper rejection',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-evidence-'));
 try{
 const scope={tenantId:'alpha',orderId:'order-a',runId:'run-a'};
 const recordId=saveExploratory(root,scope,{charterId:'navigation',status:'passed',steps:['Open homepage'],expected:'Visible',actual:'Visible'});
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a0ZkAAAAASUVORK5CYII=','base64');
 const meta=saveScreenshot(root,scope,recordId,png);
 expect(meta.sha256).toBe(createHash('sha256').update(png).digest('hex'));
 expect(readScreenshot(root,scope,recordId,meta.id).bytes.equals(png)).toBe(true);
 for(const [key,value] of [['tenantId','beta'],['orderId','order-b'],['runId','run-b']]){
 const other={...scope,[key]:value};
 expect(()=>readScreenshot(root,other,recordId,meta.id)).toThrow();
 expect(()=>saveScreenshot(root,other,recordId,png)).toThrow();
 }
 expect(()=>saveScreenshot(root,scope,recordId,Buffer.from('not png'))).toThrow();
 const key=createHash('sha256').update(JSON.stringify([scope.tenantId,scope.orderId,scope.runId])).digest('hex');
 const file=path.join(root,key,'evidence',recordId,meta.id+'.png');
 const changed=Buffer.from(png);changed[30]^=1;fs.writeFileSync(file,changed);
 expect(()=>readScreenshot(root,scope,recordId,meta.id)).toThrow('EVIDENCE_INTEGRITY_FAILED');
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {evidenceBundle} from '../lib/competitive-evidence.mjs';
const runKey='a'.repeat(64),site='Fixture',entry={id:'e1',findingId:'f1',runKey,site,text:'Authorization: Bearer synthetic-secret\npassword=demo123\nknown-secret'};
const build=(entries=[entry])=>evidenceBundle({runKey,site,entries,secrets:['known-secret']});
test('redacts injected secrets and hashes exported text',()=>{const r=build();assert.doesNotMatch(JSON.stringify(r),/synthetic-secret|demo123|known-secret/);assert.equal(r.items[0].sha256,createHash('sha256').update(r.items[0].body).digest('hex'));assert.equal(r.items[0].findingId,'f1');});
test('rejects foreign run and site',()=>{assert.throws(()=>build([{...entry,runKey:'b'.repeat(64)}]));assert.throws(()=>build([{...entry,site:'Other'}]));});
test('rejects duplicate IDs and unsupported binary content',()=>{assert.throws(()=>build([entry,entry]));assert.throws(()=>build([{...entry,text:Buffer.from('secret')}]));});

import {binaryEvidence,verifyBinary} from '../lib/competitive-evidence.mjs';
import {chromium} from 'playwright';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
test('real Chromium media stays private and tampering is detected',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'evidence-media-'));const b=await chromium.launch();
 try{const c=await b.newContext({recordVideo:{dir}});await c.route('**/*',r=>r.abort());await c.tracing.start({screenshots:true,snapshots:true});const p=await c.newPage();await p.setContent('<h1>synthetic-secret</h1>');const screenshot=await p.screenshot();const video=p.video();const trace=join(dir,'trace.zip');await c.tracing.stop({path:trace});await c.close();const entries=[['screenshot',screenshot],['trace',readFileSync(trace)],['video',readFileSync(await video.path())]].map(([kind,bytes],i)=>({id:'e'+i,findingId:'f1',kind,bytes,site,runKey}));const bundle=binaryEvidence({runKey,site,entries});assert.equal(bundle.items.length,3);for(let i=0;i<3;i++){assert.equal(bundle.items[i].exportStatus,'private-review-required');assert.ok(verifyBinary(bundle.items[i],entries[i].bytes));assert.equal(verifyBinary(bundle.items[i],Buffer.from('tampered')),false);assert.equal(Object.hasOwn(bundle.items[i],'bytes'),false);}assert.throws(()=>binaryEvidence({runKey,site,entries:[{...entries[0],site:'foreign'}]}));}finally{await b.close();rmSync(dir,{recursive:true,force:true});}
});

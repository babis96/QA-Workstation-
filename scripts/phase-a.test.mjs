import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {scrub,checkEvidence} from '../lib/phase-privacy.mjs';
import {binaryEvidence,evidenceBundle} from '../lib/competitive-evidence.mjs';
import {fixtureRequestAllowed} from '../lib/qbe-execution-gateway.mjs';
import delivery from '../lib/qbe-delivery.cjs';
const hash=x=>createHash('sha256').update(x).digest('hex');
const scope={tenantId:'a',orderId:'b',runId:'c'},site='Demo',runKey=hash('{}');
const entry={...scope,runKey,site,id:'e',findingId:'f',kind:'trace',bytes:Buffer.from('private')};
const good=()=>binaryEvidence({scope,site,runKey,entries:[entry]});
test('T119 nested trace headers, URL and text export',()=>{
 const data={headers:[{name:'Authorization',value:'Bearer CANARY'},{name:'Cookie',value:'CANARY'}],url:'https://demo.invalid/?access_token=CANARY',password:'CANARY'};
 assert.doesNotMatch(JSON.stringify(scrub(data)),/CANARY/);
 const bundle=evidenceBundle({site,runKey,entries:[{...entry,text:'api_key=CANARY'}]});
 assert.doesNotMatch(JSON.stringify(bundle),/CANARY/);
});
test('T120 binary metadata and real exporter reject a mixed tenant before staging output',t=>{
 checkEvidence(good(),scope,site,runKey);
 const dir=fs.mkdtempSync(join(tmpdir(),'phase-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const write=(n,v)=>{const p=join(dir,n);fs.writeFileSync(p,JSON.stringify(v));return p};
 const m=good();m.items.push({...m.items[0],id:'e2',tenantId:'foreign'});
 const policy=write('policy',{scope,testScopePath:write('scope',{site}),evidenceManifestPath:write('manifest',m)});
 const dest=join(dir,'output');
 const r=spawnSync(process.execPath,[resolve('scripts/client-report.mjs'),write('input',{}),site,dest],{env:{PATH:process.env.PATH,QBE_LOCAL_POLICY:policy},encoding:'utf8'});
 assert.equal(r.status,1);assert.match(r.stderr,/EVIDENCE_SCOPE_MISMATCH/);
 for(const p of [dest,dest+'.pending',dest+'.qa-lock'])assert.ok(!fs.existsSync(p));
 for(const k of ['tenantId','orderId','runId','site','runKey']){
  const x=good();delete x.items[0][k];assert.throws(()=>checkEvidence(x,scope,site,runKey));
 }
});
test('V4 package checksum and unlisted evidence rejection',t=>{
 const dir=fs.mkdtempSync(join(tmpdir(),'pkg-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const files={};for(const f of ['index.html','report.pdf','premium-en.html','premium-en.pdf']){fs.writeFileSync(join(dir,f),f);files[f]=hash(f)}
 fs.writeFileSync(join(dir,'receipt.json'),JSON.stringify({version:1,scope,files,premiumLanguage:'en'}));
 assert.equal(delivery.inspectPackage(dir).length,64);
 fs.writeFileSync(join(dir,'trace.zip'),'private');assert.throws(()=>delivery.inspectPackage(dir),/unexpected/);
 fs.unlinkSync(join(dir,'trace.zip'));fs.appendFileSync(join(dir,'premium-en.pdf'),'x');assert.throws(()=>delivery.inspectPackage(dir),/checksum/);
});
test('isolated process has loopback only, no route to DNS and no hostname admission',async()=>{
 assert.equal(process.env.QA_ISOLATED,'1');
 assert.deepEqual(fs.readFileSync('/proc/net/dev','utf8').trim().split('\n').slice(2).map(l=>l.split(':')[0].trim()),['lo']);
 assert.equal(fixtureRequestAllowed('http://127.0.0.1','http://localhost','GET'),false);
 const udp=(await import('node:dgram')).createSocket('udp4');
 try{await new Promise((ok,bad)=>{udp.once('error',e=>e.code==='ENETUNREACH'?ok():bad(e));udp.connect(53,'192.0.2.1',err=>err?.code==='ENETUNREACH'?ok():bad(err||Error('route exists')))})}finally{udp.close()}
});
test('trace ZIP drops DOM, cookies, network payloads and arbitrary event names',()=>{
 const input=spawnSync('python3',['-c',`import sys,zipfile
with zipfile.ZipFile(sys.stdout.buffer,'w') as z:
 z.writestr('0.trace','{"type":"before","params":"CANARY"}\\n{"type":"CANARY"}')
 z.writestr('0.network','{"type":"resource-snapshot","cookies":"CANARY"}')
 z.writestr('resources/secret','CANARY')`]);
 assert.equal(input.status,0);
 const run=spawnSync('python3',['-I','scripts/phase-trace.py'],{input:input.stdout,encoding:'utf8'});
 assert.equal(run.status,0);assert.deepEqual(JSON.parse(run.stdout),{before:1,other:1,'resource-snapshot':1});
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {sealPrivateArtifact,verifyPrivateArtifact,exportPrivateArtifact,readSignedClipboardText}
 from '../lib/signed-private-artifact.mjs';

const cli=fileURLToPath(new URL('../scripts/export-signed-private-artifact.mjs',import.meta.url));
function fixture(t,kind,maskPolicy){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-signed-private-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=generateKeyPairSync('ed25519'),other=generateKeyPairSync('ed25519');
 const expected={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision:'a'.repeat(64),
  caseId:'cart',engine:'chromium',viewport:{width:1280,height:720},findingId:'b'.repeat(64),kind,maskPolicy};
 const signer={signerId:'recorder_a',privateKey:keys.privateKey};
 const trust={tenantId:'tenant_a',expected,trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000};
 return {root,keys,other,expected,signer,trust};
}
function pdf(text='QA report',catalog=''){
 const stream='BT /F1 12 Tf 72 720 Td ('+text+') Tj ET\n';
 const objects=['<< /Type /Catalog /Pages 2 0 R '+catalog+' >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'endstream'];
 let result='%PDF-1.4\n';const offsets=[0];
 for(const [i,obj] of objects.entries()){offsets.push(Buffer.byteLength(result));result+=(i+1)+' 0 obj\n'+obj+'\nendobj\n';}
 const xref=Buffer.byteLength(result);result+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n';
 for(const offset of offsets.slice(1))result+=String(offset).padStart(10,'0')+' 00000 n \n';
 return Buffer.from(result+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
}
test('signed log export checks bytes scope trust time and preserves existing output',t=>{
 const {root,other,expected,signer,trust}=fixture(t,'log','status-lines-only-v1');
 const bytes=Buffer.from('Status: started\nStatus: completed'),receipt=sealPrivateArtifact(bytes,expected,signer);
 const out=path.join(root,'audit-log.txt');
 exportPrivateArtifact(out,bytes,receipt,trust,{root});
 assert.deepEqual(fs.readFileSync(out),bytes);assert.equal(fs.statSync(out).mode&0o077,0);
 assert.throws(()=>exportPrivateArtifact(out,bytes,receipt,trust,{root}));
 assert.deepEqual(fs.readFileSync(out),bytes);
 assert.throws(()=>verifyPrivateArtifact(Buffer.concat([bytes,Buffer.from('x')]),receipt,trust),/BYTES_CHANGED/);
 assert.throws(()=>verifyPrivateArtifact(bytes,receipt,{...trust,tenantId:'tenant_b'}));
 assert.throws(()=>verifyPrivateArtifact(bytes,receipt,{...trust,expected:{...expected,caseId:'other'}}));
 assert.throws(()=>verifyPrivateArtifact(bytes,receipt,{...trust,now:Date.now()+120000}),/EXPIRED/);
 assert.throws(()=>verifyPrivateArtifact(bytes,receipt,{...trust,trustedKeys:new Map([['recorder_a',other.publicKey]])}),/SIGNATURE/);
 assert.throws(()=>verifyPrivateArtifact(bytes,{...receipt,signature:'invalid'},trust),/SIGNATURE/);
});
test('even a trusted signer cannot export raw logs or temporary files',t=>{
 const {root,expected,signer,trust}=fixture(t,'log','status-lines-only-v1');
 for(const bytes of [Buffer.from('password=PRIVATE_CANARY'),Buffer.from('Status: started\nPRIVATE_CANARY'),
  Buffer.from([0xff,0x01]),Buffer.from('Status: started\nStatus: started')]){
  const receipt=sealPrivateArtifact(bytes,expected,signer);
  assert.throws(()=>exportPrivateArtifact(path.join(root,'audit-log.txt'),bytes,receipt,trust,{root}));
  assert.deepEqual(fs.readdirSync(root),[]);
 }
 assert.throws(()=>sealPrivateArtifact(Buffer.from('x'),{...expected,kind:'temporary'},signer));
});
test('signed PDF export checks the actual document before publishing',t=>{
 const {root,expected,signer,trust}=fixture(t,'pdf','client-pdf-privacy-v1');
 const good=pdf(),receipt=sealPrivateArtifact(good,expected,signer),out=path.join(root,'report.pdf');
 for(const bad of [pdf('buyer@merchant.test'),pdf('QA report','/OpenAction << /S /Launch /F (x) >>')]){
  assert.throws(()=>exportPrivateArtifact(out,bad,sealPrivateArtifact(bad,expected,signer),trust,{root}));
  assert.equal(fs.existsSync(out),false);
 }
 exportPrivateArtifact(out,good,receipt,trust,{root});
 assert.deepEqual(fs.readFileSync(out),good);
 assert.throws(()=>exportPrivateArtifact(path.join(root,'other.pdf'),good,receipt,trust,{root}));
});
test('signed clipboard values are restricted to reviewed status and retest forms',t=>{
 const {expected,signer,trust}=fixture(t,'clipboard-output','dashboard-clipboard-v1');
 const bytes=Buffer.from('Status: failed');
 assert.equal(readSignedClipboardText(bytes,sealPrivateArtifact(bytes,expected,signer),trust),'Status: failed');
 const bad=Buffer.from('Status: failed\nsecret=PRIVATE_CANARY');
 assert.throws(()=>readSignedClipboardText(bad,sealPrivateArtifact(bad,expected,signer),trust));
 const retest={...expected,kind:'clipboard-retest'},cmd=Buffer.from('.\\qa.ps1 retest alpha -RunId 123e4567-e89b-42d3-a456-426614174000');
 assert.equal(readSignedClipboardText(cmd,sealPrivateArtifact(cmd,retest,signer),{...trust,expected:retest}),cmd.toString());
 const injected=Buffer.from(cmd.toString()+'; echo PRIVATE_CANARY');
 assert.throws(()=>readSignedClipboardText(injected,sealPrivateArtifact(injected,retest,signer),{...trust,expected:retest}));
});
test('private artifact CLI requires separate private trust and never prints input data',t=>{
 const {root,keys,expected,signer}=fixture(t,'log','status-lines-only-v1');
 const bytes=Buffer.from('Status: completed'),receipt=sealPrivateArtifact(bytes,expected,signer);
 const input=path.join(root,'source.txt'),sig=path.join(root,'receipt.json'),policy=path.join(root,'trust.json'),out=path.join(root,'audit-log.txt');
 const put=(f,b)=>fs.writeFileSync(f,b,{mode:0o600});
 put(input,bytes);put(sig,JSON.stringify(receipt));put(policy,JSON.stringify({tenantId:'tenant_a',expected,maxAgeMs:60000,
  keys:[{signerId:'recorder_a',publicKey:keys.publicKey.export({type:'spki',format:'pem'}).toString()}]}));
 const run=()=>spawnSync(process.execPath,[cli,'--input',input,'--receipt',sig,'--trust',policy,'--out',out],
  {encoding:'utf8',env:{...process.env,QA_PRIVATE_LEGACY_OUTPUT_ROOT:root}});
 const ok=run();assert.equal(ok.status,0,ok.stderr);assert.match(ok.stdout,/PRIVATE_ARTIFACT_EXPORTED/);
 assert.doesNotMatch(ok.stdout+ok.stderr,/Status: completed|tenant_a/);
 const saved=fs.readFileSync(out);assert.equal(run().status,2);assert.deepEqual(fs.readFileSync(out),saved);
 fs.unlinkSync(out);fs.chmodSync(policy,0o644);
 const unsafe=run();assert.equal(unsafe.status,2);assert.equal(fs.existsSync(out),false);
});

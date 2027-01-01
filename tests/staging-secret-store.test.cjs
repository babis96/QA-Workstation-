'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const crypto=require('node:crypto');
const {spawnSync}=require('node:child_process');
const {sealStagingSecretStore,withStagingSecret}=require('../lib/staging-secret-store.cjs');
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
const origin='https://shop.example.org',now=Date.now();
const entry=()=>({scope,origin,reference:'secret:staging_a',permission:'staging-readonly-v1',kind:'bearer',
 value:'synthetic-credential',notBefore:now-10000,expiresAt:now+60000,revoked:false});
test('staging secret provisioning encrypts stdin and never prints credentials',async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-secret-store-'));
 const key=path.join(dir,'key'),store=path.join(dir,'store');
 const oldKey=process.env.QBE_STAGING_SECRET_KEY_PATH,oldStore=process.env.QBE_STAGING_SECRET_STORE_PATH;
 t.after(()=>{if(oldKey===undefined)delete process.env.QBE_STAGING_SECRET_KEY_PATH;else process.env.QBE_STAGING_SECRET_KEY_PATH=oldKey;
  if(oldStore===undefined)delete process.env.QBE_STAGING_SECRET_STORE_PATH;else process.env.QBE_STAGING_SECRET_STORE_PATH=oldStore;
  fs.rmSync(dir,{recursive:true,force:true});});
 const script=path.resolve(__dirname,'../scripts/staging-secret-store.mjs');
 const run=(args,input)=>spawnSync(process.execPath,[script,...args],{input,encoding:'utf8',timeout:10000});
 let r=run(['keygen','--out',key]);assert.equal(r.status,0,r.stderr);
 r=run(['seal','--key',key,'--out',store],JSON.stringify([entry()]));assert.equal(r.status,0,r.stderr);
 assert.ok(!r.stdout.includes(entry().value));assert.ok(!fs.readFileSync(store,'utf8').includes(entry().value));
 assert.equal(run(['seal','--key',key,'--out',store],JSON.stringify([entry()])).status,2);
 process.env.QBE_STAGING_SECRET_KEY_PATH=key;process.env.QBE_STAGING_SECRET_STORE_PATH=store;
 const context={reference:entry().reference,scope,origin,now};
 assert.equal(await withStagingSecret(context,x=>x),'Bearer '+entry().value);
 const envelope=JSON.parse(fs.readFileSync(store,'utf8'));
 const bytes=Buffer.from(envelope.ciphertext,'base64');bytes[0]^=1;envelope.ciphertext=bytes.toString('base64');
 fs.writeFileSync(store,JSON.stringify(envelope));
 await assert.rejects(withStagingSecret(context,()=>assert.fail('transport called')),/STAGING_SECRET_UNAVAILABLE/);
});
test('staging secret entries reject duplicate scope, invalid permissions and header injection',()=>{
 const key=crypto.randomBytes(32);
 try{
  assert.throws(()=>sealStagingSecretStore([entry(),entry()],key),/STAGING_SECRET_UNAVAILABLE/);
  for(const patch of [{value:'value\r\nAuthorization: evil'},{permission:'write'},{expiresAt:now-20000},
   {origin:'https://shop.example.org/path'},{kind:'password'}])
   assert.throws(()=>sealStagingSecretStore([{...entry(),...patch}],key),/STAGING_SECRET_UNAVAILABLE/);
 }finally{key.fill(0);}
});

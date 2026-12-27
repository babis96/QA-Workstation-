import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {assertClientArtifactValues} from '../../lib/client-artifact-privacy.mjs';

const root=fileURLToPath(new URL('../../',import.meta.url));
function run(config,policy){
 return new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,[path.join(root,'scripts/run-client-audit.mjs'),config],{cwd:root,env:{...process.env,QBE_LOCAL_POLICY:policy},stdio:['ignore','pipe','pipe']});
  let stdout='',stderr='';
  const timer=setTimeout(()=>{child.kill('SIGKILL');reject(Error('AUDIT_TIMEOUT'));},20000);
  child.stdout.on('data',b=>stdout+=b);child.stderr.on('data',b=>stderr+=b);
  child.once('error',e=>{clearTimeout(timer);reject(e);});
  child.once('close',(code,signal)=>{clearTimeout(timer);resolve({code,signal,stdout,stderr});});
 });
}
export async function verifyClientAuditCanaries(t){
 for(const value of [
  {password:'CANARY_FIELD'},
  {headers:[{name:'Authorization',value:'CANARY_HEADER'}]},
  {note:'%70assword%3DCANARY_ENCODED'},
  {url:'http://127.0.0.1/path?unknown=CANARY_QUERY'}
 ])assert.throws(()=>assertClientArtifactValues(value),/CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED/);
 assert.equal(assertClientArtifactValues({name:'Synthetic Shop',url:'http://127.0.0.1/health'}),true);
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-client-audit-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const server=createServer((req,res)=>{res.writeHead(200,{'content-type':'application/json'});res.end('{"ok":true}');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>new Promise(resolve=>server.close(resolve)));
 const baseUrl='http://127.0.0.1:'+server.address().port;
 for(const unsafe of [false,true]){
  const folder=path.join(dir,unsafe?'unsafe':'safe');
  fs.mkdirSync(folder,{mode:0o700});
  const policy=path.join(folder,'policy.json');
  fs.writeFileSync(policy,JSON.stringify({targetOrigin:baseUrl,scope:{tenantId:'demo',orderId:'order_a',runId:'run_a'},
   storePath:path.join(folder,'state.sqlite'),request:{requests:5,bytes:1000000,costCents:0,freeVerified:true},
   limits:{requests:100,bytes:10000000,active:1}}),{mode:0o600});
  const config={slug:'demo',name:'Synthetic Shop',baseUrl,hasApprovedPlan:true,plannedTotal:1,
   requiredIds:['API-HEALTH'],apiChecks:[{name:'API-HEALTH',path:'/health',expectedStatus:200,
    title:unsafe?'password=CANARY_TITLE':'Health check'}]};
  const file=path.join(folder,'client.json');fs.writeFileSync(file,JSON.stringify(config));
  const result=await run(file,policy),reports=path.join(folder,'reports');
  assert.doesNotMatch(result.stdout+result.stderr,/CANARY_/);
  if(unsafe){
   assert.notEqual(result.code,0);
   assert.equal(fs.existsSync(path.join(reports,'CLIENT_REPORT.md')),false);
   assert.equal(JSON.parse(fs.readFileSync(path.join(reports,'audit-state.json'))).status,'INCOMPLETE');
   assert.equal(fs.existsSync(path.join(reports,'client-summary.json')),false);
   assert.equal(fs.existsSync(path.join(reports,'runs')),false);
  }else{
   assert.equal(result.code,0,result.stderr);
   assert.match(fs.readFileSync(path.join(reports,'CLIENT_REPORT.md'),'utf8'),/Synthetic Shop/);
   assert.equal(JSON.parse(fs.readFileSync(path.join(reports,'client-summary.json'))).decision,'GO');
   assert.equal(fs.readdirSync(path.join(reports,'runs')).length,1);
  }
 }
}

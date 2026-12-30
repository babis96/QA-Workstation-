import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawn} from 'node:child_process';
import {once} from 'node:events';

test('preview serves isolated synthetic records and blocks execution',{timeout:15000},async t=>{
 const child=spawn(process.execPath,['scripts/preview-dashboard.mjs'],{
  cwd:process.cwd(),env:{...process.env,QA_DASH_PORT:'0',QA_ENG_DIR:'/must-not-be-used'},stdio:['ignore','pipe','pipe']
 });
 let directory,output='',errors='';
 child.stderr.on('data',b=>errors+=b);
 t.after(async()=>{
  if(child.exitCode===null&&child.signalCode===null){child.kill('SIGTERM');await once(child,'close');}
  if(directory&&path.dirname(directory)===fs.realpathSync(os.tmpdir())&&path.basename(directory).startsWith('qa-dashboard-preview-'))
   fs.rmSync(directory,{recursive:true,force:true});
 });
 const url=await new Promise((resolve,reject)=>{
  child.stdout.on('data',b=>{
   output+=b;
   const dir=output.match(/Isolated preview data: (.+)/);
   if(dir)directory=dir[1].trim();
   const match=output.match(/QA dashboard preview: (http:\/\/127\.0\.0\.1:\d+)/);
   if(match&&directory)resolve(match[1]);
  });
  child.once('error',reject);child.once('exit',code=>reject(Error('Preview exited '+code+' '+errors)));
 });
 assert.equal(fs.statSync(directory).mode&0o777,0o700);
 const clients=(await (await fetch(url+'/api/clients')).json()).clients;
 assert.equal(clients.length,2);
 const shop=clients.find(c=>c.slug==='demo-shop');
 assert.equal(shop.decision,'NO-GO');assert.equal(shop.blockers,1);assert.equal(shop.conditions,1);
 assert.equal(shop.canExecute,false);
 assert.equal((await (await fetch(url+'/api/operator/jobs')).json()).preview,true);
 const response=await fetch(url+'/api/operator/jobs',{method:'POST',
  headers:{origin:url,'content-type':'application/json'},body:JSON.stringify({kind:'verify',confirmed:true})});
 assert.equal(response.status,403);
 assert.equal((await fetch(url+'/api/hygiene/demo-shop',{headers:{origin:url}})).status,403);
 assert.equal((await fetch(url+'/report?slug=demo-shop')).status,200);
});

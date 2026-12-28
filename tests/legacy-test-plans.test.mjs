import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {loadTestPlans,saveTestPlan} from '../scripts/test-plans.mjs';

function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-legacy-plans-'));
 for(const slug of ['alpha','beta']){
  const dir=path.join(root,slug);fs.mkdirSync(dir,{mode:0o700});
  fs.writeFileSync(path.join(dir,'client-config.json'),JSON.stringify({slug}),{mode:0o600});
 }
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 return root;
}
const plan=id=>({id,cases:[{id:'C-1',title:'Review cart'}]});

test('legacy plans enforce private storage and tenant isolation',t=>{
 const root=fixture(t);
 assert.deepEqual(loadTestPlans(root,'alpha'),[]);
 saveTestPlan(root,'alpha',plan('P-1'));
 assert.equal(loadTestPlans(root,'alpha')[0].id,'P-1');
 assert.deepEqual(loadTestPlans(root,'beta'),[]);
 assert.equal(fs.statSync(path.join(root,'alpha','test-plans.json')).mode&0o077,0);
 assert.throws(()=>loadTestPlans(root,'../beta'));
 assert.throws(()=>saveTestPlan(root,'missing',plan('P-2')));
 assert.throws(()=>saveTestPlan(root,'alpha',{id:'P-2',cases:[{note:'token=CANARY_SECRET'}]}));
 fs.writeFileSync(path.join(root,'beta','client-config.json'),JSON.stringify({slug:'alpha'}));
 assert.throws(()=>loadTestPlans(root,'beta'),/SCOPE_INVALID/);
});

test('legacy plans reject symlinks, hard links and corrupt records',t=>{
 const root=fixture(t),file=path.join(root,'alpha','test-plans.json');
 const other=path.join(root,'beta','client-config.json');
 fs.symlinkSync(other,file);
 assert.throws(()=>loadTestPlans(root,'alpha'));
 assert.throws(()=>saveTestPlan(root,'alpha',plan('P-1')));
 fs.unlinkSync(file);fs.linkSync(other,file);
 assert.throws(()=>loadTestPlans(root,'alpha'));
 fs.unlinkSync(file);fs.writeFileSync(file,'not json',{mode:0o600});
 assert.throws(()=>loadTestPlans(root,'alpha'),/PLAN_INVALID/);
 assert.throws(()=>saveTestPlan(root,'alpha',plan('P-1')),/PLAN_INVALID/);
 assert.equal(fs.readFileSync(file,'utf8'),'not json');
});

test('parallel legacy plan updates retain all records', {timeout:30000},async t=>{
 const root=fixture(t),url=new URL('../scripts/test-plans.mjs',import.meta.url).href;
 const code='import {saveTestPlan} from '+JSON.stringify(url)+';'+
  "saveTestPlan(process.argv[1],'alpha',{id:'P-'+process.argv[2],cases:[{id:'C-1'}]});";
 const results=await Promise.all(Array.from({length:5},(_,i)=>new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,['--input-type=module','-e',code,root,String(i)],{
   env:{...process.env,NODE_NO_WARNINGS:'1'},stdio:['ignore','ignore','pipe']});
  let error='';child.stderr.on('data',d=>error+=d);
  child.once('error',reject);child.once('exit',code=>resolve({code,error}));
 })));
 for(const result of results)assert.equal(result.code,0,result.error);
 assert.equal(loadTestPlans(root,'alpha').length,5);
});

test('legacy plan endpoint refuses unsafe storage without exposing contents',async t=>{
 const root=fixture(t),previous=process.env.QA_ENG_DIR;process.env.QA_ENG_DIR=root;
 let server;
 try{
  ({server}=await import('../dashboard/server.mjs'));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const get=slug=>fetch(origin+'/api/clients/'+slug+'/plans');
  saveTestPlan(root,'alpha',plan('P-1'));
  assert.equal((await (await get('alpha')).json()).plans[0].id,'P-1');
  fs.symlinkSync(path.join(root,'alpha','test-plans.json'),path.join(root,'beta','test-plans.json'));
  const denied=await get('beta');assert.equal(denied.status,400);
  assert.deepEqual(await denied.json(),{error:'PLAN_REVIEW_REQUIRED'});
 }finally{
  if(server?.listening)await new Promise(resolve=>server.close(resolve));
  if(previous===undefined)delete process.env.QA_ENG_DIR;else process.env.QA_ENG_DIR=previous;
 }
});

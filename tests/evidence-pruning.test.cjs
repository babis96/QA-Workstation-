'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {planPrune,pruneDir}=require('../lib/evidence.cjs');
const script=path.resolve(__dirname,'../scripts/prune-evidence.mjs');

function fixture(t){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-prune-test-'));
 fs.chmodSync(root,0o700);
 const dir=path.join(root,'evidence');fs.mkdirSync(dir,{mode:0o700});
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const put=(name,days=45,body='sample')=>{
  const file=path.join(dir,name);
  fs.mkdirSync(path.dirname(file),{recursive:true,mode:0o700});
  fs.writeFileSync(file,body,{mode:0o600});
  const time=(Date.now()-days*864e5)/1000;fs.utimesSync(file,time,time);return file;
 };
 const cli=(args,env={})=>spawnSync(process.execPath,[script,...args],{
  encoding:'utf8',env:{...process.env,QA_PRIVATE_EVIDENCE_ROOT:root,...env}
 });
 return {root,dir,put,cli};
}

test('preview preserves files and execution requires an exact private plan',t=>{
 const {root,dir,put}=fixture(t);
 const old=put('old/a.txt'),fresh=put('fresh/b.txt',2);
 const plan=planPrune(dir,{root,days:30});
 assert.deepEqual(plan.files.map(f=>f.file),['evidence/old/a.txt']);
 assert.equal(pruneDir(dir,{root,days:30}).length,1);
 assert.throws(()=>pruneDir(dir,{root,days:30,dryRun:false}),/PRUNE_PLAN_MISMATCH/);
 assert.throws(()=>pruneDir(dir,{root,days:30,dryRun:false,expectedPlanSha256:'wrong'}),/PRUNE_PLAN_MISMATCH/);
 assert.ok(fs.existsSync(old)&&fs.existsSync(fresh));
 assert.equal(pruneDir(dir,{root,days:30,dryRun:false,expectedPlanSha256:plan.sha256}).length,1);
 assert.ok(!fs.existsSync(old)&&fs.existsSync(fresh));
});

test('stale plans, unsafe links and unscoped directories are rejected',t=>{
 const {root,dir,put}=fixture(t),old=put('a.txt');
 const plan=planPrune(dir,{root,days:30});
 fs.writeFileSync(old,'modified');
 assert.throws(()=>pruneDir(dir,{root,days:30,dryRun:false,expectedPlanSha256:plan.sha256}),/PRUNE_PLAN_MISMATCH/);
 assert.ok(fs.existsSync(old));
 assert.throws(()=>planPrune(root,{root,days:30}),/Μη επιτρεπτός/);
 assert.throws(()=>planPrune(os.tmpdir(),{root,days:30}),/Μη επιτρεπτός/);
 assert.throws(()=>planPrune(dir,{root,days:0}),/θετικός/);
 const link=path.join(dir,'link');fs.symlinkSync(old,link);
 assert.throws(()=>planPrune(dir,{root,days:30}),/SYMLINK/);
 fs.unlinkSync(link);fs.linkSync(old,link);
 assert.throws(()=>planPrune(dir,{root,days:30}),/UNSAFE_ENTRY/);
});

test('CLI retains exclusive intent and receipt and refuses collisions',t=>{
 const {root,dir,put,cli}=fixture(t),old=put('a.txt');
 const preview=cli([dir,'--days','30','--list']);
 assert.equal(preview.status,0,preview.stderr);
 const plan=JSON.parse(preview.stdout);
 assert.equal(plan.status,'PREVIEW');assert.equal(plan.count,1);assert.ok(fs.existsSync(old));
 const log=path.join(root,'receipt.json');
 const args=[dir,'--days','30','--execute','--plan-sha256',plan.planSha256,'--log',log];
 const result=cli(args);assert.equal(result.status,0,result.stderr);
 assert.equal(JSON.parse(fs.readFileSync(log)).status,'COMPLETED');
 assert.equal(JSON.parse(fs.readFileSync(log+'.intent.json')).status,'PLANNED');
 assert.equal(fs.statSync(log).mode&0o077,0);
 assert.equal(fs.statSync(log+'.intent.json').mode&0o077,0);
 assert.ok(!fs.existsSync(old));
 const second=put('a.txt');
 const next=JSON.parse(cli([dir,'--days','30']).stdout);
 const collision=cli([dir,'--days','30','--execute','--plan-sha256',next.planSha256,'--log',log]);
 assert.notEqual(collision.status,0);assert.ok(fs.existsSync(second));
});

test('CLI rejects missing root, missing approval and unsafe log locations',t=>{
 const {root,dir,put,cli}=fixture(t),old=put('a.txt');
 assert.notEqual(cli([dir,'--days','30'],{QA_PRIVATE_EVIDENCE_ROOT:''}).status,0);
 assert.notEqual(cli([dir,'--days','30','--execute']).status,0);
 const plan=JSON.parse(cli([dir,'--days','30']).stdout);
 for(const log of [path.join(dir,'receipt.json'),path.join(os.tmpdir(),'receipt.json')]){
  assert.notEqual(cli([dir,'--days','30','--execute','--plan-sha256',plan.planSha256,'--log',log]).status,0);
 }
 assert.ok(fs.existsSync(old));
});

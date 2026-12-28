'use strict';
// This suite is executed on a real Windows runner by retest-hub.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawn,spawnSync}=require('node:child_process');
const {once}=require('node:events');
const {pathToFileURL}=require('node:url');
const privatePath=require('../lib/windows-private-path.cjs');
const {acquireWindowsComparisonLock}=require('../lib/windows-comparison-lock.cjs');

test('Windows private comparison enforces DACL and recovers a terminated writer',{timeout:120000},async t=>{
 assert.equal(process.platform,'win32','This test requires a native Windows runner');
 const root=privatePath.makePrivateTempDirectory(path.join(os.tmpdir(),'qa-windows-private-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const file=path.join(root,'report.json'),lock=path.join(root,'writer.sqlite');
 fs.writeFileSync(file,'{"findings":{}}',{mode:0o600});
 privatePath.assertWindowsPrivatePath(root,'directory');
 privatePath.assertWindowsPrivatePath(file,'file');
 const {readPrivateArtifact}=await import('../lib/private-artifact-files.mjs');
 assert.equal(readPrivateArtifact(file,1000).toString(),'{"findings":{}}');
 const {withPrivateComparisonState}=await import('../lib/private-comparison-state.mjs');
 const state=path.join(root,'state.json');
 const value=withPrivateComparisonState(state,{write:true},saved=>({state:{...saved,findings:{}},value:'written'}));
 assert.equal(value,'written');
 assert.deepEqual(JSON.parse(readPrivateArtifact(state,1000)),{findings:{}});

 const modulePath=pathToFileURL(path.resolve(__dirname,'../lib/windows-comparison-lock.cjs')).href;
 const code="import lock from "+JSON.stringify(modulePath)+";"+
  "lock.acquireWindowsComparisonLock(process.argv[1]);process.stdout.write('READY\\n');setInterval(()=>{},1000);";
 const child=spawn(process.execPath,['--input-type=module','-e',code,lock],{stdio:['ignore','pipe','pipe']});
 t.after(()=>{if(child.exitCode===null)child.kill();});
 const ready=await Promise.race([
  once(child.stdout,'data').then(([data])=>data.toString()),
  once(child,'exit').then(([code])=>{throw Error('LOCK_CHILD_EXIT '+code);})
 ]);
 assert.match(ready,/READY/);
 assert.throws(()=>acquireWindowsComparisonLock(lock),/PRIVATE_ARTIFACT_BUSY/);
 const ended=once(child,'exit');child.kill();await ended;
 const lease=acquireWindowsComparisonLock(lock);lease.release();lease.release();
 const grant=spawnSync(path.join(process.env.SystemRoot,'System32','icacls.exe'),[file,'/grant','*S-1-1-0:R'],{encoding:'utf8',timeout:15000});
 assert.equal(grant.status,0,grant.stderr);
 assert.throws(()=>readPrivateArtifact(file,1000),/WINDOWS_PRIVATE_PATH_INVALID/);
});

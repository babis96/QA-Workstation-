import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {executeBoundaryCases} from '../lib/ecja-local-boundary-worker.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
function fixture(t) {
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-output-cli-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 return dir;
}
function run(script,args,options={}) {
 return spawnSync(process.execPath,[path.join(root,'scripts',script),...args],
  {cwd:root,encoding:'utf8',timeout:120000,...options});
}

test('owned boundary worker scrubs canaries and rejects invalid case selection',async()=>{
 await assert.rejects(executeBoundaryCases(['ECJA-T999']),/BOUNDARY_PLAN_INVALID/);
 const rows=await executeBoundaryCases(['ECJA-T119','ECJA-T120']);
 assert.deepEqual(rows.map(r=>r.status),['observed-local','observed-local']);
});

test('staging commands refuse missing authority without creating output',t=>{
 const dir=fixture(t),input=path.join(dir,'missing.json'),output=path.join(dir,'output.json');
 const grant=run('qbe-staging-grant.mjs',[input,input,output]);
 assert.equal(grant.status,2);assert.match(grant.stderr,/STAGING_INTERACTIVE_APPROVAL_REQUIRED/);
 const execute=run('qbe-authorized-staging.mjs',[input,dir,output]);
 assert.equal(execute.status,2);
 assert.deepEqual(fs.readdirSync(dir),[]);
});

test('offline reinstall checks isolated cleanup and rejects divergent trees',t=>{
 const dir=fixture(t),bin=path.join(dir,'bin'),tmp=path.join(dir,'tmp'),cache=path.join(dir,'cache');
 for(const p of [bin,tmp,cache])fs.mkdirSync(p,{mode:0o700});
 const npm=path.join(bin,'npm');
 fs.writeFileSync(npm,`#!${process.execPath}
const path=require('node:path');
const command=process.argv[2];
if(command==='config')console.log(process.env.QA_FAKE_NPM_CACHE);
else if(command==='ci')process.exit(0);
else if(command==='ls')console.log(JSON.stringify({path:process.cwd(),
 dependencies:{fixture:{version:process.env.QA_FAKE_NPM_MODE==='different'&&path.basename(process.cwd())==='2'?'2':'1'}}}));
else process.exit(1);
`,{mode:0o700});
 const env={...process.env,PATH:bin+path.delimiter+process.env.PATH,TMPDIR:tmp,QA_FAKE_NPM_CACHE:cache};
 const good=run('check-runtime-offline-reinstall.mjs',[],{env});
 assert.equal(good.status,0,good.stderr);
 assert.equal(JSON.parse(good.stdout).installs,2);
 assert.deepEqual(fs.readdirSync(tmp),[]);
 const bad=run('check-runtime-offline-reinstall.mjs',[],{env:{...env,QA_FAKE_NPM_MODE:'different'}});
 assert.equal(bad.status,2);assert.match(bad.stderr,/DEPENDENCY_TREE_MISMATCH/);
 assert.deepEqual(fs.readdirSync(tmp),[]);
});

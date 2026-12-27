import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
function temp(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-pdfdetach-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));return dir;
}
function metadata(dir){
 fs.writeFileSync(path.join(dir,'package.json'),JSON.stringify({packageManager:'npm@11.2.0'}));
 fs.writeFileSync(path.join(dir,'package-lock.json'),JSON.stringify({lockfileVersion:3,packages:{'node_modules/playwright':{version:'1.66.1'}}}));
}
test('pdfdetach version exit 99 is accepted only with its version banner',t=>{
 const root=temp(t);metadata(root);
 const bin=path.join(root,'bin');fs.mkdirSync(bin);
 const executable=(name,body)=>fs.writeFileSync(path.join(bin,name),'#!/bin/sh\n'+body+'\n',{mode:0o755});
 executable('npm','printf "11.2.0\\n"');
 executable('fc-match','printf "Noto Sans"');
 for(const name of ['pdfinfo','pdftotext','pdftoppm','pdffonts','pdfimages'])
  executable(name,'printf "'+name+' version 25.0.0\\n" >&2');
 const moduleUrl=new URL('../lib/runtime-preflight.mjs',import.meta.url).href;
 const code=`import {auditRuntime} from ${JSON.stringify(moduleUrl)};
 const browsers={version:'1.66.1',...Object.fromEntries(['chromium','firefox','webkit'].map(n=>[n,{executablePath:()=>'/browser/'+n}]))};
 console.log(JSON.stringify(auditRuntime({root:process.argv[1],nodeVersion:'24.0.0',loadBrowsers:()=>browsers,isExecutable:()=>true}))); `;
 function run(body){
  executable('pdfdetach',body);
  const result=spawnSync(process.execPath,['--input-type=module','-e',code,root],{encoding:'utf8',env:{...process.env,PATH:bin}});
  assert.equal(result.status,0,result.stderr);return JSON.parse(result.stdout);
 }
 const valid=run('printf "pdfdetach version 25.03.0\\n" >&2; exit 99');
 assert.equal(valid.ready,true);assert.deepEqual(valid.pdfTools.pdfdetach,{present:true,version:'25.03.0'});
 for(const body of ['printf "missing library\\n" >&2; exit 99','printf "pdfdetach version 25.03.0\\n" >&2; exit 1']){
  const result=run(body);assert.equal(result.ready,false);
  assert.ok(result.issues.includes('PDF_TOOL_MISSING_PDFDETACH'));
 }
});

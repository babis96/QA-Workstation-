import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {auditRuntime} from '../lib/runtime-preflight.mjs';

const script=fileURLToPath(new URL('../scripts/qa-node.sh',import.meta.url));
function temp(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa runtime '));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));return dir;
}
function install(dir,name,version){
 const bin=path.join(dir,'.local','opt',name,'bin');fs.mkdirSync(bin,{recursive:true});
 const node=path.join(bin,'node');
 fs.writeFileSync(node,'#!/bin/sh\nprintf "%s\\n" "'+version+'"\n',{mode:0o755});
 return node;
}
function clean(home,args){
 return spawnSync('/usr/bin/bash',['--noprofile','--norc',script,...args],{
  env:{HOME:home,PATH:'/usr/bin:/bin'},encoding:'utf8',timeout:10000});
}
function metadata(dir){
 fs.writeFileSync(path.join(dir,'package.json'),JSON.stringify({packageManager:'npm@11.2.0'}));
 fs.writeFileSync(path.join(dir,'package-lock.json'),JSON.stringify({lockfileVersion:3,packages:{'node_modules/playwright':{version:'1.66.1'}}}));
}
const browsers=version=>({version,...Object.fromEntries(['chromium','firefox','webkit'].map(n=>[n,{executablePath:()=>'/browser/'+n}]))});
const probe=(name)=>({ok:true,output:name==='npm'?'11.2.0':name==='fc-match'?'Noto Sans':name.includes('python')?'pypdf 6.21.4':'version 25.0.0'});

test('a clean shell resolves the newest existing Node 24 twice without installation',t=>{
 const home=temp(t);
 install(home,'older','v24.9.9');const selected=install(home,'newer','v24.10.0');
 install(home,'unsupported','v22.99.0');install(home,'broken','invalid');
 for(let i=0;i<2;i++){
  const r=clean(home,['--resolve']);assert.equal(r.status,0,r.stderr);assert.equal(r.stdout.trim(),selected);
 }
});
test('a persistent Node can run in a clean shell and a missing installation fails closed',t=>{
 const home=temp(t);const missing=clean(home,['--resolve']);
 assert.equal(missing.status,1);assert.match(missing.stderr,/No installation was attempted/);
 const bin=path.join(home,'.local','opt','node-real','bin');fs.mkdirSync(bin,{recursive:true});
 fs.symlinkSync(process.execPath,path.join(bin,'node'));
 const r=clean(home,['-p','process.versions.node']);
 assert.equal(r.status,0,r.stderr);assert.equal(r.stdout.trim(),process.versions.node);
});
test('runtime audit records lockfile tools and browser presence without claiming launches',t=>{
 const root=temp(t);metadata(root);
 const r=auditRuntime({root,nodeVersion:'24.10.0',probe,isExecutable:()=>true,loadBrowsers:()=>browsers('1.66.1')});
 assert.equal(r.ready,true);assert.deepEqual(r.issues,[]);
 assert.equal(r.playwright.browsers.chromium.launchVerified,false);
 assert.equal(r.npm.pinned,'11.2.0');
 assert.equal(r.pdfParser.present,true);
 assert.equal(r.pdfTools.pdfinfo.version,'25.0.0');
});
test('runtime audit blocks mismatched versions missing tools browsers and fonts',t=>{
 const root=temp(t);metadata(root);
 const r=auditRuntime({root,nodeVersion:'22.0.0',loadBrowsers:()=>browsers('1.57.0'),
  isExecutable:p=>!p.endsWith('webkit'),
  probe:name=>({ok:!['pdfinfo'].includes(name),output:name==='npm'?'10.0.0':name==='fc-match'?'Other Font':'version 25.0.0'})});
 for(const issue of ['NODE_24_REQUIRED','NPM_VERSION_MISMATCH','PLAYWRIGHT_VERSION_MISMATCH',
  'BROWSER_MISSING_WEBKIT','PDF_TOOL_MISSING_PDFINFO','NOTO_SANS_UNAVAILABLE'])assert.ok(r.issues.includes(issue),issue);
 assert.equal(r.ready,false);
});

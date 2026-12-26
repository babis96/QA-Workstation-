#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {buildLegacyCrosswalk} from '../lib/legacy-crosswalk.mjs';

const [mode,...extra]=process.argv.slice(2);
if(!['--check','--print'].includes(mode)||extra.length)throw Error('Usage: audit-legacy-crosswalk.mjs --check|--print');
const root=fs.realpathSync(fileURLToPath(new URL('..',import.meta.url)));
const git=(...args)=>execFileSync('git',args,{cwd:root,maxBuffer:8*1024*1024});
const tracked=new Set(git('ls-files','-z').toString('utf8').split('\0'));
function read(rel){
 if(!tracked.has(rel))throw Error('UNTRACKED_SOURCE '+rel);
 const file=fs.realpathSync(path.join(root,rel)),relative=path.relative(root,file);
 if(relative==='..'||relative.startsWith('..'+path.sep)||path.isAbsolute(relative)||!fs.statSync(file).isFile())
  throw Error('SOURCE_OUTSIDE_REPOSITORY '+rel);
 return fs.readFileSync(file,'utf8');
}
const json=rel=>JSON.parse(read(rel));
const manifest=json('config/product-legacy-sources.json'),documents={};
for(const source of manifest.sources){
 if(!/^[a-f0-9]{40}$/.test(source.commit)||!/^[A-Za-z0-9_./-]+$/.test(source.path)||
  source.path.split('/').includes('..')||source.path.startsWith('/')||documents[source.key]!==undefined)
  throw Error('INVALID_LEGACY_PIN '+source.key);
 if(source.snapshot&&(!/^config\/legacy-source-snapshots\/[A-Za-z0-9._-]+$/.test(source.snapshot)))throw Error('INVALID_SNAPSHOT '+source.key);
 const bytes=source.snapshot?Buffer.from(read(source.snapshot),'utf8'):git('show',source.commit+':'+source.path);
 if(createHash('sha256').update(bytes).digest('hex')!==source.sha256)throw Error('LEGACY_PIN_MISMATCH '+source.key);
 documents[source.key]=bytes.toString('utf8');
}
const reviews={};
for(let i=1;i<=8;i++){
 const id='FIX-'+String(i).padStart(3,'0');
 reviews[id]=json('.backlog/reviews/'+id+'.json');
}
const report=buildLegacyCrosswalk({manifest,documents,reviews,
 trace:json('config/product-traceability.json'),checkpoints:json('config/product-checkpoints.json')});
const serialized=JSON.stringify(report,null,2)+'\n';
if(mode==='--print')process.stdout.write(serialized);
else{
 if(read('config/product-legacy-crosswalk.json')!==serialized)throw Error('STALE_LEGACY_CROSSWALK');
 console.log('LEGACY_CROSSWALK_CHECK '+JSON.stringify(report.summary));
}

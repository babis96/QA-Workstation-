import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {newAsterOutput,writeAsterOutput,writeAsterJson} from '../lib/aster-private-output.mjs';
import ArenaReporter from '../scripts/aster-arena-reporter.mjs';
import NativeReporter from '../scripts/aster-native-reporter.mjs';
import OriginReporter from '../scripts/aster-origin-reporter.mjs';

function fixture(work){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-aster-private-'));
 const publicDir=path.join(root,'public');fs.mkdirSync(publicDir,{mode:0o755});
 try{return work(root,publicDir);}finally{fs.rmSync(root,{recursive:true,force:true});}
}
test('Aster output rejects public directories links and existing files',()=>fixture((root,publicDir)=>{
 const file=path.join(root,'report.json'),alias=path.join(root,'alias');
 assert.throws(()=>newAsterOutput(path.join(publicDir,'report.json')),/PRIVATE_OUTPUT_DIRECTORY/);
 fs.symlinkSync(root,alias,'dir');
 assert.throws(()=>newAsterOutput(path.join(alias,'report.json')),/SYMLINK/);
 assert.equal(writeAsterJson(file,{status:'observed'}),file);
 assert.equal(fs.statSync(file).mode&0o077,0);
 assert.throws(()=>writeAsterOutput(file,Buffer.from('replacement')),/EXISTS/);
 assert.deepEqual(JSON.parse(fs.readFileSync(file)),{status:'observed'});
 fs.symlinkSync(file,path.join(root,'linked.json'));
 assert.throws(()=>newAsterOutput(path.join(root,'linked.json')),/SYMLINK/);
}));
test('Aster reporters write scoped private results and reject public destinations',()=>fixture((root,publicDir)=>{
 const names=['ASTER_ARENA_OUTPUT','ASTER_ARENA_ORIGIN','ASTER_ARENA_PLAN','ASTER_NATIVE_OUTPUT','ASTER_ORIGIN_OUTPUT'];
 const previous=Object.fromEntries(names.map(k=>[k,process.env[k]]));
 const origin='http://127.0.0.1:8123',caseId='123e4567-e89b-42d3-a456-426614174000',plan=path.join(root,'plan.json');
 fs.writeFileSync(plan,JSON.stringify({version:1,targets:[{caseId,url:origin+'/arena/t/'+caseId,api:origin+'/api/arena/target/'+caseId}]}),{mode:0o600});
 try{
  Object.assign(process.env,{ASTER_ARENA_ORIGIN:origin,ASTER_ARENA_PLAN:plan,
   ASTER_ARENA_OUTPUT:path.join(root,'arena.json'),ASTER_NATIVE_OUTPUT:path.join(root,'native.json'),ASTER_ORIGIN_OUTPUT:path.join(root,'origin.json')});
  new ArenaReporter().onEnd();new NativeReporter().onEnd({status:'passed'});new OriginReporter().onEnd({status:'passed'});
  for(const name of ['arena.json','arena.json.native.json','native.json','origin.json']){
   assert.equal(fs.statSync(path.join(root,name)).mode&0o077,0);
   JSON.parse(fs.readFileSync(path.join(root,name)));
  }
  process.env.ASTER_NATIVE_OUTPUT=path.join(publicDir,'native.json');
  process.env.ASTER_ORIGIN_OUTPUT=path.join(publicDir,'origin.json');
  process.env.ASTER_ARENA_OUTPUT=path.join(publicDir,'arena.json');
  assert.throws(()=>new NativeReporter().onEnd({status:'passed'}),/PRIVATE_OUTPUT_DIRECTORY/);
  assert.throws(()=>new OriginReporter().onEnd({status:'passed'}),/PRIVATE_OUTPUT_DIRECTORY/);
  assert.throws(()=>new ArenaReporter().onEnd(),/PRIVATE_OUTPUT_DIRECTORY/);
  assert.deepEqual(fs.readdirSync(publicDir),[]);
 }finally{for(const k of names)if(previous[k]===undefined)delete process.env[k];else process.env[k]=previous[k];}
}));
test('design proof rejects a public destination before starting a browser',()=>fixture((root,publicDir)=>{
 const script=fileURLToPath(new URL('../scripts/render-premium-design-proof.mjs',import.meta.url));
 const result=spawnSync(process.execPath,[script,path.join(publicDir,'proof.pdf')],{encoding:'utf8'});
 assert.notEqual(result.status,0);assert.match(result.stderr,/PRIVATE_OUTPUT_DIRECTORY/);
 assert.equal(fs.existsSync(path.join(publicDir,'proof.pdf')),false);
}));

test('Aster commands reject public destinations before any browser work',()=>fixture((root,publicDir)=>{
 const origin='http://127.0.0.1:8123',caseId='123e4567-e89b-42d3-a456-426614174000';
 const plan=path.join(root,'plan.json');
 fs.writeFileSync(plan,JSON.stringify({version:1,targets:[{caseId,url:origin+'/arena/t/'+caseId,api:origin+'/api/arena/target/'+caseId}]}),{mode:0o600});
 const script=name=>fileURLToPath(new URL('../scripts/'+name+'.mjs',import.meta.url));
 const out=path.join(publicDir,'report.json');
 for(const [name,args] of [
  ['aster-arena-run',['--plan',plan,'--origin',origin,'--out',out]],
  ['aster-native-suites',['--plan',plan,'--origin',origin,'--out',out]],
  ['aster-origin-checks',['--origin',origin,'--out',out]],
  ['aster-visual-run',['--plan',plan,'--origin',origin,'--reference',origin+'/arena/t/123e4567-e89b-42d3-a456-426614174001','--out',out]]
 ]){
  const result=spawnSync(process.execPath,[script(name),...args],{encoding:'utf8',timeout:15000});
  assert.notEqual(result.status,0,name);assert.match(result.stderr,/PRIVATE_OUTPUT_DIRECTORY/,name);
 }
 assert.deepEqual(fs.readdirSync(publicDir),[]);
}));

test('Aster delegated writers remain in the export inventory',async()=>{
 const {exportInventory}=await import('../lib/phase-eh-export-audit.mjs');
 const root=fileURLToPath(new URL('../',import.meta.url));
 const paths=new Set(exportInventory(root).map(row=>row.path));
 for(const name of ['lib/aster-private-output.mjs','scripts/aster-arena-reporter.mjs',
  'scripts/aster-native-reporter.mjs','scripts/aster-origin-reporter.mjs','scripts/aster-visual-run.mjs',
  'scripts/aster-native-suites.mjs','scripts/aster-origin-checks.mjs','scripts/render-premium-design-proof.mjs'])
  assert.ok(paths.has(name),name);
});

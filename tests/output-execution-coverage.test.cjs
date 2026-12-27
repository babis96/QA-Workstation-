'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {spawnSync}=require('node:child_process');
const {classifyOutputCoverage,groupOutputTests,requireObservedOutputs,requirePinnedOutputReport}=require('../lib/output-execution-coverage.cjs');

test('coverage distinguishes called symbols from loaded modules and unrelated files',()=>{
 const root=path.resolve('/tmp/qa-coverage-example'),target='lib/output.cjs';
 const record={result:[{url:pathToFileURL(path.join(root,target)).href,functions:[
  {functionName:'',ranges:[{count:1}]},{functionName:'publish',ranges:[{count:1}]},
  {functionName:'unused',ranges:[{count:0}]}]}]};
 assert.equal(classifyOutputCoverage([record],{root,target,witness:'publish'}),'symbol-observed');
 assert.equal(classifyOutputCoverage([record],{root,target,witness:'unused'}),'module-observed');
 assert.equal(classifyOutputCoverage([record],{root,target:'lib/other.cjs',witness:'publish'}),'unobserved');
 assert.throws(()=>classifyOutputCoverage([{}],{root,target,witness:'publish'}),/RECORD_INVALID/);
 assert.throws(()=>classifyOutputCoverage([],{root,target:'../escape'}),/INPUT_INVALID/);
});

test('coverage observes actual Node calls without treating unused functions as executed',()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-coverage-test-'));
 try{
  const file=path.join(root,'sample.cjs'),dir=path.join(root,'coverage');fs.mkdirSync(dir);
  fs.writeFileSync(file,'function called(){return 42;}function unused(){return 7;}module.exports={called,unused};\n');
  const child=spawnSync(process.execPath,['-e','require(process.argv[1]).called()',file],
   {encoding:'utf8',env:{...process.env,NODE_V8_COVERAGE:dir}});
  assert.equal(child.status,0,child.stderr);
  const records=fs.readdirSync(dir).filter(n=>n.endsWith('.json')).map(n=>JSON.parse(fs.readFileSync(path.join(dir,n),'utf8')));
  assert.equal(classifyOutputCoverage(records,{root,target:'sample.cjs',witness:'called'}),'symbol-observed');
  assert.equal(classifyOutputCoverage(records,{root,target:'sample.cjs',witness:'unused'}),'module-observed');
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

test('coverage groups bind each row to its exact named test',()=>{
 const rows=[
  {id:'a',test:{path:'tests/a.test.cjs',name:'first'}},
  {id:'b',test:{path:'tests/a.test.cjs',name:'second'}},
  {id:'c',test:{path:'tests/a.test.cjs',name:'first'}},
  {id:'d',test:{path:'tests/b.test.cjs',name:'first'}}
 ];
 const groups=groupOutputTests(rows);
 assert.deepEqual(groups.map(g=>g.rows.map(r=>r.id)),[['a','c'],['b'],['d']]);
 assert.throws(()=>groupOutputTests([...rows,rows[0]]),/ROWS_INVALID/);
 assert.throws(()=>groupOutputTests([{id:'e',test:{path:'x',name:''}}]),/ROWS_INVALID/);
});
test('output coverage rejects missing duplicate and unobserved reviewed paths',()=>{
 const rows=[{id:'OUT-001'},{id:'OUT-002'}];
 assert.equal(requireObservedOutputs([
  {id:'OUT-001',status:'symbol-observed'},{id:'OUT-002',status:'module-observed'}],rows),true);
 for(const results of [
  [{id:'OUT-001',status:'symbol-observed'}],
  [{id:'OUT-001',status:'symbol-observed'},{id:'OUT-001',status:'module-observed'}],
  [{id:'OUT-001',status:'symbol-observed'},{id:'OUT-002',status:'unobserved'}],
  [{id:'OUT-001',status:'symbol-observed'},{id:'OUT-003',status:'module-observed'}]
 ])assert.throws(()=>requireObservedOutputs(results,rows),/OUTPUT_COVERAGE_/);
});

test('output coverage replay rejects a changed report or receipt',()=>{
 const {createHash}=require('node:crypto');
 const report={version:2,rows:[{id:'OUT-001',status:'symbol-observed'}]};
 const digest=createHash('sha256').update(JSON.stringify(report)).digest('hex');
 const proof={report,primaryReceipt:digest,independentReceipt:digest};
 assert.equal(requirePinnedOutputReport(report,undefined),true);
 assert.equal(requirePinnedOutputReport(report,proof),true);
 assert.throws(()=>requirePinnedOutputReport({...report,version:3},proof),/REPLAY_MISMATCH/);
 assert.throws(()=>requirePinnedOutputReport(report,{...proof,independentReceipt:'0'.repeat(64)}),/REPLAY_MISMATCH/);
});

test('behavior witnesses reject module loading in place of a call or entrypoint',()=>{
 const {classifyBehaviorWitness,requireBehaviorWitnesses}=require('../lib/output-execution-coverage.cjs');
 const root='/fixture',target='lib/target.mjs';
 const records=[{result:[{url:'file:///fixture/lib/target.mjs',
  functions:[{functionName:'',ranges:[{count:1}]},{functionName:'publish',ranges:[{count:0}]}]}]}];
 assert.equal(classifyBehaviorWitness(records,[],{root,target,witness:{kind:'function',name:'publish'}}),'unobserved');
 assert.equal(classifyBehaviorWitness(records,[target],{root,target,witness:{kind:'entry'}}),'entry-executed');
 records[0].result[0].functions[1].ranges[0].count=1;
 assert.equal(classifyBehaviorWitness(records,[],{root,target,witness:{kind:'function',name:'publish'}}),'function-called');
 assert.throws(()=>requireBehaviorWitnesses([{id:'A',status:'unobserved'}],[{id:'A'}],{A:{kind:'entry'}}),/UNOBSERVED/);
});

test('entry witness records actual Node entrypoints and forwards only audit context',()=>{
 const parent=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-output-coverage-'));
 const dir=fs.mkdtempSync(path.join(parent,'suite-'));
 const root=path.resolve(__dirname,'..'),preload=path.join(__dirname,'helpers/output-entry-witness.cjs');
 const target=path.join(__dirname,'helpers/coverage-child-fixture.cjs');
 const nestedTmp=path.join(parent,'nested-tmp');fs.mkdirSync(nestedTmp,{mode:0o700});
 const env={PATH:process.env.PATH,NODE_V8_COVERAGE:dir,NODE_OPTIONS:'--require='+JSON.stringify(preload)};
 try{
  const code='const {spawnSync}=require("node:child_process");const r=spawnSync(process.execPath,[process.argv[1]],'+
   '{env:{PATH:process.env.PATH,TMPDIR:process.argv[2]},encoding:"utf8"});if(r.status!==0)throw Error(r.stderr);console.log(r.stdout);';
  const child=spawnSync(process.execPath,['-e',code,target,nestedTmp],{env,encoding:'utf8'});
  assert.equal(child.status,0,child.stderr);assert.match(child.stdout,/LEGACY_COVERAGE_OK/);
  const entries=fs.readdirSync(dir).filter(n=>n.endsWith('.entry')).map(n=>fs.readFileSync(path.join(dir,n),'utf8'));
  assert.ok(entries.includes(path.relative(root,target).split(path.sep).join('/')));
  fs.readdirSync(dir).forEach(n=>fs.unlinkSync(path.join(dir,n)));
  const evalOnly=spawnSync(process.execPath,['-e','console.log("eval")',target],{env,encoding:'utf8'});
  assert.equal(evalOnly.status,0);
  assert.deepEqual(fs.readdirSync(dir).filter(n=>n.endsWith('.entry')),[]);
 }finally{fs.rmSync(parent,{recursive:true,force:true});}
});

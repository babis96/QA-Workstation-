'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {spawnSync}=require('node:child_process');
const {classifyOutputCoverage,groupOutputTests}=require('../lib/output-execution-coverage.cjs');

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

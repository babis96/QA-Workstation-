import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../',import.meta.url));
const dir = fs.mkdtempSync(path.join(os.tmpdir(),'qa-history-'));
const env={...process.env,QA_REPORT_SITE:'Same Shop',QA_SYNTHETIC_DEMO:'1'};
for(const k of ['QA_MANUAL_FILE','GITHUB_OUTPUT','QA_PRIVATE_RENDER_ROOT','QBE_LOCAL_POLICY'])delete env[k];
const dashboard = (extra={}) => execFileSync(process.execPath,[path.join(root,'dashboard.mjs')],{cwd:dir,env:{...env,...extra},stdio:'pipe'});
const scope=(client,environment='fixture',id='journey')=>({client,environment,origin:'http://127.0.0.1',id,variant:'M',revision:'1'});
function row(client,title,status,environment,id) {
  return {title,tests:[{projectName:'desktop',status,annotations:[{type:'checkout-scope',description:JSON.stringify(scope(client,environment,id))}],results:[status==='unexpected'?{status:'failed',error:{message:'evidence'}}:{status:'passed'}]}]};
}
function write(specs,stamp) {
  fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify({stats:{startTime:'2026-12-19T00:00:0'+stamp+'Z'},suites:[{title:'Same Shop · checkout',specs}]}));
}
const history=()=>JSON.parse(fs.readFileSync(path.join(dir,'docs/history.json')));
try {
  fs.copyFileSync(path.join(root,'dashboard.template.html'),path.join(dir,'dashboard.template.html'));
  fs.mkdirSync(path.join(dir,'docs'),{mode:0o700});
  fs.writeFileSync(path.join(dir,'docs/history.json'),JSON.stringify([{t:'2026-12-18T00:00:00Z',fails:[]}]));
  write([row('A','old title','unexpected','fixture','one'),row('A','old title','unexpected','fixture','two')],1);
  dashboard();
  assert.equal(history().at(-1).openFindings.length,2);
  write([row('A','old title','unexpected','fixture','one'),row('B','old title','unexpected','fixture','two')],2);
  assert.throws(()=>dashboard(),/Ανάμειξη/);
  write([row('A','renamed','expected','fixture','one'),row('A','renamed','unexpected','fixture','two')],2);
  dashboard();
  let last=history().at(-1);
  assert.equal(last.fixed.length,1); assert.equal(last.openFindings.length,1);
  assert.ok(last.fixed[0].includes('"one"')); assert.ok(last.openFindings[0].includes('"two"'));
  dashboard(); assert.equal(history().length,3); assert.equal(history().at(-1).fixed.length,1);
  write([row('A','old title','unexpected','fixture','one'),row('A','old title','unexpected','fixture','two')],1);
  assert.throws(()=>dashboard(),/Παλαιά εκτέλεση/);
  assert.equal(history().length,3);
  write([row('A','same title','expected'),row('A','same title','expected','production')],3);
  assert.throws(()=>dashboard({QA_REPORT_SITE:'Same Shop'}),/Ανάμειξη/);
  // New report with comparable performance observations; changed browser version forbids comparison.
  function perf(browser,ttfb,stamp) {
    const sample={target:'/product',origin:'http://127.0.0.1',client:'A',environment:'fixture',engine:'chromium',browser,measurementType:'lab',fieldData:false,project:'desktop',config:{},n:3,thresholds:{lcp:4000,cls:.25,ttfb:500},runs:[1,2,3].map(()=>({lcp:100,cls:0,ttfb})),medians:{lcp:100,cls:0,ttfb}};
    write([{title:'perf',tests:[{projectName:'desktop',status:'expected',results:[{status:'passed'}],annotations:[{type:'checkout-scope',description:JSON.stringify(scope('A'))},{type:'performance-samples',description:JSON.stringify(sample)}]}]}],stamp);
    dashboard(); return history().at(-1).performance[0];
  }
  assert.ok(perf('v1',100,4).comparison.reason);
  assert.equal(perf('v1',150,5).comparison.delta.ttfb,50);
  assert.ok(perf('v2',160,6).comparison.reason);
  console.log('PASS · stable finding identity, old history, duplicate protection, isolation and comparable metrics');
} finally {fs.rmSync(dir,{recursive:true,force:true});}

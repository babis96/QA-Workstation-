import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=fileURLToPath(new URL('../',import.meta.url));
const scope={client:'fixture',environment:'local',origin:'http://localhost',id:'checkout',variant:'default'};
const id=JSON.stringify([...Object.values(scope),'chromium']);
const req={id,project:'chromium'};
function run(t,{approved=true,change={},requirements=[req],tests=[{status:'expected',results:[{status:'passed'}]}]}={}){
 const dir=mkdtempSync(join(tmpdir(),'qa-dashboard-'));
 t.after(()=>rmSync(dir,{recursive:true,force:true}));
 const results=JSON.stringify({stats:{startTime:'2026-01-01T00:00:00Z'},suites:[{title:'Fixture',
  specs:tests.map((x,i)=>({title:'checkout '+i,tests:[{...x,projectName:'chromium',
   annotations:[{type:'checkout-scope',description:JSON.stringify(scope)}]}]}))}]});
 writeFileSync(join(dir,'results.json'),results);
 writeFileSync(join(dir,'dashboard.template.html'),readFileSync(join(root,'dashboard.template.html')));
 const env={...process.env,QA_REPORT_SITE:'Fixture',QA_SYNTHETIC_DEMO:'1'};
 for(const k of ['QA_APPROVED_COVERAGE_FILE','QA_MANUAL_FILE','GITHUB_OUTPUT'])delete env[k];
 if(approved){env.QA_APPROVED_COVERAGE_FILE=join(dir,'approved.json');writeFileSync(env.QA_APPROVED_COVERAGE_FILE,JSON.stringify({site:'Fixture',runKey:createHash('sha256').update(results).digest('hex'),requirements,...change}));}
 const p=spawnSync(process.execPath,[join(root,'dashboard.mjs')],{cwd:dir,env,encoding:'utf8'});
 const output=join(dir,'docs/index.html');
 return {p,exists:existsSync(output),data:()=>JSON.parse(readFileSync(output,'utf8').match(/const D = (.*);/)[1])};
}
test('missing approval never reports coverage',t=>{const r=run(t,{approved:false});assert.equal(r.p.status,0,r.p.stderr);assert.equal(r.data().competitiveCoverage,null);});
test('approved scope retains missing requirements',t=>{const r=run(t,{requirements:[req,{id:'missing',project:'firefox'}]});assert.equal(r.p.status,0,r.p.stderr);assert.equal(r.data().competitiveCoverage.executedCoverage,0.5);assert.equal(r.data().competitiveCoverage.counts.untested,1);});
test('wrong run fails closed',t=>{const r=run(t,{change:{runKey:'wrong'}});assert.notEqual(r.p.status,0);assert.match(r.p.stderr,/COVERAGE_SCOPE_MISMATCH/);assert.equal(r.exists,false);});
test('unexpected result dominates duplicate pass',t=>{const r=run(t,{tests:[{status:'expected',results:[{status:'passed'}]},{status:'unexpected',results:[{status:'failed'}]}]});assert.equal(r.p.status,0,r.p.stderr);assert.equal(r.data().competitiveCoverage.counts.failed,1);});
test('out of scope fails closed',t=>{const r=run(t,{requirements:[]});assert.notEqual(r.p.status,0);assert.match(r.p.stderr,/OUT_OF_SCOPE_OBSERVATION/);assert.equal(r.exists,false);});

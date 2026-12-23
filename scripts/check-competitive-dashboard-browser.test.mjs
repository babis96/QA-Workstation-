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
 const results=JSON.stringify({stats:{startTime:'2026-01-01T00:00:00Z'},suites:[{title:'Fixture',specs:[{title:'checkout',tests:tests.map(x=>({...x,projectName:'chromium',annotations:[{type:'checkout-scope',description:JSON.stringify(scope)}]}))}]}]});
 writeFileSync(join(dir,'results.json'),results);
 writeFileSync(join(dir,'dashboard.template.html'),readFileSync(join(root,'dashboard.template.html')));
 const env={...process.env,QA_REPORT_SITE:'Fixture'};
 for(const k of ['QA_APPROVED_COVERAGE_FILE','QA_MANUAL_FILE','GITHUB_OUTPUT'])delete env[k];
 if(approved){env.QA_APPROVED_COVERAGE_FILE=join(dir,'approved.json');writeFileSync(env.QA_APPROVED_COVERAGE_FILE,JSON.stringify({site:'Fixture',runKey:createHash('sha256').update(results).digest('hex'),requirements,...change}));}
 const p=spawnSync(process.execPath,[join(root,'dashboard.mjs')],{cwd:dir,env,encoding:'utf8'});
 const output=join(dir,'docs/index.html');
 return {output,p,exists:existsSync(output),data:()=>JSON.parse(readFileSync(output,'utf8').match(/const D = (.*);/)[1])};
}
import {chromium} from 'playwright';
import {pathToFileURL} from 'node:url';
for (const approved of [true,false]) {
 test('Chromium renders '+(approved?'approved coverage':'unavailable coverage'),async t=>{
  const r=run(t,{approved,requirements:[req,{id:'missing',project:'firefox'}]});
  assert.equal(r.p.status,0,r.p.stderr);
  const browser=await chromium.launch();
  try {
   const context=await browser.newContext({serviceWorkers:'block'});
   await context.route('**/*',route=>route.request().url().startsWith('file:')?route.continue():route.abort());
   const page=await context.newPage();
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(pathToFileURL(r.output).href);
   await page.locator('#app[data-ready=true]').waitFor({timeout:5000});
   const panel=page.locator('#app > section').first();
   assert.equal(await panel.textContent(),approved?'Approved checkout scope: 2 | Executed: 50.0% | Passed: 1 | Failed: 0 | Blocked: 0 | Skipped: 0 | Untested: 1':'Approved checkout coverage: not available');
   assert.equal(await panel.isVisible(),true);
   assert.deepEqual(errors,[]);
  } finally {await browser.close();}
 });
}

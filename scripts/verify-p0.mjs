import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { evaluateReportContract } from '../dashboard/report-contract.mjs';
import { comparePixels, evaluateVisualBaseline } from '../dashboard/visual-baseline.mjs';
import { digest } from '../dashboard/report-view.mjs';

const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-p0-'));
process.env.QA_ENG_DIR=root;
const { server }=await import('../dashboard/server.mjs');
const shop=http.createServer((req,res)=>{res.end('[]')});
async function listen(s) {
  s.listen(0,'127.0.0.1');
  await once(s,'listening');
  return 'http://127.0.0.1:'+s.address().port;
}
try {
  const baseUrl=await listen(shop);
  const policyFile=path.join(root,'fixture-policy.json');
  fs.writeFileSync(policyFile,JSON.stringify({scope:{tenantId:'alpha',orderId:'order_a',runId:'run_a'},
    targetOrigin:baseUrl,storePath:path.join(root,'fixture-state.sqlite'),request:{requests:150,bytes:20000000,costCents:0,
    freeVerified:true,pages:1,durationMs:30000},limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
  process.env.QBE_LOCAL_POLICY=policyFile;
  const api=await listen(server);
  const report=slug=>fetch(api+'/report?slug='+slug);
  const clients=async()=> (await (await fetch(api+'/api/clients')).json()).clients;
  assert.equal((await report('unknown')).status,404);
  assert.equal((await fetch(api+'/report')).status,404);
  const cfg={slug:'alpha',name:'Alpha',baseUrl,hasApprovedPlan:true,plannedTotal:1,
    requiredIds:['CATALOG'],apiChecks:[{name:'CATALOG',path:'/catalog',expectedStatus:200}]};
  const intake=data=>fetch(api+'/api/run/intake',{method:'POST',
    headers:{'content-type':'application/json',origin:api},body:JSON.stringify(data)});
  const draft={slug:cfg.slug,name:cfg.name,baseUrl:cfg.baseUrl};
  assert.equal((await intake(draft)).status,200);
  assert.equal((await intake(draft)).status,409);
  assert.equal((await intake({...draft,slug:'beta',name:'Beta'})).status,200);
  assert.equal((await report('alpha')).status,404);
  const dir=path.join(root,'alpha');
  // Synthetic operator-approved fixture for the isolated CLI test.
  fs.writeFileSync(path.join(dir,'client-config.json'),JSON.stringify(cfg));
  const summary=path.join(dir,'reports','client-summary.json');
  const save=data=>fs.writeFileSync(summary,JSON.stringify(data));
  async function audit() {
    const child=spawn(process.execPath,['scripts/run-client-audit.mjs',path.join(dir,'client-config.json')],{stdio:'ignore'});
    return (await once(child,'close'))[0];
  }
  assert.equal(await audit(),0);
  const data=JSON.parse(fs.readFileSync(summary));
  assert.equal(data.decision,'GO');
  assert.equal((await clients()).find(c=>c.slug==='alpha').decision,'GO');
  const html=await (await report('alpha')).text();
  assert.match(html,/CATALOG/);
  assert.match(html,/>GO</);
  assert.doesNotMatch(html,/Demo Shop|fakestoreapi|API-PRODUCT|data:image|\{\{/i);
  assert.equal((await report('beta')).status,404);
  const raw={...data,rows:undefined,checks:[{id:'CATALOG',status:'PASS'}]};
  save(raw);
  assert.match(await (await report('alpha')).text(),/>GO</);
  for (const patch of [{plannedTotal:10},{hasApprovedPlan:false},{requiredIds:['OTHER']},
    ...['SKIP','BLOCKED','ERROR','READY_TO_RUN','UNKNOWN'].map(status=>({checks:[{id:'CATALOG',status}]}))]) {
    save({...raw,...patch});
    assert.match(await (await report('alpha')).text(),/>INCOMPLETE</);
    assert.equal((await clients()).find(c=>c.slug==='alpha').decision,'INCOMPLETE');
  }
  for(const patch of [{slug:'beta'},{client:'Beta'},{rows:[]},{hasForeignRun:true},
    {rows:[...data.rows,...data.rows]},{rows:[{id:'A',status:'PASS',details:'synthetic_pii'}]}]) {
    save({...data,...patch});
    assert.equal((await report('alpha')).status,404);
  }
  const visual=path.join(dir,'visual-baseline');
  fs.mkdirSync(visual,{mode:0o700});
  const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
  const file=path.join(visual,'desktop-home.png');
  fs.writeFileSync(file,png,{mode:0o600});
  save({...data,referenceHash:digest(png)});
  assert.match(await (await report('alpha')).text(),/data:image/);
  assert.equal((await fetch(api+'/api/clients/beta/baseline')).status,404);
  fs.appendFileSync(file,'modified');
  assert.doesNotMatch(await (await report('alpha')).text(),/data:image/);
  assert.equal(comparePixels([0,0,0,255,1,1,1,255],[0,0,0,255,1,1,2,255]),50);
  const x={width:10,height:10,browser:'chromium'};
  assert.equal(evaluateVisualBaseline({baseline:x,candidate:x}).status,'DIFF_UNCOMPUTED');
  assert.equal(evaluateReportContract({...raw,clientName:'Alpha',checks:[{id:'A',status:'FAIL'}]}).policyDecision,'NO-GO');
  for(const [status,total,code] of [[200,10,2],[404,1,1]]) {
    fs.writeFileSync(path.join(dir,'client-config.json'),JSON.stringify({...cfg,plannedTotal:total,
      apiChecks:[{name:'CATALOG',path:'/catalog',expectedStatus:status}]}));
    assert.equal(await audit(),code);
    const verdict=code===2?'INCOMPLETE':'NO-GO';
    assert.equal(JSON.parse(fs.readFileSync(summary)).decision,verdict);
    assert.ok((await (await report('alpha')).text()).includes('>'+verdict+'<'));
  }
  console.log('P0 HTTP, CLI, export, isolation and pixel checks passed');
} finally {
  server.close(); shop.close();
  fs.rmSync(root,{recursive:true,force:true});
}

const {reconcile,evidenceContext}=await import('../dashboard/report-evidence.mjs');
const order={expectedCents:5000,apiCents:5100,uiCents:5100,currency:'EUR'};
assert.equal(reconcile({money:order,status:'PASS'}).status,'FAIL');
assert.equal(reconcile({money:{...order,uiCents:null},status:'PASS'}).status,'ERROR');
const profile={slug:'a',name:'A',baseUrl:'https://shop.invalid',environment:'local',scopeRevision:1,build:'fixed'};
const proof={id:'SHOP',path:'/product',method:'GET',scopeHash:'a'.repeat(64)};
const previous={...profile,client:'A',runId:'past',context:{...profile,build:'broken'},rows:[{...proof,status:'FAIL'}]};
assert.equal(evidenceContext(profile,[],previous).retests[0].state,'Not retested');
assert.equal(evidenceContext(profile,[{...proof,status:'PASS'}],previous).retests[0].state,'Passed on retest');
assert.equal(evidenceContext(profile,[{...proof,status:'PASS',path:'/other'}],previous).retests[0].state,'Not retested');
assert.equal(evidenceContext({...profile,slug:'b'},[],previous).retests,undefined);

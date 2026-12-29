import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const script=fileURLToPath(new URL('../scripts/competitive-financial-runner.mjs',import.meta.url));
test('financial output requires private inputs, exact scope and typed observations',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-financial-private-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const results=path.join(root,'results.json'),observation=path.join(root,'observation.json'),out=path.join(root,'financial.json');
 const raw=Buffer.from('{"suites":[]}');
 fs.writeFileSync(results,raw,{mode:0o600});
 const expected={currency:'EUR',precision:2,subtotalMinor:4999,discountMinor:0,shippingMinor:500,taxMinor:0,totalMinor:5499};
 const valid={site:'Fixture',runKey:createHash('sha256').update(raw).digest('hex'),
  rules:{currency:'EUR',precision:2,lines:[{unitMinor:4999,quantity:1}],shippingMinor:500},
  ui:{...expected,totalMinor:5500},api:expected};
 const save=value=>fs.writeFileSync(observation,JSON.stringify(value),{mode:0o600});
 const run=(target=out)=>spawnSync(process.execPath,[script,results,observation],{
  env:{...process.env,QA_REPORT_SITE:'Fixture',QA_FINANCIAL_FILE:target},encoding:'utf8'});
 save({...valid,site:'Other'});
 let p=run();assert.equal(p.status,2);assert.match(p.stderr,/FINANCIAL_SCOPE_MISMATCH/);
 assert.equal(fs.existsSync(out),false);
 save({...valid,ui:{...expected,totalMinor:{private:'CANARY_PRIVATE'}}});
 p=run();assert.equal(p.status,2);assert.match(p.stderr,/FINANCIAL_OBSERVATION_INVALID/);
 assert.doesNotMatch(p.stdout+p.stderr,/CANARY_PRIVATE/);
 save(valid);fs.chmodSync(observation,0o644);
 p=run();assert.equal(p.status,2);assert.equal(fs.existsSync(out),false);
 fs.chmodSync(observation,0o600);
 const publicDir=path.join(root,'public');fs.mkdirSync(publicDir,{mode:0o755});fs.chmodSync(publicDir,0o755);
 p=run(path.join(publicDir,'financial.json'));assert.equal(p.status,2);
 p=run();assert.equal(p.status,0,p.stderr);
 const bytes=fs.readFileSync(out),evidence=JSON.parse(bytes);
 assert.equal(fs.statSync(out).mode&0o077,0);
 assert.deepEqual(evidence.rows,[{field:'totalMinor',source:'ui',expected:5499,actual:5500}]);
 assert.equal(run().status,2);assert.deepEqual(fs.readFileSync(out),bytes);
});

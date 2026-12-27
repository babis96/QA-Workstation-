import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
for(const runner of ['run-api-contracts','run-playwright-smoke','run-a11y-audit','run-perf-budget']){
 test(runner+' fails closed without policy',()=>{
  const env={...process.env,QA_TARGET_URL:'http://127.0.0.1:1'};
  delete env.QBE_LOCAL_POLICY;
  const r=spawnSync(process.execPath,['scripts/'+runner+'.mjs'],{env,encoding:'utf8',timeout:15000});
  assert.equal(r.status,1,r.stderr);
  assert.match(r.stderr,/QBE_RESERVATION_POLICY_REQUIRED/);
 });
}

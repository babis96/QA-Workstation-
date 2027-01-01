import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {clientRenderEnvironment,isLoopbackReportFixture} from '../lib/client-render-environment.mjs';

const origin='http://127.0.0.1:1234';
const result=(scope={environment:'local',origin},type='checkout-scope')=>
 ({annotations:[{type,description:JSON.stringify(scope)}]});
const report=(...tests)=>({suites:[{suites:[{specs:[{tests}]}]}]});
const policy={target:origin+'/'};
const config={site:'Shop',stage:'/private/stage',scopeDigest:'a'.repeat(64),
 policyPath:'/private/policy.json',lang:'el'};

test('real client rendering ignores inherited report paths, credentials and browser overrides',()=>{
 const env=clientRenderEnvironment({PATH:'/bin',HOME:'/home/operator',
  QA_SYNTHETIC_DEMO:'1',QA_EH_CHROMIUM:'/untrusted/browser',
  QA_APPROVED_COVERAGE_FILE:'/other/client.json',QA_RETEST_ROOT:'/other/root',
  QA_EXPLORATORY_REPORT_ROOT:'/other/root',QA_MANUAL_FILE:'/other/notes',
  QBE_LOCAL_POLICY:'/other/policy',GITHUB_OUTPUT:'/public/output',
  NODE_OPTIONS:'--require=/untrusted/preload',AWS_SECRET_ACCESS_KEY:'secret'},config);
 assert.deepEqual(env,{PATH:'/bin',HOME:'/home/operator',QBE_LOCAL_POLICY:config.policyPath,
  QA_REPORT_SITE:'Shop',QA_REPORT_LANG:'el',QA_PREMIUM_REPORT:'1',
  QA_PRIVATE_RENDER_ROOT:config.stage,QA_PRIVATE_RENDER_SCOPE_DIGEST:config.scopeDigest});
});

test('synthetic browser overrides require a complete matching loopback fixture',()=>{
 assert.equal(isLoopbackReportFixture(report(result(),result({environment:'fixture',origin},'fixture-render-scope')),policy),true);
 assert.equal(isLoopbackReportFixture(report(),policy),false);
 assert.equal(isLoopbackReportFixture(report(result()),{target:'https://shop.example/'}),false);
 assert.equal(isLoopbackReportFixture(report(result()),{target:'http://127.0.0.1:1234/path'}),false);
 for(const scope of [
  {environment:'staging',origin},
  {environment:'local',origin:'http://127.0.0.1:9999'},
  {environment:'local',origin:'https://shop.example'},
  {environment:'local',origin:'http://user@127.0.0.1:1234'}
 ])assert.equal(isLoopbackReportFixture(report(result(),result(scope)),policy),false);
 assert.equal(isLoopbackReportFixture(report({annotations:[]}),policy),false);
 assert.equal(isLoopbackReportFixture(report({annotations:[
  {type:'checkout-scope',description:'{'},
 ]}),policy),false);
 assert.equal(isLoopbackReportFixture(report({annotations:[
  ...result().annotations,...result().annotations
 ]}),policy),false);
 const env=clientRenderEnvironment({QA_EH_CHROMIUM:'/tmp/diagnostic'}, {...config,synthetic:true});
 assert.equal(env.QA_SYNTHETIC_DEMO,'1');
 assert.equal(env.QA_EH_CHROMIUM,'/tmp/diagnostic');
});

test('a real staging report rejects a synthetic override before creating delivery files',t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-render-scope-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const write=(name,value)=>{
  const file=path.join(dir,name);
  fs.writeFileSync(file,JSON.stringify(value),{mode:0o600});return file;
 };
 const scope=write('scope.json',{target:'https://shop.example/'});
 const policy=write('policy.json',{testScopePath:scope,scope:{tenantId:'shop',orderId:'order',runId:'run'}});
 const input=write('results.json',{suites:[{specs:[{tests:[result({
  environment:'staging',origin:'https://shop.example'})]}]}]});
 const script=fileURLToPath(new URL('../scripts/client-report.mjs',import.meta.url));
 const child=spawnSync(process.execPath,[script,input,'Shop',path.join(dir,'delivery')],{
  env:{...process.env,QBE_LOCAL_POLICY:policy,QA_SYNTHETIC_DEMO:'1',QA_EH_CHROMIUM:'/untrusted/browser'},
  encoding:'utf8',timeout:15000
 });
 assert.equal(child.status,1);
 assert.deepEqual(fs.readdirSync(dir).sort(),['policy.json','results.json','scope.json']);
});

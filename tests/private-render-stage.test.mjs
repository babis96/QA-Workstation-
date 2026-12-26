import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {requirePrivateClientRender} from '../lib/private-render-stage.mjs';
import delivery from '../lib/qbe-delivery.cjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const scope={client:'shop',environment:'local',origin:'http://127.0.0.1',id:'cart',variant:'default'};
function fixture(t){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-render-guard-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const stage=fs.mkdtempSync(path.join(dir,'.qa-export-'));
 const results=JSON.stringify({stats:{startTime:'2026-12-26T12:00:00Z',expected:1},suites:[{title:'Shop · cart',
  specs:[{title:'Cart',tests:[{projectName:'chromium',status:'expected',results:[{status:'passed'}],
   annotations:[{type:'checkout-scope',description:JSON.stringify(scope)}]}]}]}]});
 const testScope={target:'http://127.0.0.1/',paths:['/cart']};
 const scopeFile=path.join(dir,'scope.json'),policy=path.join(dir,'policy.json');
 fs.writeFileSync(scopeFile,JSON.stringify(testScope),{mode:0o600});
 fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'shop',orderId:'order_a',runId:'run_a'},testScopePath:scopeFile}),{mode:0o600});
 fs.writeFileSync(path.join(stage,'results.json'),results,{mode:0o600});
 const env={QA_PRIVATE_RENDER_ROOT:stage,QA_PRIVATE_RENDER_SCOPE_DIGEST:delivery.canonicalScopeDigest(testScope),QBE_LOCAL_POLICY:policy};
 return {dir,stage,results,runKey:sha(results),env,scopeFile,policy};
}
function cleanEnv(extra={}){
 const env={...process.env};
 for(const k of Object.keys(env))if(/^(?:QA_|QBE_|GITHUB_)/.test(k))delete env[k];
 return {...env,...extra};
}
test('client rendering refuses unbound output before creating public files',t=>{
 const f=fixture(t);
 fs.copyFileSync(path.join(root,'dashboard.template.html'),path.join(f.dir,'dashboard.template.html'));
 fs.writeFileSync(path.join(f.dir,'results.json'),f.results);
 assert.throws(()=>execFileSync(process.execPath,[path.join(root,'dashboard.mjs')],{
  cwd:f.dir,env:cleanEnv({QA_REPORT_SITE:'Shop'}),stdio:'pipe'}),/CLIENT_RENDER_PRIVATE_STAGE_REQUIRED/);
 assert.equal(fs.existsSync(path.join(f.dir,'docs')),false);
});
test('private stage binds the policy scope and exact result bytes',t=>{
 const f=fixture(t),args={cwd:f.stage,site:'Shop',runKey:f.runKey,scopes:[scope],env:f.env};
 assert.equal(requirePrivateClientRender(args),'private-stage');
 assert.throws(()=>requirePrivateClientRender({...args,env:{...f.env,QA_PRIVATE_RENDER_SCOPE_DIGEST:'0'.repeat(64)}}),/PRIVATE_STAGE_REQUIRED/);
 assert.throws(()=>requirePrivateClientRender({...args,cwd:f.dir}),/PRIVATE_STAGE_REQUIRED/);
 fs.writeFileSync(f.scopeFile,JSON.stringify({target:'changed'}));
 assert.throws(()=>requirePrivateClientRender(args),/PRIVATE_STAGE_REQUIRED/);
 fs.writeFileSync(f.scopeFile,JSON.stringify({target:'http://127.0.0.1/',paths:['/cart']}));
 fs.writeFileSync(path.join(f.stage,'results.json'),'changed');
 assert.throws(()=>requirePrivateClientRender(args),/PRIVATE_STAGE_REQUIRED/);
});
test('a bound private stage renders and a synthetic demo cannot target a remote scope',t=>{
 const f=fixture(t);
 fs.copyFileSync(path.join(root,'dashboard.template.html'),path.join(f.stage,'dashboard.template.html'));
 execFileSync(process.execPath,[path.join(root,'dashboard.mjs')],{cwd:f.stage,
  env:cleanEnv({...f.env,QA_REPORT_SITE:'Shop'}),stdio:'pipe'});
 assert.ok(fs.statSync(path.join(f.stage,'docs','index.html')).size>0);
 const args={cwd:f.dir,site:'Shop',runKey:f.runKey,env:{QA_SYNTHETIC_DEMO:'1'}};
 assert.equal(requirePrivateClientRender({...args,scopes:[scope]}),'synthetic');
 assert.throws(()=>requirePrivateClientRender({...args,scopes:[{...scope,origin:'https://shop.example'}]}),/PRIVATE_STAGE_REQUIRED/);
 assert.throws(()=>requirePrivateClientRender({...args,scopes:[]}),/PRIVATE_STAGE_REQUIRED/);
});

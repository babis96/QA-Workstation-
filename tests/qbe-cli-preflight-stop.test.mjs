import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import storeModule from '../lib/qbe-store.cjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';

const run=promisify(execFile);
const cli=fileURLToPath(new URL('../scripts/phase-eh-live.mjs',import.meta.url));
test('direct fixture CLI refuses open review before any request',{timeout:30000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-cli-stop-'));
 const db=path.join(dir,'state.sqlite'),policy=path.join(dir,'policy.json'),config=path.join(dir,'config.json');
 const hits=[],server=http.createServer((req,res)=>{hits.push(req.url);res.end('fixture');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port,scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',
  expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[origin],scope,maxPages:10};
 const digest='a'.repeat(64),store=storeModule.openStore(db);
 t.after(async()=>{store.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));
  fs.rmSync(dir,{recursive:true,force:true});});
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:db,targetOrigin:origin,
  request:{requests:20,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
 fs.writeFileSync(config,JSON.stringify({scope,target:origin,permission,cases:[{id:'cart',path:'/cart',selector:'#total'}]}),{mode:0o600});
 store.saveOnboardingResult(scope,{state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,
  authorizationDigest:digest,preflightVerified:true,exceptions:[{code:'review',status:'open'}]});
 const attempt=()=>run(process.execPath,[cli,'--run',config],{
  env:{...process.env,QBE_LOCAL_POLICY:policy},timeout:10000});
 async function denied(){
  await assert.rejects(attempt(),error=>error.code!==0&&
   /fixture_execution_approval_required/.test(error.stderr)&&!/Local QA session:/.test(error.stdout));
  assert.deepEqual(hits,[]);
 }
 await denied();
 assert.throws(()=>store.approveFixtureExecution(scope,digest,'reviewer'),/exceptions_open/);
 assert.equal(store.resolveOnboardingException(scope,0,'reviewer'),true);
 // Resolving an exception alone does not grant execution.
 await denied();
 assert.equal(store.getFixtureProgress(scope),null);
});

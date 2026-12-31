import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {reservedPreflightHead} from '../scripts/preflight.mjs';
const exec=promisify(execFile);
test('readiness and HEAD preflight deny missing or foreign scope without contact',async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-preflight-scope-'));
 const old=process.env.QBE_LOCAL_POLICY,hits=[];
 const server=http.createServer((req,res)=>{hits.push(req.url);res.writeHead(302,{location:'/other'});res.end();});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>{server.closeAllConnections();server.close();fs.rmSync(dir,{recursive:true,force:true});
  if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;});
 const origin='http://127.0.0.1:'+server.address().port,policy=path.join(dir,'policy.json');
 delete process.env.QBE_LOCAL_POLICY;
 const cli=()=>exec(process.execPath,['scripts/run-readiness.mjs',origin,'--json'],{env:{...process.env}});
 await assert.rejects(reservedPreflightHead(origin),/QBE_RESERVATION_POLICY_REQUIRED/);
 await assert.rejects(cli(),e=>e.code===3&&JSON.parse(e.stdout).runnable===false);
 fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'tenant',orderId:'order',runId:'run'},
  targetOrigin:'http://127.0.0.1:1',storePath:path.join(dir,'db.sqlite'),
  request:{requests:3,bytes:1000,costCents:0,freeVerified:true},limits:{requests:10,bytes:10000,active:1}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 await assert.rejects(reservedPreflightHead(origin),/QBE_TARGET_BINDING_REQUIRED/);
 await assert.rejects(cli(),e=>e.code===3&&JSON.parse(e.stdout).runnable===false);
 assert.deepEqual(hits,[]);
 const data=JSON.parse(fs.readFileSync(policy));data.targetOrigin=origin;fs.writeFileSync(policy,JSON.stringify(data));
 await assert.rejects(cli(),e=>e.code===3&&JSON.parse(e.stdout).runnable===false);
 assert.deepEqual(hits,['/']);
});

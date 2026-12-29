import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import notify from '../lib/notify.cjs';
test('notification posts require an owned loopback server and refuse redirects',async t=>{
 let requests=0;
 const server=http.createServer((req,res)=>{
  requests++;
  if(req.url==='/redirect'){res.writeHead(302,{location:'/other'});res.end();}
  else{res.writeHead(200);res.end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>server.close());
 const url='http://127.0.0.1:'+server.address().port;
 await assert.rejects(notify.post(url+'/safe',{}),/SERVER_REQUIRED/);
 await assert.rejects(notify.post('https://example.invalid/',{},server),/SERVER_REQUIRED/);
 assert.equal(requests,0);
 assert.equal(await notify.post(url+'/safe',{text:'fixture'},server),200);
 await assert.rejects(notify.post(url+'/redirect',{},server));
 assert.equal(requests,2);
});
test('dry-run notification input must be private',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-notify-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const file=path.join(root,'events.json');
 fs.writeFileSync(file,JSON.stringify({events:[{id:'x',type:'new',severity:'critical',title:'Fixture'}]}),{mode:0o644});
 // The negative fixture must stay publicly readable even under umask 077.
 fs.chmodSync(file,0o644);
 const cli=fileURLToPath(new URL('../scripts/notify.mjs',import.meta.url));
 const run=()=>spawnSync(process.execPath,[cli,'--events',file],{encoding:'utf8'});
 const denied=run();assert.notEqual(denied.status,0);assert.doesNotMatch(denied.stdout,/Fixture/);
 fs.chmodSync(file,0o600);
 const allowed=run();assert.equal(allowed.status,0,allowed.stderr);assert.match(allowed.stdout,/DRY-RUN/);
});

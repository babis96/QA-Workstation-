import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync,spawnSync } from 'node:child_process';
import { mkdtempSync,readFileSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer,request } from 'node:https';
import { once } from 'node:events';
import { requestPinnedRest } from '../../lib/universal-qa/authorized-rest.mjs';

test('HTTPS transport validates a real TLS certificate against a local test server',async t=>{
  if(spawnSync('openssl',['version']).status!==0){t.skip('OpenSSL is unavailable');return;}
  const dir=mkdtempSync(join(tmpdir(),'uqa-tls-'));let server;
  try{
    const key=join(dir,'key.pem'),cert=join(dir,'cert.pem');
    execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','1',
      '-subj','/CN=api.example.com','-addext','subjectAltName=DNS:api.example.com','-keyout',key,'-out',cert],
      {stdio:'ignore'});
    const ca=readFileSync(cert);
    server=createServer({key:readFileSync(key),cert:ca},(req,res)=>{
      assert.equal(req.method,'GET');assert.equal(req.url,'/health');
      res.writeHead(200,{'content-type':'application/json'});res.end('{"ready":true}');
    });
    server.listen(0,'127.0.0.1');await once(server,'listening');
    const transport=trusted=>({lookup:async()=>[{address:'93.184.216.34',family:4}],
      request(options,callback){
        assert.equal(options.rejectUnauthorized,true);
        options.lookup('api.example.com',{},(err,address)=>{assert.ifError(err);assert.equal(address,'93.184.216.34');});
        // Only this test maps the pinned address to an isolated local TLS server.
        return request({...options,port:server.address().port,...(trusted?{ca}:{}),
          lookup:(_host,opts,cb)=>opts?.all?cb(null,[{address:'127.0.0.1',family:4}]):cb(null,'127.0.0.1',4)},callback);
      }});
    const args={origin:'https://api.example.com',path:'/health',maxBytes:1000,signal:AbortSignal.timeout(5000)};
    const r=await requestPinnedRest(args,transport(true));
    assert.equal(r.status,200);assert.deepEqual(JSON.parse(r.body),{ready:true});
    await assert.rejects(requestPinnedRest(args,transport(false)),/self.signed|certificate/i);
  }finally{if(server?.listening)await new Promise(r=>server.close(r));rmSync(dir,{recursive:true,force:true});}
});

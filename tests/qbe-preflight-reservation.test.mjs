import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {reservedPreflightHead} from '../scripts/preflight.mjs';
test('online preflight without policy sends no HTTP requests',async()=>{
  let hits=0;
  const server=createServer((req,res)=>{hits++;res.end();});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const previous=process.env.QBE_LOCAL_POLICY;
  delete process.env.QBE_LOCAL_POLICY;
  try {
    await assert.rejects(reservedPreflightHead('http://127.0.0.1:'+server.address().port),/QBE_RESERVATION_POLICY_REQUIRED/);
    await assert.rejects(reservedPreflightHead('https://example.com'),/QBE_EXTERNAL_EXECUTION_BLOCKED/);
    assert.equal(hits,0);
  } finally {
    if(previous!==undefined) process.env.QBE_LOCAL_POLICY=previous;
    await new Promise(resolve=>server.close(resolve));
  }
});

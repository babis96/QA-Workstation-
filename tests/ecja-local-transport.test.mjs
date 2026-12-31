import test from 'node:test';
import assert from 'node:assert/strict';
import {runLocalTransportCoverage} from '../lib/ecja-local-transport-runner.mjs';
test('owned TLS observes mixed content and rejects untrusted certificates without bypass', {timeout:120000},async()=>{
 const r=await runLocalTransportCoverage({engines:['chromium']});
 assert.equal(r.complete,false);
 assert.ok(r.rows.every(x=>x.projects[0].status==='observed'),JSON.stringify(r.rows.map(x=>[x.id,x.projects[0].reason])));
 assert.equal(r.rows[0].projects[0].evidence.result.mixedScriptExecuted,false);
 assert.equal(r.rows[1].projects[0].evidence.result.bypass,false);
 await assert.rejects(runLocalTransportCoverage({url:'https://example.invalid'}),/TLS_PLAN_INVALID/);
});

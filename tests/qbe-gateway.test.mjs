import test from 'node:test';
import assert from 'node:assert/strict';
import {assertFixtureTarget} from '../lib/qbe-execution-gateway.mjs';
test('fixture gateway accepts numeric loopback only',()=>{
 for(const url of ['http://127.0.0.1:8080/a','http://[::1]:8080/a']) assert.ok(assertFixtureTarget(url));
 for(const url of ['https://example.com','http://localhost','http://127.0.0.1.example.com','http://127.0.0.1@example.com','http://user:pass@127.0.0.1','file:///tmp/test','http://169.254.169.254','http://192.168.1.1']) assert.throws(()=>assertFixtureTarget(url));
});

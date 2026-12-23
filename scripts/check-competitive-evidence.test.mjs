import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {evidenceBundle} from '../lib/competitive-evidence.mjs';
const runKey='a'.repeat(64),site='Fixture',entry={id:'e1',findingId:'f1',runKey,site,text:'Authorization: Bearer synthetic-secret\npassword=demo123\nknown-secret'};
const build=(entries=[entry])=>evidenceBundle({runKey,site,entries,secrets:['known-secret']});
test('redacts injected secrets and hashes exported text',()=>{const r=build();assert.doesNotMatch(JSON.stringify(r),/synthetic-secret|demo123|known-secret/);assert.equal(r.items[0].sha256,createHash('sha256').update(r.items[0].body).digest('hex'));assert.equal(r.items[0].findingId,'f1');});
test('rejects foreign run and site',()=>{assert.throws(()=>build([{...entry,runKey:'b'.repeat(64)}]));assert.throws(()=>build([{...entry,site:'Other'}]));});
test('rejects duplicate IDs and unsupported binary content',()=>{assert.throws(()=>build([entry,entry]));assert.throws(()=>build([{...entry,text:Buffer.from('secret')}]));});

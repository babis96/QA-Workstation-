import test from 'node:test';
import assert from 'node:assert/strict';
import {localBoundaryCaseIds,runLocalBoundaryCoverage} from '../lib/ecja-local-boundary-runner.mjs';
test('local boundary worker observes all fixed API and safety contracts without external authority',{timeout:60000},async()=>{
 const ids=localBoundaryCaseIds(),rows=await runLocalBoundaryCoverage({ids});
 assert.equal(ids.length,14);assert.deepEqual(rows.map(r=>r.id),ids);
 assert.ok(rows.every(r=>r.status==='observed-local'&&r.evidence.scope==='owned-local-boundary'&&/^[a-f0-9]{64}$/.test(r.evidence.sha256)));
 await assert.rejects(runLocalBoundaryCoverage({ids:['ECJA-T999']}));
 await assert.rejects(runLocalBoundaryCoverage({ids:['ECJA-T102','ECJA-T102']}));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {classifyFailure} from '../lib/competitive-triage.mjs';
// Authored challenge set, separate from existing regression fixtures; not customer data.
const cases=[
 ['environment','Navigation failed: net::ERR_NAME_NOT_RESOLVED at fixture.invalid'],
 ['environment','browserType.launch: executable missing'],
 ['test_issue','locator.click: strict mode violation: 2 matching controls'],
 ['test_issue','SyntaxError: unexpected token in test helper'],
 ['real_bug','FINANCIAL checkout MISMATCH: expected 4999 actual 5001'],
 ['real_bug','PAYMENT-ORDER-AMOUNT expected 1200 got 1300'],
 ['real_bug','API-HEADER X-Stock-Version missing'],
 ['real_bug','CRM-RECEIPT-MISSING after fixture checkout'],
 ['unknown','Checkout button disappeared after changing delivery address'],
 ['unknown','Expected 3 search results but found 2'],
 ['unknown','Timeout waiting for account summary'],
 ['unknown','Unexpected stock count after changing quantity']
];
test('separate labeled synthetic triage challenge never confirms or dismisses findings',()=>{
 const rows=cases.map(([expected,err])=>({expected,result:classifyFailure({err,status:'unexpected'})}));
 assert.equal(rows.filter(r=>r.expected===r.result.category).length,cases.length);
 assert.ok(rows.every(r=>r.result.confirmed===false&&!r.result.dismissed));
 const retry=classifyFailure({err:'PAYMENT-ORDER-AMOUNT',status:'flaky'});
 assert.equal(retry.category,'flaky');assert.equal(retry.confirmed,false);
});

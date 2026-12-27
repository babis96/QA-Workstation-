import test from 'node:test';
import assert from 'node:assert/strict';
import {formatTrackerPayload} from '../scripts/export-tracker.mjs';
test('tracker payload requires matching explicit tenant and safe evidence',()=>{
 const bug={id:'fixture',clientId:'tenant-a',status:'FAIL',observation:'Synthetic layout issue'};
 for(const provider of ['github','jira','linear']){
  assert.ok(formatTrackerPayload(provider,'tenant-a',bug));
  assert.throws(()=>formatTrackerPayload(provider,'tenant-b',bug),/TENANT/);
  assert.throws(()=>formatTrackerPayload(provider,'tenant-a',{...bug,clientId:undefined}),/TENANT/);
  assert.throws(()=>formatTrackerPayload(provider,'tenant-a',{...bug,observation:'Bearer synthetic-token'}),/PRIVACY/);
 }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {draftOnboarding} from '../lib/competitive-onboarding.mjs';
test('permission expiry is validated and never grants execution',()=>{
 const scope={tenantId:'alpha',orderId:'order-a'},input={...scope,url:'https://example.invalid/'};
 assert.ok(draftOnboarding(input,scope).exceptions.includes('permission-expiry-missing'));
 assert.ok(draftOnboarding({...input,permissionExpiry:'2000-01-01T00:00:00Z'},scope).exceptions.includes('permission-expired'));
 assert.throws(()=>draftOnboarding({...input,permissionExpiry:'2026-02-30T00:00:00Z'},scope),/INVALID_EXPIRY/);
 const future=draftOnboarding({...input,permissionExpiry:'2099-01-01T00:00:00Z'},scope);
 assert.ok(!future.exceptions.includes('permission-expired'));assert.equal(future.executionAuthorized,false);
});

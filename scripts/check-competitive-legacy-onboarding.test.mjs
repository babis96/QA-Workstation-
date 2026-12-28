import test from 'node:test';
import assert from 'node:assert/strict';
import {createDefaultPermission,createEngagement,createRule} from '../lib/onboarding/models.mjs';
import {evaluateAction} from '../lib/onboarding/permission-guard.mjs';
import {createInvitation,redeemInvitation,checkSession} from '../lib/onboarding/invitations.mjs';
import ops from '../lib/ops-closure.cjs';
test('legacy onboarding models default to pending and require rule approval',()=>{
 const p=createDefaultPermission({allowedOrigin:'https://example.invalid/path'});
 assert.equal(p.status,'PENDING');assert.equal(p.allowCheckoutSubmit,false);
 assert.throws(()=>createEngagement({tenantId:'../x',engagementId:'a',targetUrl:'https://example.invalid'}),/INVALID_TENANT_ID/);
 assert.throws(()=>createRule({id:'a'}),/RULE_APPROVER_REQUIRED/);
});
test('legacy permission guard fails closed on invalid expiry and unknown methods',()=>{
 const p={...createDefaultPermission({allowedOrigin:'https://example.invalid',expiresAt:'2099-01-01'}),status:'ACTIVE'},a={url:'https://example.invalid/'};
 assert.equal(evaluateAction(p,a).allowed,true);
 for(const x of [{expiresAt:'invalid'},{expiresAt:undefined},{revokedAt:'2000-01-01'}])assert.equal(evaluateAction({...p,...x},a).allowed,false);
 for(const x of [{method:'TRACE'},{method:'POST'},{url:'https://other.invalid'},{kind:'checkout-submit'}])assert.equal(evaluateAction(p,{...a,...x}).allowed,false);
});
test('legacy invitation is single use and session expires',()=>{
 const {record,rawToken}=createInvitation({tenantId:'a',engagementId:'b',nowMs:1000,ttlMs:100});
 assert.ok(!JSON.stringify(record).includes(rawToken));
 const r=redeemInvitation([record],rawToken,{nowMs:1050,sessionIdleMs:100});
 assert.equal(r.ok,true);assert.equal(redeemInvitation([record],rawToken,{nowMs:1060}).ok,false);
 assert.equal(checkSession(r.session,{nowMs:1150}).ok,false);
});
test('legacy closure requires clean retest and builds payload offline',()=>{
 assert.equal(ops.canCloseFinding({status:'fixed'}).allowed,false);
 assert.equal(ops.canCloseFinding({status:'open'},{cleanRecheck:true}).allowed,true);
 assert.equal(ops.buildScreenshotMaskPlan({regions:[{x:1,y:2,width:3,height:4}]}).maskCount,1);
 assert.match(ops.buildEmailAlertPayload({subject:'fixture',items:[{title:'fault'}]}).text,/fault/);
});

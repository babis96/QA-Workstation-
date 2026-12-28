import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateAction} from '../lib/onboarding/permission-guard.mjs';
import {fixtureRequestAllowed} from '../lib/qbe-execution-gateway.mjs';
import {inspectExportPrivacy} from '../dashboard/privacy-guard.mjs';
import prod from '../lib/prod-guard.cjs';
import {coverageLedger} from '../lib/competitive-coverage.mjs';
const url='http://127.0.0.1:8080';
const permission=()=>({status:'ACTIVE',expiresAt:new Date(Date.now()+60000).toISOString(),allowedOrigins:[url]});
test('ECJA-T112 expired permission policy control',()=>{
 assert.equal(evaluateAction(permission(),{url}).allowed,true);
 assert.deepEqual(evaluateAction({...permission(),expiresAt:'2000-01-01T00:00:00Z'},{url}),{allowed:false,reason:'PERMISSION_EXPIRED'});
});
test('ECJA-T113 origin policy control',()=>{
 assert.equal(fixtureRequestAllowed(url,url,'GET'),true);
 assert.equal(fixtureRequestAllowed(url,'http://127.0.0.1:8081','GET'),false);
});
test('ECJA-T117 production action policy control',()=>{
 const userAgent='QA-Workstation-Monitor/1.0';
 assert.equal(prod.evaluateProdRequest({userAgent,path:'/products'}).allowed,true);
 assert.equal(prod.evaluateProdRequest({userAgent,path:'/checkout',method:'POST'}).allowed,false);
});
test('ECJA-T119 export privacy detection control',()=>{
 assert.equal(inspectExportPrivacy({text:'ordinary report'}).safe,true);
 assert.ok(inspectExportPrivacy({text:'api_key: synthetic12345'}).findings.includes('SECRET_LEAK'));
});
test('ECJA-T120 export tenant slug control',()=>{
 assert.equal(inspectExportPrivacy({slug:'tenant-a',expectedSlug:'tenant-a'}).safe,true);
 assert.ok(inspectExportPrivacy({slug:'tenant-b',expectedSlug:'tenant-a'}).findings.includes('CROSS_CLIENT_SLUG'));
});
test('partial policy checks cannot count as full case execution',()=>{
 const requirements=Array.from({length:10},(_,i)=>({id:'ECJA-T'+(112+i),project:'local'}));
 const ledger=coverageLedger(requirements,requirements.map(r=>({...r,status:'blocked'})));
 assert.equal(ledger.counts.blocked,10);assert.equal(ledger.executedCoverage,0);
});

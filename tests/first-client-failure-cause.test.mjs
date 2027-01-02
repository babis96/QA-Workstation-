import test from 'node:test';
import assert from 'node:assert/strict';
import causes from '../lib/legacy-failure-cause.cjs';
import {buildReportIntelligence} from '../dashboard/report-intelligence.mjs';

test('financial failure causes retain the asserted field and do not infer a selector failure',()=>{
 for(const [code,field] of [['CART-TOTAL','total'],['CART-TAX','tax'],['CART-SHIPPING','shipping'],
  ['CART-DISCOUNT','discount'],['CART-PRECISION','precision'],['CART-SUBTOTAL','subtotal']]){
  const result=causes.classifyLegacyFailure('Error: '+code+'\nExpected: 2400\nReceived: 2398');
  assert.equal(result.code,code);assert.equal(result.field,field);
 }
});
test('unclassified failures cannot acquire a financial or visibility cause from arbitrary text',()=>{
 for(const message of ['Timeout waiting for locator','Unknown assertion mentioning CART-TOTAL',
  'CART-UNRECOGNIZED\nExpected: 1','Call log:\n  - SELECTOR-VISIBILITY',null]){
  assert.deepEqual(causes.classifyLegacyFailure(message),{code:null,field:null,reason:'UNCLASSIFIED_TEST_FAILURE'});
 }
 assert.equal(causes.classifyLegacyFailure('\x1b[31mCHECKOUT-ENTRY\x1b[0m\nReceived: hidden').code,'CHECKOUT-ENTRY');
});
test('report intelligence retains distinct financial and unknown causes for the original cases',()=>{
 const coverage=['total','unknown'].map(identity=>({identity,name:identity,scope:{id:'cart',total:2400},project:'desktop',status:'unexpected'}));
 const failures=[{identity:'total',status:'unexpected',error:'CART-TOTAL\nReceived: 2398'},
  {identity:'unknown',status:'unexpected',error:'Timeout waiting for locator'}];
 const report=buildReportIntelligence({coverage,failures,history:[{passed:0,failed:2,skipped:0,flaky:0}]},'en');
 assert.equal(report.groups.find(g=>g.code==='CART-TOTAL').cases[0].actual,2398);
 assert.equal(report.groups.find(g=>g.code==='UNKNOWN').cases[0].id,'unknown');
 assert.equal(report.financial.length,1);assert.equal(report.financial[0].id,'total');
});

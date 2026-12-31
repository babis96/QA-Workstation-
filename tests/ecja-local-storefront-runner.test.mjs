import test from 'node:test';
import assert from 'node:assert/strict';
import {localStorefrontCaseIds,runLocalStorefrontCoverage,probeStorefrontFault} from '../lib/ecja-local-storefront-runner.mjs';
test('storefront plan is fixed and rejects arbitrary targets',async()=>{
 assert.equal(localStorefrontCaseIds().length,41);
 await assert.rejects(runLocalStorefrontCoverage({ids:['ECJA-T017']}));
 await assert.rejects(runLocalStorefrontCoverage({url:'https://example.invalid'}));
 await assert.rejects(runLocalStorefrontCoverage({ids:['ECJA-T001','ECJA-T001']}));
});
test('owned storefront observes real navigation, accessibility and metadata in Chromium',{timeout:120000},async()=>{
 const ids=['ECJA-T001','ECJA-T004','ECJA-T010','ECJA-T016','ECJA-T021','ECJA-T079','ECJA-T085','ECJA-T088','ECJA-T095'];
 const r=await runLocalStorefrontCoverage({ids,engines:['chromium']});
 assert.equal(r.complete,false);assert.equal(r.independentlyCertified,false);assert.equal(r.releaseAuthorized,false);
 for(const row of r.rows){
  assert.equal(row.projects[0].status,'observed',JSON.stringify(row));
  assert.equal(row.projects[0].evidence.cleanupVerified,true);
 }
});
test('storefront defects produce specific failed observations',{timeout:180000},async()=>{
 for(const [id,reason] of [
  ['ECJA-T001','HOME_NAV'],['ECJA-T004','SEARCH_IDENTITY'],['ECJA-T010','SORT_ASC'],
  ['ECJA-T016','VARIANT_SKU'],['ECJA-T067','HORIZONTAL_OVERFLOW'],['ECJA-T078','AXE_RULE'],
  ['ECJA-T086','DOCUMENT_LANGUAGE'],['ECJA-T088','BROKEN_LINK'],['ECJA-T089','IMAGE_LOAD'],
  ['ECJA-T090','HTTP_STATUS'],['ECJA-T091','UNCAUGHT_ERROR'],['ECJA-T092','NETWORK_FAILURE']
 ])assert.equal(await probeStorefrontFault(id),reason,id);
});

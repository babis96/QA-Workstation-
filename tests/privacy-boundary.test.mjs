import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanText,scrub} from '../lib/phase-privacy.mjs';
import {verifyEvidenceReportCanary,verifyOfflineTriageCanary} from './helpers/public-report-canaries.mjs';
import {verifyClientAuditCanaries} from './helpers/client-audit-privacy-canaries.mjs';
import {verifyFindingOutputCanaries} from './helpers/finding-output-canaries.mjs';
test('nested header names, encoded keys, personal data and unknown URL parameters are removed',()=>{
 const raw={headers:[{name:'Authorization',value:'CANARY1'},{name:'X-API-Key',value:'CANARY2'}],
  nested:{accessToken:'CANARY3',customerEmail:'safe@example.invalid',email:'CANARY4','%70assword':'CANARY5'},
  url:'https:'+'//user:CANARY6@shop.invalid/path?unrecognized=CANARY7#CANARY8',
  text:'%70assword%3DCANARY9 and person@example.invalid'};
 const output=JSON.stringify(scrub(raw));
 assert.doesNotMatch(output,/CANARY|person@example\.invalid|user:/);
});
test('text redacts tokens, credentials and private contact data',async t=>{
 const output=cleanText('Bearer abcdef123456 password=CANARY 123-45-6789 +39 333 123 4567 person@example.invalid');
 assert.doesNotMatch(output,/abcdef123456|CANARY|123-45-6789|333 123|person@example/);
 verifyEvidenceReportCanary(t);
 verifyOfflineTriageCanary(t);
 await verifyClientAuditCanaries(t);
 verifyFindingOutputCanaries(t);
});

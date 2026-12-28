'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {deduplicateDomains}=require('../lib/qbe-domain-intelligence.cjs');
const {archiveCandidate}=require('../lib/qbe-discovery-quality.cjs');
const {clusterFindings}=require('../lib/qbe-finding-clusters.cjs');
const {contactEligibility}=require('../lib/qbe-lead-policy.cjs');
const {transitionLead}=require('../lib/qbe-lead-lifecycle.cjs');
const {prepareOffer}=require('../lib/qbe-offer-draft.cjs');
const {contract}=require('../lib/qbe-product-contract.cjs');
const {openStore}=require('../lib/qbe-store.cjs');
const {importHttpArchive}=require('../lib/qbe-http-archive.cjs');
const {importDirectory}=require('../lib/qbe-directory-import.cjs');

test('QBE-009 archive and directory imports deduplicate normalized domains',()=>{
 const rows=[{url:'https://EXAMPLE.org/a'},{url:'http://example.org./b'},{url:'https://other.example/'}];
 const domains=deduplicateDomains(rows.map(r=>r.url));
 assert.deepEqual(domains,['example.org','other.example']);
 assert.deepEqual(importHttpArchive(rows,{termsReviewed:true,freeVerified:true,costCents:0,snapshot:'2026-01-01'}).map(r=>r.domain),domains);
 assert.deepEqual(importDirectory(rows,{licenseReviewed:true,optInVerified:true,sourceId:'fixture'}).map(r=>r.domain),domains);
 assert.throws(()=>importDirectory(rows,{}),/REVIEW_REQUIRED/);
});
test('QBE-011 archive locale hints preserve unknown and unverified states',()=>{
 const a=archiveCandidate('https://shop.gr','2026-01-01','2026-01-02','<html lang="el">');
 const b=archiveCandidate('https://shop.example','2026-01-01','2026-01-02');
 assert.equal(a.countryHint,'GR');assert.equal(a.languageHint,'el');assert.equal(a.verified,false);
 assert.equal(b.countryHint,null);assert.equal(b.languageHint,null);assert.equal(b.liveAuthorized,false);
});
test('QBE-012 archive freshness keeps store status unknown and rejects invalid dates',()=>{
 const fresh=archiveCandidate('https://shop.gr','2026-01-01','2026-01-02');
 const stale=archiveCandidate('https://shop.gr','2025-01-01','2026-01-02');
 assert.equal(fresh.status,'recent');assert.equal(stale.status,'stale');assert.equal(stale.storeOpen,null);
 assert.throws(()=>archiveCandidate('https://shop.gr','2026-02-30','2026-03-01'),/FRESHNESS/);
});
test('QBE-013 offline benchmark labels one hundred of one thousand domains',()=>{
 const tlds=['gr','it','de','fr','uk'],countries=['GR','IT','DE','FR','GB'];
 const rows=Array.from({length:1000},(_,i)=>archiveCandidate('https://fixture-'+i+'.'+tlds[i%5],'2025-01-01','2026-01-01'));
 for(let i=0;i<100;i++)assert.equal(rows[i].countryHint,countries[i%5]);
 assert.ok(rows.every(r=>r.mode==='archive-only'&&!r.liveAuthorized&&!r.contactAuthorized));
});
test('QBE-020 finding clusters preserve evidence and isolate scopes',()=>{
 const f={tenantId:'tenant',orderId:'order',runId:'run',rule:'broken-link',target:'/x',evidenceId:'one'};
 const rows=clusterFindings([f,{...f,evidenceId:'two'},{...f,tenantId:'other'}]);
 assert.equal(rows.length,2);assert.deepEqual(rows[0].evidenceIds,['one','two']);assert.equal(rows[0].occurrences,2);
 assert.ok(rows.every(r=>r.reviewRequired));assert.throws(()=>clusterFindings([{...f,tenantId:''}]));
});
test('QBE-024 withdrawal denies contact across restart and preserves tenant isolation',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-bind-')),file=path.join(dir,'store.sqlite');
 const scope={tenantId:'tenant',orderId:'order',runId:'run'},subject='a'.repeat(64);let store=openStore(file);
 try{
 assert.equal(contactEligibility({country:'GR',suppressed:true,consent:true}).allowed,false);
 store.recordConsent(scope,{subject,eventId:'grant',action:'grant'});
 store.recordConsent(scope,{subject,eventId:'withdraw',action:'withdraw'});
 store.close();store=openStore(file);
 assert.equal(store.contactEligibility(scope,subject,'GR').reason,'suppression_unknown_or_active');
 assert.equal(store.isSuppressed({...scope,tenantId:'other'},subject),false);
 }finally{store.close();fs.rmSync(dir,{recursive:true,force:true});}
});
test('QBE-030 lead lifecycle rejects skipped and outreach transitions',()=>{
 assert.equal(transitionLead('discovered','reviewed').contactAuthorized,false);
 assert.equal(transitionLead('reviewed','drafted').state,'drafted');
 assert.throws(()=>transitionLead('discovered','drafted'),/INVALID_LEAD_TRANSITION/);
 assert.throws(()=>transitionLead('drafted','sent'),/INVALID_LEAD_TRANSITION/);
});
test('QBE-031 offer drafts localize Greek English and Italian',()=>{
 const input={origin:'inbound',requestId:'fixture',scope:contract.limits};
 const drafts=['el','en','it'].map(language=>prepareOffer({...input,language}));
 assert.equal(new Set(drafts.map(d=>d.title)).size,3);
 assert.equal(new Set(drafts.map(d=>d.quote.digest)).size,1);
 assert.ok(drafts.every(d=>d.state==='draft'&&!d.sendAllowed&&!d.paymentAllowed));
});
test('QBE-032 offer drafts reject excess scope and cannot authorize sending',()=>{
 const input={language:'en',origin:'referral',requestId:'fixture',scope:contract.limits};
 const draft=prepareOffer(input);assert.equal(draft.sendAllowed,false);assert.equal(draft.quote.saleEnabled,false);
 assert.throws(()=>prepareOffer({...input,origin:'bulk'}),/INVALID_OFFER/);
 assert.throws(()=>prepareOffer({...input,scope:{...contract.limits,urls:31}}));
});

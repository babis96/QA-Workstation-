import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {deflateSync} from 'node:zlib';
import {inspectEvidencePng} from '../lib/evidence-png.mjs';
import {saveExploratory,loadExploratory,exploratoryScopeKey} from '../lib/competitive-exploratory-store.mjs';
import {saveScreenshot,readScreenshot,listVerifiedScreenshots} from '../lib/competitive-exploratory-evidence.mjs';
import {saveOnboarding,loadOnboarding,saveOnboardingReview,loadOnboardingReviews,loadExceptionDesk,saveExceptionDecision} from '../lib/competitive-onboarding-store.mjs';

function temporary(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-private-boundary-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return root;
}
function chunk(type,data){
 const name=Buffer.from(type),body=Buffer.concat([name,data]);let crc=0xffffffff;
 for(const b of body){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
 const out=Buffer.alloc(data.length+12);
 out.writeUInt32BE(data.length,0);body.copy(out,4);out.writeUInt32BE((crc^0xffffffff)>>>0,data.length+8);
 return out;
}
function png({width=1,height=1,filter=0,extra=null,trailing=false}={}){
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(width,0);ihdr.writeUInt32BE(height,4);ihdr[8]=8;ihdr[9]=6;
 const compressed=deflateSync(Buffer.from([filter,20,30,40,255]));
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',ihdr),
  ...(extra?[chunk('tEXt',Buffer.from(extra))]:[]),chunk('IDAT',trailing?Buffer.concat([compressed,Buffer.from('hidden')]):compressed),chunk('IEND',Buffer.alloc(0))]);
}
test('PNG evidence is structurally checked with bounded decompression and no text metadata',()=>{
 assert.deepEqual(inspectEvidencePng(png()),{width:1,height:1});
 const corrupt=png();corrupt[30]^=1;
 for(const bytes of [corrupt,png({width:5000}),png({filter:5}),png({extra:'Comment\0CANARY_SECRET'}),png({trailing:true}),
  Buffer.concat([png(),Buffer.from('trailing')]),Buffer.from('not-png')])
  assert.throws(()=>inspectEvidencePng(bytes),/INVALID_PNG_EVIDENCE/);
});
test('exploratory records and image bytes remain bound to tenant, order and run',t=>{
 const root=temporary(t),scope={tenantId:'tenant-a',orderId:'order-a',runId:'run-a'};
 const input={charterId:'navigation',status:'failed',steps:['Open homepage'],expected:'Visible',actual:'Missing',impact:'Navigation blocked'};
 assert.throws(()=>saveExploratory(root,scope,{...input,actual:'token=CANARY_SECRET'}));
 assert.throws(()=>saveExploratory(root,scope,{...input,actual:'qa.canary@example.invalid'}));
 const id=saveExploratory(root,scope,input),image=png(),meta=saveScreenshot(root,scope,id,image);
 assert.deepEqual(meta.scope,scope);assert.equal(meta.independentlyVerified,false);
 assert.equal(meta.exportStatus,'private-review-required');
 assert.deepEqual(readScreenshot(root,scope,id,meta.id).bytes,image);
 assert.equal(listVerifiedScreenshots(root,scope,id).length,1);
 for(const key of Object.keys(scope)){
  const other={...scope,[key]:'different'};
  assert.deepEqual(loadExploratory(root,other),[]);
  assert.throws(()=>readScreenshot(root,other,id,meta.id));
 }
 const dir=path.join(root,exploratoryScopeKey(scope),'evidence',id);
 const metadata=path.join(dir,meta.id+'.json'),row=JSON.parse(fs.readFileSync(metadata,'utf8'));
 row.scope.orderId='other-order';fs.writeFileSync(metadata,JSON.stringify(row));
 assert.throws(()=>readScreenshot(root,scope,id,meta.id),/SCOPE_REVIEW_REQUIRED/);
 row.scope.orderId=scope.orderId;fs.writeFileSync(metadata,JSON.stringify(row));
 const file=path.join(dir,meta.id+'.png');fs.appendFileSync(file,'tampered');
 assert.throws(()=>readScreenshot(root,scope,id,meta.id),/INTEGRITY_FAILED/);
});
test('private records reject hard links and redirected files',t=>{
 const root=temporary(t),scope={tenantId:'tenant-a',orderId:'order-a',runId:'run-a'};
 const id=saveExploratory(root,scope,{charterId:'navigation',status:'passed',steps:['Open page'],expected:'Visible',actual:'Visible'});
 const file=path.join(root,exploratoryScopeKey(scope),id+'.json'),outside=path.join(root,'outside');
 fs.renameSync(file,outside);fs.linkSync(outside,file);
 assert.throws(()=>loadExploratory(root,scope),/PRIVATE_RECORD_INVALID/);
 fs.unlinkSync(file);fs.symlinkSync(outside,file);
 assert.throws(()=>loadExploratory(root,scope));
});
test('onboarding persists projected observations and independently rechecks reviews and decisions',t=>{
 const root=temporary(t),scope={tenantId:'tenant-a',orderId:'order-a'};
 const input={...scope,url:'http://127.0.0.1:1234/'};
 const observations={pages:[{url:input.url,capabilities:['search'],links:['/products?page=2','https://foreign.invalid/?token=CANARY_SECRET']}],
  signals:['woocommerce token=CANARY_SECRET','https://foreign.invalid/?password=CANARY_SECRET']};
 assert.throws(()=>saveOnboarding(root,scope,{...input,businessOracles:{search:'password=CANARY_SECRET'}}));
 const draft=saveOnboarding(root,scope,input,observations);
 assert.equal(draft.platform,'WooCommerce');assert.equal(draft.executionAuthorized,false);
 const parent=path.join(root,'onboarding'),folder=path.join(parent,fs.readdirSync(parent)[0]);
 const raw=fs.readFileSync(path.join(folder,draft.id+'.json'),'utf8');
 assert.equal(raw.includes('CANARY_SECRET'),false);assert.equal(raw.includes('foreign.invalid'),false);
 assert.equal(loadOnboarding(root,scope)[0].id,draft.id);
 assert.deepEqual(loadOnboarding(root,{...scope,orderId:'order-b'}),[]);
 assert.throws(()=>saveOnboardingReview(root,scope,draft.id,{decision:'reviewed',note:'qa.canary@example.invalid'}));
 const review=saveOnboardingReview(root,scope,draft.id,{decision:'reviewed',note:'Fixture controls reviewed'});
 assert.equal(loadOnboardingReviews(root,scope)[0].id,review.id);
 const desk=loadExceptionDesk(root,scope,draft.id),decision=saveExceptionDecision(root,scope,draft.id,{
  exceptionId:desk.items[0].id,revision:desk.revision,decision:'needs-information',note:'Request rule confirmation',operator:'fixture-operator'});
 assert.equal(loadExceptionDesk(root,scope,draft.id).decisions[0].id,decision.id);
 const reviewFile=path.join(folder,'reviews',review.id+'.json'),bad=JSON.parse(fs.readFileSync(reviewFile,'utf8'));
 bad.draftDigest='0'.repeat(64);fs.writeFileSync(reviewFile,JSON.stringify(bad));
 assert.throws(()=>loadOnboardingReviews(root,scope),/INVALID_REVIEW/);
 const decisionFile=path.join(folder,'exceptions',decision.id+'.json'),forged=JSON.parse(fs.readFileSync(decisionFile,'utf8'));
 forged.operatorIdentityVerified=true;fs.writeFileSync(decisionFile,JSON.stringify(forged));
 assert.throws(()=>loadExceptionDesk(root,scope,draft.id),/INVALID_RECORD/);
});

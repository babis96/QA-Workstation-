import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPairSync} from 'node:crypto';
import {chromium,firefox,webkit} from 'playwright';
import {financialCases} from '../fixtures/ecja-financial-cases.mjs';
import {startFinancialFixture,readFinancialUi} from '../lib/ecja-financial-lab.mjs';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
import {sealFinancialObservation,verifyFinancialObservation} from '../lib/ecja-financial-observation.mjs';

test('signed financial browser observations bind scope and reject altered receipts',{timeout:300000},async()=>{
 const {privateKey,publicKey}=generateKeyPairSync('ed25519'),other=generateKeyPairSync('ed25519');
 const signer={signerId:'local-financial-test',privateKey},trustedKeys=new Map([[signer.signerId,publicKey]]);
 const viewport={width:800,height:600};
 let observed=0;
 for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
  const browser=await type.launch({headless:true});
  try{
   for(const item of financialCases())for(const variantIndex of item.variants.keys()){
    const fixture=await startFinancialFixture(item.id,variantIndex);
    let context;
    try{
     context=await browser.newContext({viewport,serviceWorkers:'block'});
     await installFixtureBrowserGuard(context,fixture.origin,{requests:10,bytes:100000,pages:1,durationMs:30000});
     const page=await context.newPage(),response=await page.goto(fixture.origin+'/quote');
     assert.equal(response.status(),200);
     const ui=await readFinancialUi(page),apiResponse=await fetch(fixture.origin+'/api/quote',{redirect:'error'});
     assert.equal(apiResponse.status,200);
     const api=await apiResponse.json(),data={sessionId:fixture.sessionId,ui,api};
     const bytes=Buffer.from(JSON.stringify(data)),expected={caseId:item.id,variantIndex,
      sessionId:fixture.sessionId,engine,viewport};
     const receipt=sealFinancialObservation(bytes,expected,signer);
     const options={expected,trustedKeys,maxAgeMs:60000};
     assert.equal(verifyFinancialObservation(bytes,receipt,options).caseId,item.id);
     if(variantIndex===0&&item.id==='ECJA-T049'){
      assert.throws(()=>verifyFinancialObservation(Buffer.concat([bytes,Buffer.from(' ')]),receipt,options),/FINANCIAL_RECEIPT_BYTES/);
      assert.throws(()=>verifyFinancialObservation(bytes,receipt,{...options,expected:{...expected,engine:engine==='chromium'?'firefox':'chromium'}}),/FINANCIAL_RECEIPT_INVALID/);
      assert.throws(()=>verifyFinancialObservation(bytes,receipt,{...options,trustedKeys:new Map([[signer.signerId,other.publicKey]])}),/FINANCIAL_RECEIPT_SIGNATURE/);
      assert.throws(()=>verifyFinancialObservation(bytes,receipt,{...options,trustedKeys:new Map()}),/FINANCIAL_RECEIPT_UNTRUSTED/);
      assert.throws(()=>verifyFinancialObservation(bytes,receipt,{...options,now:receipt.record.capturedAt+60001}),/FINANCIAL_RECEIPT_EXPIRED/);
      const altered=structuredClone(data);altered.api.quote.totalMinor++;
      assert.throws(()=>sealFinancialObservation(Buffer.from(JSON.stringify(altered)),expected,signer),/FINANCIAL_EVIDENCE_MISMATCH/);
      const modified=structuredClone(receipt);modified.record.sha256='0'.repeat(64);
      assert.throws(()=>verifyFinancialObservation(bytes,modified,options),/FINANCIAL_RECEIPT_SIGNATURE/);
     }
     observed++;
    }finally{
     try{if(context)await context.close();}finally{await fixture.close();}
    }
   }
  }finally{await browser.close();}
 }
 assert.equal(observed,60);
});

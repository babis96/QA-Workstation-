import {test,expect,chromium} from '@playwright/test';
import {randomUUID,randomInt} from 'node:crypto';
import {performance} from 'node:perf_hooks';
import {financialOracle,compareFinancial} from '../lib/competitive-finance.mjs';
import {auditLocalization} from '../lib/competitive-localization.mjs';
import {coverageLedger} from '../lib/competitive-coverage.mjs';
test('TB020 blinded financial and localization benchmark',async()=>{
 const truth=new Map(),fixtures=[];
 const expected={currency:'EUR',precision:2,subtotalMinor:5000,discountMinor:0,shippingMinor:0,taxMinor:1000,totalMinor:6000};
 for(let i=0;i<24;i++){
  const id=randomUUID(),fault=i%2===1,kind=i<12?'finance':'locale';
  const actual={...expected};if(kind==='finance'&&fault)actual.totalMinor+=100;
  const html='<html lang="'+(kind==='locale'&&fault?'en-US':'de-DE')+'"><body><div id="price">50,00 €</div></body></html>';
  fixtures.push({id,kind,actual,html});truth.set(id,fault);
 }
 for(let i=fixtures.length-1;i>0;i--){const j=randomInt(i+1);[fixtures[i],fixtures[j]]=[fixtures[j],fixtures[i]];}
 const browser=await chromium.launch();const observations=[];const start=performance.now();
 try{const page=await browser.newPage();
 for(const f of fixtures){
  let findings;
  if(f.kind==='finance'){const oracle=financialOracle({currency:'EUR',precision:2,lines:[{quantity:1,unitMinor:5000}],shippingMinor:500,freeShippingThresholdMinor:5000,taxBps:2000});findings=compareFinancial(oracle,f.actual,f.actual);}
  else{await page.setContent(f.html);findings=(await auditLocalization(page,{locale:'de-DE',direction:'ltr',prices:[{selector:'#price',minor:5000,currency:'EUR'}],textSelectors:[]})).findings;}
  observations.push({id:f.id,project:f.kind,status:findings.length?'failed':'passed'});
 }
 }finally{await browser.close();}
 const elapsedMs=performance.now()-start;
 const counts={tp:0,fp:0,tn:0,fn:0};for(const o of observations){const positive=o.status==='failed';counts[truth.get(o.id)?positive?'tp':'fn':positive?'fp':'tn']++;}
 const coverage=coverageLedger(fixtures.map(f=>({id:f.id,project:f.kind})),observations);
 const report={fixtureCount:fixtures.length,...counts,precision:counts.tp/(counts.tp+counts.fp),recall:counts.tp/(counts.tp+counts.fn),falsePositiveRate:counts.fp/(counts.fp+counts.tn),coverage:coverage.executedCoverage,elapsedMs,automatedMinutes:elapsedMs/60000,operatorMinutes:null,realCustomerPilot:'OPEN',scope:'synthetic finance total and locale mismatch only'};
 console.log('TB020_BENCHMARK '+JSON.stringify(report));
 expect(counts).toEqual({tp:12,fp:0,tn:12,fn:0});expect(coverage.executedCoverage).toBe(1);
});

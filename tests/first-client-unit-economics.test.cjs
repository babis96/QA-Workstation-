'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {firstClientOffer}=require('../lib/first-client-commercial.cjs');
const {estimateFirstClientEconomics}=require('../lib/first-client-unit-economics.cjs');
const offer=()=>firstClientOffer({requestId:'synthetic',details:{domain:'https://staging.example.org',
 urls:['/product/a'],skus:['A-1'],journeys:['checkout'],language:'en',currency:'EUR',environment:'staging',retests:1}});
const report=()=>({schema:'qbe-work-time-v1',operatorMs:1800000,machineMs:3600000,eligibleForTargetComparison:true,
 sessions:[{sessionId:'op',kind:'operator',state:'finished',outcome:'completed',elapsedMs:1800000},
  {sessionId:'machine',kind:'machine',state:'finished',outcome:'completed',elapsedMs:3600000}]});
const assumptions=()=>({currency:'EUR',netRevenueMinor:3000,operatorHourlyMinor:2000,
 variableCostMinor:100,fixedCostMinor:1000,plannedOrders:10});

test('scenario economics use integer costs and never verify real revenue',()=>{
 const x=estimateFirstClientEconomics({offer:offer(),workReport:report(),assumptions:assumptions()});
 assert.equal(x.state,'SCENARIO_ESTIMATE');assert.equal(x.operatorCostMinor,1000);
 assert.equal(x.allocatedFixedMinor,100);assert.equal(x.contributionMinor,1900);
 assert.equal(x.estimatedProfitMinor,1800);assert.equal(x.marginBps,6000);
 assert.equal(x.breakEvenOrders,1);assert.equal(x.withinThirtyMinutes,true);
 assert.equal(x.actualRevenueVerified,false);assert.equal(x.independentCertification,false);
});
test('incomplete time and invalid inputs never produce a profit estimate',()=>{
 const r=report();r.sessions[0].state='paused';r.sessions[0].outcome=null;
 assert.equal(estimateFirstClientEconomics({offer:offer(),workReport:r,assumptions:assumptions()}).state,'BLOCKED');
 for(const patch of [{currency:'USD'},{plannedOrders:0},{operatorHourlyMinor:-1},{netRevenueMinor:1.5}])
  assert.throws(()=>estimateFirstClientEconomics({offer:offer(),workReport:report(),assumptions:{...assumptions(),...patch}}));
 const changed=report();changed.operatorMs++;
 assert.throws(()=>estimateFirstClientEconomics({offer:offer(),workReport:changed,assumptions:assumptions()}));
});
test('loss scenarios and fractional costs round conservatively',()=>{
 const r=report();r.sessions[0].elapsedMs=1800001;r.operatorMs=1800001;
 const x=estimateFirstClientEconomics({offer:offer(),workReport:r,
  assumptions:{...assumptions(),netRevenueMinor:0,fixedCostMinor:1001}});
 assert.equal(x.operatorCostMinor,1001);assert.equal(x.allocatedFixedMinor,101);
 assert.equal(x.estimatedProfitMinor,-1202);assert.equal(x.marginBps,null);
 assert.equal(x.breakEvenOrders,null);assert.equal(x.withinThirtyMinutes,false);
});

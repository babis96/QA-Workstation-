import failureCause from '../lib/legacy-failure-cause.cjs';
// A journey boundary describes the recorded test, not the state of an unvisited page.
const stages=[
 ['cart-line',['CART-SKU','CART-VARIANT','CART-QUANTITY','CART-STOCK']],
 ['cart-totals',['CART-PRICE','CART-SUBTOTAL','CART-TOTAL','CART-CURRENCY','CART-TAX','CART-SHIPPING','CART-DISCOUNT','CART-PRECISION']],
 ['checkout-entry',['CHECKOUT-ENTRY']],
 ['checkout-form',['CHECKOUT-FORM']]
];
export function buildJourneyEvidence(groups,coverage){
 if(!Array.isArray(groups)||!Array.isArray(coverage))throw Error('INVALID_JOURNEY_EVIDENCE');
 const stageFor=code=>stages.find(([,codes])=>codes.includes(code))?.[0]??'unclassified';
 const rows=[],blocked=new Map(),reached=new Set();
 const key=(scenario,profile)=>JSON.stringify([scenario,profile]);
 for(const c of coverage){
  const stage=c.scope?.journeyStage;
  if(!stages.some(([id])=>id===stage))continue;
  const scenario=c.scope?.id??c.name;
  if(c.status==='expected'){
   if(stage==='checkout-form')reached.add(key(scenario,c.project));
   rows.push({stage,scenario,profile:c.project,status:'observed-passed',caseId:c.identity??c.name});
  }else if(c.status==='skipped'){
   rows.push({stage,scenario,profile:c.project,status:String(c.reason??'').includes('BLOCKED')?'blocked':'unverified',caseId:c.identity??c.name});
  }
 }
 for(const g of groups)for(const c of g.cases){
  const stage=stageFor(g.code),status=c.status==='unexpected'?'observed-failed':
   c.status==='flaky'?'flaky':'unverified';
  rows.push({stage,scenario:c.scenario,profile:c.profile,status,caseId:c.id,code:g.code});
  if(stage==='checkout-entry'&&status==='observed-failed'){
   const k=key(c.scenario,c.profile);
   if(!blocked.has(k))blocked.set(k,[]);
   blocked.get(k).push(c.id);
  }
 }
 for(const [k,caseIds] of blocked){
  if(reached.has(k))continue;
  const [scenario,profile]=JSON.parse(k);
  rows.push({stage:'checkout-form',scenario,profile,status:'blocked-before-form',caseIds});
 }
 const order=[...stages.map(([id])=>id),'unclassified'];
 rows.sort((a,b)=>order.indexOf(a.stage)-order.indexOf(b.stage)||
  String(a.scenario).localeCompare(String(b.scenario))||String(a.profile).localeCompare(String(b.profile))||
  String(a.caseId??'').localeCompare(String(b.caseId??'')));
 return {rows,scope:'recorded-test-boundaries',unvisitedStages:'unverified'};
}

export function buildLegacyJourneyEvidence(coverage,failures){
 const byId=new Map(coverage.map(c=>[c.identity||c.name,c]));
 const groups=new Map();
 for(const f of failures){
  const id=f.identity||f.name,c=byId.get(id);
  if(!c||c.status!==f.status)throw Error('UNMATCHED_JOURNEY_EVIDENCE');
  const code=failureCause.classifyLegacyFailure(f.error).code??'UNKNOWN';
  if(!groups.has(code))groups.set(code,{code,cases:[]});
  groups.get(code).cases.push({id,scenario:c.scope?.id??c.name,profile:c.project,status:c.status});
 }
 return buildJourneyEvidence([...groups.values()],coverage);
}

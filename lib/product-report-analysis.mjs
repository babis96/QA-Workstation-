import {createHash} from 'node:crypto';
const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const id=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(v);
const sha=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
const severities=['critical','high','medium','low','informational'];
const advice={
 'incorrect-total':['checkout','Compare line totals, discounts, tax and shipping against the approved rule.'],
 'broken-link':['web','Restore the destination or update the link and verify navigation.'],
 'missing-alt':['accessibility','Provide meaningful alternative text or mark decorative images appropriately.'],
 'horizontal-overflow':['web','Correct the responsive layout and retest the affected viewport.'],
 'unknown':['triage','Review the captured evidence and define a reproducible expectation.']
};
const greekAdvice={
 'incorrect-total':'Συγκρίνετε τα σύνολα, τις εκπτώσεις, τους φόρους και τα μεταφορικά με τον εγκεκριμένο κανόνα.',
 'broken-link':'Διορθώστε τον σύνδεσμο και επαναλάβετε τον έλεγχο πλοήγησης.',
 'missing-alt':'Προσθέστε κατάλληλο εναλλακτικό κείμενο ή σημάνετε τις διακοσμητικές εικόνες.',
 'horizontal-overflow':'Διορθώστε τη διάταξη και επαναλάβετε τον έλεγχο στο συγκεκριμένο μέγεθος.',
 unknown:'Ελέγξτε τα στοιχεία και ορίστε αναπαραγώγιμη προσδοκία.'
};
const labels={
 el:{checkout:'Ολοκλήρωση αγοράς',web:'Ιστότοπος',accessibility:'Προσβασιμότητα',triage:'Διερεύνηση'},
 en:{checkout:'Checkout',web:'Website',accessibility:'Accessibility',triage:'Triage'}
};
function scopeOf(s){
 if(!id(s?.tenantId)||!id(s?.orderId))throw Error('REPORT_SCOPE_INVALID');
 return {tenantId:s.tenantId,orderId:s.orderId};
}
// Evidence is a local observation, not an independent certification.
export function analyzeLocalFindings(scope,observations,{locale='en'}={}){
 const owner=scopeOf(scope);
 if(!Object.hasOwn(labels,locale)||!Array.isArray(observations)||observations.length>5000)
  throw Error('REPORT_INPUT_INVALID');
 const groups=new Map(),evidence=new Map();
 for(const o of observations){
  if(!o||o.tenantId!==owner.tenantId||o.orderId!==owner.orderId||!id(o.rule)||!id(o.target)||
   !['chromium','firefox','webkit'].includes(o.browser)||!id(o.runId)||!sha(o.evidenceSha256)||
   !severities.includes(o.severity)||!['observed','not-reproduced','blocked','skipped'].includes(o.result))
   throw Error('REPORT_OBSERVATION_INVALID');
  const ek=JSON.stringify([o.runId,o.browser,o.rule,o.target]);
  const normalized={runId:o.runId,browser:o.browser,evidenceSha256:o.evidenceSha256,result:o.result,severity:o.severity};
  if(evidence.has(ek)){
   if(hash(evidence.get(ek))!==hash(normalized))throw Error('REPORT_EVIDENCE_COLLISION');
   continue;
  }
  evidence.set(ek,normalized);
  const key=JSON.stringify([o.rule,o.target]);
  const g=groups.get(key)??{rule:o.rule,target:o.target,items:[]};
  g.items.push(normalized);groups.set(key,g);
 }
 const findings=[...groups.values()].map(g=>{
  g.items.sort((a,b)=>a.runId.localeCompare(b.runId)||a.browser.localeCompare(b.browser));
  const observed=g.items.filter(x=>x.result==='observed');
  const runs=new Set(observed.map(x=>x.runId));
  const artifacts=new Set(observed.map(x=>x.evidenceSha256));
  const conflicting=observed.length>0&&g.items.some(x=>x.result==='not-reproduced');
  const confidence=conflicting?'mixed':runs.size>=2&&artifacts.size>=2?'repeated':observed.length?'single':'unconfirmed';
  const severity=observed.length?observed.map(x=>x.severity).sort((a,b)=>severities.indexOf(a)-severities.indexOf(b))[0]:'informational';
  const [ownerRole,remedy]=advice[g.rule]??advice.unknown;
  return {rule:g.rule,target:g.target,severity,confidence,ownerRole,ownerLabel:labels[locale][ownerRole],
   suggestedRemedy:locale==='el'?(greekAdvice[g.rule]??greekAdvice.unknown):remedy,
   acceptance:locale==='el'?'Επαναλάβετε την περίπτωση με την εγκεκριμένη προσδοκία.':'Repeat the recorded case against the approved expectation.',
   businessImpact:ownerRole==='checkout'?(locale==='el'?'Ενδέχεται να επηρεάζει τα σύνολα παραγγελιών. Η οικονομική επίπτωση δεν έχει μετρηθεί.':'May affect order totals; financial impact has not been measured.'):null,
   evidence:g.items,reviewRequired:true};
 });
 findings.sort((a,b)=>severities.indexOf(a.severity)-severities.indexOf(b.severity)||
  a.rule.localeCompare(b.rule)||a.target.localeCompare(b.target));
 const body={version:1,scope:owner,locale,findings,executionAuthorized:false,certified:false};
 return {...body,digest:hash(body)};
}

// Keep execution failures distinct from verified product observations.
export const outcomeKinds=Object.freeze(['passed','product-failure','runner-error','access-blocked','incomplete-data','not-applicable']);
export function fixtureFailureReason(error,stage){
 const message=String(error?.message??'');
 if(message==='COOKIE_DECISION_ALREADY_CLAIMED')return {outcomeKind:'access-blocked',reason:message};
 if(stage==='cookie')return {outcomeKind:'runner-error',reason:'COOKIE_DECISION_UNCERTAIN'};
 if(stage==='capture')return {outcomeKind:'runner-error',reason:'CAPTURE_FAILED'};
 if(message==='SELECTOR_UNRESOLVED')return {outcomeKind:'runner-error',reason:'SELECTOR_UNRESOLVED'};
 if(/BUSINESS_ORACLE_MISMATCH|INVALID_BUSINESS_CASE/.test(message))
  return {outcomeKind:'runner-error',reason:'BUSINESS_RULE_INVALID'};
 if(/BUSINESS_OBSERVATION_INCOMPLETE|API_FAILED|REPLAY_FAILED/.test(message)||stage==='observation')
  return {outcomeKind:'incomplete-data',reason:'OBSERVATION_UNAVAILABLE'};
 if(/NAVIGATION_FAILED|ERR_BLOCKED|ERR_CONNECTION|ERR_NAME_NOT_RESOLVED|Timeout.*exceeded/i.test(message))
  return {outcomeKind:'access-blocked',reason:'NAVIGATION_UNAVAILABLE'};
 if(stage==='selector')return {outcomeKind:'runner-error',reason:'SELECTOR_FAILED'};
 return {outcomeKind:'runner-error',reason:'RUNNER_FAILED'};
}
const financialFields=new Set(['priceMinor','currency','precision','subtotalMinor','discountMinor',
 'shippingMinor','taxMinor','totalMinor']);
export function fixtureObservationOutcome({visibleCount,findings}){
 if(!Number.isSafeInteger(visibleCount)||visibleCount<0||!Array.isArray(findings))throw Error('INVALID_OBSERVATION_OUTCOME');
 const causes=[];
 if(visibleCount!==1)causes.push({outcomeKind:'runner-error',reason:'SELECTOR_UNRESOLVED'});
 for(const f of findings){
  if(!f||typeof f.field!=='string'||!['ui','api'].includes(f.source)||typeof f.confirmed!=='boolean'||
   typeof f.fingerprint!=='string'||! /^[a-f0-9]{64}$/.test(f.fingerprint))throw Error('INVALID_OBSERVATION_OUTCOME');
  causes.push({outcomeKind:f.confirmed?'product-failure':'incomplete-data',
   reason:financialFields.has(f.field)?'FINANCIAL_FIELD_MISMATCH':'BUSINESS_FIELD_MISMATCH',
   field:f.field,source:f.source,confirmed:f.confirmed,fingerprint:f.fingerprint});
 }
 if(!causes.length)return {outcomeKind:'passed',reason:'EXPECTED_OBSERVATIONS',causes};
 const primary=causes.find(c=>c.outcomeKind==='product-failure')||
  causes.find(c=>c.outcomeKind==='incomplete-data')||causes[0];
 return {outcomeKind:primary.outcomeKind,reason:primary.reason,causes};
}

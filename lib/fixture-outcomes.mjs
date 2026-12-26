// Keep execution failures distinct from verified product observations.
export const outcomeKinds=Object.freeze(['passed','product-failure','runner-error','access-blocked','incomplete-data','not-applicable']);
export function fixtureFailureReason(error,stage){
 const message=String(error?.message??'');
 if(/BUSINESS_OBSERVATION_INCOMPLETE|API_FAILED|REPLAY_FAILED/.test(message)||stage==='observation')
  return {outcomeKind:'incomplete-data',reason:'OBSERVATION_UNAVAILABLE'};
 if(/NAVIGATION_FAILED|ERR_BLOCKED|ERR_CONNECTION|ERR_NAME_NOT_RESOLVED|Timeout.*exceeded/i.test(message))
  return {outcomeKind:'access-blocked',reason:'NAVIGATION_UNAVAILABLE'};
 if(stage==='capture')return {outcomeKind:'runner-error',reason:'CAPTURE_FAILED'};
 if(message==='SELECTOR_UNRESOLVED')return {outcomeKind:'runner-error',reason:'SELECTOR_UNRESOLVED'};
 return {outcomeKind:'runner-error',reason:'RUNNER_FAILED'};
}

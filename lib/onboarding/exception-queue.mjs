const actions={
 marketplace_intake_incomplete:[0,'Complete missing or invalid intake fields'],
 preflight_failed:[0,'Resolve preflight errors before discovery'],
 selector_discovery_failed:[0,'Inspect discovery failure and retry within approved scope'],
 preflight_review:[1,'Review preflight warnings'],
 selector_missing:[1,'Provide or confirm a selector for the listed field'],
 selector_review_required:[2,'Confirm proposed selectors without authorizing live execution']
};
export function buildOnboardingQueue({intake,exceptions=[],selectors={}}){
 const queue=[];
 const add=(code,fields=[],detail={})=>{const [priority,action]=actions[code]??[1,'Review unresolved exception'];queue.push({code,priority,action,fields:[...new Set(fields)].sort(),...detail,executionAuthorized:false});};
 if(intake?.state==='needs_intake')add('marketplace_intake_incomplete',[...intake.missing,...intake.invalid]);
 else if(intake)add('authority_verification_required',[],{priority:0,action:'Verify written authority and approved scope'});
 const grouped=new Map();
 for(const e of exceptions){if(e.code==='marketplace_intake_incomplete'&&intake?.state==='needs_intake')continue;const g=grouped.get(e.code)??[];if(e.field)g.push(e.field);grouped.set(e.code,g);}
 for(const [code,fields] of grouped)add(code,fields);
 const uncertain=Object.entries(selectors).filter(([,v])=>v.observation?.confidence!=='unique_visible_candidate').map(([k])=>k);
 if(uncertain.length)add('selector_candidates_uncertain',uncertain,{priority:1,action:'Inspect ambiguous, missing or unverified candidates'});
 return queue.sort((a,b)=>a.priority-b.priority||a.code.localeCompare(b.code));
}

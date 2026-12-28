// Deterministic offline classification; hypotheses, never confirmed root causes.
export function classifyFailure(f){
 const err=String(f.err??'');
 const rules=[
 ['environment','medium',/ERR_NAME_NOT_RESOLVED|ECONNREFUSED|browserType.launch|executable doesn't exist/i,'ENVIRONMENT_SIGNAL'],
 ['test_issue','medium',/strict mode violation|invalid selector|SyntaxError/i,'TEST_SIGNAL'],
 ['real_bug','high',/PAYMENT-ORDER-COUNT|PAYMENT-ORDER-AMOUNT|FINANCIAL.*MISMATCH/i,'FINANCIAL_ASSERTION'],
 ['real_bug','medium',/API-(?:VALUE|TYPE|STATUS|HEADER|CONTENT-TYPE|JSON-PARSE)|CRM-RECEIPT-MISSING/i,'CONTRACT_ASSERTION']];
 if(f.status==='flaky')return {category:'flaky',severity:'medium',reason:'RETRY_RECOVERED',confirmed:false};
 for(const [category,severity,pattern,reason] of rules)if(pattern.test(err))return {category,severity,reason,confirmed:false};
 return {category:'unknown',severity:'unassessed',reason:'INSUFFICIENT_EVIDENCE',confirmed:false};
}

const hints={ENVIRONMENT_SIGNAL:'Verify local connectivity and browser installation.',TEST_SIGNAL:'Inspect locator or test syntax before attributing a product defect.',FINANCIAL_ASSERTION:'Compare approved financial oracle, UI and API; inspect idempotency for duplicate orders.',CONTRACT_ASSERTION:'Compare actual response with the approved API contract.',RETRY_RECOVERED:'Inspect failed attempt and repeat under identical conditions.',INSUFFICIENT_EVIDENCE:'Collect reproducible steps and evidence before classification.'};
export function groupFailures(failures){
 const groups=new Map();
 for(const f of failures){
  const c=classifyFailure({err:f.error,status:f.status});
  // Only correlate explicitly scoped tests with identical evidence.
  const scope=f.scopeKey;
  const signature=String(f.error??'').trim();
  const key=JSON.stringify([scope||f.name,c.reason,signature,f.status]);
  if(!groups.has(key))groups.set(key,{...c,name:f.name,projects:[],occurrences:0,hint:hints[c.reason]});
  const g=groups.get(key);g.occurrences++;
  if(f.project&&!g.projects.includes(f.project))g.projects.push(f.project);
 }
 return [...groups.values()].map(g=>({...g,projects:g.projects.sort()}));
}

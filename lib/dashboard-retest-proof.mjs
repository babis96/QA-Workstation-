// Retest results are comparable only within the same declared scope. Build
// identifiers are operator-supplied; production provenance requires separate evidence.
const id=value=>typeof value==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(value);
const hash=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
const revision=value=>(typeof value==='string'||Number.isSafeInteger(value))&&id(String(value));
const scopeFields=['path','expected','method','browser','device','scopeHash'];
const rowProof=row=>Object.fromEntries(['id','status',...scopeFields].filter(k=>row?.[k]!==undefined).map(k=>[k,row[k]]));
const contextProof=c=>({build:c?.build,environment:c?.environment,scopeRevision:c?.scopeRevision});
const validContext=c=>id(c?.build)&&id(c?.environment)&&revision(c?.scopeRevision);
function sameScope(a,b,previous,current){
 return validContext(previous)&&validContext(current)&&previous.environment===current.environment&&
  String(previous.scopeRevision)===String(current.scopeRevision)&&hash(a?.scopeHash)&&hash(b?.scopeHash)&&
  typeof a.path==='string'&&a.path.startsWith('/')&&a.method==='GET'&&
  scopeFields.every(k=>a[k]===b[k]);
}
function uniqueRows(rows){
 if(!Array.isArray(rows)||rows.some(r=>!id(r?.id))||new Set(rows.map(r=>r.id)).size!==rows.length)return null;
 return new Map(rows.map(r=>[r.id,r]));
}

export function retestRegister(cfg,rows,prior){
 const context={build:cfg.build,scope:cfg.scope,limits:cfg.limits,
  environment:cfg.environment,scopeRevision:cfg.scopeRevision};
 if(prior?.slug!==cfg.slug||prior?.baseUrl!==cfg.baseUrl||!prior?.runId||prior.client!==cfg.name)return context;
 const oldRows=uniqueRows(prior.rows),currentRows=uniqueRows(rows);
 if(!oldRows||!currentRows){
  context.retests=[{id:'RETEST-REGISTER',state:'Not retested',evidence:'Invalid check identifiers'}];
  return context;
 }
 if(prior.context?.retests!=null&&!Array.isArray(prior.context.retests)){
  context.retests=[{id:'RETEST-REGISTER',state:'Not retested',evidence:'Invalid prior register'}];
  return context;
 }
 const previousIssues=prior.context?.retests??[];
 if(previousIssues.some(r=>!id(r?.id))||new Set(previousIssues.map(r=>r.id)).size!==previousIssues.length){
  context.retests=[{id:'RETEST-REGISTER',state:'Not retested',evidence:'Invalid prior register'}];
  return context;
 }
 const byId=new Map(previousIssues.map(r=>[r.id,r]));
 const ids=new Set([...oldRows.keys(),...byId.keys()]);
 const retests=[];
 for(const key of ids){
  const old=oldRows.get(key),current=currentRows.get(key),issue=byId.get(key);
  if(!issue&&old?.status==='PASS')continue;
  const original=issue?(issue.original??{}):rowProof(old);
  const originalContext=issue?(issue.originalContext??{}):contextProof(prior.context);
  const builds=Array.isArray(issue?.failureBuilds)?[...issue.failureBuilds]:[];
  if(!issue&&!builds.length&&original?.status!=='PASS'&&id(originalContext?.build))builds.push(originalContext.build);
  let historyOverflow=issue?.historyOverflow===true||builds.length>128;
  const validBuilds=!historyOverflow&&original?.id===key&&builds.length>0&&builds.every(id)&&new Set(builds).size===builds.length;
  const comparable=!!current&&sameScope(original,current,originalContext,context);
  let state='Not retested';
  if(comparable&&validBuilds&&['FAIL','WARN','PASS'].includes(current.status)){
   if(current.status==='PASS'){
    if(!builds.includes(context.build))state='Passed on retest';
   }else{
    state=issue?.state==='Passed on retest'?'Reopened':'Still open';
    if(!builds.includes(context.build))builds.push(context.build);
   }
  }
  if(builds.length>128){historyOverflow=true;state='Not retested';}
  retests.push({id:key,state,original,originalContext,failureBuilds:builds.slice(0,128),...(historyOverflow?{historyOverflow:true}:{}),
   previousBuild:originalContext?.build??null,evidence:comparable?current.id:'Scope or build unconfirmed'});
 }
 context.retests=retests;
 return context;
}

// A declared retest may close an issue only when its saved proof matches the
// current result and the original scope. Build provenance is verified separately.
export function retestDisposition(context,rows){
 const issues=context?.retests;
 if(issues==null)return 'clear';
 if(!Array.isArray(issues)||issues.some(r=>!id(r?.id))||
    new Set(issues.map(r=>r.id)).size!==issues.length)return 'incomplete';
 if(issues.some(r=>['Reopened','Still open'].includes(r.state)))return 'open';
 if(!issues.length)return 'clear';
 const current=uniqueRows(rows);
 if(!current)return 'incomplete';
 for(const issue of issues){
  const original=issue.original,previous=issue.originalContext,row=current.get(issue.id),builds=issue.failureBuilds;
  if(issue.state!=='Passed on retest'||issue.historyOverflow===true||
     original?.id!==issue.id||!['FAIL','WARN'].includes(original?.status)||
     row?.status!=='PASS'||issue.evidence!==issue.id||
     !Array.isArray(builds)||!builds.length||builds.length>128||
     !builds.every(id)||new Set(builds).size!==builds.length||
     !builds.includes(previous?.build)||builds.includes(context?.build)||
     !sameScope(original,row,previous,context))return 'incomplete';
 }
 return 'clear';
}

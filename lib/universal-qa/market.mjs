import { isIP } from 'node:net';
import { digest,freeze,identifier } from './contracts.mjs';
import { redact } from './evidence.mjs';

export const capabilities=freeze({
  'web-navigation':'Navigation and status checks',
  'web-content':'Image and content checks',
  'form-inventory':'Native form inventory',
  'form-validation':'Native field validation',
  'a11y-automated':'Automated accessibility checks',
  'synthetic-performance':'Synthetic navigation measurements',
  'rest-read':'Read-only REST checks',
  'saas-crud':'Synthetic CRUD lifecycle',
  'role-checks':'Synthetic allowed and denied role checks',
  'workflow':'Application workflow transitions',
  'booking-contention':'Booking conflict and cancellation scenarios',
  'cms-publishing':'Content review and publishing',
  'lms-assessment':'Course, exam and certificate rules',
  'graphql':'GraphQL operation and response contracts',
  'webhooks':'Event delivery and retry contracts',
  'database':'Read-only data reconciliation',
  'visual':'Reviewed visual baselines',
  'native-mobile':'Native device coverage',
  'native-desktop':'Native desktop coverage',
  'ai-evaluation':'Model evaluation with reviewed references'
});
const segments={
  corporate:{name:'Corporate and marketing websites',required:['web-navigation','a11y-automated'],
    searches:['company website redesign agency','corporate website maintenance agency'],
    questions:['Which pages and locales are in scope?','Who owns staging and accessibility review?']},
  cms:{name:'Editorial and CMS',required:['web-navigation','cms-publishing','form-validation'],
    searches:['CMS implementation agency editorial platform','digital publishing platform software'],
    questions:['Which editorial roles and approval states exist?','Can publishing be isolated from production?']},
  saas:{name:'B2B SaaS and CRM',required:['saas-crud','role-checks','workflow'],
    searches:['B2B SaaS CRM software vendor','SaaS product development agency'],
    questions:['Which roles, tenant boundaries and critical records matter?','Can test accounts and cleanup be provided?']},
  api:{name:'API and integration teams',required:['rest-read'],
    searches:['API first software platform developer documentation','integration platform API documentation'],
    questions:['Is a pinned OpenAPI contract available?','Which endpoints and test credentials are authorized?']},
  booking:{name:'Booking and marketplaces',required:['saas-crud','workflow','booking-contention'],
    searches:['booking software platform reservation system','marketplace software vendor'],
    questions:['How are capacity, cancellation and time zones defined?','Can competing reservations use an isolated sandbox?']},
  helpdesk:{name:'Helpdesk and operations',required:['saas-crud','role-checks','workflow'],
    searches:['helpdesk ticket management software platform','customer support SaaS vendor'],
    questions:['Which assignment and escalation rules are critical?','Can test notifications be redirected to a sink?']},
  lms:{name:'Education and LMS',required:['lms-assessment','role-checks','web-navigation'],
    searches:['learning management system software vendor','online course platform software'],
    questions:['Which grading and certificate rules are approved?','Which learner and instructor roles are available?']},
  mobile:{name:'Native mobile applications',required:['native-mobile'],
    searches:['mobile app development agency','native mobile application software vendor'],
    questions:['Which native builds and device models are in scope?','Is an authorized isolated device available?']},
  desktop:{name:'Desktop applications',required:['native-desktop'],
    searches:['desktop software vendor Windows macOS Linux','desktop application development agency'],
    questions:['Which operating systems and installers are supported?','Can isolated OS runners be provided?']},
  ai:{name:'AI applications',required:['ai-evaluation'],
    searches:['AI application product vendor evaluation','AI software platform enterprise assistant'],
    questions:['Which approved evaluation set and rubric exist?','Which model, budget and data policy are authorized?']},
  commerce:{name:'Commerce and digital stores',required:['web-navigation','form-validation','workflow'],
    searches:['ecommerce implementation agency','digital commerce platform software'],
    questions:['Which checkout and payment sandbox are approved?','Which commercial rules and test products are available?']}
};
export const marketCatalog=freeze(segments);
const cap=x=>{if(typeof x!=='string'||!Object.hasOwn(capabilities,x))throw Error('UQA_MARKET_CAPABILITY');return x;};
const unique=(a,f,max)=>{if(!Array.isArray(a)||a.length>max)throw Error('UQA_MARKET_INPUT');
  const v=a.map(f);if(new Set(v).size!==v.length)throw Error('UQA_MARKET_INPUT');return v;};
function publicUrl(value){
  let u;try{u=new URL(value);}catch{throw Error('UQA_MARKET_URL');}
  const h=u.hostname.toLowerCase();
  if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||u.port||
    isIP(h.replace(/^\[|\]$/g,''))||!h.includes('.')||h==='localhost'||
    /(?:^|\.)(?:localhost|local|internal|test|invalid)$/.test(h))throw Error('UQA_MARKET_URL');
  return u.href;
}
export function normalizeProspect(input,now=Date.now()){
  if(!input||!Object.hasOwn(segments,input.segment)||!Number.isSafeInteger(now))throw Error('UQA_MARKET_INPUT');
  const name=typeof input.name==='string'?input.name.trim():'';
  if(!name||[...name].length>120)throw Error('UQA_MARKET_NAME');
  const url=publicUrl(input.website),host=new URL(url).hostname.replace(/^www\./,'');
  const needs=unique(input.needs||[],cap,30).sort();
  if(!Array.isArray(input.sources)||input.sources.length>20)throw Error('UQA_MARKET_SOURCES');
  const sources=input.sources.map(s=>{
    if(!['product','docs','careers','directory','other'].includes(s.kind)||!Number.isSafeInteger(s.observedAt)||
      s.observedAt<0||s.observedAt>now)throw Error('UQA_MARKET_SOURCE');
    return {url:publicUrl(s.url),kind:s.kind,observedAt:s.observedAt,supports:unique(s.supports,cap,30).sort()};
  });
  const urls=sources.map(s=>s.url);if(new Set(urls).size!==urls.length)throw Error('UQA_MARKET_SOURCES');
  const proofRuns=unique(input.proofRuns||[],identifier,20).sort();
  return freeze({id:'p-'+digest(host).slice(0,32),name:redact(name),website:'https://'+host+'/',
    segment:input.segment,needs,sources,proofRuns});
}
export function searchQueries(segment,region=''){
  if(!Object.hasOwn(segments,segment)||typeof region!=='string'||region.length>80||/[\r\n]/.test(region))
    throw Error('UQA_MARKET_INPUT');
  return segments[segment].searches.map(q=>(q+' '+region.trim()).trim());
}
// Proofs must be loaded from the workspace. These are local fixture demonstrations.
export function assessProspect(p,proofs,now=Date.now()){
  const segment=segments[p.segment];if(!segment)throw Error('UQA_MARKET_INPUT');
  const required=[...new Set([...segment.required,...p.needs])].sort();
  const demonstrated=new Set(proofs.flatMap(x=>x.claims));
  const signals=new Set(p.sources.filter(s=>now>=s.observedAt&&now-s.observedAt<=90*86400000).flatMap(s=>s.supports));
  const matched=required.filter(x=>demonstrated.has(x)),gaps=required.filter(x=>!demonstrated.has(x)),
    unresearched=required.filter(x=>!signals.has(x));
  const status=unresearched.length?'research-needed':gaps.length?'capability-gap':'local-demo-ready';
  return freeze({status,required,matched,gaps,unresearched,canSell:false,
    proofRuns:proofs.map(p=>({id:p.id,reportDigest:p.reportDigest,expiresAt:p.expiresAt})),
    questions:segment.questions,reason:status==='local-demo-ready'?
      'Local demonstrations support a scoped offer. Customer authorization and terms require separate agreement.':
      'Resolve the listed research and capability gaps before proposing the full scope.'});
}

// Require concrete passing observations for each demonstrated capability.
export function demonstratedClaims(plan,report){
  const rows=new Map(report.results.map(r=>[r.caseId+'/'+r.step,r]));
  const steps=plan.cases.filter(c=>c.executable).flatMap(c=>c.steps.map((s,i)=>({
    capability:c.capability,step:s,row:rows.get(c.id+'/'+i)})))
    .filter(x=>x.row?.verdict==='PASS'&&x.row.state==='observed'&&x.row.evidence.length);
  const claims=new Set(),has=(cap,target,test)=>steps.some(x=>x.capability===cap&&x.step.target===target&&test(x));
  if(has('navigation','page',x=>x.row.actual===200))claims.add('web-navigation');
  if(has('content','imageAlt',x=>x.row.actual===true)||has('content','imagesLoaded',x=>x.row.actual===true))claims.add('web-content');
  if(has('forms','formCount',x=>x.row.actual>0))claims.add('form-inventory');
  if(has('forms','formMismatches',x=>x.row.actual===0))claims.add('form-validation');
  if(has('accessibility','a11yViolations',x=>x.row.actual===0))claims.add('a11y-automated');
  if(steps.some(x=>x.capability==='performance'&&typeof x.row.actual==='number'))claims.add('synthetic-performance');
  if(has('rest','status',x=>x.row.actual===200))claims.add('rest-read');
  if(has('graphql','graphqlMismatches',x=>x.row.actual===0)){
    const cases=plan.cases.filter(c=>c.executable&&c.capability==='graphql');
    if(cases.some(c=>!c.scenario.expectedErrors.length)&&cases.some(c=>c.scenario.expectedErrors.length))
      claims.add('graphql');
  }
  if(has('events','eventMismatches',x=>x.row.actual===0)){
    const events=plan.cases.filter(c=>c.executable&&c.capability==='events').flatMap(c=>c.scenario.events);
    if(['retry','conflict','unauthorized','unsupported'].every(status=>events.some(e=>e.expected.status===status))&&
      events.some(e=>e.expected.applied)&&events.some(e=>e.expected.status==='ok'&&!e.expected.applied))
      claims.add('webhooks');
  }
  if(has('model-evaluation','aiMismatches',x=>x.row.actual===0)){
    const cases=plan.cases.filter(c=>c.executable&&c.capability==='model-evaluation');
    if(cases.some(c=>new Set(c.scenario.examples.map(e=>e.slice)).size>=2&&
      c.scenario.examples.every(e=>e.referenceId!==null&&e.trials.length>=2&&e.rules.some(r=>r.factual))))
      claims.add('ai-evaluation');
  }
  const crud=steps.filter(x=>x.capability==='crud'&&x.step.target==='status');
  const ok=(action,status)=>crud.some(x=>x.step.action===action&&x.row.actual===status);
  if(ok('submit',201)&&ok('read',200)&&ok('update',200)&&ok('delete',200))claims.add('saas-crud');
  if(crud.some(x=>x.row.actual===403)&&crud.some(x=>[200,201].includes(x.row.actual))&&
    new Set(crud.map(x=>x.step.input?.role)).size>1)claims.add('role-checks');
  const workflows=plan.cases.filter(c=>c.executable&&c.capability==='workflow'&&
    rows.get(c.id+'/0')?.verdict==='PASS'&&rows.get(c.id+'/0')?.actual===0);
  for(const kind of new Set(workflows.map(c=>c.scenario.kind))){
    const events=workflows.filter(c=>c.scenario.kind===kind).flatMap(c=>c.scenario.events),
      ok=events.filter(e=>e.expected.status==='ok'),
      negative=events.some(e=>['denied','conflict','expired'].includes(e.expected.status));
    if(ok.length>=2&&negative)claims.add('workflow');
    const has=(action,state)=>ok.some(e=>e.action===action&&e.expected.state===state);
    if(kind==='booking'&&has('reserve','reserved')&&has('cancel','available')&&
      events.some(e=>e.action==='reserve'&&e.expected.status==='conflict')&&
      new Set(events.filter(e=>e.action==='reserve').map(e=>e.actor)).size>1)claims.add('booking-contention');
    if(kind==='cms'&&has('submit','review')&&has('approve','approved')&&has('publish','published')&&negative)
      claims.add('cms-publishing');
    if(kind==='lms'&&has('grade','failed')&&has('grade','passed')&&has('certify','certified')&&negative)
      claims.add('lms-assessment');
  }
  return [...claims].sort();
}

// A draft contains only demonstrated capabilities and remains private until reviewed.
export function buildScopedOffer(prospect){
  const a=prospect?.assessment,segment=segments[prospect?.segment];
  if(!a||!segment||!Array.isArray(a.matched)||!Array.isArray(a.gaps)||!Array.isArray(a.unresearched))
    throw Error('UQA_OFFER_SCOPE');
  const scope=a.matched.filter(k=>Object.hasOwn(capabilities,k)).map(k=>({capability:k,description:capabilities[k]}));
  return freeze({schema:'uqa-scoped-offer/1',prospectId:prospect.id,prospectRevision:prospect.revision,
    company:prospect.name,segment:segment.name,
    state:a.status==='local-demo-ready'&&scope.length?'scope-review':'evidence-needed',
    demonstratedScope:scope,unprovenCapabilities:a.gaps,unresearchedCapabilities:a.unresearched,
    deliverables:['Agreed test plan and scope','Evidence-backed findings with reproducible steps',
      'Private report with limitations','One scoped retest if agreed'],
    discoveryQuestions:a.questions,
    requiredBeforeExecution:['Written authorization for the exact target and test window',
      'Named owner and approved test accounts where needed','Data handling and retention agreement',
      'Agreed scope, exclusions, price and delivery date'],
    proofRuns:a.proofRuns,price:'quote-required',externalSend:'not_enabled',
    limitations:['Local synthetic demonstrations only','No production or native-device coverage implied']});
}

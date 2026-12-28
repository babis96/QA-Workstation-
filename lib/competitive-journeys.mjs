// Review-only journey manifests. No command execution or authorization.
const definitions=[
 ['browse',['search','filters','product'],'tests/pages.spec.ts'],
 ['purchase',['product','cart','checkout'],'tests/checkout.spec.ts'],
 ['account',['account'],'tests/login.spec.ts']
];
export function buildJourneys(plan){
 if(!Array.isArray(plan))throw Error('INVALID_JOURNEY_PLAN');
 const index=new Map();
 for(const p of plan){if(!p||typeof p.id!=='string'||index.has(p.id))throw Error('INVALID_JOURNEY_STEP');index.set(p.id,p);}
 return definitions.filter(([,ids])=>ids.some(id=>index.has(id))).map(([id,ids,runner])=>{
 const missing=ids.filter(k=>!index.has(k));
 const steps=ids.filter(k=>index.has(k)).map(k=>{const p=index.get(k);return {capability:k,testId:'QCA-'+k.toUpperCase()+'-001',expected:typeof p.expected==='string'&&p.expected.trim()?p.expected.trim():null};});
 return {id:'QCA-JOURNEY-'+id.toUpperCase(),steps,missing,runnerCandidate:runner,status:missing.length?'incomplete':steps.some(s=>!s.expected)?'missing-oracle':'review-required',executionAuthorized:false};
 });
}

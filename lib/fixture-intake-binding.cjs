'use strict';
// An accepted intake may authorize only the listed synthetic fixture scope.
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
function requireFixtureIntake(store,scope,permission,cases){
 const binding=permission?.intakeBinding;
 if(binding===undefined)return null;
 if(!binding||Object.keys(binding).sort().join(',')!=='cases,digest'||!hex(binding.digest)||
  !Array.isArray(binding.cases)||binding.cases.length!==cases.length||
  !binding.cases.every(c=>c&&Object.keys(c).sort().join(',')==='id,journey,sku'&&id(c.id)&&id(c.journey)&&
   typeof c.sku==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(c.sku))||
  new Set(binding.cases.map(c=>c.id)).size!==cases.length)throw Error('FIXTURE_INTAKE_BINDING_INVALID');
 const plan=store.planAcceptedIntake(scope,binding.digest);
 if(plan.environment!=='local-fixture'||permission.environment!==plan.environment)throw Error('FIXTURE_INTAKE_ENVIRONMENT_DENIED');
 for(const c of cases){
  const b=binding.cases.find(x=>x.id===c.id);
  let url;try{url=new URL(c.path,plan.domain).href;}catch{throw Error('FIXTURE_INTAKE_SCOPE_MISMATCH');}
  if(!b||!plan.urls.includes(url)||!plan.skus.includes(b.sku)||!plan.journeys.includes(b.journey)||
   (c.business?.expected?.sku!==undefined&&c.business.expected.sku!==b.sku))
   throw Error('FIXTURE_INTAKE_SCOPE_MISMATCH');
 }
 return plan;
}
module.exports={requireFixtureIntake};

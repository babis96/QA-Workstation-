'use strict';
// Offline preparation only. No DNS, network requests, consent or execution.
const {draftIntake}=require('./qbe-intake.cjs');
const fields=['domain','urls','skus','journeys','language','currency','environment','retests','secretReference'];
const invalid=field=>({field,code:'INVALID_VALUE'});
const required=field=>({field,code:'REQUIRED'});
function prepareIntake(input,revision=1){
 if(!input||typeof input!=='object'||Array.isArray(input)||
    Object.keys(input).some(k=>!fields.includes(k))||!Number.isSafeInteger(revision)||revision<1||revision>100)
  throw Error('INTAKE_PREPARATION_INVALID');
 const issues=[],details={};
 let root;
 try{
  const u=new URL(String(input.domain||'').trim());
  if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||
     u.pathname!=='/'||!u.hostname.includes('.'))throw Error();
  root=u.origin;details.domain=root;
 }catch{issues.push(input.domain?invalid('domain'):required('domain'));}
 const lines=(field,max,normalize)=>{
  const raw=input[field];
  if(!Array.isArray(raw)||!raw.length){issues.push(required(field));return;}
  if(raw.length>max){issues.push({field,code:'LIMIT_EXCEEDED'});return;}
  try{
   const values=raw.map(x=>{
    if(typeof x!=='string'||!x.trim()||x.length>2048)throw Error();
    return normalize(x.trim());
   });
   if(new Set(values).size!==values.length)throw Error();
   details[field]=values;
  }catch{issues.push(invalid(field));}
 };
 if(root)lines('urls',30,value=>{
  if(value.startsWith('//')||value.includes('\\'))throw Error();
  const u=new URL(value,root+'/');
  if(u.origin!==root||u.username||u.password||u.search||u.hash)throw Error();
  return u.href;
 });
 else issues.push(required('urls'));
 lines('skus',5,s=>{if(!/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(s))throw Error();return s;});
 lines('journeys',3,s=>{if(!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s))throw Error();return s;});
 for(const [field,allowed] of Object.entries({
  language:['el','en'],currency:['EUR'],environment:['staging','local-fixture','production'],retests:[0,1]
 })){
  if(!allowed.includes(input[field]))issues.push(input[field]===undefined?required(field):invalid(field));
  else details[field]=input[field];
 }
 if(input.secretReference!==undefined){
  if(typeof input.secretReference!=='string'||!/^secret:[a-z0-9_-]{1,64}$/.test(input.secretReference))
   issues.push(invalid('secretReference'));
  else details.secretReference=input.secretReference;
 }
 if(issues.length)return {ready:false,issues,executionAuthorized:false};
 const draft=draftIntake(details,revision);
 return {ready:true,issues:[],details,draft,executionAuthorized:false,
  next:['review_scope','verify_domain','obtain_representative_consent']};
}
module.exports={prepareIntake};

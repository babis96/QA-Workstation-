'use strict';
const {createHash}=require('node:crypto');
const digest=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const impacts=[null,'minor','moderate','serious','critical'];
function targetDigest(target){return createHash('sha256').update(JSON.stringify(target)).digest('hex');}
function validPath(value){
 return value===null||(typeof value==='string'&&value.length<=1000&&
  /^html(?: > [a-z][a-z0-9-]*:nth-of-type\([1-9][0-9]*\))*$/.test(value));
}
function normalizeViolations(violations){
 if(!Array.isArray(violations)||violations.length>1000)throw Error('INVALID_ACCESSIBILITY_VIOLATION');
 return violations.map(v=>{
  if(!v||typeof v.id!=='string'||!/^[a-z0-9-]{1,100}$/.test(v.id)||!impacts.includes(v.impact)||
   !Number.isSafeInteger(v.count)||v.count<1||v.count>1000)throw Error('INVALID_ACCESSIBILITY_VIOLATION');
  const elements=v.elements??[];
  if(!Array.isArray(elements)||elements.length>v.count||
   elements.some(e=>!e||!digest(e.targetSha256)||!validPath(e.path))||
   new Set(elements.map(e=>e.targetSha256)).size!==elements.length)throw Error('INVALID_ACCESSIBILITY_ELEMENT');
  return {id:v.id,impact:v.impact,count:v.count,
   elements:elements.map(e=>({targetSha256:e.targetSha256,path:e.path})),
   elementsComplete:elements.length===v.count&&elements.every(e=>e.path!==null)};
 });
}
module.exports={targetDigest,normalizeViolations};

import {planReadOnlyOperations} from './api-contract.mjs';
export function generateCases(spec){
 const {planned,excluded}=planReadOnlyOperations(spec);
 return {cases:planned.map(({method,path})=>({id:method+' '+path,method,path,checks:['http-status','response-contract']})),excluded};
}
export function compareMoney(ui,api){
 if(!Array.isArray(ui)||!Array.isArray(api)) throw new TypeError('evidence arrays required');
 const index=rows=>{
 const map=new Map();
 for(const r of rows){
 if(!r||typeof r.id!=='string'||!r.id||map.has(r.id)||!Number.isSafeInteger(r.cents)||r.cents<0||! /^[A-Z]{3}$/.test(r.currency)) throw new Error('invalid monetary evidence');
 map.set(r.id,r);
 }return map;
 };
 const a=index(ui),b=index(api);
 return [...new Set([...a.keys(),...b.keys()])].map(id=>{
 const u=a.get(id),v=b.get(id);
 return {id,ui:u??null,api:v??null,pass:!!u&&!!v&&u.currency===v.currency&&u.cents===v.cents,reason:!u||!v?'missing-evidence':u.currency!==v.currency?'currency-mismatch':u.cents!==v.cents?'amount-mismatch':null};
 });
}

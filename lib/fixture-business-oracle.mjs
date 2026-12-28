import fs from 'node:fs';
import {createHash} from 'node:crypto';
const contracts=JSON.parse(fs.readFileSync(new URL('../fixtures/business-oracles.json',import.meta.url),'utf8'));
const fields=new Set(['productTitle','sku','priceMinor','currency','precision','subtotalMinor','discountMinor',
 'shippingMinor','taxMinor','totalMinor','stock','orderCount','quantity']);
const canonical=v=>v&&typeof v==='object'&&!Array.isArray(v)?
 Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):Array.isArray(v)?v.map(canonical):v;
const digest=v=>createHash('sha256').update(JSON.stringify(canonical(v))).digest('hex');
export function validateFixtureOracle(business){
 if(!business||typeof business.oracleRef!=='string'||!Object.hasOwn(contracts,business.oracleRef))
  throw Error('BUSINESS_ORACLE_UNKNOWN');
 const contract=contracts[business.oracleRef],expected=business.expected,selectors=business.uiSelectors;
 const keys=Object.keys(expected??{}).sort(),selectorKeys=Object.keys(selectors??{}).sort();
 if(!keys.length||keys.some(k=>!fields.has(k))||JSON.stringify(keys)!==JSON.stringify(selectorKeys)||
  digest(expected)!==digest(contract.expected)||business.apiPath!==contract.apiPath||
  !contract.source||!Number.isSafeInteger(contract.revision)||contract.revision<1||
  JSON.stringify(contract.sources)!==JSON.stringify(['ui','api'])||
  keys.some(k=>typeof selectors[k]!=='string'||!selectors[k].trim()||selectors[k].length>300))
  throw Error('BUSINESS_ORACLE_MISMATCH');
 return {reference:business.oracleRef,revision:contract.revision,digest:digest(contract)};
}
export function requireFixtureObservations(business,observations){
 validateFixtureOracle(business);
 if(!Array.isArray(observations)||!['ui','api'].every(source=>
  [0,1].every(repeat=>observations.some(o=>o.source===source&&o.captureId===source+'-'+repeat&&
   o.values&&Object.keys(business.expected).every(k=>Object.hasOwn(o.values,k))))))
  throw Error('BUSINESS_OBSERVATION_INCOMPLETE');
}

import {financialOracle,compareFinancial} from './competitive-finance.mjs';
export function boundaries(n){if(!Number.isSafeInteger(n)||n<0||n===Number.MAX_SAFE_INTEGER)throw Error('INVALID_BOUNDARY');return [n-1,n,n+1].filter(x=>x>=0);}
export async function minimizeFailure(steps,fails){let s=[...steps];if(await fails(s)!==true)throw Error('NOT_REPRODUCED');for(let i=0;i<s.length;){const c=s.filter((_,j)=>j!==i);if(await fails(c)===true){s=c;i=0;}else i++;}return s;}
export function couponPolicies(input,observed){return ['before-discount','after-discount'].filter(thresholdBasis=>financialOracle({...input,thresholdBasis}).shippingMinor===observed);}
export function roundingPolicies(input,observed){return ['half-up','half-even'].filter(rounding=>financialOracle({...input,rounding}).taxMinor===observed);}
export function checkoutCases(input){return boundaries(input.freeShippingThresholdMinor).map(unitMinor=>{const rules={...input,lines:[{unitMinor,quantity:1}],couponMinor:0};return {rules,expected:financialOracle(rules),executionAuthorized:false};});}
export function reconcileStages(stages){return stages.map(({id,expected,ui,api})=>({id,missing:!ui||!api,rows:compareFinancial(expected,ui,api)})).find(s=>s.missing||s.rows.length)||null;}

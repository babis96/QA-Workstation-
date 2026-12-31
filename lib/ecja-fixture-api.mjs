import {performance} from 'node:perf_hooks';
import {withReservedRunner} from './qbe-reserved-runner.mjs';
import contract from './api-contract.cjs';

// A fixture-only API observation. Caller supplies an explicit expectation;
// authorization, origin, request and byte budgets are enforced by the runner.
export async function inspectFixtureApi(origin,pathname,check){
 if(typeof pathname!=='string'||!/^\/[A-Za-z0-9/_-]{0,255}$/.test(pathname)||
  !check||Object.getPrototypeOf(check)!==Object.prototype||
  Object.keys(check).some(k=>!['expectedStatus','requiredKeys','expectedTypes','maxLatencyMs'].includes(k))||
  !Number.isInteger(check.expectedStatus)||check.expectedStatus<200||check.expectedStatus>299||
  !Array.isArray(check.requiredKeys)||check.requiredKeys.length>30||
  check.requiredKeys.some(k=>typeof k!=='string'||!/^\w{1,64}$/.test(k))||
  new Set(check.requiredKeys).size!==check.requiredKeys.length||
  !check.expectedTypes||Object.getPrototypeOf(check.expectedTypes)!==Object.prototype||
  Object.keys(check.expectedTypes).some(k=>!check.requiredKeys.includes(k)||
   !['string','number','boolean','array','object','null'].includes(check.expectedTypes[k]))||
  !Number.isFinite(check.maxLatencyMs)||check.maxLatencyMs<=0||check.maxLatencyMs>30000)
  throw Error('ECJA_API_CONTRACT_INVALID');
 const target=new URL(pathname,origin);
 return withReservedRunner(origin,async runner=>{
  const start=performance.now();
  let response;
  try{response=await runner.fetch(target.href);}
  catch(error){
   // The transport stops before returning a redirect response.
   if(error?.message==='QBE_HTTP_REDIRECT_BLOCKED')
    return {scope:'local-fixture',status:'blocked',reason:'REDIRECT_BLOCKED'};
   throw error;
  }
  const latencyMs=performance.now()-start;
  if(response.status>=300&&response.status<400)return {scope:'local-fixture',status:'blocked',reason:'REDIRECT_BLOCKED'};
  if([401,403,429].includes(response.status))return {scope:'local-fixture',status:'blocked',reason:'STOP_STATUS'};
  const contentType=(response.headers.get('content-type')||'').split(';')[0].trim().toLowerCase();
  if(contentType!=='application/json')return {scope:'local-fixture',status:'failed',reason:'CONTENT_TYPE'};
  let body;try{body=await response.json();}catch{return {scope:'local-fixture',status:'failed',reason:'INVALID_JSON'};}
  const result=contract.validateContractResult(check,{status:response.status,latencyMs,jsonBody:body,rawText:JSON.stringify(body)});
  return {scope:'local-fixture',status:result.ok?'passed':'failed',reason:result.ok?'EXPECTED_API_RESPONSE':'CONTRACT_MISMATCH',
   checks:{status:response.status===check.expectedStatus,
    schema:contract.validateContractResult({requiredKeys:check.requiredKeys,expectedTypes:check.expectedTypes},
     {status:200,jsonBody:body,rawText:JSON.stringify(body)}).ok,latency:latencyMs<=check.maxLatencyMs}};
 });
}

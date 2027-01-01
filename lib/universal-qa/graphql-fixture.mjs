import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { graphqlRequest } from './graphql-spec.mjs';
import { validateShape } from './api.mjs';
import { observation,summarize } from './results.mjs';

// Compare GraphQL transport, data shape and error paths independently.
export function validateGraphqlResponse(contract,status,body){
  graphqlRequest(contract);
  const errors=[];
  if(status!==200)errors.push('http_status');
  if(!body||typeof body!=='object'||Array.isArray(body))return {valid:false,errors:[...errors,'response_shape']};
  if(Object.keys(body).some(k=>!['data','errors','extensions'].includes(k)))errors.push('response_keys');
  if(!Object.hasOwn(body,'data'))errors.push('data_missing');
  else if(body.data===null){
    if(!contract.allowNullData)errors.push('data_null');
  }else{
    try{const r=validateShape(body.data,contract.dataSchema);errors.push(...r.errors.map(e=>'schema:'+e));}
    catch{throw Error('UQA_GRAPHQL_SCHEMA');}
  }
  const supplied=Object.hasOwn(body,'errors')?body.errors:[];
  if(!Array.isArray(supplied)||supplied.length>100)errors.push('errors_shape');
  else{
    const received=[];
    for(const e of supplied){
      if(!e||typeof e.message!=='string'||!Array.isArray(e.path)||
        typeof e.extensions?.code!=='string'){errors.push('error_shape');continue;}
      received.push({path:e.path,code:e.extensions.code});
    }
    const normalized=a=>a.map(x=>digest(x)).sort();
    if(digest(normalized(received))!==digest(normalized(contract.expectedErrors)))errors.push('unexpected_errors');
  }
  return freeze({valid:errors.length===0,errors});
}
async function readJson(response,limit=262144){
  if(Number(response.headers.get('content-length'))>limit){await response.body?.cancel();throw Error('UQA_GRAPHQL_BYTES');}
  if(!response.body)return null;
  const reader=response.body.getReader(),chunks=[];let size=0;
  try{
    for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;
      if(size>limit){await reader.cancel();throw Error('UQA_GRAPHQL_BYTES');}chunks.push(Buffer.from(value));}
    try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{return null;}
  }finally{reader.releaseLock();}
}
export async function executeLocalGraphql({plan,grant,run,isStopped=()=>false,transport=null}){
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&c.capability!=='graphql'))throw Error('UQA_GRAPHQL_DRIVER_MISMATCH');
  if(plan.cases.length>20)throw Error('UQA_GRAPHQL_LIMIT');
  const results=[],evidence=[];
  for(const c of plan.cases){
    const s=c.steps[0],base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step:0,
      expected:s.expected,comparator:s.compare};
    if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
    if(isStopped())throw Error('UQA_STOPPED');
    assertAdmission(plan,grant,{url:grant.origin+c.path,action:'read'});
    try{
      const request=graphqlRequest(c.scenario),url=new URL(grant.origin+c.path);
      url.searchParams.set('query',request.query);url.searchParams.set('operationName',request.operationName);
      url.searchParams.set('variables',JSON.stringify(request.variables));
      const response=await (transport?transport.fetch:fetch)(url.href,{method:'GET',redirect:'manual',
        signal:AbortSignal.timeout(10000)});
      if([301,302,303,307,308,401,403,429].includes(response.status)){
        await response.body?.cancel();results.push(observation({...base,state:'blocked',reason:'graphql_transport_blocked'}));continue;
      }
      const body=await readJson(response),checked=validateGraphqlResponse(c.scenario,response.status,body);
      const receipt={path:c.path,operation:request.operationName,requestDigest:digest(request),status:response.status,
        checks:checked.errors,data:body?.data??null,errorCount:Array.isArray(body?.errors)?body.errors.length:0};
      const id='ev-'+digest(receipt);evidence.push({...receipt,id});
      results.push(observation({...base,actual:checked.errors.length,evidence:[id]}));
    }catch(error){
      if(isStopped())throw Error('UQA_STOPPED');
      results.push(observation({...base,state:'error',reason:error.message==='UQA_GRAPHQL_SCHEMA'?
        'graphql_contract_invalid':'graphql_transport_or_driver'}));
    }
  }
  return freeze({results,evidence,summary:summarize(results),limitations:['read-only structured GraphQL subset on loopback']});
}

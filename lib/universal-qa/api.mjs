import { exactPath, identifier, freeze, digest, snapshot } from './contracts.mjs';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission } from './contracts.mjs';
import { observation, summarize } from './results.mjs';

// Import a limited, explicit subset of OpenAPI JSON. No URLs or references are fetched.
export function importOpenApi(spec) {
  if (!spec || !/^3\.(0|1)\.\d+$/.test(spec.openapi) || !spec.paths ||
      typeof spec.paths !== 'object' || Array.isArray(spec.paths)) throw Error('UQA_OPENAPI');
  const entries = Object.entries(spec.paths);
  if (entries.length > 200) throw Error('UQA_API_LIMIT');
  const operations = [], blocked = [];
  for (const [path, methods] of entries) {
    // Parameterized paths require separately reviewed parameter bindings.
    try { exactPath(path); } catch { blocked.push({path,reason:'path_binding_required'}); continue; }
    if (path.includes('{') || path.includes('}')) { blocked.push({path,reason:'path_binding_required'}); continue; }
    if (!methods || typeof methods !== 'object') { blocked.push({path,reason:'invalid_path'}); continue; }
    for (const [method, operation] of Object.entries(methods)) {
      if (['summary','description','parameters','servers'].includes(method)) continue;
      if (method !== 'get') { blocked.push({path,method,reason:'read_only'}); continue; }
      if (!operation || operation.$ref || operation.parameters?.length || methods.parameters?.length) {
        blocked.push({path,method,reason:'parameters_or_reference'}); continue;
      }
      const responses = Object.keys(operation.responses || {}).filter(k => /^[1-5]\d\d$/.test(k)).map(Number);
      if (!responses.length) { blocked.push({path,method,reason:'response_contract_required'}); continue; }
      const id = operation.operationId ? identifier(operation.operationId) : 'get-' + digest(path).slice(0,16);
      operations.push({id,path,method:'GET',statuses:responses.sort((a,b)=>a-b)});
    }
  }
  if (new Set(operations.map(o=>o.id)).size !== operations.length) throw Error('UQA_API_DUPLICATE');
  return freeze({ operations, blocked, digest:digest(spec) });
}

// Validate a deliberately small JSON Schema subset. Unsupported keywords fail closed.
export function validateShape(value, schema, depth = 0) {
  if (!schema || typeof schema !== 'object' || Array.isArray(schema) || depth > 16) throw Error('UQA_SCHEMA');
  const keys=['type','required','properties','items','enum','additionalProperties','minimum','maximum','minLength','maxLength',
    'description','title','example','examples','format'];
  if (Object.keys(schema).some(k=>!keys.includes(k)) || schema.format) throw Error('UQA_SCHEMA_UNSUPPORTED');
  const types={object:v=>v!==null&&typeof v==='object'&&!Array.isArray(v),array:Array.isArray,
    string:v=>typeof v==='string',number:v=>typeof v==='number'&&Number.isFinite(v),
    integer:Number.isSafeInteger,boolean:v=>typeof v==='boolean',null:v=>v===null};
  if (!Object.hasOwn(types,schema.type)) throw Error('UQA_SCHEMA_TYPE');
  function checkSchema(s,d) {
    if (!s || typeof s!=='object' || Array.isArray(s) || d>16 ||
      Object.keys(s).some(k=>!keys.includes(k)) || s.format || !Object.hasOwn(types,s.type))
      throw Error('UQA_SCHEMA_UNSUPPORTED');
    if (s.enum!==undefined && (!Array.isArray(s.enum) || !s.enum.length)) throw Error('UQA_SCHEMA_ENUM');
    if (s.required!==undefined && (s.type!=='object' || !Array.isArray(s.required) ||
      s.required.some(k=>typeof k!=='string') || new Set(s.required).size!==s.required.length))
      throw Error('UQA_SCHEMA_REQUIRED');
    if (s.additionalProperties!==undefined && (s.type!=='object' || typeof s.additionalProperties!=='boolean'))
      throw Error('UQA_SCHEMA_UNSUPPORTED');
    for (const k of ['minimum','maximum']) if (s[k]!==undefined &&
      (!['number','integer'].includes(s.type) || !Number.isFinite(s[k]))) throw Error('UQA_SCHEMA_BOUND');
    for (const k of ['minLength','maxLength']) if (s[k]!==undefined &&
      (s.type!=='string' || !Number.isSafeInteger(s[k]) || s[k]<0)) throw Error('UQA_SCHEMA_BOUND');
    if (s.properties!==undefined) {
      if (s.type!=='object' || !s.properties || typeof s.properties!=='object' || Array.isArray(s.properties))
        throw Error('UQA_SCHEMA_PROPERTIES');
      Object.values(s.properties).forEach(child=>checkSchema(child,d+1));
    }
    if (s.items!==undefined) {
      if (s.type!=='array') throw Error('UQA_SCHEMA_ITEMS');
      checkSchema(s.items,d+1);
    }
  }
  checkSchema(schema,depth);
  const errors=[];
  function walk(v,s,p,d) {
    if (!s || typeof s!=='object' || Array.isArray(s) || d>16 ||
      Object.keys(s).some(k=>!keys.includes(k)) || s.format || !Object.hasOwn(types,s.type))
      throw Error('UQA_SCHEMA_UNSUPPORTED');
    if (!types[s.type](v)) { errors.push(p+':type'); return; }
    if (s.enum && (!Array.isArray(s.enum) || !s.enum.some(x=>digest(x)===digest(v)))) errors.push(p+':enum');
    if (typeof v==='number') {
      if (s.minimum!==undefined && v<s.minimum) errors.push(p+':minimum');
      if (s.maximum!==undefined && v>s.maximum) errors.push(p+':maximum');
    }
    if (typeof v==='string') {
      if (s.minLength!==undefined && [...v].length<s.minLength) errors.push(p+':minLength');
      if (s.maxLength!==undefined && [...v].length>s.maxLength) errors.push(p+':maxLength');
    }
    if (Array.isArray(v) && s.items) v.forEach((x,i)=>walk(x,s.items,p+'/'+i,d+1));
    if (s.type==='object') {
      if (s.required && !Array.isArray(s.required)) throw Error('UQA_SCHEMA_REQUIRED');
      for (const k of s.required || []) if (!Object.hasOwn(v,k)) errors.push(p+'/'+k+':required');
      for (const [k,x] of Object.entries(v)) {
        if (s.properties && Object.hasOwn(s.properties,k)) walk(x,s.properties[k],p+'/'+k,d+1);
        else if (s.additionalProperties===false) errors.push(p+'/'+k+':additional');
      }
    }
  }
  walk(snapshot(value),schema,'$',depth);
  return freeze({ valid:errors.length===0, errors });
}

async function boundedBody(response, limit) {
  const size=Number(response.headers.get('content-length'));
  if (Number.isFinite(size) && size>limit) { await response.body?.cancel(); throw Error('UQA_API_BYTE_LIMIT'); }
  if (!response.body) return Buffer.alloc(0);
  const reader=response.body.getReader(), chunks=[];
  let bytes=0;
  try {
    for (;;) {
      const {done,value}=await reader.read();
      if (done) break;
      bytes+=value.byteLength;
      if (bytes>limit) { await reader.cancel(); throw Error('UQA_API_BYTE_LIMIT'); }
      chunks.push(Buffer.from(value));
    }
    return Buffer.concat(chunks);
  } finally { reader.releaseLock(); }
}
export async function executeLocalApi({plan,grant,run,maxRequests=20,maxBytes=1_000_000,timeoutMs=10000,isStopped=()=>false,transport=null}) {
  identifier(run);
  if (grant.environment!=='fixture') throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  if (![maxRequests,maxBytes,timeoutMs].every(n=>Number.isSafeInteger(n)&&n>0) ||
      maxRequests>100 || maxBytes>5_000_000 || timeoutMs>30000) throw Error('UQA_API_BUDGET');
  if (plan.cases.some(c=>c.executable && c.capability!=='rest')) throw Error('UQA_API_DRIVER_MISMATCH');
  const results=[], evidence=[], cache=new Map(), signal=AbortSignal.timeout(timeoutMs);
  let requests=0, bytes=0;
  for (const c of plan.cases) {
    let response, failure;
    if (!c.executable) failure='driver_unavailable';
    else if (isStopped()) failure='stopped';
    else if (!cache.has(c.path)) {
      try {
        const url=grant.origin+c.path;
        assertAdmission(plan,grant,{url,action:'read'});
        if (requests>=maxRequests || bytes>=maxBytes) throw Error('UQA_API_BUDGET_EXHAUSTED');
        requests++;
        const r=await (transport?transport.fetch:fetch)(url,{method:'GET',redirect:'manual',signal});
        if ((r.status>=300 && r.status<400) || [401,403,429].includes(r.status)) {
          await r.body?.cancel(); throw Error('UQA_API_RESPONSE_BLOCKED');
        }
        const raw=await boundedBody(r,maxBytes-bytes); bytes+=raw.length;
        let body;
        try { body=JSON.parse(raw.toString('utf8')); } catch { body={invalidJson:true}; }
        const receipt={path:c.path,status:r.status,body};
        const id='ev-'+digest(receipt);
        evidence.push({...receipt,id});
        response={status:r.status,body,evidence:id};
      } catch (e) { failure=String(e.message).startsWith('UQA_')?e.message:'transport_error'; }
      cache.set(c.path,{response,failure});
    } else ({response,failure}=cache.get(c.path));
    for (const [step,s] of c.steps.entries()) {
      const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step,expected:s.expected,comparator:s.compare};
      if (failure) results.push(observation({...base,state:failure==='transport_error'?'error':'blocked',reason:failure}));
      else results.push(observation({...base,actual:response[s.target],evidence:[response.evidence]}));
    }
  }
  return freeze({results,evidence,summary:summarize(results),usage:{requests,bytes}});
}

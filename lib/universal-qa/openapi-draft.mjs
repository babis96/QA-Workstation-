import { exactPath, identifier, snapshot, digest, freeze } from './contracts.mjs';
import { validateShape } from './api.mjs';

const own=(o,k)=>o!==null&&typeof o==='object'&&Object.hasOwn(o,k);
const plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const safeName=s=>typeof s==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(s);

// Only document-local component references are resolved. Nothing is fetched.
function resolveComponent(spec,value,kind,seen=new Set()){
  if(!plain(value))throw Error('UQA_OPENAPI_COMPONENT');
  if(!Object.hasOwn(value,'$ref'))return value;
  const ref=value.$ref,prefix='#/components/'+kind+'/';
  if(Object.keys(value).length!==1||typeof ref!=='string'||!ref.startsWith(prefix)||seen.has(ref))
    throw Error('UQA_OPENAPI_REFERENCE');
  const key=ref.slice(prefix.length);
  if(!safeName(key)||!own(spec.components?.[kind],key)||seen.size>=16)throw Error('UQA_OPENAPI_REFERENCE');
  return resolveComponent(spec,spec.components[kind][key],kind,new Set([...seen,ref]));
}

function expandSchema(spec,input,depth=0,seen=new Set()){
  if(depth>16)throw Error('UQA_OPENAPI_SCHEMA_DEPTH');
  if(!plain(input))throw Error('UQA_OPENAPI_SCHEMA');
  if(Object.hasOwn(input,'$ref')){
    const ref=input.$ref;
    if(typeof ref!=='string'||seen.has(ref))throw Error('UQA_OPENAPI_REFERENCE');
    const target=resolveComponent(spec,input,'schemas',seen);
    return expandSchema(spec,target,depth+1,new Set([...seen,ref]));
  }
  const out={...input};
  if(out.properties!==undefined){
    if(!plain(out.properties))throw Error('UQA_OPENAPI_SCHEMA');
    out.properties=Object.fromEntries(Object.entries(out.properties).map(([k,v])=>[k,expandSchema(spec,v,depth+1,seen)]));
  }
  if(out.items!==undefined)out.items=expandSchema(spec,out.items,depth+1,seen);
  return out;
}

// Generate a reviewable GET-only draft. A registered grant still controls execution.
export function draftOpenApiReads(spec,requests,allowedPaths){
  if(!plain(spec)||!/^3\.(0|1)\.\d+$/.test(spec.openapi)||!plain(spec.paths)||
    !Array.isArray(requests)||!requests.length||requests.length>100||
    !Array.isArray(allowedPaths)||allowedPaths.length>500)throw Error('UQA_OPENAPI_DRAFT');
  const allowed=new Set(allowedPaths.map(exactPath)),cases=[],blocked=[],used=new Set();
  for(const [index,request] of requests.entries()){
    if(!plain(request)||Object.keys(request).sort().join(',')!=='parameters,path,status'||
      typeof request.path!=='string'||!plain(request.parameters)||
      !Number.isSafeInteger(request.status)||request.status<200||request.status>599||request.status>=300&&request.status<400||
      [401,403,429].includes(request.status))
      throw Error('UQA_OPENAPI_SELECTION');
    try{
      if(!Object.hasOwn(spec.paths,request.path))throw Error('UQA_OPENAPI_OPERATION');
      const item=spec.paths[request.path];
      if(!plain(item)||!plain(item.get)||item.$ref||item.get.$ref)throw Error('UQA_OPENAPI_OPERATION');
      const op=item.get;
      const declarations=new Map();
      for(const entry of [...(item.parameters||[]),...(op.parameters||[])]){
        const p=resolveComponent(spec,entry,'parameters');
        if(!safeName(p.name)||p.in!=='path'||p.required!==true||!plain(p.schema)||
          !['string','integer','boolean'].includes(p.schema.type)||p.style&&p.style!=='simple'||
          p.explode===true||p.allowReserved)throw Error('UQA_OPENAPI_PARAMETER');
        declarations.set(p.name,p);
      }
      const supplied=Object.keys(request.parameters);
      if(supplied.length!==declarations.size||supplied.some(k=>!declarations.has(k)))throw Error('UQA_OPENAPI_BINDING');
      const bound=request.path.replace(/\{([A-Za-z][A-Za-z0-9_-]{0,63})\}/g,(_,key)=>{
        const p=declarations.get(key),v=request.parameters[key];
        if(!p||!Object.hasOwn(request.parameters,key)||
          (p.schema.type==='string'?(typeof v!=='string'||!v.length||v.length>100||!/^[A-Za-z0-9._~-]+$/.test(v)):
          p.schema.type==='integer'?!Number.isSafeInteger(v):typeof v!=='boolean')||
          !validateShape(v,p.schema).valid)throw Error('UQA_OPENAPI_BINDING');
        return String(v);
      });
      if(/[{}]/.test(bound)||!allowed.has(exactPath(bound)))throw Error('UQA_OPENAPI_SCOPE');
      const response=resolveComponent(spec,op.responses?.[String(request.status)],'responses');
      const json=response.content?.['application/json'];
      if(!plain(json)||!plain(json.schema))throw Error('UQA_OPENAPI_RESPONSE');
      const schema=expandSchema(spec,json.schema);
      validateShape(null,schema);
      const id='openapi-'+digest({path:bound,status:request.status,schema}).slice(0,20);
      if(used.has(bound))throw Error('UQA_OPENAPI_DUPLICATE');
      used.add(bound);
      cases.push({id,path:bound,capability:'rest',steps:[
        {action:'read',target:'status',compare:'equals',expected:request.status},
        {action:'read',target:'schemaMismatches',compare:'equals',expected:0}
      ],scenario:{schema:snapshot(schema)}});
    }catch(error){
      blocked.push({index,reason:/^UQA_[A-Z0-9_]+$/.test(error.message)?error.message:'UQA_OPENAPI_DRAFT'});
    }
  }
  return freeze({cases,blocked,sourceDigest:digest(spec)});
}

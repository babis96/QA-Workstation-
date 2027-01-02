import { exactPath,digest,freeze } from './contracts.mjs';

const plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const variableName=s=>typeof s==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(s);
const itemIndex=s=>typeof s==='string'&&/^(0|[1-9]\d{0,2})(\.(0|[1-9]\d{0,2})){0,7}$/.test(s);
const statusCode=n=>Number.isSafeInteger(n)&&n>=200&&n<=599&&!(n>=300&&n<400)&&![401,403,429].includes(n);
function collectionItems(collection){
  const found=new Map();let count=0,scripts=0;
  function walk(items,prefix='',depth=0){
    if(!Array.isArray(items)||depth>7)throw Error('UQA_POSTMAN_COLLECTION');
    for(const [index,item] of items.entries()){
      if(!plain(item)||++count>1000||index>999)throw Error('UQA_POSTMAN_COLLECTION');
      const key=prefix?prefix+'.'+index:String(index);
      if(Array.isArray(item.event))scripts+=item.event.length;
      if(Array.isArray(item.item))walk(item.item,key,depth+1);
      else if(plain(item.request))found.set(key,item.request);
      else throw Error('UQA_POSTMAN_COLLECTION');
    }
  }
  if(Array.isArray(collection.event))scripts+=collection.event.length;
  walk(collection.item);return {found,scripts};
}

// Import only explicit, granted GET paths. Collection scripts, credentials and
// headers are never executed or copied into the generated plan.
export function draftPostmanReads(collection,selections,grant){
  if(!plain(collection)||collection.info?.schema!=='https://schema.getpostman.com/json/collection/v2.1.0/collection.json'||
    !Array.isArray(selections)||!selections.length||selections.length>100||
    !plain(grant)||!Array.isArray(grant.paths)||grant.paths.length>500)throw Error('UQA_POSTMAN_DRAFT');
  const origin=new URL(grant.origin);
  if(!['http:','https:'].includes(origin.protocol)||origin.origin!==grant.origin||
    origin.username||origin.password)throw Error('UQA_POSTMAN_SCOPE');
  const allowed=new Set(grant.paths.map(exactPath)),{found,scripts}=collectionItems(collection);
  const cases=[],blocked=[],operations=[],used=new Set();
  for(const [index,selection] of selections.entries()){
    if(!plain(selection)||Object.keys(selection).sort().join(',')!=='item,status,variables'||
      !itemIndex(selection.item)||!plain(selection.variables)||!statusCode(selection.status))
      throw Error('UQA_POSTMAN_SELECTION');
    try{
      const req=found.get(selection.item);
      if(!req||req.method!=='GET'||req.body&&!['none',''].includes(req.body.mode)||
        req.auth&&req.auth.type!=='noauth'&&req.auth.type!=='inherit')throw Error('UQA_POSTMAN_OPERATION');
      if(req.header!==undefined&&(!Array.isArray(req.header)||req.header.some(h=>!plain(h)||
        !h.disabled&&!(typeof h.key==='string'&&h.key.toLowerCase()==='accept'&&h.value==='application/json'))))
        throw Error('UQA_POSTMAN_HEADERS');
      const u=req.url;
      if(plain(u)&&Array.isArray(u.query)&&u.query.some(q=>!q.disabled))throw Error('UQA_POSTMAN_QUERY');
      const raw=typeof u==='string'?u:u?.raw;
      if(typeof raw!=='string'||raw.length>2048)throw Error('UQA_POSTMAN_URL');
      const usedVariables=new Set();
      const resolved=raw.replace(/\{\{([A-Za-z][A-Za-z0-9_-]{0,63})\}\}/g,(_,name)=>{
        if(!Object.hasOwn(selection.variables,name))throw Error('UQA_POSTMAN_BINDING');
        const value=selection.variables[name];usedVariables.add(name);
        if(name==='baseUrl'){
          if(value!==grant.origin||!raw.startsWith('{{baseUrl}}/'))throw Error('UQA_POSTMAN_BINDING');
        }else if(!variableName(name)||typeof value!=='string'||! /^[A-Za-z0-9._~-]{1,100}$/.test(value))
          throw Error('UQA_POSTMAN_BINDING');
        return value;
      });
      if(Object.keys(selection.variables).some(k=>!usedVariables.has(k))||/[{}]/.test(resolved))
        throw Error('UQA_POSTMAN_BINDING');
      const target=new URL(resolved,grant.origin);
      if(target.origin!==grant.origin||target.username||target.password||target.search||target.hash||
        !allowed.has(exactPath(target.pathname)))throw Error('UQA_POSTMAN_SCOPE');
      // URL normalization must never silently turn a traversal into an allowed path.
      const rawPath=resolved.startsWith(grant.origin+'/')?resolved.slice(grant.origin.length):resolved;
      if(!rawPath.startsWith('/')||exactPath(rawPath)!==target.pathname)throw Error('UQA_POSTMAN_URL');
      const path=target.pathname;
      if(used.has(path))throw Error('UQA_POSTMAN_DUPLICATE');
      used.add(path);
      cases.push({id:'postman-'+digest({path,status:selection.status}).slice(0,20),path,capability:'rest',
        steps:[{action:'read',target:'status',compare:'equals',expected:selection.status}]});
      operations.push({item:selection.item,path,status:selection.status});
    }catch(error){
      blocked.push({index,reason:/^UQA_[A-Z0-9_]+$/.test(error.message)?error.message:'UQA_POSTMAN_URL'});
    }
  }
  return freeze({cases,blocked,operations,sourceDigest:digest(collection),
    warnings:['Only explicit status checks are imported. Collection scripts, authentication and examples are not executed or copied.',
      ...(scripts?['Collection or folder scripts were ignored.']:[])]});
}

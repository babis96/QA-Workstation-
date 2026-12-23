const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function securityList(value){
 if(!Array.isArray(value)||value.some(s=>!record(s)||Object.entries(s).some(([k,v])=>!k||!Array.isArray(v)||v.some(x=>typeof x!=='string')))) throw new TypeError('invalid security');
 return value;
}
function parameters(value){
 if(!Array.isArray(value)||value.some(p=>!record(p)||(Object.hasOwn(p,'$ref')?typeof p.$ref!=='string'||!p.$ref:typeof p.name!=='string'||!p.name||!['query','header','path','cookie'].includes(p.in)||(Object.hasOwn(p,'required')&&typeof p.required!=='boolean')||(p.in==='path'&&p.required!==true)))) throw new TypeError('invalid parameters');
 return value;
}
export function planReadOnlyOperations(spec){
 if(!record(spec)||typeof spec.openapi!=='string'||!/^3\./.test(spec.openapi)||!record(spec.paths)) throw new TypeError('OpenAPI 3 paths required');
 const globalSecurity=securityList(Object.hasOwn(spec,'security')?spec.security:[]);
 const planned=[],excluded=[];
 for(const [path,item] of Object.entries(spec.paths)){
 if(!path.startsWith('/')||path.startsWith('//')||/[\\?#\x00-\x20]/.test(path)||/%(?:2e|2f|5c|25|00)/i.test(path)||path.split('/').some(s=>s==='.'||s==='..')||!record(item)) throw new TypeError('invalid path');
 const inherited=parameters(Object.hasOwn(item,'parameters')?item.parameters:[]);
 for(const method of ['get','head','post','put','patch','delete','options','trace']){
 if(!Object.hasOwn(item,method)) continue;
 const op=item[method];
 if(!record(op)) throw new TypeError('invalid operation');
 const security=Object.hasOwn(op,'security')?securityList(op.security):globalSecurity;
 const params=[...inherited,...parameters(Object.hasOwn(op,'parameters')?op.parameters:[])];
 const reason=!['get','head'].includes(method)?'method-not-read-only':path.includes('{')?'unresolved-path-parameter':security.some(s=>Object.keys(s).length)?'authentication-review':params.some(p=>p.required||p.$ref)?'parameter-review':null;
 const row={path,method:method.toUpperCase()};
 if(reason) excluded.push({...row,reason}); else planned.push(row);
 }
 }
 return {planned,excluded};
}

export function planReadOnlyOperations(spec){
 if(!spec||typeof spec!=='object'||!/^3\./.test(spec.openapi||'')||!spec.paths||typeof spec.paths!=='object'||Array.isArray(spec.paths)) throw new TypeError('OpenAPI 3 paths required');
 const planned=[],excluded=[];
 for(const [path,item] of Object.entries(spec.paths)){
 if(!path.startsWith('/')||path.startsWith('//')||/[\\?#]/.test(path)||!item||typeof item!=='object') throw new TypeError('invalid path');
 for(const method of ['get','head','post','put','patch','delete','options','trace']){
 if(!Object.hasOwn(item,method)) continue;
 const op=item[method];
 if(!op||typeof op!=='object') throw new TypeError('invalid operation');
 const reason=!['get','head'].includes(method)?'method-not-read-only':path.includes('{')?'unresolved-path-parameter':(op.security??spec.security??[]).some(s=>Object.keys(s).length)?'authentication-review':(op.parameters||[]).some(p=>p.required||p.$ref)||(item.parameters||[]).some(p=>p.required||p.$ref)?'parameter-review':null;
 const row={path,method:method.toUpperCase()};
 if(reason) excluded.push({...row,reason}); else planned.push(row);
 }
 }
 return {planned,excluded};
}

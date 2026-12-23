export function validateResponse(value,schema,path='$'){
 if(!schema||typeof schema!=='object'||Array.isArray(schema)) return [{path,code:'unsupported-schema'}];
 const allowed=new Set(['type','properties','required','items','enum','additionalProperties','description','title','minimum','maximum','minLength','maxLength','minItems','maxItems']);
 if(Object.keys(schema).some(k=>!allowed.has(k))) return [{path,code:'unsupported-schema'}];
 const errors=[];
 const type=schema.type;
 const matches={object:value!==null&&typeof value==='object'&&!Array.isArray(value),array:Array.isArray(value),string:typeof value==='string',integer:Number.isInteger(value),number:typeof value==='number'&&Number.isFinite(value),boolean:typeof value==='boolean',null:value===null};
 if(type&&!Object.hasOwn(matches,type)) return [{path,code:'unsupported-schema'}];
 if(type&&!matches[type]) return [{path,code:'type-mismatch'}];
 if(schema.enum&&(!Array.isArray(schema.enum)||!schema.enum.some(v=>JSON.stringify(v)===JSON.stringify(value)))) errors.push({path,code:'enum-mismatch'});
 for(const [key,actual,lower] of [['minimum',matches.number?value:null,true],['maximum',matches.number?value:null,false],['minLength',matches.string?[...value].length:null,true],['maxLength',matches.string?[...value].length:null,false],['minItems',matches.array?value.length:null,true],['maxItems',matches.array?value.length:null,false]]){
 if(!Object.hasOwn(schema,key)) continue;
 const limit=schema[key];
 if(typeof limit!=='number'||!Number.isFinite(limit)||(!['minimum','maximum'].includes(key)&&(!Number.isSafeInteger(limit)||limit<0))) errors.push({path,code:'unsupported-schema'});
 else if(actual!==null&&(lower?actual<limit:actual>limit)) errors.push({path,code:key+'-violation'});
 }
 if(matches.object){
 for(const key of schema.required||[]) if(!Object.hasOwn(value,key)) errors.push({path:path+'.'+key,code:'required-missing'});
 for(const [key,child] of Object.entries(value)){
 if(Object.hasOwn(schema.properties||{},key)) errors.push(...validateResponse(child,schema.properties[key],path+'.'+key));
 else if(schema.additionalProperties===false) errors.push({path:path+'.'+key,code:'unexpected-property'});
 else if(schema.additionalProperties&&typeof schema.additionalProperties==='object') errors.push(...validateResponse(child,schema.additionalProperties,path+'.'+key));
 }
 }
 if(matches.array&&schema.items) value.forEach((v,i)=>errors.push(...validateResponse(v,schema.items,path+'['+i+']')));
 return errors;
}

export function resolveLocalSchema(schema,spec,stack=[]){
 if(!schema||typeof schema!=='object'||Array.isArray(schema)||stack.length>32) throw new Error('invalid schema reference');
 if(Object.hasOwn(schema,'$ref')){
 const ref=schema.$ref;
 if(typeof ref!=='string'||!ref.startsWith('#/components/schemas/')||Object.keys(schema).length!==1||stack.includes(ref)) throw new Error('unsupported schema reference');
 let target=spec;
 for(const raw of ref.slice(2).split('/')){
 const key=raw.replace(/~1/g,'/').replace(/~0/g,'~');
 if(!target||!Object.hasOwn(target,key)) throw new Error('missing schema reference');
 target=target[key];
 }
 return resolveLocalSchema(target,spec,[...stack,ref]);
 }
 const result={...schema};
 if(schema.properties) result.properties=Object.fromEntries(Object.entries(schema.properties).map(([k,v])=>[k,resolveLocalSchema(v,spec,[...stack,'property'])]));
 for(const k of ['items','additionalProperties']) if(schema[k]&&typeof schema[k]==='object') result[k]=resolveLocalSchema(schema[k],spec,[...stack,k]);
 return result;
}

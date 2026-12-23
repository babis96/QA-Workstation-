export function validateResponse(value,schema,path='$'){
 if(!schema||typeof schema!=='object'||Array.isArray(schema)) return [{path,code:'unsupported-schema'}];
 const allowed=new Set(['type','properties','required','items','enum','additionalProperties','description','title']);
 if(Object.keys(schema).some(k=>!allowed.has(k))) return [{path,code:'unsupported-schema'}];
 const errors=[];
 const type=schema.type;
 const matches={object:value!==null&&typeof value==='object'&&!Array.isArray(value),array:Array.isArray(value),string:typeof value==='string',integer:Number.isInteger(value),number:typeof value==='number'&&Number.isFinite(value),boolean:typeof value==='boolean',null:value===null};
 if(type&&!Object.hasOwn(matches,type)) return [{path,code:'unsupported-schema'}];
 if(type&&!matches[type]) return [{path,code:'type-mismatch'}];
 if(schema.enum&&(!Array.isArray(schema.enum)||!schema.enum.some(v=>JSON.stringify(v)===JSON.stringify(value)))) errors.push({path,code:'enum-mismatch'});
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

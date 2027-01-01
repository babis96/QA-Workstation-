const name=s=>typeof s==='string'&&/^[_A-Za-z][_0-9A-Za-z]{0,63}$/.test(s)&&
  !['__proto__','prototype','constructor'].includes(s);
const own=(o,k)=>Object.hasOwn(o,k);
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&[Object.prototype,null].includes(Object.getPrototypeOf(x));
const types={ID:v=>typeof v==='string'||Number.isSafeInteger(v),String:v=>typeof v==='string',
  Int:v=>Number.isSafeInteger(v)&&v>=-2147483648&&v<=2147483647,
  Float:v=>typeof v==='number'&&Number.isFinite(v),Boolean:v=>typeof v==='boolean'};

// This subset builds read-only operations from names and variables, never raw code.
export function graphqlRequest(s){
  if(!plain(s)||Object.keys(s).sort().join(',')!=='allowNullData,dataSchema,expectedErrors,operation,selection,variableTypes,variables'||
    typeof s.allowNullData!=='boolean'||(s.allowNullData&&(!Array.isArray(s.expectedErrors)||!s.expectedErrors.length))||
    !name(s.operation)||!plain(s.variableTypes)||!plain(s.variables)||
    Object.keys(s.variableTypes).length>20||Object.keys(s.variables).sort().join(',')!==Object.keys(s.variableTypes).sort().join(','))
    throw Error('UQA_GRAPHQL_CONTRACT');
  for(const [k,t] of Object.entries(s.variableTypes)){
    if(!name(k)||typeof t!=='string')throw Error('UQA_GRAPHQL_VARIABLE');
    const base=t.replace(/!$/,'');
    if(!own(types,base)||(!types[base](s.variables[k])&&!(s.variables[k]===null&&!t.endsWith('!'))))
      throw Error('UQA_GRAPHQL_VARIABLE');
  }
  if(JSON.stringify(s.variables).length>2048)throw Error('UQA_GRAPHQL_VARIABLE');
  let count=0;const used=new Set();
  function select(fields,depth){
    if(!Array.isArray(fields)||!fields.length||depth>8)throw Error('UQA_GRAPHQL_SELECTION');
    const keys=new Set();
    return fields.map(f=>{
      if(!plain(f)||Object.keys(f).some(k=>!['field','alias','args','select'].includes(k))||!name(f.field)||
        (f.alias!==undefined&&!name(f.alias)))throw Error('UQA_GRAPHQL_SELECTION');
      const key=f.alias||f.field;if(keys.has(key)||++count>100)throw Error('UQA_GRAPHQL_SELECTION');keys.add(key);
      const args=f.args||{};if(!plain(args))throw Error('UQA_GRAPHQL_ARGS');
      const a=Object.keys(args).sort().map(k=>{
        if(!name(k)||!name(args[k])||!own(s.variableTypes,args[k]))throw Error('UQA_GRAPHQL_ARGS');
        used.add(args[k]);return k+': $'+args[k];
      });
      return (f.alias?f.alias+': ':'')+f.field+(a.length?'('+a.join(', ')+')':'')+
        (f.select?' { '+select(f.select,depth+1)+' }':'');
    }).join(' ');
  }
  const selection=select(s.selection,0);
  if(used.size!==Object.keys(s.variableTypes).length)throw Error('UQA_GRAPHQL_UNUSED_VARIABLE');
  if(!Array.isArray(s.expectedErrors)||s.expectedErrors.length>20||
    s.expectedErrors.some(e=>!plain(e)||Object.keys(e).sort().join(',')!=='code,path'||
      typeof e.code!=='string'||!/^[_A-Z0-9]{1,64}$/.test(e.code)||!Array.isArray(e.path)||
      e.path.length>12||e.path.some(p=>!(name(p)||(Number.isSafeInteger(p)&&p>=0)))))
    throw Error('UQA_GRAPHQL_ERRORS');
  if(!plain(s.dataSchema)||s.dataSchema.type!=='object')throw Error('UQA_GRAPHQL_SCHEMA');
  function schema(fields,sc){
    if(sc?.type==='array')sc=sc.items;
    if(sc?.type!=='object'||!plain(sc.properties)||!Array.isArray(sc.required))throw Error('UQA_GRAPHQL_SCHEMA');
    for(const f of fields){
      const k=f.alias||f.field;
      if(!sc.required.includes(k)||!own(sc.properties,k))throw Error('UQA_GRAPHQL_SCHEMA');
      if(f.select)schema(f.select,sc.properties[k]);
      else if(['object'].includes(sc.properties[k]?.type)||
        sc.properties[k]?.type==='array'&&sc.properties[k].items?.type==='object')throw Error('UQA_GRAPHQL_SCHEMA');
    }
  }
  schema(s.selection,s.dataSchema);
  const vars=Object.keys(s.variableTypes).sort().map(k=>'$'+k+': '+s.variableTypes[k]);
  const query='query '+s.operation+(vars.length?'('+vars.join(', ')+')':'')+' { '+selection+' }';
  if(query.length>4096)throw Error('UQA_GRAPHQL_LIMIT');
  return {query,operationName:s.operation,variables:s.variables};
}

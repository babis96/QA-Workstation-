import { openReadOnlyProjection,reconcileSnapshots } from './sqlite-projection.mjs';
import { digest,freeze } from './contracts.mjs';

const keys=(x,s)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join(',')===s;
export function checkPrivateSnapshots(config){
  if(!keys(config,'after,before,fields,key')||!Array.isArray(config.key)||!config.key.length||
    !Array.isArray(config.fields)||!config.fields.length||config.key.length>20||config.fields.length>100||
    new Set([...config.key,...config.fields]).size!==config.key.length+config.fields.length)
    throw Error('UQA_DATA_CHECK_CONFIG');
  const required=[...config.key,...config.fields];
  function read(side){
    if(!keys(side,'fields,file,limit,table,tables,where')||!Array.isArray(side.fields)||
      required.some(k=>!side.fields.includes(k)))throw Error('UQA_DATA_CHECK_CONFIG');
    const spec=side.tables?.[side.table];
    if(!spec||digest(spec.key)!==digest(config.key)||required.some(k=>!Object.hasOwn(spec.columns,k)))
      throw Error('UQA_DATA_CHECK_CONFIG');
    const db=openReadOnlyProjection({file:side.file,tables:side.tables});
    try{
      const data=db.select({table:side.table,fields:side.fields,where:side.where,limit:side.limit});
      return {data,types:required.map(k=>[k,spec.columns[k]])};
    }finally{db.close();}
  }
  const a=read(config.before),b=read(config.after);
  if(digest(a.types)!==digest(b.types))throw Error('UQA_DATA_CHECK_TYPES');
  const base={beforeDigest:a.data.digest,afterDigest:b.data.digest,beforeCount:a.data.rows.length,afterCount:b.data.rows.length};
  if(a.data.truncated||b.data.truncated)return freeze({...base,status:'INCONCLUSIVE',reason:'snapshot_truncated',issues:{}});
  const result=reconcileSnapshots(a.data.rows,b.data.rows,{key:config.key,fields:config.fields}),issues={};
  for(const item of result.issues)issues[item.kind]=(issues[item.kind]||0)+1;
  return freeze({...base,status:result.valid?'PASS':'FAIL',issues});
}

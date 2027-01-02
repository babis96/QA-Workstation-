import { digest,freeze,snapshot } from './contracts.mjs';

// Clients must be dedicated, externally provisioned read-only connections.
// This module never opens a connection or accepts SQL, pipelines or commands.
const name=s=>typeof s==='string'&&/^[A-Za-z_][A-Za-z0-9_]{0,62}$/.test(s);
const fieldPath=s=>typeof s==='string'&&s.length<=200&&s.split('.').every(name);
const types=['text','integer','int64','decimal','real','boolean','objectId','json'];
const decimal=/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/;
function schema(tables,engine){
  if(!tables||typeof tables!=='object'||Array.isArray(tables)||Object.keys(tables).length<1||
    Object.keys(tables).length>100)throw Error('UQA_ENGINE_SCHEMA');
  for(const [table,t] of Object.entries(tables)){
    if(!name(table)||!t||!Array.isArray(t.key)||!t.key.length||new Set(t.key).size!==t.key.length||
      !t.columns||typeof t.columns!=='object'||Array.isArray(t.columns)||!Object.keys(t.columns).length||
      Object.keys(t.columns).length>100)throw Error('UQA_ENGINE_SCHEMA');
    const paths=new Set();
    for(const [k,c] of Object.entries(t.columns)){
      const path=c?.path??k;
      if(!name(k)||!c||!types.includes(c.type)||typeof c.nullable!=='boolean'||
        !(engine==='mongodb'?fieldPath(path):name(path))||
        engine!=='mongodb'&&['objectId','json'].includes(c.type)||
        [...paths].some(p=>p===path||p.startsWith(path+'.')||path.startsWith(p+'.')))
        throw Error('UQA_ENGINE_SCHEMA');
      paths.add(path);
    }
    if(t.key.some(k=>!Object.hasOwn(t.columns,k)||t.columns[k].nullable))throw Error('UQA_ENGINE_KEY');
  }
  return snapshot(tables);
}
function decode(v,c){
  if(v===null){if(!c.nullable)throw Error('UQA_ENGINE_NULL');return null;}
  if(c.type==='text'&&typeof v==='string')return v;
  if(c.type==='integer'&&Number.isSafeInteger(v))return v;
  if(c.type==='int64'){
    const s=typeof v==='bigint'?v.toString():typeof v==='string'?v:Number.isSafeInteger(v)?String(v):'';
    if(/^-?(?:0|[1-9]\d*)$/.test(s)&&BigInt(s)>=-(2n**63n)&&BigInt(s)<2n**63n)return s;
  }
  if(c.type==='decimal'){
    const s=typeof v==='string'?v:v?._bsontype==='Decimal128'?v.toString():null;
    if(typeof s==='string'&&decimal.test(s))return s;
  }
  if(c.type==='real'&&typeof v==='number'&&Number.isFinite(v))return v;
  if(c.type==='boolean'&&(typeof v==='boolean'||v===0||v===1))return Boolean(v);
  if(c.type==='objectId'&&v?._bsontype==='ObjectId'&&/^[a-f0-9]{24}$/.test(v.toHexString()))return v.toHexString();
  if(c.type==='json'&&v!==undefined)return snapshot(v);
  throw Error('UQA_ENGINE_TYPE');
}
function encode(v,c,objectId){
  if(v===null&&c.nullable)return null;
  if(c.type==='objectId'&&typeof v==='string'&&/^[a-f0-9]{24}$/.test(v)&&objectId)return objectId(v);
  if(c.type==='json')throw Error('UQA_ENGINE_FILTER');
  const normalized=decode(v,c);
  if(c.type==='int64')return normalized;
  return normalized;
}
function nested(row,path){
  let value=row;
  for(const part of path.split('.')){
    if(!value||typeof value!=='object'||!Object.hasOwn(value,part))return {present:false};
    value=value[part];
  }
  return {present:true,value};
}
export function openEngineProjection({engine,client,tables,readOnlyIdentityConfirmed=false,bsonFactories={}}){
  if(!['postgres','mysql','mssql','mongodb'].includes(engine)||!client||readOnlyIdentityConfirmed!==true)
    throw Error('UQA_ENGINE_AUTHORITY');
  const specs=schema(tables,engine);
  const quote=n=>engine==='mysql'?'\x60'+n+'\x60':engine==='mssql'?'['+n+']':'"'+n+'"';
  return Object.freeze({async select({table,fields=null,where={},limit=1000}){
    if(!Object.hasOwn(specs,table)||!Number.isSafeInteger(limit)||limit<1||limit>1000||
      !where||typeof where!=='object'||Array.isArray(where))throw Error('UQA_ENGINE_QUERY');
    const t=specs[table],names=fields??Object.keys(t.columns),keys=Object.keys(where).sort();
    if(!Array.isArray(names)||!names.length||new Set(names).size!==names.length||
      [...names,...keys].some(k=>!Object.hasOwn(t.columns,k)))throw Error('UQA_ENGINE_QUERY');
    const path=k=>t.columns[k].path??k;
    const values=keys.map(k=>{
      const c=t.columns[k],v=where[k];
      if(engine==='mongodb'&&v!==null&&['objectId','int64','decimal'].includes(c.type)){
        const factory=bsonFactories[c.type];
        if(typeof factory!=='function')throw Error('UQA_ENGINE_BSON_FACTORY');
        if(c.type==='objectId'){
          if(typeof v!=='string'||!/^[a-f0-9]{24}$/.test(v))throw Error('UQA_ENGINE_TYPE');
          return factory(v);
        }
        return factory(encode(v,c,null));
      }
      return encode(v,c,null);
    });
    let raw;
    if(engine==='mongodb'){
      const filter=Object.fromEntries(keys.map((k,i)=>[path(k),values[i]===null?{$type:10}:values[i]]));
      const projection=Object.fromEntries([...new Set([...names,...t.key])].map(k=>[path(k),1]));
      if(!Object.hasOwn(projection,'_id')&&!Object.keys(projection).some(k=>k.startsWith('_id.')))projection._id=0;
      const sort=Object.fromEntries(t.key.map(k=>[path(k),1]));
      raw=await client.collection(table).find(filter,{projection,maxTimeMS:5000})
        .sort(sort).limit(limit+1).toArray();
    }else{
      const select=names.map(k=>quote(path(k))+' AS '+quote(k)).join(',');
      const params=[],conditions=[];
      keys.forEach((k,i)=>{
        if(values[i]===null){conditions.push(quote(path(k))+' IS NULL');return;}
        params.push(values[i]);
        const marker=engine==='postgres'?'$'+params.length:engine==='mssql'?'@p'+params.length:'?';
        conditions.push(quote(path(k))+'='+marker);
      });
      const sql='SELECT '+(engine==='mssql'?'TOP ('+(limit+1)+') ':'')+select+' FROM '+quote(table)+
        (conditions.length?' WHERE '+conditions.join(' AND '):'')+
        ' ORDER BY '+t.key.map(k=>quote(path(k))).join(',')+
        (engine==='mssql'?'':' LIMIT '+(limit+1));
      if(engine==='postgres')raw=(await client.query(sql,params)).rows;
      else if(engine==='mysql')raw=(await client.execute(sql,params))[0];
      else{
        const request=client.request();
        params.forEach((v,i)=>request.input('p'+(i+1),v));
        raw=(await request.query(sql)).recordset;
      }
    }
    if(!Array.isArray(raw)||raw.length>limit+1)throw Error('UQA_ENGINE_RESULT');
    const rows=raw.slice(0,limit).map(row=>{
      const result={};
      for(const k of names){
        const found=engine==='mongodb'?nested(row,path(k)):{present:Object.hasOwn(row,k),value:row[k]};
        if(!found.present){
          if(engine==='mongodb'&&t.columns[k].nullable)continue;
          throw Error('UQA_ENGINE_MISSING');
        }
        result[k]=decode(found.value,t.columns[k]);
      }
      return result;
    });
    const result={table,fields:names,rows,truncated:raw.length>limit};
    return freeze({...result,digest:digest(result)});
  }});
}

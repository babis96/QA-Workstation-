import { openEngineProjection } from './engine-projection.mjs';
import { reconcileSnapshots } from './sqlite-projection.mjs';
import { digest,freeze } from './contracts.mjs';

const exact=(v,k)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===k;
const loopback=h=>['localhost','127.0.0.1','[::1]'].includes(h);
const modules={postgres:'pg',mysql:'mysql2/promise',mssql:'mssql',mongodb:'mongodb'};
const schemes={postgres:['postgres:','postgresql:'],mysql:['mysql:'],mssql:['sqlserver:'],mongodb:['mongodb:']};
// Explicitly invoked only. The caller must provision dedicated SELECT-only identities.
export async function connectReadOnlyEngine(side,{environment=process.env,load=name=>import(name)}={}){
  if(!exact(side,'connectionEnv,engine,expectedHost,fields,limit,readOnlyIdentityConfirmed,table,tables,where')||
    !Object.hasOwn(modules,side.engine)||side.readOnlyIdentityConfirmed!==true||
    typeof side.connectionEnv!=='string'||!/^UQA_DB_[A-Z0-9_]+$/.test(side.connectionEnv)||
    typeof side.expectedHost!=='string')throw Error('UQA_ENGINE_AUTHORITY');
  let url;
  try{url=new URL(environment[side.connectionEnv]);}catch{throw Error('UQA_ENGINE_CONNECTION');}
  const engine=side.engine;
  if(!schemes[engine].includes(url.protocol)||url.hostname!==side.expectedHost||!url.username||!url.password||
    !/^\/[A-Za-z0-9_-]+$/.test(url.pathname)||url.search||url.hash)
    throw Error('UQA_ENGINE_CONNECTION');
  // Validate the allowlist before opening any connection.
  openEngineProjection({engine,client:{},tables:side.tables,readOnlyIdentityConfirmed:true});
  let client,close,bsonFactories={};
  try{
    const mod=await load(modules[engine]),driver=mod.default??mod;
    const user=decodeURIComponent(url.username),password=decodeURIComponent(url.password),
      host=url.hostname.replace(/^\[|\]$/g,''),database=url.pathname.slice(1),local=loopback(url.hostname);
    if(engine==='postgres'){
      client=new driver.Client({connectionString:url.href,connectionTimeoutMillis:5000,query_timeout:5000,
        ...(!local?{ssl:{rejectUnauthorized:true}}:{})});
      close=()=>client.end();await client.connect();
    }else if(engine==='mysql'){
      client=await driver.createConnection({host,port:Number(url.port||3306),user,password,database,
        connectTimeout:5000,...(!local?{ssl:{rejectUnauthorized:true}}:{})});
      close=()=>client.end();
    }else if(engine==='mssql'){
      client=new driver.ConnectionPool({server:host,port:Number(url.port||1433),user,password,database,
        connectionTimeout:5000,requestTimeout:5000,options:{encrypt:true,trustServerCertificate:local,
          readOnlyIntent:true}});
      close=()=>client.close();await client.connect();
    }else{
      client=new driver.MongoClient(url.href,{serverSelectionTimeoutMS:5000,connectTimeoutMS:5000,
        maxPoolSize:2,...(!local?{tls:true}:{})});
      close=()=>client.close();await client.connect();
      bsonFactories={objectId:s=>new driver.ObjectId(s),int64:s=>driver.Long.fromString(s),
        decimal:s=>driver.Decimal128.fromString(s)};
    }
    const projection=openEngineProjection({engine,client:engine==='mongodb'?client.db(database):client,
      tables:side.tables,readOnlyIdentityConfirmed:true,bsonFactories});
    return {projection,close};
  }catch{
    try{await close?.();}catch{}
    throw Error('UQA_ENGINE_CONNECTION');
  }
}
export async function checkEngineSnapshots(config,options={}){
  if(!exact(config,'after,before,fields,key')||!Array.isArray(config.key)||!config.key.length||
    !Array.isArray(config.fields)||!config.fields.length||config.key.length>20||config.fields.length>100||
    new Set([...config.key,...config.fields]).size!==config.key.length+config.fields.length)
    throw Error('UQA_ENGINE_CHECK_CONFIG');
  const required=[...config.key,...config.fields];
  function types(side){
    const t=side?.tables?.[side.table];
    if(!t||digest(t.key)!==digest(config.key)||!Array.isArray(side.fields)||
      required.some(k=>!side.fields.includes(k)||!Object.hasOwn(t.columns,k)))throw Error('UQA_ENGINE_CHECK_CONFIG');
    return required.map(k=>[k,t.columns[k].type,t.columns[k].nullable]);
  }
  if(digest(types(config.before))!==digest(types(config.after)))throw Error('UQA_ENGINE_CHECK_TYPES');
  const connections=[];
  try{
    const results=[];
    for(const side of [config.before,config.after]){
      const conn=await connectReadOnlyEngine(side,options);connections.push(conn);
      results.push(await conn.projection.select({table:side.table,fields:side.fields,where:side.where,limit:side.limit}));
    }
    const [a,b]=results,base={beforeDigest:a.digest,afterDigest:b.digest,
      beforeCount:a.rows.length,afterCount:b.rows.length};
    if(a.truncated||b.truncated)return freeze({...base,status:'INCONCLUSIVE',reason:'snapshot_truncated',issues:{}});
    const result=reconcileSnapshots(a.rows,b.rows,{key:config.key,fields:config.fields}),issues={};
    for(const item of result.issues)issues[item.kind]=(issues[item.kind]||0)+1;
    return freeze({...base,status:result.valid?'PASS':'FAIL',issues});
  }finally{for(const conn of connections.reverse()){try{await conn.close();}catch{}}}
}

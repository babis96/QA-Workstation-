import { DatabaseSync } from 'node:sqlite';
import { privateFile } from './private-files.mjs';
import { digest,freeze,snapshot } from './contracts.mjs';

const sqlName=s=>typeof s==='string'&&/^[A-Za-z_][A-Za-z0-9_]{0,62}$/.test(s);
const quote=s=>{if(!sqlName(s))throw Error('UQA_DATA_IDENTIFIER');return '"'+s+'"';};
const kinds=['text','integer','int64','decimal','real','boolean'];
const decimal=/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/;
function columns(spec){
  if(!spec||typeof spec!=='object'||Array.isArray(spec)||!Object.keys(spec).length||Object.keys(spec).length>100)
    throw Error('UQA_DATA_SCHEMA');
  for(const [name,c] of Object.entries(spec))
    if(!sqlName(name)||!c||!kinds.includes(c.type)||typeof c.nullable!=='boolean')throw Error('UQA_DATA_SCHEMA');
  return spec;
}
function decode(v,c){
  if(v===null){if(!c.nullable)throw Error('UQA_DATA_NULL');return null;}
  if(c.type==='text'&&typeof v==='string')return v;
  if(c.type==='integer'&&typeof v==='bigint'&&v>=BigInt(Number.MIN_SAFE_INTEGER)&&v<=BigInt(Number.MAX_SAFE_INTEGER))return Number(v);
  if(c.type==='int64'&&typeof v==='bigint')return v.toString();
  if(c.type==='decimal'&&typeof v==='string'&&decimal.test(v))return v;
  if(c.type==='real'&&typeof v==='number'&&Number.isFinite(v))return v;
  if(c.type==='boolean'&&(v===0n||v===1n))return v===1n;
  throw Error('UQA_DATA_TYPE');
}
function encode(v,c){
  if(v===null&&c.nullable)return null;
  if(c.type==='text'&&typeof v==='string')return v;
  if(c.type==='integer'&&Number.isSafeInteger(v))return v;
  if(c.type==='int64'&&typeof v==='string'&&/^-?(?:0|[1-9]\d*)$/.test(v)){
    const n=BigInt(v);if(n>=-(2n**63n)&&n<2n**63n)return n;
  }
  if(c.type==='decimal'&&typeof v==='string'&&decimal.test(v))return v;
  if(c.type==='real'&&typeof v==='number'&&Number.isFinite(v))return v;
  if(c.type==='boolean'&&typeof v==='boolean')return Number(v);
  throw Error('UQA_DATA_TYPE');
}
// Opens an explicitly supplied private SQLite copy with read-only flags.
// The trusted allowlist is supplied by the caller, never inferred from SQL.
export function openReadOnlyProjection({file,tables}){
  privateFile(file);
  if(!tables||typeof tables!=='object'||Array.isArray(tables)||Object.keys(tables).length>100)
    throw Error('UQA_DATA_SCHEMA');
  for(const [name,t] of Object.entries(tables)){
    if(!sqlName(name)||!t)throw Error('UQA_DATA_SCHEMA');
    columns(t.columns);
    if(!Array.isArray(t.key)||!t.key.length||new Set(t.key).size!==t.key.length||
      t.key.some(k=>!Object.hasOwn(t.columns,k)||t.columns[k].nullable))throw Error('UQA_DATA_KEY');
  }
  const specs=snapshot(tables),db=new DatabaseSync(file,{readOnly:true,allowExtension:false});
  try{db.exec('PRAGMA query_only=ON; PRAGMA trusted_schema=OFF;');}catch(e){db.close();throw e;}
  return Object.freeze({
    select({table,fields=null,where={},limit=1000}){
      if(!Object.hasOwn(specs,table)||!Number.isSafeInteger(limit)||limit<1||limit>1000||
        !where||typeof where!=='object'||Array.isArray(where))throw Error('UQA_DATA_QUERY');
      const spec=specs[table],names=fields??Object.keys(spec.columns);
      if(!Array.isArray(names)||!names.length||new Set(names).size!==names.length||
        names.some(k=>!Object.hasOwn(spec.columns,k))||Object.keys(where).some(k=>!Object.hasOwn(spec.columns,k)))
        throw Error('UQA_DATA_QUERY');
      const master=db.prepare("SELECT type,sql FROM sqlite_schema WHERE name=?").get(table);
      if(!master||master.type!=='table'||/^CREATE\s+VIRTUAL\s+TABLE/i.test(master.sql||''))
        throw Error('UQA_DATA_TABLE');
      const keys=Object.keys(where).sort(),params=[],clauses=[];
      for(const k of keys){
        const v=encode(where[k],spec.columns[k]);
        if(v===null)clauses.push(quote(k)+' IS NULL');else{clauses.push(quote(k)+'=?');params.push(v);}
      }
      const sql='SELECT '+names.map(quote).join(',')+' FROM '+quote(table)+
        (clauses.length?' WHERE '+clauses.join(' AND '):'')+' ORDER BY '+spec.key.map(quote).join(',')+' LIMIT ?';
      const stmt=db.prepare(sql);stmt.setReadBigInts(true);
      const raw=stmt.all(...params,limit+1);
      const rows=raw.slice(0,limit).map(r=>Object.fromEntries(names.map(k=>[k,decode(r[k],spec.columns[k])])));
      const result={table,fields:names,rows,truncated:raw.length>limit};
      return freeze({...result,digest:digest(result)});
    },
    close(){db.close();}
  });
}

// Compare pinned snapshots, preserving null, absent, integer and decimal values.
export function reconcileSnapshots(before,after,{key,fields}){
  if(!Array.isArray(before)||!Array.isArray(after)||before.length>10000||after.length>10000||
    !Array.isArray(key)||!key.length||!Array.isArray(fields)||!fields.length||
    [...key,...fields].some(k=>!sqlName(k)))throw Error('UQA_DATA_RECONCILE');
  const issues=[];
  function index(rows,side){
    const map=new Map();
    for(const r of rows){
      if(!r||key.some(k=>!Object.hasOwn(r,k)||r[k]===null)){issues.push({side,kind:'missing_key'});continue;}
      const id=digest(key.map(k=>r[k]));
      if(map.has(id)){issues.push({side,kind:'duplicate_key',key:key.map(k=>r[k])});continue;}
      map.set(id,r);
    }
    return map;
  }
  const a=index(before,'before'),b=index(after,'after');
  for(const [id,row] of a){
    const next=b.get(id),identity=key.map(k=>row[k]);
    if(!next){issues.push({kind:'missing_after',key:identity});continue;}
    for(const f of fields){
      const present=Object.hasOwn(row,f),presentNext=Object.hasOwn(next,f);
      if(present!==presentNext||present&&digest(row[f])!==digest(next[f]))
        issues.push({kind:'field_changed',key:identity,field:f,before:present?row[f]:null,after:presentNext?next[f]:null,
          presentBefore:present,presentAfter:presentNext});
    }
  }
  for(const [id,row] of b)if(!a.has(id))issues.push({kind:'added_after',key:key.map(k=>row[k])});
  return freeze({valid:issues.length===0,beforeCount:before.length,afterCount:after.length,issues});
}
export function checkReferences(rows,targets,{foreignKey,targetKey}){
  if(!Array.isArray(rows)||!Array.isArray(targets)||!sqlName(foreignKey)||!sqlName(targetKey)||
    rows.length>10000||targets.length>10000)throw Error('UQA_DATA_REFERENCE');
  const ids=new Set(targets.filter(x=>Object.hasOwn(x,targetKey)&&x[targetKey]!==null).map(x=>digest(x[targetKey])));
  const missing=rows.flatMap((r,i)=>!Object.hasOwn(r,foreignKey)||r[foreignKey]===null||
    !ids.has(digest(r[foreignKey]))?[i]:[]);
  return freeze({valid:missing.length===0,missing});
}

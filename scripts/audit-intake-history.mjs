#!/usr/bin/env node
import fs from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import path from 'node:path';
import {readPrivateBytes} from '../lib/private-record-store.mjs';
import privatePath from '../lib/qbe-private-path.cjs';
import history from '../lib/qbe-intake-history.cjs';

const owned=s=>typeof process.getuid!=='function'||s.uid===process.getuid();
function privateFile(file,limit){
 const target=privatePath.assertPrivatePath(file),before=fs.lstatSync(target),parent=fs.lstatSync(path.dirname(target));
 if(!before.isFile()||before.nlink!==1||(before.mode&0o077)!==0||!owned(before)||before.size>limit||
  !parent.isDirectory()||(parent.mode&0o077)!==0||!owned(parent))throw Error('PRIVATE_INPUT_REQUIRED');
 return {target,before};
}
function readInput(file,limit){
 const {target,before}=privateFile(file,limit),bytes=readPrivateBytes(target,limit),after=fs.lstatSync(target);
 if(after.dev!==before.dev||after.ino!==before.ino||after.nlink!==1||
  after.size!==before.size||after.mtimeMs!==before.mtimeMs||after.ctimeMs!==before.ctimeMs)throw Error('PRIVATE_INPUT_CHANGED');
 return bytes;
}
try{
 const [requestFile,...extra]=process.argv.slice(2);
 if(!requestFile||extra.length)throw Error('REQUEST_REQUIRED');
 const request=JSON.parse(readInput(requestFile,65536).toString('utf8'));
 if(!request||Object.keys(request).sort().join(',')!=='database,scope,sources'||
  !request.scope||Object.keys(request.scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>typeof request.scope[k]==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(request.scope[k]))||
  !request.sources||typeof request.sources!=='object'||Array.isArray(request.sources))
  throw Error('REQUEST_INVALID');
 const {target:file,before:stat}=privateFile(request.database,Number.MAX_SAFE_INTEGER);
 const sources=new Map();
 for(const [revision,source] of Object.entries(request.sources)){
  if(!/^[1-9][0-9]?$|^100$/.test(revision)||sources.size>=100)throw Error('SOURCE_INVALID');
  sources.set(Number(revision),readInput(source,1000000));
 }
 const db=new DatabaseSync(file,{readOnly:true});
 let row;
 try{
  db.exec('PRAGMA query_only=ON');
  const {tenantId,orderId,runId}=request.scope;
  row=db.prepare('SELECT payload FROM records WHERE tenant=? AND ord=? AND run=?').get(tenantId,orderId,runId);
 }finally{db.close();}
 const after=fs.lstatSync(file);
 if(after.dev!==stat.dev||after.ino!==stat.ino||after.nlink!==1)throw Error('DATABASE_CHANGED');
 if(!row||typeof row.payload!=='string'||row.payload.length>1048576)throw Error('RECORD_REQUIRED');
 const result=history.verifyIntakeHistory(request.scope,JSON.parse(row.payload),sources);
 console.log(JSON.stringify(result));
}catch(error){
 console.error(/^[A-Z_]+$/.test(error.message||'')?error.message:'INTAKE_HISTORY_REVIEW_REQUIRED');
 process.exitCode=2;
}

import fs from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {createRequire} from 'node:module';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {assertPrivatePath}=require('../lib/qbe-private-path.cjs');
const {verifyScopedOnboardingAcceptance}=require('../lib/qbe-intake-history.cjs');
// Read only. Output excludes customer details, signatures and private paths.
let db;
try{
 const [file,id,rev]=process.argv.slice(2);
 if(process.argv.length!==5||!/^qa-[a-f0-9]{16}$/.test(id)||! /^[1-9][0-9]*$/.test(rev))throw Error();
 const target=assertPrivatePath(file),parent=fs.lstatSync(path.dirname(target)),st=fs.lstatSync(target);
 const owned=s=>typeof process.getuid!=='function'||s.uid===process.getuid();
 if(!parent.isDirectory()||(parent.mode&0o077)!==0||!owned(parent)||!st.isFile()||
  st.nlink!==1||(st.mode&0o077)!==0||!owned(st))throw Error();
 db=new DatabaseSync(target,{readOnly:true});
 const row=db.prepare('SELECT record FROM consent_history WHERE app=? AND revision=?').get(id,Number(rev));
 if(!row)throw Error();
 const result=verifyScopedOnboardingAcceptance(JSON.parse(row.record));
 const current=db.prepare('SELECT record FROM apps WHERE id=?').get(id);
 const app=current?JSON.parse(current.record):null;
 const currentState=app&&app.revision===Number(rev)?app.state:'historical';
 console.log(JSON.stringify({verified:true,revision:result.revision,scopeDigest:result.scopeDigest,
  effectiveState:result.effectiveState,currentState,executionAuthorized:false}));
}catch{console.log(JSON.stringify({verified:false,executionAuthorized:false}));process.exitCode=2;}
finally{db?.close();}

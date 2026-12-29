'use strict';
const {DatabaseSync}=require('node:sqlite');
const {createHash}=require('node:crypto');
const {assertStorePath}=require('./qbe-store.cjs');
const {createFixtureStopMonitor}=require('./fixture-stop-monitor.cjs');
const id=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(x);
const sha=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const count=x=>Number.isSafeInteger(x)&&x>=0;
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
function openTenantQueue(store,file,limits){
 assertStorePath(store,file);
 if(!limits||![limits.requests,limits.bytes,limits.active,limits.perTenant].every(count)||
  !limits.active||!limits.perTenant||limits.perTenant>limits.active)throw Error('QUEUE_LIMITS_INVALID');
 const cap={...limits},db=new DatabaseSync(file);
 db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON;');
 function tx(fn){db.exec('BEGIN IMMEDIATE');try{const r=fn();db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}}
 db.exec(`CREATE TABLE IF NOT EXISTS tenant_queue_v1(
  tenant TEXT NOT NULL,ord TEXT NOT NULL,job TEXT NOT NULL,digest TEXT NOT NULL,
  requests INTEGER NOT NULL,bytes INTEGER NOT NULL,max_attempts INTEGER NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,due INTEGER NOT NULL,state TEXT NOT NULL,
  token TEXT,PRIMARY KEY(tenant,ord,job));
 CREATE TABLE IF NOT EXISTS tenant_queue_audit_v1(
  seq INTEGER PRIMARY KEY,tenant TEXT NOT NULL,ord TEXT NOT NULL,job TEXT NOT NULL,
  state TEXT NOT NULL,actor TEXT,reason TEXT,at INTEGER NOT NULL);`);
 function key(s){if(![s?.tenantId,s?.orderId,s?.jobId].every(id))throw Error('QUEUE_SCOPE_INVALID');return [s.tenantId,s.orderId,s.jobId];}
 function row(k){return db.prepare('SELECT * FROM tenant_queue_v1 WHERE tenant=? AND ord=? AND job=?').get(...k);}
 function audit(k,state,actor=null,reason=null){db.prepare('INSERT INTO tenant_queue_audit_v1(tenant,ord,job,state,actor,reason,at) VALUES(?,?,?,?,?,?,?)').run(...k,state,actor,reason,Date.now());}
 function stopped(){return db.prepare('SELECT stopped FROM execution_stop WHERE id=1').get()?.stopped!==0;}
 function release(k,token){
  const n=db.prepare('UPDATE reservations SET active=0 WHERE tenant=? AND ord=? AND run=? AND token=? AND active=1').run(k[0],k[1],k[2],token).changes;
  if(n!==1)throw Error('QUEUE_RESERVATION_MISSING');
 }
 function transition(k,state,token=null,due=null){
  db.prepare('UPDATE tenant_queue_v1 SET state=?,token=?,due=coalesce(?,due) WHERE tenant=? AND ord=? AND job=?').run(state,token,due,...k);
 }
 const api={
  enqueue(scope,{digest,requests,bytes,costCents,freeVerified,maxAttempts=1,due=Date.now()}){
   const k=key(scope);
   if(!sha(digest)||![requests,bytes,due].every(count)||costCents!==0||freeVerified!==true||
    !Number.isSafeInteger(maxAttempts)||maxAttempts<1||maxAttempts>3)throw Error('QUEUE_REQUEST_INVALID');
   return tx(()=>{
    const prior=row(k);
    if(prior){if(prior.digest!==digest||prior.requests!==requests||prior.bytes!==bytes||prior.max_attempts!==maxAttempts)
     throw Error('QUEUE_ID_COLLISION');return false;}
    db.prepare('INSERT INTO tenant_queue_v1(tenant,ord,job,digest,requests,bytes,max_attempts,due,state) VALUES(?,?,?,?,?,?,?,?,?)')
     .run(...k,digest,requests,bytes,maxAttempts,due,'pending');audit(k,'pending');return true;
   });
  },
  claim(scope,now=Date.now()){
   const k=key(scope);if(!count(now))throw Error('QUEUE_TIME_INVALID');
   return tx(()=>{
    const r=row(k);
    if(stopped()||!r||!['pending','retry'].includes(r.state)||r.due>now||r.attempts>=r.max_attempts)return null;
    const totals=db.prepare('SELECT coalesce(sum(requests),0) requests,coalesce(sum(bytes),0) bytes,coalesce(sum(active),0) active FROM reservations').get();
    const tenant=db.prepare('SELECT coalesce(sum(active),0) n FROM reservations WHERE tenant=?').get(k[0]).n;
    if(tenant>=cap.perTenant||totals.active>=cap.active||r.requests>cap.requests-totals.requests||r.bytes>cap.bytes-totals.bytes)return null;
    const attempt=r.attempts+1,token='q_'+hash([k,attempt]).slice(0,48);
    db.prepare('INSERT INTO reservations(tenant,token,requests,bytes,active,ord,run) VALUES(?,?,?,?,1,?,?)')
     .run(k[0],token,r.requests,r.bytes,k[1],k[2]);
    db.prepare('UPDATE tenant_queue_v1 SET attempts=? WHERE tenant=? AND ord=? AND job=?').run(attempt,...k);
    transition(k,'running',token);audit(k,'running');
    return {token,attempt,digest:r.digest};
   });
  },
  finish(scope,token,outcome,{safeToRetry=false,now=Date.now()}={}){
   const k=key(scope);
   if(!id(token)||!['success','retryable','failed','uncertain'].includes(outcome)||!count(now))throw Error('QUEUE_RESULT_INVALID');
   return tx(()=>{
    const r=row(k);if(!r||r.state!=='running'||r.token!==token)throw Error('QUEUE_LEASE_INVALID');
    const retry=outcome==='retryable'&&safeToRetry===true&&!stopped()&&r.attempts<r.max_attempts;
    const state=retry?'retry':outcome==='success'&&!stopped()?'done':outcome==='uncertain'||outcome==='retryable'||stopped()?'uncertain':'failed';
    release(k,token);transition(k,state,null,retry?now+1000*2**(r.attempts-1):null);audit(k,state);return state;
   });
  },
  reconcile(scope,{actor,reason,confirmedStopped}={}){
   const k=key(scope);
   if(!id(actor)||confirmedStopped!==true||typeof reason!=='string'||reason.trim().length<10||reason.length>500)
    throw Error('QUEUE_RECONCILIATION_INVALID');
   return tx(()=>{
    const r=row(k);if(!r||r.state!=='running')return false;
    release(k,r.token);transition(k,'uncertain');audit(k,'uncertain',actor,reason);return true;
   });
  },
  get(scope){const r=row(key(scope));return r?{state:r.state,attempts:r.attempts,due:r.due,digest:r.digest}:null;},
  async run(scope,execute){
   if(typeof execute!=='function')throw Error('QUEUE_EXECUTOR_INVALID');
   const claim=api.claim(scope);if(!claim)return null;
   let monitor;
   try{
    monitor=createFixtureStopMonitor(store);monitor.check();
    const result=await execute({digest:claim.digest,signal:monitor.signal});
    monitor.check();
    return api.finish(scope,claim.token,result?.outcome??'uncertain',{safeToRetry:result?.safeToRetry===true});
   }catch(error){api.finish(scope,claim.token,'uncertain');throw error;}
   finally{monitor?.close();}
  },
  close(){db.close();}
 };
 return api;
}
module.exports={openTenantQueue};

'use strict';
const {createHash}=require('node:crypto');
const validId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const engines=['chromium','firefox','webkit'];
const kinds=['passed','product-failure','runner-error','access-blocked','incomplete-data','not-applicable'];
function createLiveProgress(db,tx,scope,requireGrant){
 const read=key=>db.prepare('SELECT * FROM fixture_live_progress WHERE tenant=? AND ord=? AND run=?').get(...key);
 function owned(key,owner){
  const row=read(key);
  if(!row||row.owner!==owner)throw Error('LIVE_PROGRESS_OWNER_MISMATCH');
  return row;
 }
 function isStale(row){
  return !!row&&row.state==='running'&&Date.now()-Date.parse(row.updated_at)>60000;
 }
 function recoveryFingerprint(key,row){
  return createHash('sha256').update(JSON.stringify(['fixture-recovery-v1',key,row.owner,
   row.grant_digest,row.state,row.total,row.events_json,row.reason,row.updated_at])).digest('hex');
 }
 function revoke(key,row,state,reason){
  const grant=db.prepare('SELECT digest,revoked FROM fixture_execution_grants WHERE tenant=? AND ord=? AND run=?').get(...key);
  if(!grant||grant.digest!==row.grant_digest)throw Error('fixture_execution_approval_required');
  db.prepare('UPDATE fixture_execution_grants SET revoked=1 WHERE tenant=? AND ord=? AND run=? AND digest=?').run(...key,row.grant_digest);
  const review=db.prepare('SELECT payload FROM onboarding_results WHERE tenant=? AND ord=? AND run=?').get(...key);
  if(review){const value=JSON.parse(review.payload);value.state='fixture_execution_revoked';value.executionAuthorized=false;
   db.prepare('UPDATE onboarding_results SET payload=? WHERE tenant=? AND ord=? AND run=?').run(JSON.stringify(value),...key);}
  db.prepare('UPDATE fixture_live_progress SET state=?,reason=?,updated_at=? WHERE tenant=? AND ord=? AND run=?')
   .run(state,reason,new Date().toISOString(),...key);
 }
 function snapshot(row){
  if(!row)return null;
  const events=JSON.parse(row.events_json);
  return {state:row.state,total:row.total,completed:events.length,
   percent:Math.round(events.length/row.total*100),events,reason:row.reason,
   updatedAt:row.updated_at,stale:isStale(row)};
 }
 return {
  beginFixtureProgress(c,total,owner,digest){
   const key=scope(c);
   if(!Number.isSafeInteger(total)||total<1||total>150||!validId(owner)||
    typeof digest!=='string'||!/^[a-f0-9]{64}$/.test(digest))throw Error('INVALID_LIVE_PROGRESS');
   return tx(()=>{
    requireGrant(c,digest);
    if(read(key))throw Error('LIVE_PROGRESS_ALREADY_EXISTS');
    db.prepare("INSERT INTO fixture_live_progress(tenant,ord,run,owner,grant_digest,state,total,events_json,updated_at) VALUES(?,?,?,?,?,'running',?,'[]',?)")
     .run(...key,owner,digest,total,new Date().toISOString());
    return true;
   });
  },
  appendFixtureProgress(c,owner,event){
   const key=scope(c);
   if(!validId(owner)||!event||!validId(event.caseId)||!engines.includes(event.engine)||
    typeof event.identity!=='string'||!/^(chromium|firefox|webkit)(?:@[0-9]{3,4}x[0-9]{3,4})?:[a-z0-9][a-z0-9_-]{0,63}$/.test(event.identity)||
    !event.identity.startsWith(event.engine+':')&&!event.identity.startsWith(event.engine+'@')||
    !event.identity.endsWith(':'+event.caseId)||
    !['expected','unexpected','skipped'].includes(event.status)||!kinds.includes(event.outcomeKind)||
    typeof event.reason!=='string'||!/^[A-Z_]{1,64}$/.test(event.reason)||
    !event.viewport||!Number.isSafeInteger(event.viewport.width)||!Number.isSafeInteger(event.viewport.height)||
    event.viewport.width<320||event.viewport.width>2560||event.viewport.height<480||event.viewport.height>1600)
    throw Error('INVALID_LIVE_EVENT');
   return tx(()=>{
    const row=owned(key,owner),events=JSON.parse(row.events_json);
    if(row.state!=='running')throw Error('LIVE_PROGRESS_STOPPED');
    if(events.length>=row.total||event.total!==row.total||event.completed!==events.length+1||events.some(e=>e.identity===event.identity))
     throw Error('LIVE_PROGRESS_SEQUENCE_MISMATCH');
    events.push({identity:event.identity,caseId:event.caseId,engine:event.engine,viewport:{...event.viewport},
     status:event.status,outcomeKind:event.outcomeKind,reason:event.reason});
    db.prepare('UPDATE fixture_live_progress SET events_json=?,updated_at=? WHERE tenant=? AND ord=? AND run=?')
     .run(JSON.stringify(events),new Date().toISOString(),...key);
    return snapshot(read(key));
   });
  },
  finishFixtureProgress(c,owner,state,reason=null){
   const key=scope(c);
   if(!validId(owner)||!['completed','completed_with_gaps','failed'].includes(state)||
    (reason!==null&&(typeof reason!=='string'||!/^[A-Z_]{1,64}$/.test(reason))))throw Error('INVALID_LIVE_FINISH');
   return tx(()=>{
    const row=owned(key,owner);
    if(row.state!=='running')return false;
    const events=JSON.parse(row.events_json);
    if(state!=='failed'&&events.length!==row.total)throw Error('LIVE_PROGRESS_INCOMPLETE');
    db.prepare('UPDATE fixture_live_progress SET state=?,reason=?,updated_at=? WHERE tenant=? AND ord=? AND run=?')
     .run(state,reason,new Date().toISOString(),...key);
    return true;
   });
  },
  stopFixtureProgress(c){
   const key=scope(c);
   return tx(()=>{
    const row=read(key);
    if(!row||row.state!=='running')return false;
    revoke(key,row,'stopped','OPERATOR_STOP');
    return true;
   });
  },
  getFixtureRecovery(c){
   const key=scope(c),row=read(key);
   return isStale(row)?{fingerprint:recoveryFingerprint(key,row)}:null;
  },
  recoverFixtureProgress(c,fingerprint){
   const key=scope(c);
   if(typeof fingerprint!=='string'||!/^[a-f0-9]{64}$/.test(fingerprint))throw Error('LIVE_RECOVERY_INVALID');
   return tx(()=>{
    const row=read(key);
    if(!isStale(row))throw Error('LIVE_RECOVERY_NOT_AVAILABLE');
    if(recoveryFingerprint(key,row)!==fingerprint)throw Error('LIVE_RECOVERY_CHANGED');
    revoke(key,row,'failed','WORKER_LOST');
    return true;
   });
  },
  getFixtureProgress(c){return snapshot(read(scope(c)));},
 };
}
module.exports={createLiveProgress};

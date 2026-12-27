'use strict';
const fs=require('node:fs');
const {randomUUID}=require('node:crypto');
const validId=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(x);
const fallbackBoot=randomUUID();
let boot=fallbackBoot;
try{const value=fs.readFileSync('/proc/sys/kernel/random/boot_id','utf8').trim();
 if(/^[a-f0-9-]{36}$/.test(value))boot=value;}catch{}
function localClock(){return {boot,mono:Number(process.hrtime.bigint()/1000000n),wall:Date.now()};}
function installWorkTimeSchema(db){
 db.exec(`CREATE TABLE IF NOT EXISTS work_time_sessions(
  tenant TEXT NOT NULL,ord TEXT NOT NULL,run TEXT NOT NULL,session TEXT NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('operator','machine')),stage TEXT NOT NULL,actor TEXT NOT NULL,
  state TEXT NOT NULL CHECK(state IN ('active','paused','finished','incomplete')),
  elapsed_ms INTEGER NOT NULL CHECK(elapsed_ms>=0),boot_id TEXT,opened_ms INTEGER,
  revision INTEGER NOT NULL CHECK(revision>0),outcome TEXT,
  PRIMARY KEY(tenant,ord,run,session));
 CREATE UNIQUE INDEX IF NOT EXISTS work_time_operator_active
  ON work_time_sessions(tenant,actor) WHERE kind='operator' AND state='active';
 CREATE TABLE IF NOT EXISTS work_time_events(
  tenant TEXT NOT NULL,ord TEXT NOT NULL,run TEXT NOT NULL,session TEXT NOT NULL,
  revision INTEGER NOT NULL,action TEXT NOT NULL,wall_ms INTEGER NOT NULL,
  boot_id TEXT NOT NULL,mono_ms INTEGER NOT NULL,delta_ms INTEGER NOT NULL CHECK(delta_ms>=0),
  PRIMARY KEY(tenant,ord,run,session,revision),
  FOREIGN KEY(tenant,ord,run,session) REFERENCES work_time_sessions(tenant,ord,run,session));
 CREATE TRIGGER IF NOT EXISTS work_time_events_no_update BEFORE UPDATE ON work_time_events
  BEGIN SELECT RAISE(ABORT,'WORK_TIME_EVENT_IMMUTABLE'); END;
 CREATE TRIGGER IF NOT EXISTS work_time_events_no_delete BEFORE DELETE ON work_time_events
  BEGIN SELECT RAISE(ABORT,'WORK_TIME_EVENT_IMMUTABLE'); END;
 PRAGMA user_version=29;`);
}
function createWorkTime(db,tx,scope,clock=localClock){
 const one=db.prepare('SELECT * FROM work_time_sessions WHERE tenant=? AND ord=? AND run=? AND session=?');
 const event=db.prepare('INSERT INTO work_time_events VALUES(?,?,?,?,?,?,?,?,?,?)');
 const insert=db.prepare('INSERT INTO work_time_sessions VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)');
 const update=db.prepare('UPDATE work_time_sessions SET state=?,elapsed_ms=?,boot_id=?,opened_ms=?,revision=?,outcome=? WHERE tenant=? AND ord=? AND run=? AND session=? AND revision=?');
 const busy=db.prepare("SELECT 1 FROM work_time_sessions WHERE tenant=? AND actor=? AND kind='operator' AND state='active'");
 function tick(){const t=clock();
  if(!t||typeof t.boot!=='string'||!t.boot||![t.mono,t.wall].every(x=>Number.isSafeInteger(x)&&x>=0))
   throw Error('WORK_TIME_CLOCK_INVALID');
  return t;
 }
 function record(key,rev,action,t,delta){event.run(...key,rev,action,t.wall,t.boot,t.mono,delta);}
 function requireIds(...values){if(!values.every(validId))throw Error('WORK_TIME_INVALID');}
 function requireAvailable(tenant,kind,actor){if(kind==='operator'&&busy.get(tenant,actor))throw Error('WORK_TIME_OPERATOR_BUSY');}
 function publicRow(row){return {sessionId:row.session,kind:row.kind,stage:row.stage,actor:row.actor,
  state:row.state,elapsedMs:row.elapsed_ms,revision:row.revision,outcome:row.outcome};}
 return {
  startWorkTime(c,{sessionId,kind,stage,actor}={}){
   const key=scope(c);requireIds(sessionId,stage,actor);
   if(!['operator','machine'].includes(kind))throw Error('WORK_TIME_INVALID');
   return tx(()=>{
    const k=[...key,sessionId];if(one.get(...k))throw Error('WORK_TIME_EXISTS');
    requireAvailable(key[0],kind,actor);const t=tick();
    insert.run(...k,kind,stage,actor,'active',0,t.boot,t.mono,1,null);
    record(k,1,'start',t,0);return publicRow(one.get(...k));
   });
  },
  transitionWorkTime(c,{sessionId,actor,revision,action,outcome,expectedKind}={}){
   const key=scope(c);requireIds(sessionId,actor);
   if(!Number.isSafeInteger(revision)||revision<1||!['pause','resume','finish','abandon'].includes(action)||
    (action==='finish'?!['completed','failed'].includes(outcome):outcome!==undefined)||
    (expectedKind!==undefined&&!['operator','machine'].includes(expectedKind)))
    throw Error('WORK_TIME_INVALID');
   return tx(()=>{
    const k=[...key,sessionId],row=one.get(...k);
    if(!row||row.actor!==actor||(expectedKind&&row.kind!==expectedKind))throw Error('WORK_TIME_NOT_FOUND');
    if(row.revision!==revision)throw Error('WORK_TIME_STALE');
    if(!['active','paused'].includes(row.state)||
     (action==='resume'&&row.state!=='paused')||(action==='pause'&&row.state!=='active'))
     throw Error('WORK_TIME_TRANSITION_INVALID');
    if(action==='resume')requireAvailable(key[0],row.kind,actor);
    const t=tick();let delta=0;
    if(row.state==='active'&&action!=='abandon'){
     if(row.boot_id!==t.boot||t.mono<row.opened_ms)throw Error('WORK_TIME_CLOCK_CHANGED');
     delta=t.mono-row.opened_ms;
     if(!Number.isSafeInteger(row.elapsed_ms+delta))throw Error('WORK_TIME_OVERFLOW');
    }
    const state=action==='resume'?'active':action==='pause'?'paused':action==='abandon'?'incomplete':'finished';
    const result=action==='finish'?outcome:action==='abandon'?'incomplete':null;
    const changed=update.run(state,row.elapsed_ms+delta,state==='active'?t.boot:null,
     state==='active'?t.mono:null,revision+1,result,...k,revision);
    if(changed.changes!==1)throw Error('WORK_TIME_STALE');
    record(k,revision+1,action,t,delta);return publicRow(one.get(...k));
   });
  },
  workTimeReport(c){
   const key=scope(c);
   // A transaction gives a consistent snapshot while another process is recording.
   return tx(()=>{
    const rows=db.prepare('SELECT * FROM work_time_sessions WHERE tenant=? AND ord=? AND run=? ORDER BY stage,kind,session').all(...key);
    const sessions=rows.map(publicRow),stages=Object.create(null);
    for(const s of sessions){
     const stage=stages[s.stage]??={operatorMs:0,machineMs:0};
     const prop=s.kind==='operator'?'operatorMs':'machineMs';
     stage[prop]+=s.elapsedMs;if(!Number.isSafeInteger(stage[prop]))throw Error('WORK_TIME_OVERFLOW');
    }
    const sum=kind=>sessions.filter(s=>s.kind===kind).reduce((a,s)=>a+s.elapsedMs,0);
    const operatorMs=sum('operator'),machineMs=sum('machine');
    if(![operatorMs,machineMs].every(Number.isSafeInteger))throw Error('WORK_TIME_OVERFLOW');
    const complete=sessions.some(s=>s.kind==='operator')&&sessions.some(s=>s.kind==='machine')&&
     sessions.every(s=>s.state==='finished'&&s.outcome==='completed');
    return {schema:'qbe-work-time-v1',sessions,stages,operatorMs,machineMs,
     eligibleForTargetComparison:complete,withinThirtyMinutes:complete?operatorMs<=1800000:null,
     certification:'NOT_INDEPENDENTLY_VERIFIED'};
   });
  }
 };
}
async function withMachineTime(store,scope,{sessionId,stage,actor='fixture-runner'},work){
 const start=store.startWorkTime(scope,{sessionId,stage,actor,kind:'machine'});
 let value;
 try{value=await work();}
 catch(error){
  try{store.transitionWorkTime(scope,{sessionId,actor,revision:start.revision,action:'finish',outcome:'failed',expectedKind:'machine'});}
  catch{try{store.transitionWorkTime(scope,{sessionId,actor,revision:start.revision,action:'abandon',expectedKind:'machine'});}catch{}}
  throw error;
 }
 store.transitionWorkTime(scope,{sessionId,actor,revision:start.revision,action:'finish',outcome:'completed',expectedKind:'machine'});
 return value;
}
module.exports={installWorkTimeSchema,createWorkTime,withMachineTime,localClock};

'use strict';
// Local recurring observations and reviewed baselines. No notification transport.
const {createHash,createPublicKey,verify}=require('node:crypto');
const {readPrivateTrustJson}=require('./qbe-private-path.cjs');
const {signingBytes}=require('./qbe-intake-consent.cjs');
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const hex=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const id=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(x);
const exact=(x,keys)=>x&&typeof x==='object'&&!Array.isArray(x)&&
 Object.keys(x).sort().join(',')===[...keys].sort().join(',');
const fail=()=>{throw Error('RECURRING_HISTORY_INVALID');};
function installHistorySchema(db){
 db.exec(`CREATE TABLE IF NOT EXISTS recurring_observations(
  tenant TEXT NOT NULL,ord TEXT NOT NULL,run TEXT NOT NULL,scope_digest TEXT NOT NULL,
  digest TEXT NOT NULL,complete INTEGER NOT NULL CHECK(complete IN(0,1)),results TEXT NOT NULL,
  observed_at INTEGER NOT NULL,PRIMARY KEY(tenant,ord,run));
 CREATE TABLE IF NOT EXISTS recurring_baselines(
  tenant TEXT NOT NULL,ord TEXT NOT NULL,version INTEGER NOT NULL CHECK(version>0),
  run TEXT NOT NULL,digest TEXT NOT NULL,actor TEXT NOT NULL,approved_at INTEGER NOT NULL,
  proof TEXT NOT NULL,PRIMARY KEY(tenant,ord,version));
 CREATE TABLE IF NOT EXISTS recurring_history_alerts(
  tenant TEXT NOT NULL,ord TEXT NOT NULL,run TEXT NOT NULL,alert_key TEXT NOT NULL,
  baseline_version INTEGER NOT NULL,kind TEXT NOT NULL,details TEXT NOT NULL,
  observed_at INTEGER NOT NULL,PRIMARY KEY(tenant,ord,run,alert_key));
 CREATE INDEX IF NOT EXISTS recurring_history_month ON recurring_history_alerts(tenant,ord,observed_at,alert_key);
 PRAGMA user_version=31;`);
}
function normalized(results){
 if(!Array.isArray(results)||!results.length||results.length>100)fail();
 const seen=new Set();
 return results.map(r=>{
  if(!exact(r,['id','status'])||!id(r.id)||seen.has(r.id)||
   !['PASS','WARN','FAIL','FAILED_OR_BLOCKED','UNVERIFIED','NOT_IMPLEMENTED'].includes(r.status))fail();
  seen.add(r.id);return {id:r.id,status:r.status};
 }).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
}
function verifyApproval(proof,key,candidate,version,trust,now){
 const p=proof?.payload;
 if(!exact(proof,['payload','signature'])||!exact(p,['version','purpose','decision','scope','candidateDigest',
  'expectedVersion','actorId','issuedAt','expiresAt'])||p.version!==1||p.purpose!=='recurring-baseline'||
  p.decision!=='approve'||!exact(p.scope,['tenantId','orderId','runId'])||
  [p.scope.tenantId,p.scope.orderId,p.scope.runId].some((v,i)=>v!==key[i])||
  p.candidateDigest!==candidate||p.expectedVersion!==version||!id(p.actorId)||
  ![p.issuedAt,p.expiresAt,now].every(n=>Number.isSafeInteger(n)&&n>=0)||
  p.issuedAt>now||p.expiresAt<=now||typeof proof.signature!=='string')fail();
 const actors=Array.isArray(trust?.actors)?trust.actors.filter(a=>a.id===p.actorId&&
  a.role==='recurring-baseline-reviewer'&&a.tenantId===key[0]&&a.orderId===key[1]):[];
 if(actors.length!==1)throw Error('RECURRING_BASELINE_REVIEWER_REQUIRED');
 let valid=false;
 try{
  const k=createPublicKey(actors[0].publicKey),sig=Buffer.from(proof.signature,'base64');
  valid=k.asymmetricKeyType==='ed25519'&&sig.length===64&&sig.toString('base64')===proof.signature&&
   verify(null,signingBytes(p),k,sig);
 }catch{}
 if(!valid)throw Error('RECURRING_BASELINE_SIGNATURE_INVALID');
}
function createRecurringHistory(db,tx,scope){
 const observation=db.prepare('SELECT * FROM recurring_observations WHERE tenant=? AND ord=? AND run=?');
 const latest=db.prepare('SELECT * FROM recurring_baselines WHERE tenant=? AND ord=? ORDER BY version DESC LIMIT 1');
 function checked(source){
  if(!source)return null;
  try{
   const rows=normalized(JSON.parse(source.results));
   if(!hex(source.scope_digest)||hash([source.scope_digest,source.complete===1,rows])!==source.digest)throw Error();
   return source;
  }catch{throw Error('RECURRING_BASELINE_CORRUPT');}
 }
 function baselineData(row){
  if(!row)return null;
  const source=checked(observation.get(row.tenant,row.ord,row.run));
  if(!source||!source.complete||source.digest!==row.digest)throw Error('RECURRING_BASELINE_CORRUPT');
  try{
   const trust=process.env.QBE_BASELINE_TRUST_PATH&&readPrivateTrustJson(process.env.QBE_BASELINE_TRUST_PATH);
   const proof=JSON.parse(row.proof);
   if(!trust||proof?.payload?.actorId!==row.actor)throw Error();
   verifyApproval(proof,[row.tenant,row.ord,row.run],row.digest,row.version-1,trust,row.approved_at);
  }catch{throw Error('RECURRING_BASELINE_CORRUPT');}
  return source;
 }
 return {
  recordRecurringObservation(c,scopeDigest,results,complete){
   const key=scope(c),rows=normalized(results);
   if(!hex(scopeDigest)||typeof complete!=='boolean'||
    (complete&&rows.some(r=>!['PASS','WARN','FAIL'].includes(r.status))))fail();
   const digest=hash([scopeDigest,complete,rows]),now=Date.now();
   return tx(()=>{
    const prior=checked(observation.get(...key));
    if(prior){
     if(prior.digest!==digest)throw Error('RECURRING_OBSERVATION_COLLISION');
     return {digest,created:false};
    }
    db.prepare('INSERT INTO recurring_observations VALUES(?,?,?,?,?,?,?,?)')
     .run(...key,scopeDigest,digest,Number(complete),JSON.stringify(rows),now);
    const base=latest.get(key[0],key[1]),source=baselineData(base);
    if(!complete||!source)return {digest,created:true,comparison:complete?'baseline_required':'incomplete'};
    let kind,details;
    if(source.scope_digest!==scopeDigest){kind='scope_changed';details=[];}
    else{
     const before=new Map(JSON.parse(source.results).map(r=>[r.id,r.status]));
     const after=new Map(rows.map(r=>[r.id,r.status]));
     details=[...new Set([...before.keys(),...after.keys()])].sort()
      .filter(id=>before.get(id)!==after.get(id))
      .map(id=>({id,before:before.get(id)??null,after:after.get(id)??null}));
     kind='results_changed';
    }
    if(!details.length&&kind!=='scope_changed')return {digest,created:true,comparison:'unchanged'};
    const alertKey=hash([base.version,kind,scopeDigest,details]);
    db.prepare('INSERT INTO recurring_history_alerts VALUES(?,?,?,?,?,?,?,?)')
     .run(...key,alertKey,base.version,kind,JSON.stringify(details),now);
    return {digest,created:true,comparison:kind,alertKey};
   });
  },
  reviewRecurringBaseline(c){
   const key=scope(c);
   return tx(()=>{
    const source=checked(observation.get(...key)),prior=latest.get(key[0],key[1]);
    baselineData(prior);
    if(!source)throw Error('RECURRING_OBSERVATION_NOT_FOUND');
    return {scope:{tenantId:key[0],orderId:key[1],runId:key[2]},candidateDigest:source.digest,
     scopeDigest:source.scope_digest,complete:source.complete===1,results:JSON.parse(source.results),
     expectedVersion:prior?.version??0,previousDigest:prior?.digest??null,approvalRequired:true};
   });
  },
  approveRecurringBaseline(c,proof){
   const key=scope(c),trust=process.env.QBE_BASELINE_TRUST_PATH?
    readPrivateTrustJson(process.env.QBE_BASELINE_TRUST_PATH):null;
   if(!trust)throw Error('RECURRING_BASELINE_REVIEWER_REQUIRED');
   return tx(()=>{
    const source=checked(observation.get(...key)),prior=latest.get(key[0],key[1]),version=prior?.version??0,now=Date.now();
    baselineData(prior);
    if(!source||!source.complete)throw Error('RECURRING_BASELINE_INCOMPLETE');
    verifyApproval(proof,key,source.digest,version,trust,now);
    if(prior?.digest===source.digest)throw Error('RECURRING_BASELINE_UNCHANGED');
    db.prepare('INSERT INTO recurring_baselines VALUES(?,?,?,?,?,?,?,?)')
     .run(key[0],key[1],version+1,key[2],source.digest,proof.payload.actorId,now,JSON.stringify(proof));
    return {version:version+1,digest:source.digest};
   });
  },
  recurringMonthlySummary(c,month){
   const [tenant,ord]=scope(c);
   if(typeof month!=='string'||!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))fail();
   const start=Date.parse(month+'-01T00:00:00Z'),end=new Date(start);end.setUTCMonth(end.getUTCMonth()+1);
   if(!Number.isFinite(start)||!Number.isFinite(end.getTime()))fail();
   const rows=db.prepare(`SELECT alert_key,kind,count(*) AS occurrences FROM recurring_history_alerts
    WHERE tenant=? AND ord=? AND observed_at>=? AND observed_at<? GROUP BY alert_key,kind ORDER BY alert_key`)
    .all(tenant,ord,start,end.getTime());
   const byKind={};for(const r of rows)byKind[r.kind]=(byKind[r.kind]??0)+1;
   return {month,uniqueAlerts:rows.length,occurrences:rows.reduce((n,r)=>n+r.occurrences,0),byKind,sendAllowed:false};
  }
 };
}
module.exports={installHistorySchema,createRecurringHistory};

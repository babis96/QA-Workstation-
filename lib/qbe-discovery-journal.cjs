'use strict';
const {createHash,randomUUID}=require('node:crypto');
const digest=s=>createHash('sha256').update(s).digest('hex');
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
function validUrl(value){
 try{
  const u=new URL(value),pairs=[...u.searchParams];
  return value===u.href&&value.length<=1000&&!u.username&&!u.password&&!u.hash&&
   ['http:','https:'].includes(u.protocol)&&['127.0.0.1','[::1]'].includes(u.hostname)&&
   (!pairs.length||(pairs.length===1&&pairs[0][0]==='page'&&/^[1-9]\d{0,3}$/.test(pairs[0][1])));
 }catch{return false;}
}
function createDiscoveryJournal(db,tx,scope){
 const key=(c,request,url)=>{
  if(!hex(request)||!validUrl(url))throw Error('DISCOVERY_JOURNAL_INVALID');
  const s=scope(c);
  const prior=db.prepare('SELECT request_digest FROM fixture_discovery_pages WHERE tenant=? AND ord=? AND run=? LIMIT 1').get(...s);
  if(prior&&prior.request_digest!==request)throw Error('DISCOVERY_JOURNAL_SCOPE_CHANGED');
  return [...s,url];
 };
 const signature=(c,request,url,payload)=>digest(JSON.stringify([scope(c),request,url,payload]));
 return {
  claimDiscoveryPage(c,request,url,{resume=false}={}){
   if(typeof resume!=='boolean')throw Error('DISCOVERY_JOURNAL_INVALID');
   return tx(()=>{
    const k=key(c,request,url),row=db.prepare('SELECT * FROM fixture_discovery_pages WHERE tenant=? AND ord=? AND run=? AND url=?').get(...k),now=Date.now();
    if(row?.state==='complete'){
     if(!row.payload||signature(c,request,url,row.payload)!==row.payload_digest)throw Error('DISCOVERY_JOURNAL_CORRUPT');
     return {state:'complete',record:JSON.parse(row.payload)};
    }
    if(row&&!resume)throw Error('DISCOVERY_RESUME_REQUIRED');
    if(row?.state==='running'&&row.lease_until>now)throw Error('DISCOVERY_PAGE_IN_FLIGHT');
    if((row?.attempts??0)>=3)throw Error('DISCOVERY_ATTEMPTS_EXHAUSTED');
    const token=randomUUID(),attempts=(row?.attempts??0)+1;
    db.prepare(`INSERT INTO fixture_discovery_pages(tenant,ord,run,url,request_digest,state,attempts,token,lease_until)
     VALUES(?,?,?,?,?,'running',?,?,?) ON CONFLICT(tenant,ord,run,url) DO UPDATE SET
     state='running',attempts=excluded.attempts,token=excluded.token,lease_until=excluded.lease_until`)
     .run(...k,request,attempts,token,now+30000);
    return {state:'claimed',token,attempts};
   });
  },
  finishDiscoveryPage(c,request,url,token,record){
   if(typeof token!=='string'||!record||record.page?.url!==url||!Array.isArray(record.signals))throw Error('DISCOVERY_JOURNAL_INVALID');
   const payload=JSON.stringify(record);
   if(Buffer.byteLength(payload)>262144)throw Error('DISCOVERY_JOURNAL_TOO_LARGE');
   return tx(()=>{
    const k=key(c,request,url),changed=db.prepare(`UPDATE fixture_discovery_pages SET state='complete',payload=?,payload_digest=?,token=NULL,lease_until=0
     WHERE tenant=? AND ord=? AND run=? AND url=? AND request_digest=? AND state='running' AND token=?`)
     .run(payload,signature(c,request,url,payload),...k,request,token).changes;
    if(changed!==1)throw Error('DISCOVERY_JOURNAL_LEASE_LOST');
   });
  },
  failDiscoveryPage(c,request,url,token){
   return tx(()=>{
    const k=key(c,request,url);
    return db.prepare(`UPDATE fixture_discovery_pages SET state='failed',token=NULL,lease_until=0
     WHERE tenant=? AND ord=? AND run=? AND url=? AND request_digest=? AND state='running' AND token=?`)
     .run(...k,request,token).changes===1;
   });
  }
 };
}
module.exports={createDiscoveryJournal};

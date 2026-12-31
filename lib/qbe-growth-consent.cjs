'use strict';
// Local evidence ledger for permission-based drafts. It never sends messages.
const {createHash,createPublicKey,verify}=require('node:crypto');
const {readPrivateTrustJson}=require('./qbe-private-path.cjs');
const {signingBytes}=require('./qbe-intake-consent.cjs');
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const countries=s=>typeof s==='string'&&/^[A-Z]{2}$/.test(s);
const channels=['email','phone','inbound','referral'],purposes=['audit-offer','newsletter','referral'];
const fields='actorId,channel,country,decision,eventId,expiresAt,issuedAt,kind,purpose,sourceSha256,sourceUrl,subject,tenantId,version';
const sha=b=>createHash('sha256').update(b).digest('hex');
function validScope(s){
 return s&&id(s.tenantId)&&hex(s.subject)&&countries(s.country)&&channels.includes(s.channel)&&purposes.includes(s.purpose);
}
function verifyGrowthProof(proof,now=Date.now()){
 const p=proof?.payload,file=process.env.QBE_GROWTH_TRUST_PATH;
 if(!file||!p||Object.keys(proof).sort().join(',')!=='payload,signature'||Object.keys(p).sort().join(',')!==fields||p.version!==1||
  !id(p.tenantId)||!id(p.actorId)||!id(p.eventId)||!countries(p.country)||
  !channels.includes(p.channel)||!purposes.includes(p.purpose)||!hex(p.sourceSha256)||
  ![p.issuedAt,p.expiresAt,now].every(n=>Number.isSafeInteger(n)&&n>=0)||
  p.issuedAt>now||p.expiresAt<=now||p.expiresAt<=p.issuedAt||
  typeof proof.signature!=='string')throw Error('GROWTH_PROOF_INVALID');
 if(p.kind==='policy'){
  let url;try{url=new URL(p.sourceUrl);}catch{throw Error('GROWTH_PROOF_INVALID');}
  if(p.subject!==null||!['approve','deny'].includes(p.decision)||url.protocol!=='https:'||
   url.username||url.password||url.search||url.hash)throw Error('GROWTH_PROOF_INVALID');
 }else if(p.kind==='consent'){
  if(!hex(p.subject)||p.sourceUrl!==null||!['grant','withdraw'].includes(p.decision))throw Error('GROWTH_PROOF_INVALID');
 }else throw Error('GROWTH_PROOF_INVALID');
 const trust=readPrivateTrustJson(file);
 const actors=Array.isArray(trust.actors)?trust.actors.filter(a=>a.id===p.actorId&&a.tenantId===p.tenantId&&
  a.role===(p.kind==='policy'?'growth-policy-reviewer':'growth-consent-verifier')&&
  (p.kind==='policy'?a.country===p.country:a.subject===p.subject)):[];
 if(actors.length!==1)throw Error('GROWTH_SIGNER_UNTRUSTED');
 let ok=false;
 try{
  const key=createPublicKey(actors[0].publicKey),sig=Buffer.from(proof.signature,'base64');
  ok=key.asymmetricKeyType==='ed25519'&&sig.length===64&&sig.toString('base64')===proof.signature&&
   verify(null,signingBytes(p),key,sig);
 }catch{}
 if(!ok)throw Error('GROWTH_SIGNATURE_INVALID');
 return p;
}
function installGrowthSchema(db){
 db.exec(`CREATE TABLE IF NOT EXISTS growth_proofs(
  seq INTEGER PRIMARY KEY AUTOINCREMENT,tenant TEXT NOT NULL,event_id TEXT NOT NULL,
  kind TEXT NOT NULL,subject TEXT,country TEXT NOT NULL,channel TEXT NOT NULL,purpose TEXT NOT NULL,
  issued_at INTEGER NOT NULL,proof TEXT NOT NULL,digest TEXT NOT NULL,UNIQUE(tenant,event_id));
  CREATE INDEX IF NOT EXISTS growth_scope ON growth_proofs(tenant,kind,country,channel,purpose,subject,seq);
  CREATE TRIGGER IF NOT EXISTS growth_proofs_no_update BEFORE UPDATE ON growth_proofs
   BEGIN SELECT RAISE(ABORT,'GROWTH_PROOF_IMMUTABLE'); END;
  CREATE TRIGGER IF NOT EXISTS growth_proofs_no_delete BEFORE DELETE ON growth_proofs
   BEGIN SELECT RAISE(ABORT,'GROWTH_PROOF_IMMUTABLE'); END;
  PRAGMA user_version=30;`);
 const columns=db.prepare('PRAGMA table_info(growth_proofs)').all().map(c=>c.name);
 if(columns.join(',')!=='seq,tenant,event_id,kind,subject,country,channel,purpose,issued_at,proof,digest')
  throw Error('GROWTH_SCHEMA_INVALID');
}
function createGrowthLedger(db,tx){
 const latest=(kind,s)=>db.prepare(`SELECT * FROM growth_proofs WHERE tenant=? AND kind=? AND
  country=? AND channel=? AND purpose=? AND subject IS ? ORDER BY seq DESC LIMIT 1`)
  .get(s.tenantId,kind,s.country,s.channel,s.purpose,kind==='policy'?null:s.subject);
 return {
  recordGrowthProof(proof,sourceBytes){
   const p=verifyGrowthProof(proof);
   if(!Buffer.isBuffer(sourceBytes)||!sourceBytes.length||sourceBytes.length>1000000||sha(sourceBytes)!==p.sourceSha256)
    throw Error('GROWTH_SOURCE_MISMATCH');
   const fingerprint=sha(signingBytes(proof));
   return tx(()=>{
    const prior=db.prepare('SELECT digest FROM growth_proofs WHERE tenant=? AND event_id=?').get(p.tenantId,p.eventId);
    if(prior){if(prior.digest!==fingerprint)throw Error('GROWTH_EVENT_COLLISION');return false;}
    const last=latest(p.kind,p);
    if(last&&p.issuedAt<=last.issued_at&&p.decision!=='withdraw')throw Error('GROWTH_EVENT_STALE');
    db.prepare(`INSERT INTO growth_proofs(tenant,event_id,kind,subject,country,channel,purpose,issued_at,proof,digest)
     VALUES(?,?,?,?,?,?,?,?,?,?)`).run(p.tenantId,p.eventId,p.kind,p.subject,p.country,p.channel,p.purpose,p.issuedAt,
      JSON.stringify(proof),fingerprint);
    if(p.decision==='withdraw')db.prepare('INSERT OR IGNORE INTO suppression VALUES(?,?)').run(p.tenantId,p.subject);
    return true;
   });
  },
  growthEligibility(s){
   if(!validScope(s))throw Error('GROWTH_SCOPE_INVALID');
   return tx(()=>{
    const deny=reason=>({draftAllowed:false,sendAllowed:false,liveAuthorized:false,reason});
    if(db.prepare('SELECT 1 FROM suppression WHERE tenant=? AND subject=?').get(s.tenantId,s.subject))
     return deny('suppressed');
    const policy=latest('policy',s),consent=latest('consent',s);
    if(!policy||!consent)return deny('policy_and_consent_required');
    let p,c;
    try{
     if(sha(signingBytes(JSON.parse(policy.proof)))!==policy.digest||
      sha(signingBytes(JSON.parse(consent.proof)))!==consent.digest)return deny('proof_changed');
     p=verifyGrowthProof(JSON.parse(policy.proof));c=verifyGrowthProof(JSON.parse(consent.proof));
    }catch{return deny('proof_expired_or_untrusted');}
    try{
     const actors=readPrivateTrustJson(process.env.QBE_GROWTH_TRUST_PATH).actors;
     const key=(actor,role)=>createPublicKey(actors.find(a=>a.id===actor&&a.tenantId===s.tenantId&&a.role===role).publicKey)
      .export({format:'der',type:'spki'});
     if(p.actorId===c.actorId||key(p.actorId,'growth-policy-reviewer').equals(key(c.actorId,'growth-consent-verifier')))
      return deny('independent_signers_required');
    }catch{return deny('proof_expired_or_untrusted');}
    if(p.kind!=='policy'||c.kind!=='consent'||p.decision!=='approve'||c.decision!=='grant'||
     p.tenantId!==s.tenantId||c.tenantId!==s.tenantId||c.subject!==s.subject||
     ![p,c].every(x=>x.country===s.country&&x.channel===s.channel&&x.purpose===s.purpose))
      return deny('policy_or_consent_denied');
    return {draftAllowed:true,sendAllowed:false,liveAuthorized:false,policyDigest:policy.digest,consentDigest:consent.digest};
   });
  }
 };
}
module.exports={installGrowthSchema,createGrowthLedger,verifyGrowthProof};

'use strict';
// Versioned read-only selector adapters. Promotion and rollback require a signed review.
const fs=require('node:fs');
const path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const {createHash,createPublicKey,verify}=require('node:crypto');
const {assertPrivatePath,readPrivateTrustJson}=require('./qbe-private-path.cjs');
const platforms=['generic','Shopify','WooCommerce','Magento','PrestaShop'];
const capabilities=['account','cart','checkout','filters','product','search'];
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const version=s=>s==='builtin'||typeof s==='string'&&/^v[1-9][0-9]{0,5}$/.test(s);
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
function canonical(v){
 if(Array.isArray(v))return v.map(canonical);
 if(v&&typeof v==='object')return Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]));
 return v;
}
const signingBytes=v=>Buffer.from(JSON.stringify(canonical(v)));
const digest=v=>createHash('sha256').update(signingBytes(v)).digest('hex');
function validateKey(tenant,platform){
 if(!id(tenant)||!platforms.includes(platform))throw Error('ADAPTER_SCOPE_INVALID');
}
function verifyReview(proof,expected){
 const p=proof?.payload,now=Date.now(),trustPath=process.env.QA_ADAPTER_REVIEW_TRUST_PATH;
 if(!trustPath||!p||Object.keys(p).sort().join(',')!==
  'action,benchmarkSha256,candidateDigest,expiresAt,from,issuedAt,platform,reviewerId,tenantId,to'||
  !id(p.reviewerId)||!hex(p.candidateDigest)||!version(p.from)||!version(p.to)||
  !['activate','rollback'].includes(p.action)||
  !Number.isSafeInteger(p.issuedAt)||!Number.isSafeInteger(p.expiresAt)||p.issuedAt>now||p.expiresAt<=now||
  !Object.keys(expected).every(k=>p[k]===expected[k])||
  typeof proof.signature!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(proof.signature))
  throw Error('ADAPTER_REVIEW_SCOPE_INVALID');
 const trust=readPrivateTrustJson(trustPath),reviewers=Array.isArray(trust.reviewers)?trust.reviewers.filter(r=>
  r.id===p.reviewerId&&r.tenantId===p.tenantId&&r.role==='adapter-reviewer'):[];
 if(reviewers.length!==1)throw Error('ADAPTER_REVIEW_SIGNATURE_INVALID');
 const reviewer=reviewers[0],signature=Buffer.from(proof.signature,'base64');
 let valid=false;
 try{const key=createPublicKey(reviewer?.publicKey);
  valid=key.asymmetricKeyType==='ed25519'&&signature.length===64&&signature.toString('base64')===proof.signature&&
   verify(null,signingBytes(p),key,signature);
 }catch{}
 if(!valid)throw Error('ADAPTER_REVIEW_SIGNATURE_INVALID');
 return p;
}
function checkBenchmark(file,expectedSha,candidateDigest){
 if(!hex(expectedSha))throw Error('ADAPTER_BENCHMARK_INVALID');
 let b;
 try{b=readPrivateTrustJson(file);}catch{throw Error('ADAPTER_BENCHMARK_INVALID');}
 if(digest(b)!==expectedSha||b.candidateDigest!==candidateDigest||b.total!==100||
  !['recoverable','recovered','ambiguous','blocked','wrong','actions','changedOutcomes'].every(k=>Number.isSafeInteger(b[k])&&b[k]>=0)||
  b.recoverable<1||b.recoverable+b.ambiguous>100||b.recovered>b.recoverable||
  b.recovered/b.recoverable<.9||b.blocked!==b.ambiguous||b.wrong!==0||b.actions!==0||b.changedOutcomes!==0)
  throw Error('ADAPTER_BENCHMARK_INVALID');
}
function openAdapterRegistry(file){
 const p=assertPrivatePath(file);fs.mkdirSync(path.dirname(p),{recursive:true,mode:0o700});
 const owned=st=>typeof process.getuid!=='function'||st.uid===process.getuid();
 const privateDirectory=fs.lstatSync(path.dirname(p));
 if(!privateDirectory.isDirectory()||!owned(privateDirectory)||(privateDirectory.mode&0o077)!==0)
  throw Error('ADAPTER_PRIVATE_DIRECTORY_REQUIRED');
 try{const fd=fs.openSync(p,'wx',0o600);fs.closeSync(fd);}catch(error){if(error.code!=='EEXIST')throw error;}
 const before=fs.lstatSync(p);
 if(!before.isFile()||before.nlink!==1||!owned(before)||(before.mode&0o077)!==0)
  throw Error('ADAPTER_PRIVATE_DATABASE_REQUIRED');
 const db=new DatabaseSync(p);
 const after=fs.lstatSync(p);
 if(after.dev!==before.dev||after.ino!==before.ino||after.nlink!==1||!after.isFile()){
  db.close();throw Error('ADAPTER_PRIVATE_DATABASE_CHANGED');
 }
 db.exec(`PRAGMA busy_timeout=5000;
  CREATE TABLE IF NOT EXISTS adapter_versions(tenant TEXT,platform TEXT,version TEXT,digest TEXT NOT NULL,selectors TEXT NOT NULL,
   PRIMARY KEY(tenant,platform,version));
  CREATE TABLE IF NOT EXISTS adapter_active(tenant TEXT,platform TEXT,version TEXT NOT NULL,PRIMARY KEY(tenant,platform));
  CREATE TABLE IF NOT EXISTS adapter_events(seq INTEGER PRIMARY KEY AUTOINCREMENT,tenant TEXT,platform TEXT,
   previous TEXT NOT NULL,next TEXT NOT NULL,action TEXT NOT NULL,proof_digest TEXT NOT NULL);
 `);
 const tx=fn=>{db.exec('BEGIN IMMEDIATE');try{const r=fn();db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}};
 const active=(tenant,platform)=>db.prepare('SELECT version FROM adapter_active WHERE tenant=? AND platform=?').get(tenant,platform)?.version??'builtin';
 const get=(tenant,platform,v)=>db.prepare('SELECT digest,selectors FROM adapter_versions WHERE tenant=? AND platform=? AND version=?').get(tenant,platform,v);
 const builtinDigest=(platform)=>digest({platform,version:'builtin'});
 return {
  stage(tenant,platform,v,selectors){
   validateKey(tenant,platform);
   if(!version(v)||v==='builtin'||!selectors||Object.keys(selectors).sort().join(',')!==capabilities.join(',')||
    !capabilities.every(k=>typeof selectors[k]==='string'&&selectors[k].trim()&&selectors[k].length<=300))
    throw Error('ADAPTER_VERSION_INVALID');
   const d=digest({platform,version:v,selectors});
   return tx(()=>{const prior=get(tenant,platform,v);
    if(prior&&prior.digest!==d)throw Error('ADAPTER_VERSION_IMMUTABLE');
    if(!prior)db.prepare('INSERT INTO adapter_versions VALUES(?,?,?,?,?)').run(tenant,platform,v,d,JSON.stringify(selectors));
    return d;
   });
  },
  resolve(tenant,platform){
   validateKey(tenant,platform);const v=active(tenant,platform);
   if(v==='builtin')return {version:v,digest:builtinDigest(platform),selectors:null};
   const row=get(tenant,platform,v);if(!row)throw Error('ADAPTER_VERSION_MISSING');
   const selectors=JSON.parse(row.selectors);
   if(digest({platform,version:v,selectors})!==row.digest)throw Error('ADAPTER_VERSION_CORRUPT');
   return {version:v,digest:row.digest,selectors};
  },
  transition({tenant,platform,from,to,action,proof,benchmarkFile}){
   validateKey(tenant,platform);
   if(!version(from)||!version(to)||from===to||!['activate','rollback'].includes(action))throw Error('ADAPTER_TRANSITION_INVALID');
   return tx(()=>{
    if(active(tenant,platform)!==from)throw Error('ADAPTER_VERSION_CONFLICT');
    const target=to==='builtin'?{digest:builtinDigest(platform)}:get(tenant,platform,to);
    if(!target||action==='activate'&&to==='builtin')throw Error('ADAPTER_VERSION_MISSING');
    if(action==='rollback'&&to!=='builtin'&&!db.prepare(
     'SELECT 1 FROM adapter_events WHERE tenant=? AND platform=? AND next=? LIMIT 1').get(tenant,platform,to))
     throw Error('ADAPTER_ROLLBACK_UNAVAILABLE');
    const p=verifyReview(proof,{tenantId:tenant,platform,from,to,action,candidateDigest:target.digest});
    if(action==='activate')checkBenchmark(benchmarkFile,p.benchmarkSha256,target.digest);
    else if(p.benchmarkSha256!==null)throw Error('ADAPTER_BENCHMARK_INVALID');
    db.prepare('INSERT INTO adapter_active VALUES(?,?,?) ON CONFLICT(tenant,platform) DO UPDATE SET version=excluded.version').run(tenant,platform,to);
    db.prepare('INSERT INTO adapter_events(tenant,platform,previous,next,action,proof_digest) VALUES(?,?,?,?,?,?)')
     .run(tenant,platform,from,to,action,digest(proof));
    return to;
   });
  },
  close:()=>db.close()
 };
}
module.exports={openAdapterRegistry,adapterReviewSigningBytes:signingBytes,adapterEvidenceDigest:digest};

'use strict';
// Offline review only. Signed source terms bind the exact dataset and its terms evidence.
const {createHash,createPublicKey,verify}=require('node:crypto');
const {isIP}=require('node:net');
const {readPrivateTrustJson}=require('./qbe-private-path.cjs');
const {signingBytes}=require('./qbe-intake-consent.cjs');
const {inferLocale,freshness}=require('./qbe-discovery-quality.cjs');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const date=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&
 Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const keys=(o,n)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join(',')===n.split(',').sort().join(',');
function publicUrl(value){
 let u;try{u=new URL(value);}catch{throw Error('ARCHIVE_URL_INVALID');}
 const host=u.hostname.toLowerCase().replace(/\.$/,'');
 if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.search||u.hash||u.port||
  isIP(host)||host.startsWith('[')||!/^([a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9-]{2,63}$/.test(host)||
  /\.(?:localhost|local|internal|test)$/.test(host))throw Error('ARCHIVE_URL_INVALID');
 u.hostname=host;return u;
}
function platformHints(html){
 if(typeof html!=='string'||Buffer.byteLength(html)>1048576)throw Error('ARCHIVE_HTML_INVALID');
 const rules={
  shopify:[/cdn\.shopify\.com\//i,/\bShopify\.theme\b/i,/\/cdn\/shop\//i],
  woocommerce:[/\/wp-content\/plugins\/woocommerce\//i,/\bwc-ajax=/i,/\bwoocommerce-(?:product|page|cart)\b/i],
  prestashop:[/\/modules\/ps_[a-z0-9_]+\//i,/\bprestashop\.(?:on|emit|cart)\b/i,/\bprestashop\s*=/i]
 };
 const signals=Object.entries(rules).map(([platform,patterns])=>({platform,
  count:patterns.filter(p=>p.test(html)).length})).filter(x=>x.count>0);
 const platform=signals.length===1?signals[0].platform:null;
 return {platform,confidence:!platform?'unknown':signals[0].count>=2?'high':'medium',
  signals:signals.map(x=>x.platform),verified:false};
}
function verifyPolicy(proof,rows,termsBytes,now=Date.now()){
 const p=proof?.payload,file=process.env.QBE_ARCHIVE_TRUST_PATH;
 if(!file||!keys(proof,'payload,signature')||
  !keys(p,'version,tenantId,reviewerId,sourceId,sourceKind,sourceUrl,termsSha256,datasetSha256,issuedAt,expiresAt,costCents,approved,directoryOptIn')||
  p.version!==1||![p.tenantId,p.reviewerId,p.sourceId].every(id)||
  !['common-crawl','http-archive','directory'].includes(p.sourceKind)||!hex(p.termsSha256)||!hex(p.datasetSha256)||
  ![now,p.issuedAt,p.expiresAt].every(n=>Number.isSafeInteger(n)&&n>=0)||p.issuedAt>now||p.expiresAt<=now||
  p.approved!==true||p.costCents!==0||p.directoryOptIn!==(p.sourceKind==='directory')||
  !Buffer.isBuffer(termsBytes)||!termsBytes.length||termsBytes.length>1048576||
  sha(termsBytes)!==p.termsSha256||sha(signingBytes(rows))!==p.datasetSha256)
  throw Error('ARCHIVE_POLICY_INVALID');
 const source=publicUrl(p.sourceUrl);if(source.protocol!=='https:')throw Error('ARCHIVE_POLICY_INVALID');
 const trust=readPrivateTrustJson(file),actors=Array.isArray(trust.actors)?trust.actors.filter(a=>
  a.id===p.reviewerId&&a.tenantId===p.tenantId&&a.role==='archive-source-reviewer'):[];
 if(actors.length!==1)throw Error('ARCHIVE_SIGNER_UNTRUSTED');
 let valid=false;
 try{const key=createPublicKey(actors[0].publicKey),sig=Buffer.from(proof.signature,'base64');
  valid=key.asymmetricKeyType==='ed25519'&&sig.length===64&&sig.toString('base64')===proof.signature&&
   verify(null,signingBytes(p),key,sig);
 }catch{}
 if(!valid)throw Error('ARCHIVE_SIGNATURE_INVALID');
 return p;
}
function reviewArchiveBatch(rows,proof,termsBytes,asOf){
 if(!Array.isArray(rows)||!rows.length||rows.length>1000||!date(asOf)||
  Buffer.byteLength(JSON.stringify(rows))>8388608)throw Error('ARCHIVE_BATCH_INVALID');
 const p=verifyPolicy(proof,rows,termsBytes),records=[],byUrl=new Map();
 for(const r of rows){
  if(!r||!Object.keys(r).every(k=>['url','date','status','html','redirectTo'].includes(k))||
   !date(r.date)||r.date>asOf||![200,301,302,307,308,404,410].includes(r.status)||
   typeof r.html!=='string'||Buffer.byteLength(r.html)>1048576)throw Error('ARCHIVE_ROW_INVALID');
  const url=publicUrl(r.url),redirect=r.redirectTo===undefined?null:publicUrl(r.redirectTo);
  if(Boolean(redirect)!==[301,302,307,308].includes(r.status))throw Error('ARCHIVE_ROW_INVALID');
  const record={url,redirect,date:r.date,status:r.status,html:r.html};
  records.push(record);
  const old=byUrl.get(url.href);
  if(old&&(old.date!==r.date||old.status!==r.status||old.redirect?.href!==redirect?.href||
   sha(old.html)!==sha(r.html)))throw Error('ARCHIVE_CONFLICTING_SNAPSHOT');
  byUrl.set(url.href,record);
 }
 function rootHost(record){
  // Only permanent root-to-root redirects with a captured destination merge hosts.
  const visited=new Set();let current=record;
  while([301,308].includes(current.status)&&current.url.pathname==='/'&&current.redirect?.pathname==='/'){
   if(visited.has(current.url.href))return {domain:record.url.hostname,state:'unresolved'};
   visited.add(current.url.href);
   const next=byUrl.get(current.redirect.href);
   if(!next||next.date!==record.date)return {domain:record.url.hostname,state:'unresolved'};
   current=next;
  }
  if(visited.size&&current.status!==200)return {domain:record.url.hostname,state:'unresolved'};
  return {domain:current.url.hostname,state:visited.size?'observed-permanent':
   [301,302,307,308].includes(record.status)?'unresolved':'none'};
 }
 const groups=new Map();
 for(const record of records){
  const root=rootHost(record),items=groups.get(root.domain)??[];
  items.push({record,redirectState:root.state});groups.set(root.domain,items);
 }
 const candidates=[];
 for(const [domain,items] of [...groups].sort(([a],[b])=>a.localeCompare(b))){
  const latest=items.reduce((v,x)=>x.record.date>v?x.record.date:v,'0000-00-00');
  const recent=items.filter(x=>x.record.date===latest),signals=new Set();
  for(const {record} of recent)if(record.status===200)
   for(const signal of platformHints(record.html).signals)signals.add(signal);
  const platform=signals.size===1?[...signals][0]:null;
  const hints=recent.filter(x=>x.record.status===200).map(x=>inferLocale(x.record.url.href,x.record.html));
  const languages=[...new Set(hints.map(x=>x.languageHint).filter(Boolean))];
  const status=recent.every(x=>x.record.status===410)?'gone-page':
   recent.some(x=>x.record.status===200)?'observed-page':'unresolved';
  candidates.push({domain,snapshot:latest,sourceId:p.sourceId,sourceKind:p.sourceKind,
   datasetSha256:p.datasetSha256,observations:items.length,platform,
   confidence:!platform?'unknown':recent.some(x=>platformHints(x.record.html).confidence==='high')?'high':'medium',
   countryHint:inferLocale('https://'+domain).countryHint,languageHint:languages.length===1?languages[0]:null,
   freshness:freshness(latest,asOf).status,pageStatus:status,storeOpen:null,
   redirectState:recent.some(x=>x.redirectState==='unresolved')?'unresolved':
    recent.some(x=>x.redirectState==='observed-permanent')?'observed-permanent':'none',
   mode:'archive-only',eligibility:'review-required',liveAuthorized:false,contactAuthorized:false});
 }
 return {version:1,received:rows.length,domains:candidates.length,candidates,
  sourcePolicyDigest:sha(signingBytes(proof)),liveAuthorized:false,contactAuthorized:false};
}
module.exports={platformHints,reviewArchiveBatch,archiveSigningBytes:signingBytes};

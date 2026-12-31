const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {createHash,generateKeyPairSync,sign}=require('node:crypto');
const {platformHints,reviewArchiveBatch,archiveSigningBytes}=require('../lib/qbe-archive-review.cjs');
const sha=b=>createHash('sha256').update(b).digest('hex');
const labels=[
 ['shopify','<html lang="el"><script src="https://cdn.shopify.com/a.js"></script><script>Shopify.theme</script></html>'],
 ['woocommerce','<html lang="it"><link href="/wp-content/plugins/woocommerce/a.css"><body class="woocommerce-page">'],
 ['prestashop','<html lang="de"><script src="/modules/ps_cart/a.js"></script><script>prestashop.on</script>'],
 [null,'<html lang="en"><title>Generic</title>'],
 [null,'<script src="https://cdn.shopify.com/a.js"></script><link href="/wp-content/plugins/woocommerce/a.css">']
];
function fixture(work){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-archive-review-'));
 fs.chmodSync(dir,0o700);
 const keys=generateKeyPairSync('ed25519'),trust=path.join(dir,'trust.json');
 fs.writeFileSync(trust,JSON.stringify({actors:[{id:'reviewer',tenantId:'tenant',role:'archive-source-reviewer',
  publicKey:keys.publicKey.export({format:'pem',type:'spki'})}]}),{mode:0o600});
 const old=process.env.QBE_ARCHIVE_TRUST_PATH;process.env.QBE_ARCHIVE_TRUST_PATH=trust;
 const terms=Buffer.from('Synthetic source terms reviewed for offline tests only');
 const proof=(rows,changes={})=>{
  const now=Date.now(),payload={version:1,tenantId:'tenant',reviewerId:'reviewer',sourceId:'archive',
   sourceKind:'http-archive',sourceUrl:'https://archive.example.org/snapshot',termsSha256:sha(terms),
   datasetSha256:sha(archiveSigningBytes(rows)),issuedAt:now-1000,expiresAt:now+60000,
   costCents:0,approved:true,directoryOptIn:false,...changes};
  return {payload,signature:sign(null,archiveSigningBytes(payload),keys.privateKey).toString('base64')};
 };
 try{return work({terms,proof,dir});}finally{
  if(old===undefined)delete process.env.QBE_ARCHIVE_TRUST_PATH;else process.env.QBE_ARCHIVE_TRUST_PATH=old;
  fs.rmSync(dir,{recursive:true,force:true});
 }
}
test('offline archive benchmark deduplicates 1000 domains and checks 100 labelled platform samples',()=>fixture(({terms,proof})=>{
 const rows=Array.from({length:1000},(_,i)=>({url:'https://shop-'+i+'.example.org/',
  date:'2026-01-01',status:200,html:labels[i%labels.length][1]}));
 const report=reviewArchiveBatch(rows,proof(rows),terms,'2026-01-02');
 assert.equal(report.domains,1000);
 // Fixed labels are authored separately from the classifier rules. Human review remains pending.
 const byDomain=new Map(report.candidates.map(c=>[c.domain,c]));
 let correct=0;for(let i=0;i<100;i++){
  const c=byDomain.get('shop-'+i+'.example.org');
  if(c.platform===labels[i%labels.length][0])correct++;
 }
 assert.equal(correct,100);
 assert.ok(report.candidates.every(c=>!c.liveAuthorized&&!c.contactAuthorized&&c.storeOpen===null));
 assert.ok(!JSON.stringify(report).includes('<script'));
}));
test('archive redirects merge only observed permanent root destinations and preserve unknown states',()=>fixture(({terms,proof})=>{
 const row=(url,status,redirectTo)=>({url,date:'2026-01-01',status,html:'',...(redirectTo?{redirectTo}:{})});
 const rows=[row('https://old.example.org/',301,'https://new.example.org/'),
  row('https://new.example.org/',200),row('https://lost.example.org/',308,'https://missing.example.org/'),
  row('https://gone.example.org/page',410)];
 const r=reviewArchiveBatch(rows,proof(rows),terms,'2026-01-02');
 assert.equal(r.domains,3);
 assert.equal(r.candidates.find(x=>x.domain==='new.example.org').redirectState,'observed-permanent');
 assert.equal(r.candidates.find(x=>x.domain==='lost.example.org').redirectState,'unresolved');
 assert.equal(r.candidates.find(x=>x.domain==='gone.example.org').storeOpen,null);
}));
test('archive review rejects changed data expired policy private URLs and untrusted signatures',()=>fixture(({terms,proof})=>{
 const rows=[{url:'https://shop.example.org/',date:'2026-01-01',status:200,html:''}];
 const signed=proof(rows);
 assert.throws(()=>reviewArchiveBatch([{...rows[0],html:'changed'}],signed,terms,'2026-01-02'),/POLICY_INVALID/);
 assert.throws(()=>reviewArchiveBatch(rows,proof(rows,{expiresAt:1}),terms,'2026-01-02'),/POLICY_INVALID/);
 assert.throws(()=>reviewArchiveBatch(rows,{...signed,signature:'AA=='},terms,'2026-01-02'),/SIGNATURE_INVALID/);
 for(const url of ['http://127.0.0.1/','https:'+'//user:pass@shop.example.org/','https://shop.example.org/?email=x']){
  const bad=[{...rows[0],url}];assert.throws(()=>reviewArchiveBatch(bad,proof(bad),terms,'2026-01-02'),/URL_INVALID/);
 }
 assert.equal(platformHints('Shopify is mentioned in a title').platform,null);
}));

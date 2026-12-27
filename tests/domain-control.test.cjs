'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const dgram=require('node:dgram');
const {Resolver}=require('node:dns/promises');
const {generateKeyPairSync,sign,createHash}=require('node:crypto');
const control=require('../lib/qbe-domain-control.cjs');
const {signingBytes}=require('../lib/qbe-intake-consent.cjs');
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
const draft={domain:'https://shop.example',digest:'a'.repeat(64),revision:1};
const hash=b=>createHash('sha256').update(b).digest('hex');
function setup(){
 const keys=generateKeyPairSync('ed25519'),other=generateKeyPairSync('ed25519');
 const options={scope,draft,signerId:'verifier_a',privateKey:keys.privateKey};
 return {keys,other,options,challenge:control.issueDomainChallenge(options)};
}
// A loopback DNS server answers real TXT queries. No external DNS is used.
async function dnsServer(t,answer){
 const socket=dgram.createSocket('udp4');
 socket.on('message',(query,peer)=>{
  let end=12;while(end<query.length&&query[end]!==0)end+=1+query[end];
  end+=5;if(end>query.length)return;
  const text=Buffer.from(answer()),header=Buffer.alloc(12),rr=Buffer.alloc(12+text.length+1);
  header.writeUInt16BE(query.readUInt16BE(0));header.writeUInt16BE(0x8180,2);
  header.writeUInt16BE(1,4);header.writeUInt16BE(1,6);
  rr.writeUInt16BE(0xc00c);rr.writeUInt16BE(16,2);rr.writeUInt16BE(1,4);rr.writeUInt32BE(30,6);
  rr.writeUInt16BE(text.length+1,10);rr[12]=text.length;text.copy(rr,13);
  socket.send(Buffer.concat([header,query.subarray(12,end),rr]),peer.port,peer.address);
 });
 await new Promise((ok,bad)=>{socket.once('error',bad);socket.bind(0,'127.0.0.1',ok);});
 t.after(()=>socket.close());
 const resolver=new Resolver({timeout:1000,tries:1});
 resolver.setServers(['127.0.0.1:'+socket.address().port]);return resolver;
}
test('real loopback TXT verification binds the signed challenge and proof to the draft',async t=>{
 const {keys,options,challenge}=setup();
 const resolver=await dnsServer(t,()=>challenge.payload.token);
 const result=await control.verifyDomainChallenge({...options,challenge,resolver});
 assert.equal(control.validateDomainSource(result.domainSource,result.domainProof.payload,keys.publicKey),true);
 assert.equal(result.domainProof.payload.sourceSha256,hash(result.domainSource));
 assert.equal(result.domainProof.payload.domain,draft.domain);
 assert.throws(()=>control.validateDomainSource(result.domainSource,{...result.domainProof.payload,
  scope:{...scope,orderId:'other'}},keys.publicKey),/DOMAIN_CONTROL_INVALID/);
});
test('DNS verification rejects missing tokens changed scope expired challenges and wrong keys',async t=>{
 const {options,challenge,other}=setup();
 const resolver=await dnsServer(t,()=> 'unrelated-record');
 await assert.rejects(control.verifyDomainChallenge({...options,challenge,resolver}),/CHALLENGE_MISSING/);
 await assert.rejects(control.verifyDomainChallenge({...options,challenge,resolver,
  scope:{...scope,tenantId:'tenant_b'}}),/DOMAIN_CONTROL_INVALID/);
 await assert.rejects(control.verifyDomainChallenge({...options,challenge,resolver,privateKey:other.privateKey}),/DOMAIN_CONTROL_INVALID/);
 await assert.rejects(control.verifyDomainChallenge({...options,challenge,resolver,
  now:()=>challenge.payload.expiresAt}),/DOMAIN_CONTROL_INVALID/);
 assert.throws(()=>control.issueDomainChallenge({...options,draft:{...draft,domain:'https://127.0.0.1'}}),/DOMAIN_CONTROL_INVALID/);
});
test('trusted signatures cannot turn opaque or modified source bytes into DNS proof',()=>{
 const {keys,other,options,challenge}=setup(),observedAt=Date.now();
 const record={version:1,method:'dns-txt-v1',challenge,observedAt,answer:challenge.payload.token};
 const source=signingBytes(record);
 const proof={...scope,scope,digest:draft.digest,domain:draft.domain,revision:1,actorId:options.signerId,
  decision:'verified',issuedAt:observedAt,expiresAt:observedAt+60000,sourceSha256:hash(source)};
 assert.equal(control.validateDomainSource(source,proof,keys.publicKey),true);
 assert.throws(()=>control.validateDomainSource(source,proof,other.publicKey),/DOMAIN_CONTROL_INVALID/);
 for(const changed of [Buffer.from('opaque'),signingBytes({...record,answer:'different'}),
  signingBytes({...record,challenge:{...challenge,signature:sign(null,signingBytes(challenge.payload),other.privateKey).toString('base64')}})]){
  assert.throws(()=>control.validateDomainSource(changed,{...proof,sourceSha256:hash(changed)},keys.publicKey),/DOMAIN_CONTROL_INVALID/);
 }
});
test('verifier CLI creates private challenges without exposing keys or overwriting files',t=>{
 const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
 const {spawnSync}=require('node:child_process');
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-domain-control-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const {keys}=setup(),request=path.join(root,'request.json'),key=path.join(root,'key.json'),out=path.join(root,'challenge.json');
 const write=(file,obj)=>fs.writeFileSync(file,JSON.stringify(obj),{mode:0o600});
 write(request,{scope,draft});write(key,{signerId:'verifier_a',privateKey:keys.privateKey.export({type:'pkcs8',format:'pem'}).toString()});
 const script=path.join(__dirname,'../scripts/qa-domain-control.mjs');
 const run=()=>spawnSync(process.execPath,[script,'issue','--request',request,'--key',key,'--out',out],{encoding:'utf8'});
 const first=run();assert.equal(first.status,0,first.stderr);assert.match(first.stdout,/DOMAIN_CHALLENGE_CREATED/);
 const original=fs.readFileSync(out),challenge=JSON.parse(original);
 assert.equal(challenge.payload.queryName,'_qa-workstation.shop.example');
 assert.equal(fs.statSync(out).mode&0o077,0);
 assert.doesNotMatch(first.stdout+first.stderr,/PRIVATE KEY|qa-workstation-v1=/);
 assert.equal(run().status,2);assert.deepEqual(fs.readFileSync(out),original);
 fs.chmodSync(key,0o644);assert.equal(run().status,2);
});

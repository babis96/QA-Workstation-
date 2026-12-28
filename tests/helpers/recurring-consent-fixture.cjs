'use strict';
const fs=require('node:fs'),path=require('node:path');
const {generateKeyPairSync,sign}=require('node:crypto');
const {signingBytes}=require('../../lib/qbe-intake-consent.cjs');
const {canonicalScopeDigest}=require('../../lib/qbe-delivery.cjs');
const {terms}=require('../../lib/qbe-recurring.cjs');
function recurringConsentFixture(root,scope,config,now=Date.now()){
 const {publicKey,privateKey}=generateKeyPairSync('ed25519');
 const trustPath=path.join(root,'recurring-trust.json'),proofPath=path.join(root,'recurring-proof.json');
 const payload={version:1,decision:'subscribe',scope:{tenantId:scope.tenantId,orderId:scope.orderId},
  configDigest:canonicalScopeDigest(config),terms:{...terms},firstDue:now-1000,
  issuedAt:now-2000,expiresAt:now+600000,actorId:'representative'};
 const signed=p=>({payload:p,signature:sign(null,signingBytes(p),privateKey).toString('base64')});
 const trust={actors:[{id:'representative',role:'fixture-recurring-representative',tenantId:scope.tenantId,
  orderId:scope.orderId,publicKey:publicKey.export({type:'spki',format:'pem'})}]};
 const proof=signed(payload);
 fs.writeFileSync(trustPath,JSON.stringify(trust),{mode:0o600});
 fs.writeFileSync(proofPath,JSON.stringify(proof),{mode:0o600});
 return {trustPath,proofPath,proof,trust,signed};
}
module.exports={recurringConsentFixture};

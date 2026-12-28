'use strict';
// Synthetic DNS observation for tests. The challenge itself uses the real
// signing implementation. Browser and API fixtures never contact external DNS.
const {issueDomainChallenge}=require('../../lib/qbe-domain-control.cjs');
const {signingBytes}=require('../../lib/qbe-intake-consent.cjs');
function fixtureDomainSource(base,signerId,privateKey){
 const issued=base.issuedAt-2,challenge=issueDomainChallenge({scope:base.scope,draft:base,
  signerId,privateKey,now:issued,ttlMs:base.expiresAt-issued});
 return signingBytes({version:1,method:'dns-txt-v1',challenge,observedAt:issued+1,answer:challenge.payload.token});
}
module.exports={fixtureDomainSource};

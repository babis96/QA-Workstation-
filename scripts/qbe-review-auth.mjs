import fs from 'node:fs';
import path from 'node:path';
import {createPrivateKey,createPublicKey,randomBytes,sign} from 'node:crypto';
import {createInterface} from 'node:readline/promises';
import {stdin,stdout} from 'node:process';
import privatePath from '../lib/qbe-private-path.cjs';
import delivery from '../lib/qbe-delivery.cjs';
import reviews from '../lib/qbe-delivery-reviews.cjs';
import oidc from '../lib/qbe-review-oidc.cjs';
import {readPrivateJson} from '../lib/private-record-store.mjs';
import {reviewDelivery} from '../lib/phase-eh-service.mjs';
import storeModule from '../lib/qbe-store.cjs';
import {loadReviewEvidenceTrust} from '../lib/qbe-review-evidence-trust.mjs';
import {verifySignedFixturePackage} from '../lib/signed-fixture-package.mjs';

const [pending,decision,language,reviewerId,keyPath]=process.argv.slice(2);
if(!stdin.isTTY||!stdout.isTTY||!pending||!['approve','reject'].includes(decision)||
 !['el','en'].includes(language)||!reviewerId||!keyPath)
 throw Error('Usage: node scripts/qbe-review-auth.mjs PENDING_DIR approve|reject el|en REVIEWER_ID PRIVATE_KEY');
const trust=privatePath.readPrivateTrustJson(process.env.QA_DELIVERY_REVIEW_TRUST_PATH);
const dir=privatePath.assertPrivatePath(pending),dirStat=fs.lstatSync(dir);
if(!dirStat.isDirectory()||(dirStat.mode&0o077)||(typeof process.getuid==='function'&&dirStat.uid!==process.getuid()))
 throw Error('PRIVATE_REVIEW_PACKAGE_REQUIRED');
const digest=delivery.inspectPackage(dir);
const manifest=readPrivateJson(path.join(dir,'receipt.json'),16000000);
const policy=privatePath.readPrivateTrustJson(process.env.QBE_LOCAL_POLICY);
if(!['tenantId','orderId','runId'].every(k=>policy.scope?.[k]===manifest.scope?.[k]))throw Error('DELIVERY_REVIEW_POLICY_SCOPE_MISMATCH');
const database=privatePath.assertPrivatePath(policy.storePath),dbParent=fs.lstatSync(path.dirname(database)),dbStat=fs.lstatSync(database);
if(!dbParent.isDirectory()||(dbParent.mode&0o077)||!dbStat.isFile()||dbStat.nlink!==1||(dbStat.mode&0o077)||
 (typeof process.getuid==='function'&&(dbParent.uid!==process.getuid()||dbStat.uid!==process.getuid())))
 throw Error('PRIVATE_REVIEW_STORE_REQUIRED');
const scope=manifest.scope;
if(manifest.signedEvidencePolicy!=='ed25519-v2')throw Error('SIGNED_PACKAGE_ATTESTATION_REQUIRED');
const evidenceTrust=loadReviewEvidenceTrust(policy.evidenceTrustPath,scope?.tenantId,policy.evidenceMaxAgeMs);
verifySignedFixturePackage(dir,{expectedScope:scope,expectedPackageDigest:digest,evidenceTrust,requirePackageAttestation:true});
const preview='premium-'+language+'.html',previewSha256=manifest.files?.[preview];
const reviewers=trust.reviewers?.filter(r=>r.id===reviewerId&&r.tenantId===scope?.tenantId&&r.role==='delivery-reviewer')??[];
const identities=trust.reviewerIdentities?.filter(r=>r.reviewerId===reviewerId&&r.tenantId===scope?.tenantId&&
 r.role==='delivery-reviewer'&&r.enabled===true)??[];
const providers=trust.identityProviders?.filter(p=>p.issuer===identities[0]?.issuer)??[];
if(reviewers.length!==1||identities.length!==1||providers.length!==1||!/^[a-f0-9]{64}$/.test(previewSha256??'')||
 !manifest.premiumLanguages?.includes(language)||!/^[a-f0-9]{64}$/.test(manifest.scopeDigest??''))throw Error('DELIVERY_REVIEW_CONFIGURATION_INVALID');
const keyFile=privatePath.assertPrivatePath(keyPath),parent=fs.lstatSync(path.dirname(keyFile)),before=fs.lstatSync(keyFile);
const owned=s=>typeof process.getuid!=='function'||s.uid===process.getuid();
if(!parent.isDirectory()||(parent.mode&0o077)||!owned(parent)||!before.isFile()||before.nlink!==1||
 (before.mode&0o077)||!owned(before)||before.size>16384)throw Error('PRIVATE_SIGNING_KEY_INVALID');
const fd=fs.openSync(keyFile,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
let key;
try{
 const st=fs.fstatSync(fd);
 if(!st.isFile()||st.nlink!==1||st.dev!==before.dev||st.ino!==before.ino||st.size>16384)throw Error('PRIVATE_SIGNING_KEY_INVALID');
 key=createPrivateKey(fs.readFileSync(fd));
}finally{fs.closeSync(fd);}
const pub=k=>k.export({format:'der',type:'spki'});
if(key.asymmetricKeyType!=='ed25519'||!pub(createPublicKey(key)).equals(pub(createPublicKey(reviewers[0].publicKey))))
 throw Error('PRIVATE_SIGNING_KEY_INVALID');
console.log('Preview: '+path.join(dir,preview));
console.log('Package SHA-256: '+digest+'\nPreview SHA-256: '+previewSha256+'\nDecision: '+decision);
const rl=createInterface({input:stdin,output:stdout});
let confirmation;try{confirmation=await rl.question('After reviewing the preview, type '+decision+' to continue: ');}
finally{rl.close();}
if(confirmation!==decision)throw Error('DELIVERY_REVIEW_CANCELLED');
const payload={scope,digest,scopeDigest:manifest.scopeDigest,previewLanguage:language,previewSha256,
 decision,reviewerId,reviewNonce:randomBytes(32).toString('hex'),expiresAt:Date.now()+3600000};
const identityToken=await oidc.authenticateReview(providers[0],payload,{
 onAuthorizationUrl:url=>console.log('Open this sign-in URL in your browser\n'+url)});
payload.issuedAt=Date.now();
const proof={payload,identityToken,signature:sign(null,reviews.deliveryReviewSigningBytes(payload),key).toString('base64')};
// Validate the IdP signature, role, nonce and reviewer signature before writing.
reviews.verifyDeliveryReview(proof,{scope,digest,scopeDigest:manifest.scopeDigest,previewSha256});
const store=storeModule.openStore(database);
try{
 const recorded=reviewDelivery({store,scope,pending:dir,scopeDigest:manifest.scopeDigest,proof,
  requireSignedEvidence:true,requirePackageAttestation:true,evidenceTrust});
 console.log(JSON.stringify({recorded,decision,digest}));
}finally{store.close();}

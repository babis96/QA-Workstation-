import fs from 'node:fs';
import path from 'node:path';
import privatePath from '../lib/qbe-private-path.cjs';
import delivery from '../lib/qbe-delivery.cjs';
import storeModule from '../lib/qbe-store.cjs';
import {loadReviewEvidenceTrust} from '../lib/qbe-review-evidence-trust.mjs';
import {verifySignedFixturePackage} from '../lib/signed-fixture-package.mjs';
import {publishAttestedFixtureDelivery,recoverAttestedFixturePublication} from '../lib/signed-fixture-staging.mjs';

const [command,expectedPackageDigest]=process.argv.slice(2);
if(!['publish','recover'].includes(command)||!(/^[a-f0-9]{64}$/).test(expectedPackageDigest||'')||
 process.argv.length!==4)throw Error('Usage: node scripts/qbe-attested-delivery.mjs publish|recover PACKAGE_SHA256');
const policy=privatePath.readPrivateTrustJson(process.env.QBE_LOCAL_POLICY);
const {scope,scopeDigest}=policy,owned=s=>typeof process.getuid!=='function'||s.uid===process.getuid();
if(!scope||Object.keys(scope).sort().join(',')!=='orderId,runId,tenantId'||
 !Object.values(scope).every(s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s))||
 !(/^[a-f0-9]{64}$/).test(scopeDigest||''))throw Error('DELIVERY_POLICY_INVALID');
const pending=privatePath.assertPrivatePath(policy.pending),destination=privatePath.assertPrivatePath(policy.destination);
const database=privatePath.assertPrivatePath(policy.storePath);
function privateDirectory(dir){
 const st=fs.lstatSync(dir);
 if(!st.isDirectory()||(st.mode&0o077)||!owned(st))throw Error('PRIVATE_DELIVERY_DIRECTORY_REQUIRED');
}
privateDirectory(path.dirname(pending));privateDirectory(path.dirname(database));
const dbStat=fs.lstatSync(database);
if(!dbStat.isFile()||dbStat.nlink!==1||(dbStat.mode&0o077)||!owned(dbStat))throw Error('PRIVATE_REVIEW_STORE_REQUIRED');
if(pending===destination||path.dirname(pending)!==path.dirname(destination))throw Error('INVALID_DESTINATION');
const existsPending=fs.existsSync(pending),existsDestination=fs.existsSync(destination);
if(command==='publish'?(!existsPending||existsDestination):existsPending===existsDestination)
 throw Error('DELIVERY_LOCATION_AMBIGUOUS');
const folder=existsPending?pending:destination;
privateDirectory(folder);
const evidenceTrust=loadReviewEvidenceTrust(policy.evidenceTrustPath,scope.tenantId,policy.evidenceMaxAgeMs);
verifySignedFixturePackage(folder,{expectedScope:scope,expectedPackageDigest,evidenceTrust,requirePackageAttestation:true});
if(delivery.inspectPackage(folder)!==expectedPackageDigest)throw Error('SIGNED_PACKAGE_DIGEST_MISMATCH');
const store=storeModule.openStore(database);
try{
 const options={store,scope,scopeDigest,pending,destination,expectedPackageDigest,evidenceTrust};
 const result=command==='publish'?publishAttestedFixtureDelivery(options):recoverAttestedFixturePublication(options);
 console.log(JSON.stringify({digest:result.digest,recovered:result.recovered??false}));
}finally{store.close();}

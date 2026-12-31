// Admit an independently signed review. This command never creates signatures.
import path from 'node:path';
import {readPrivateJson} from '../lib/private-record-store.mjs';
import {recordClientReview} from '../lib/private-client-delivery-review.mjs';
import privatePath from '../lib/qbe-private-path.cjs';
import delivery from '../lib/qbe-delivery.cjs';
import storeModule from '../lib/qbe-store.cjs';
let store;
try{
 const [directory,proofFile]=process.argv.slice(2);
 if(process.argv.length!==4||!path.isAbsolute(directory||'')||!path.isAbsolute(proofFile||''))
  throw Error('REVIEW_INPUT_REQUIRED');
 const read=file=>readPrivateJson(privatePath.assertPrivatePath(file),65536);
 const policy=read(process.env.QBE_LOCAL_POLICY),scopeDigest=delivery.canonicalScopeDigest(read(policy.testScopePath));
 store=storeModule.openStore(policy.storePath);
 const recorded=recordClientReview({store,directory,scope:policy.scope,scopeDigest,proof:read(proofFile)});
 console.log(JSON.stringify({state:'signed_review_recorded',recorded}));
}catch{
 console.error('CLIENT_REVIEW_REJECTED');process.exitCode=2;
}finally{store?.close();}

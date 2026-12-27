#!/usr/bin/env node
import path from 'node:path';
import privatePath from '../lib/qbe-private-path.cjs';
import {privateArtifactDirectory,readPrivateArtifact} from '../lib/private-artifact-files.mjs';
import {writePrivateJson} from '../lib/private-record-store.mjs';
import {sealBuildAttestation} from '../lib/comparison-proof.mjs';

// Offline only. The operator must independently verify the deployment and its digest.
try{
 const args=process.argv.slice(2),keys=['--artifact','--claim','--key','--expected-sha256','--out'];
 if(args.length!==keys.length*2||keys.some(k=>args.filter(a=>a===k).length!==1))throw Error();
 const options=Object.fromEntries(keys.map(k=>[k,args[args.indexOf(k)+1]]));
 if(keys.some(k=>!options[k]||options[k].startsWith('--')))throw Error();
 const paths=['--artifact','--claim','--key','--out'].map(k=>privatePath.assertPrivatePath(path.resolve(options[k])));
 if(new Set(paths).size!==paths.length)throw Error();
 for(const file of paths)privateArtifactDirectory(path.dirname(file));
 const [artifact,claim,key,out]=paths;
 const bytes=readPrivateArtifact(artifact,64000000),claimBytes=readPrivateArtifact(claim,65536),keyBytes=readPrivateArtifact(key,16384);
 if(!bytes||!claimBytes||!keyBytes)throw Error();
 const claimData=JSON.parse(claimBytes.toString('utf8'));
 if(!claimData?.tenantId||!claimData.scopeRevision)throw Error();
 const receipt=sealBuildAttestation(bytes,claimData,
  {privateKey:keyBytes,expectedDigest:options['--expected-sha256']});
 writePrivateJson(out,receipt,65536);
 console.log('BUILD_ATTESTATION_SIGNED');
}catch{
 console.error('BUILD_ATTESTATION_REJECTED');process.exitCode=2;
}

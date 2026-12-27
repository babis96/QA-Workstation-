import fs from 'node:fs';
import path from 'node:path';
import privatePath from './qbe-private-path.cjs';
import {requirePrivateOutputDirectory,writePrivateExport} from './legacy-private-output.mjs';
import {assertClientArtifactValues} from './client-artifact-privacy.mjs';

// Validate the destination before any checks or requests begin.
export function prepareLegacyGateOutput(args,env=process.env){
 const positions=args.flatMap((arg,i)=>arg==='--out'?[i]:[]);
 if(!positions.length)return null;
 const i=positions[0],file=args[i+1];
 if(positions.length!==1||typeof file!=='string'||!path.isAbsolute(file)||file.startsWith('--'))
  throw Error('LEGACY_GATE_OUTPUT_REQUIRED');
 const target=privatePath.assertPrivatePath(file);
 const root=requirePrivateOutputDirectory(path.dirname(target),{root:env.QA_PRIVATE_LEGACY_OUTPUT_ROOT});
 try{fs.lstatSync(target);throw Error('LEGACY_GATE_OUTPUT_EXISTS');}
 catch(error){if(error.code!=='ENOENT')throw error;}
 return {target,root};
}
export function publishLegacyGateOutput(destination,report){
 assertClientArtifactValues(report);
 if(destination)writePrivateExport(destination.target,Buffer.from(JSON.stringify(report,null,2)+'\n'),{root:destination.root});
}

import fs from 'node:fs';
import path from 'node:path';
import privatePath from './qbe-private-path.cjs';
import {privateArtifactDirectory,readPrivateArtifact} from './private-artifact-files.mjs';
import {assertClientArtifactText} from './client-artifact-privacy.mjs';

// The runner may use a shared temporary parent, but the output directory must
// be new, private and outside the worktree.
export function createProductGateDirectory(directory){
 if(typeof directory!=='string'||!path.isAbsolute(directory))throw Error('PRODUCT_GATE_PRIVATE_DIRECTORY_REQUIRED');
 const out=privatePath.assertPrivatePath(directory);
 fs.mkdirSync(out,{mode:0o700});
 return privateArtifactDirectory(out);
}
function nameAllowed(name){return /^(?:[0-9]{1,5}\.(?:tap|stderr)|receipt\.json)$/.test(name);}
export function writeProductGateOutput(directory,name,text){
 const out=privateArtifactDirectory(directory);
 if(!nameAllowed(name)||typeof text!=='string')throw Error('PRODUCT_GATE_OUTPUT_INVALID');
 assertClientArtifactText(text);
 fs.writeFileSync(path.join(out,name),text,{flag:'wx',mode:0o600});
}
export function readProductGateOutput(directory,name){
 const out=privateArtifactDirectory(directory);
 if(!nameAllowed(name))throw Error('PRODUCT_GATE_OUTPUT_INVALID');
 const bytes=readPrivateArtifact(path.join(out,name),32000000);
 if(!bytes)throw Error('PRODUCT_GATE_OUTPUT_MISSING');
 const text=bytes.toString('utf8');
 assertClientArtifactText(text);
 return bytes;
}

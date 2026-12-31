import fs from 'node:fs';
import path from 'node:path';
import privatePath from './qbe-private-path.cjs';
import {requirePrivateOutputDirectory} from './legacy-private-output.mjs';
import {writePrivateBytes} from './private-record-store.mjs';

// Aster reports may contain private origins and screenshots. Require a
// pre-existing owner-only parent before any browser work or file creation.
export function newAsterOutput(file){
 if(typeof file!=='string'||!path.isAbsolute(file)||!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}$/.test(path.basename(file)))
  throw Error('ASTER_PRIVATE_OUTPUT_REQUIRED');
 const target=privatePath.assertPrivatePath(file),dir=path.dirname(target);
 requirePrivateOutputDirectory(dir,{root:dir});
 try{fs.lstatSync(target);throw Error('ASTER_OUTPUT_EXISTS');}
 catch(error){if(error.code!=='ENOENT')throw error;}
 return target;
}
export function writeAsterOutput(file,bytes){
 const target=newAsterOutput(file);
 writePrivateBytes(target,bytes,16000000);
 return target;
}
export function writeAsterJson(file,value){
 return writeAsterOutput(file,Buffer.from(JSON.stringify(value,null,2)+'\n'));
}

import {runCertificationLive,verifyCertification} from '../lib/phase-eh-gates.mjs';
import {mkdtempSync} from 'node:fs';
import path from 'node:path';
import {privateArtifactDirectory} from '../lib/private-artifact-files.mjs';
let directory;
try{
 const parent=process.argv[2];
 if(!parent||!path.isAbsolute(parent)||process.argv.length!==3)throw Error('CERTIFICATION_PRIVATE_DIRECTORY_REQUIRED');
 privateArtifactDirectory(parent);
 directory=mkdtempSync(path.join(parent,'run-'));
 await runCertificationLive({directory,files:['tests/phase-eh.test.mjs','tests/phase-eh-browser.test.mjs'],
  onDecision:({id,completed,total,percent})=>console.log(id+' TEST PASS · '+completed+'/'+total+' · '+percent+'%')});
 const result=verifyCertification(directory);
 console.log('Verified '+result.ids.length+'/33 decision tests in '+directory);
}catch(error){
 console.error('INCOMPLETE '+(/^[A-Z_0-9]+$/.test(error.message)?error.message:'PRIVATE_REVIEW_REQUIRED')+
  (directory?'; evidence: '+directory:''));
 process.exitCode=1;
}

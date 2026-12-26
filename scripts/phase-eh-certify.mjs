import {runCertificationLive,verifyCertification} from '../lib/phase-eh-gates.mjs';
import {mkdtempSync,mkdirSync} from 'node:fs';
import path from 'node:path';
const parent=path.resolve(process.argv[2]||'artifacts/phase-eh');
mkdirSync(parent,{recursive:true,mode:0o700});
const directory=mkdtempSync(path.join(parent,'run-'));
try{
 await runCertificationLive({directory,files:['tests/phase-eh.test.mjs','tests/phase-eh-browser.test.mjs'],
  onDecision:({id,completed,total,percent})=>console.log(id+' TEST PASS · '+completed+'/'+total+' · '+percent+'%')});
 const result=verifyCertification(directory);
 console.log('Verified '+result.ids.length+'/33 decision tests in '+directory);
}catch(e){console.error('INCOMPLETE '+e.message+'; evidence: '+directory);process.exitCode=1;}

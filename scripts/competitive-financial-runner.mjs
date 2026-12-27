import path from 'node:path';
import {createHash} from 'node:crypto';
import {financialOracle,financialEvidence} from '../lib/competitive-finance.mjs';
import {readPrivateArtifact} from '../lib/private-artifact-files.mjs';
import {writePrivateExport} from '../lib/legacy-private-output.mjs';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';

const fields=['currency','precision','subtotalMinor','discountMinor','shippingMinor','taxMinor','totalMinor'];
function checkObservation(value){
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('FINANCIAL_OBSERVATION_INVALID');
 for(const field of fields){
  const actual=value[field];
  if(actual===undefined||actual===null)continue;
  if(field==='currency'?typeof actual!=='string'||!/^[A-Z]{3}$/.test(actual):
   !Number.isSafeInteger(actual)||actual<0)throw Error('FINANCIAL_OBSERVATION_INVALID');
 }
}
try{
 const [resultsPath,observationPath,...extra]=process.argv.slice(2);
 const site=process.env.QA_REPORT_SITE,target=process.env.QA_FINANCIAL_FILE;
 if(extra.length||!site?.trim()||site.length>200||![resultsPath,observationPath,target].every(p=>typeof p==='string'&&path.isAbsolute(p))||
  path.dirname(target)!==path.dirname(resultsPath))throw Error('FINANCIAL_SCOPE_REQUIRED');
 assertClientArtifactValues({site});
 const results=readPrivateArtifact(resultsPath,16000000),bytes=readPrivateArtifact(observationPath,1000000);
 if(!results||!bytes)throw Error('FINANCIAL_INPUT_REQUIRED');
 let observation;
 try{observation=JSON.parse(bytes.toString('utf8'));}catch{throw Error('FINANCIAL_OBSERVATION_INVALID');}
 const runKey=createHash('sha256').update(results).digest('hex');
 if(observation?.site!==site||observation.runKey!==runKey)throw Error('FINANCIAL_SCOPE_MISMATCH');
 checkObservation(observation.ui);
 checkObservation(observation.api);
 const evidence=financialEvidence({site,runKey,expected:financialOracle(observation.rules),ui:observation.ui,api:observation.api});
 writePrivateExport(target,Buffer.from(JSON.stringify(evidence)+'\n'),{root:path.dirname(target)});
}catch(error){
 console.error(/^FINANCIAL_[A-Z_]+$/.test(error.message||'')?error.message:'FINANCIAL_PRIVATE_REVIEW_REQUIRED');
 process.exitCode=2;
}

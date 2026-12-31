import fs from 'node:fs';
import path from 'node:path';
import privatePath from '../lib/qbe-private-path.cjs';
import staging from '../lib/qbe-authorized-staging.cjs';
import {readPrivateJson,writePrivateJson} from '../lib/private-record-store.mjs';

try{
 const [input,journal,output,...extra]=process.argv.slice(2);
 if(!input||!journal||!output||extra.length)throw Error('STAGING_USAGE');
 const source=privatePath.assertPrivatePath(input),dir=privatePath.assertPrivatePath(journal);
 const dest=privatePath.assertPrivatePath(output);
 if(!path.isAbsolute(input)||!path.isAbsolute(journal)||!path.isAbsolute(output)||fs.existsSync(dest))
  throw Error('STAGING_PATH_INVALID');
 const bundle=readPrivateJson(source,65536);
 const report=await staging.runAuthorizedStaging(bundle,{journalDir:dir});
 writePrivateJson(dest,report);
 console.log(JSON.stringify({complete:report.complete,observations:report.observations.length,
  httpErrors:report.observations.filter(o=>o.status==='observed'&&(o.http<200||o.http>=300)).length,
  deliveryAuthorized:false}));
 process.exitCode=!report.complete?2:report.observations.some(o=>o.http<200||o.http>=300)?1:0;
}catch(error){
 console.error(/^STAGING_[A-Z_]+$/.test(error.message)?error.message:'STAGING_REVIEW_REQUIRED');
 process.exitCode=2;
}

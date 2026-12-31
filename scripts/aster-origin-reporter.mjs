import {writeAsterJson} from '../lib/aster-private-output.mjs';
import path from 'node:path';
export default class OriginReporter {
  checks=[];errors=0;
  onError(){this.errors++;}
  onTestEnd(test,result){
    const warnings=(result.annotations||[]).filter(a=>a.type==='προειδοποίηση')
      .map(a=>String(a.description||'').slice(0,500));
    this.checks.push({suite:path.basename(test.location.file).replace('.spec.ts',''),title:test.title,
      status:result.status,warnings,errors:(result.errors||[]).length});
  }
  onEnd(result){
    writeAsterJson(process.env.ASTER_ORIGIN_OUTPUT,{version:1,scope:'shared origin',
      status:result.status,globalErrors:this.errors,checks:this.checks,
      note:'These checks describe the shared host. They do not measure each injected target fault.'});
  }
}

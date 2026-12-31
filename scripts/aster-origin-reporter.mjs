import fs from 'node:fs';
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
    fs.writeFileSync(process.env.ASTER_ORIGIN_OUTPUT,JSON.stringify({version:1,scope:'shared origin',
      status:result.status,globalErrors:this.errors,checks:this.checks,
      note:'These checks describe the shared host. They do not measure each injected target fault.'},null,2),{flag:'wx',mode:0o600});
  }
}

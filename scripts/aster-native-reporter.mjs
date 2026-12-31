import fs from 'node:fs';
import path from 'node:path';
export default class NativeReporter {
  cases={};errors=0;
  onError(){this.errors++;}
  onTestEnd(test,result){
    const id=test.titlePath().join(' ').match(/aster-([a-f0-9-]{36})/)?.[1];
    if(!id){this.errors++;return;}
    const suite=path.basename(test.location.file).replace('.spec.ts','');
    const entry=this.cases[id]??={};
    const counts=entry[suite]??={passed:0,failed:0,skipped:0,timedOut:0,interrupted:0,warnings:0,checks:[]};
    counts[result.status]=(counts[result.status]||0)+1;
    const warnings=(result.annotations||[]).filter(a=>a.type==='προειδοποίηση').length;
    counts.warnings+=warnings;
    const failureKinds=[...new Set((result.errors||[]).map(error=>{
      const message=String(error.message||'');
      if(/timeout|timed out/i.test(message))return 'timeout';
      if(/net::|navigation|ERR_/i.test(message))return 'navigation';
      if(/expect\(|assertion|expected/i.test(message))return 'assertion';
      return 'other';
    }))];
    counts.checks.push({title:test.title,status:result.status,warnings,...(failureKinds.length?{failureKinds}:{})});
  }
  onEnd(result){
    fs.writeFileSync(process.env.ASTER_NATIVE_OUTPUT,JSON.stringify({
      status:result.status,globalErrors:this.errors,cases:this.cases,
      note:'Workstation suites with the journey readiness fix. Failures include injected defects; skips and warnings are not passes. This report does not certify a release.'
    },null,2),{flag:'wx',mode:0o600});
  }
}

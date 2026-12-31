import fs from 'node:fs';
import {readPlan,normalize,validateOrigin} from '../lib/aster-arena.mjs';
export default class AsterReporter {
  events=[];nativeByCase={};directByCase={};nativeErrors={};blocked=[];native={passed:0,failed:0,skipped:0,blocked:0,other:0};errors=0;
  onError() {this.errors++;console.error('Aster runner encountered a global Playwright error.');}
  onTestEnd(test,result) {
    const a=result.annotations?.find(x=>x.type==='aster-check');
    if(a) {
      try {
        const e=JSON.parse(a.description);
        if(!['passed','failed'].includes(result.status))e.status='blocked';
        this.events.push(e);
        if(e.status==='blocked')this.blocked.push({caseId:e.caseId,group:e.group,reason:e.reason||'Test interrupted'});
      } catch {this.errors++;}
    } else if(result.annotations?.some(x=>x.type==='aster-direct-checkout')) {
      const id=result.annotations.find(x=>x.type==='aster-direct-checkout').description;
      this.directByCase[id]=result.status;
    } else if(result.annotations?.some(x=>x.type==='checkout-scope')) {
      const blocker=result.annotations?.find(x=>x.type==='aster-checkout-blocked')?.description;
      const k=blocker?'blocked':result.status==='passed'?'passed':result.status==='failed'?'failed':result.status==='skipped'?'skipped':'other';
      this.native[k]++;
      const id=test.titlePath().join(' ').match(/Aster ([a-f0-9-]{36})/)?.[1];
      if(id) {
        this.nativeByCase[id]=blocker?'blocked':result.status;
        if(blocker)this.nativeErrors[id]={status:'blocked',reason:blocker,steps:[],errors:[]};
        else if(result.status!=='passed')this.nativeErrors[id]={
          status:result.status,
          steps:(result.steps||[]).filter(s=>s.error).map(s=>s.title).slice(0,3),
          errors:(result.errors||[]).map(e=>String(e.message||'').replace(/\x1b\[[0-9;]*m/g,'').split('\n')[0]
            .replace(/https?:\/\/\S+/g,'[url]').slice(0,160)).slice(0,2)
        };
      }
    }
  }
  onEnd() {
    const origin=validateOrigin(process.env.ASTER_ARENA_ORIGIN),plan=readPlan(process.env.ASTER_ARENA_PLAN,origin);
    const results=normalize(plan,this.events,this.nativeByCase,this.directByCase);
    fs.writeFileSync(process.env.ASTER_ARENA_OUTPUT,JSON.stringify(results,null,2),{flag:'wx',mode:0o600});
    fs.writeFileSync(process.env.ASTER_ARENA_OUTPUT+'.native.json',JSON.stringify({nativeCheckout:this.native,
      byCase:this.nativeByCase,directCheckoutByCase:this.directByCase,nativeErrors:this.nativeErrors,blocked:this.blocked,globalErrors:this.errors,
      note:'Native checkout tests stop at the form. Intentional fault failures are expected. This summary does not certify a release.'},null,2),{flag:'wx',mode:0o600});
  }
}

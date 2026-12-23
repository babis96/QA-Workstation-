import AxeBuilder from '@axe-core/playwright';
import {apiReport} from './api-report.mjs';
export async function auditPage(page,origin,budget,site){
 const u=new URL(origin);
 if(u.protocol!=='http:'||u.hostname!=='127.0.0.1'||!u.port||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw new Error('explicit loopback fixture required');
 for(const k of ['ttfbMs','domContentLoadedMs','loadMs'])if(!Number.isFinite(budget?.[k])||budget[k]<0)throw new Error('explicit timing budget required');
 await page.goto(u.origin,{waitUntil:'load'});
 const metrics=await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return {ttfbMs:n.responseStart-n.requestStart,domContentLoadedMs:n.domContentLoadedEventEnd-n.startTime,loadMs:n.loadEventEnd-n.startTime};});
 for(const v of Object.values(metrics))if(!Number.isFinite(v)||v<0)throw new Error('invalid navigation timing');
 const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
 const projectName=page.context().browser().browserType().name();
 const findings=axe.violations.map(v=>({code:'A11Y-'+v.id,path:v.nodes.map(n=>n.target.join(' ')).join('; ')}));
 const perf=Object.entries(metrics).filter(([k,v])=>v>budget[k]).map(([k,v])=>({code:'PERF-BUDGET',path:k+' measured '+v.toFixed(2)+' ms; budget '+budget[k]+' ms'}));
 const results=[{method:'ACCESSIBILITY',path:'wcag-automated',projectName,pass:findings.length===0,findings},{method:'PERFORMANCE',path:'navigation-budget',projectName,pass:perf.length===0,findings:perf}];
 return {metrics,budget,accessibility:{violations:axe.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)})),passedRules:axe.passes.length,incompleteRules:axe.incomplete.map(v=>v.id)},results,report:apiReport({results},site)};
}

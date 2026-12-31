import {newAsterOutput,writeAsterOutput,writeAsterJson} from '../lib/aster-private-output.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {chromium,firefox,webkit} from 'playwright';
import {HOSTED,readPlan,validateOrigin} from '../lib/aster-arena.mjs';
import {comparePng,referenceUrl,sha256,visualThreshold} from '../lib/aster-visual.mjs';

const arg=name=>{const i=process.argv.indexOf(name);return i<0?'':process.argv[i+1]||'';};
const viewport={width:1280,height:720};
const settings={viewport,deviceScaleFactor:1,locale:'en-US',timezoneId:'UTC',colorScheme:'light',reducedMotion:'reduce',serviceWorkers:'block'};
let browser;
try{
  if(!arg('--plan')||!arg('--origin')||!arg('--reference')||!arg('--out'))
    throw Error('Usage: node scripts/aster-visual-run.mjs --plan plan.json --origin https://owned-site --reference approved-clean-target-url --out new-directory');
  const origin=validateOrigin(arg('--origin')),plan=readPlan(path.resolve(arg('--plan')),origin);
  const reference=referenceUrl(arg('--reference'),origin,plan.targets),out=path.resolve(arg('--out'));
  const threshold=visualThreshold(arg('--threshold')||'0.02'),name=process.env.ASTER_ARENA_BROWSER||'chromium';
  const workers=Number(arg('--workers')||2),state=process.env.ASTER_ARENA_STORAGE_STATE;
  if(!['chromium','firefox','webkit'].includes(name)||!Number.isInteger(workers)||workers<1||workers>4)throw Error('Invalid browser or worker count');
  if(origin===HOSTED&&(!state||!path.isAbsolute(state)||!fs.existsSync(state)))throw Error('Authorized storage state required for private site');
  newAsterOutput(out);
  const engine={chromium,firefox,webkit}[name];
  browser=await engine.launch(name==='chromium'&&process.env.ASTER_CHROMIUM_PATH?{executablePath:process.env.ASTER_CHROMIUM_PATH}:{});
  async function capture(url){
    const context=await browser.newContext({...settings,...(state?{storageState:state}:{})});
    try{
      await context.routeWebSocket('**/*',s=>s.close());
      await context.route('**/*',async route=>{
        const req=route.request(),u=new URL(req.url()),method=req.method();
        const sessionPost=method==='POST'&&/^\/api\/arena\/target\/[a-f0-9-]{36}\/session$/.test(u.pathname);
        if(u.origin!==origin||(!['GET','HEAD'].includes(method)&&!sessionPost)){await route.abort();return;}
        try{
          const r=await route.fetch({maxRedirects:0,timeout:20000}),loc=r.headers().location;
          if(loc&&new URL(loc,u).origin!==origin){await route.abort();return;}
          await route.fulfill({response:r});
        }catch{await route.abort().catch(()=>{});}
      });
      const page=await context.newPage();
      const r=await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
      if(!r||r.status()>=400)throw Error('Navigation unavailable');
      await page.locator('.arena-store-hero').waitFor({state:'visible',timeout:15000});
      await page.locator('.arena-products').waitFor({state:'visible',timeout:15000});
      await page.waitForLoadState('networkidle',{timeout:15000});
      await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
      const options={type:'png',animations:'disabled',caret:'hide',scale:'css'};
      return await page.screenshot(options);
    }finally{await context.close();}
  }
  const baseline=await capture(reference),repeat=await capture(reference);
  const compareContext=await browser.newContext();
  try{
    const comparePage=await compareContext.newPage();
    const stability=await comparePng(comparePage,baseline,repeat,0.001);
    if(stability.ratio>0.001)throw Error('Reference is unstable across independent contexts');
    fs.mkdirSync(out,{mode:0o700});
    const save=(file,data)=>writeAsterOutput(path.join(out,file),Buffer.isBuffer(data)?data:Buffer.from(data));
    save('reference.png',baseline);
    const cases=new Array(plan.targets.length);let next=0;
    // Each worker has its own comparison page to avoid overlapping evaluations.
    async function isolatedWorker(){
      const ctx=await browser.newContext();
      try{
        const p=await ctx.newPage();
        while(next<plan.targets.length){
          const index=next++,t=plan.targets[index];
          try{
            const shot=await capture(t.url),diff=await comparePng(p,baseline,shot,threshold);
            const status=diff.ratio>threshold?'difference':'pass';
            if(status==='difference'){
              save(t.caseId+'.png',shot);
              if(diff.image)save(t.caseId+'-diff.png',Buffer.from(diff.image,'base64'));
            }
            cases[index]={caseId:t.caseId,status,ratio:diff.ratio,changedPixels:diff.changed};
          }catch{cases[index]={caseId:t.caseId,status:'blocked',reason:'Page capture or comparison unavailable'};}
        }
      }finally{await ctx.close();}
    }
    await Promise.all(Array.from({length:Math.min(workers,plan.targets.length)},isolatedWorker));
    const report={version:1,reference:{url:reference,sha256:sha256(baseline),stabilityRatio:stability.ratio},
      browser:name,browserVersion:browser.version(),viewport,threshold,channelTolerance:16,cases,
      note:'Reference approval is supplied by the operator. Pixel differences require review and do not identify their cause.'};
    writeAsterJson(path.join(out,'report.json'),report);
    console.log(JSON.stringify({output:out,targets:cases.length,differences:cases.filter(c=>c.status==='difference').length,blocked:cases.filter(c=>c.status==='blocked').length}));
    process.exitCode=cases.some(c=>c.status==='blocked')?2:cases.some(c=>c.status==='difference')?1:0;
  }finally{await compareContext.close();}
}catch(e){console.error(e.message);process.exitCode=2;}
finally{if(browser)await browser.close();}

#!/usr/bin/env node
// Interactive recorder for the bundled loopback fixture only.
import { readPrivateBytes,writeNewPrivateFile } from '../lib/universal-qa/private-files.mjs';
import { installStudioRecorder,validateStudioScenario } from '../lib/universal-qa/studio-scenario.mjs';
import { startOwnedFixture } from '../lib/universal-qa/owned-fixture.mjs';
import { installFixtureBrowserGuard } from '../lib/qbe-execution-gateway.mjs';
import { createInterface } from 'node:readline/promises';
import { resolve } from 'node:path';

const args=process.argv.slice(2);
if(args.length!==6||args[0]!=='--variables'||args[2]!=='--assertions'||args[4]!=='--output'){
  console.error('Usage: node scripts/uqa-studio-record.mjs --variables PRIVATE_JSON --assertions PRIVATE_JSON --output NEW_PRIVATE_JSON');
  process.exitCode=2;
}else{
  let fixture,browser,terminal;
  try{
    const read=p=>JSON.parse(readPrivateBytes(resolve(p),65536).toString('utf8'));
    const variables=read(args[1]),assertions=read(args[3]);
    const paths=['/studio','/','/about'];
    if(!Array.isArray(assertions)||!assertions.length||assertions.some(s=>!s.op?.startsWith('expect')))
      throw Error('UQA_STUDIO_ASSERTION_REQUIRED');
    validateStudioScenario({version:1,variables,steps:[{op:'goto',path:'/studio'},...assertions]},paths);
    const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
    fixture=await startOwnedFixture();
    browser=await pw.chromium.launch({headless:false,executablePath:process.env.CHROMIUM_BIN||undefined});
    const context=await browser.newContext({serviceWorkers:'block',acceptDownloads:false});
    const usage={requests:0,bytes:0,pages:0,startedAt:Date.now()};
    await installFixtureBrowserGuard(context,fixture.origin,{requests:150,bytes:5000000,pages:20,durationMs:600000},
      ()=>false,usage,req=>['GET','HEAD'].includes(req.method())&&paths.some(p=>req.url()===fixture.origin+p));
    const page=await context.newPage(),steps=[];
    await page.exposeBinding('__uqaEmit',({frame},entry)=>{
      if(frame!==page.mainFrame()||new URL(frame.url()).origin!==fixture.origin||steps.length>=95)return;
      if(entry&&['click','fill','select','check'].includes(entry.op))steps.push(entry);
    });
    await page.addInitScript(installStudioRecorder);
    page.on('framenavigated',frame=>{
      if(frame!==page.mainFrame())return;
      const u=new URL(frame.url());
      if(u.origin===fixture.origin&&paths.includes(u.pathname)&&!u.search&&!u.hash&&steps.length<95)
        steps.push({op:'goto',path:u.pathname});
    });
    await page.goto(fixture.origin+'/studio');
    terminal=createInterface({input:process.stdin,output:process.stdout});
    await terminal.question('Interact with the local fixture, then press Enter here to save the draft. ');
    const scenario={version:1,variables,steps:[...steps,...assertions]};
    validateStudioScenario(scenario,paths);
    writeNewPrivateFile(resolve(args[5]),JSON.stringify(scenario,null,2)+'\n');
    console.log('Saved a private draft. Review the steps before execution.');
  }catch(e){console.error(/^UQA_[A-Z0-9_]+$/.test(e.message)?e.message:'UQA_STUDIO_RECORD_FAILED');process.exitCode=1;}
  finally{terminal?.close();await browser?.close();await fixture?.close();}
}

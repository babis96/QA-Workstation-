import path from 'node:path';
import {createRequire} from 'node:module';
import {auditRuntime} from '../lib/runtime-preflight.mjs';
import drill from '../lib/qbe-recovery-drill.cjs';
const root=process.argv[2];
if(!root||!path.isAbsolute(root)||process.versions.node.split('.')[0]!=='24'){
 console.error('ABSOLUTE_RUNTIME_AND_NODE24_REQUIRED');process.exitCode=2;
}else{
 const result={scope:'synthetic-local',status:'INCOMPLETE',runtime:null,browsers:{},recovery:null};
 try{
  result.runtime=auditRuntime({root});
  const require=createRequire(path.join(root,'package.json')),pw=require('playwright');
  for(const name of ['chromium','firefox','webkit']){
   let browser;
   try{browser=await pw[name].launch({headless:true,timeout:15000});
    const page=await browser.newPage();await page.goto('about:blank',{timeout:5000});
    result.browsers[name]='PASS';
   }catch{result.browsers[name]='FAIL';}
   finally{if(browser)try{await browser.close();}catch{result.browsers[name]='FAIL';}}
  }
  try{result.recovery=await drill.runRecoveryDrill({mode:'local'});}
  catch{result.recovery={status:'FAIL'};}
  if(result.runtime.ready&&['chromium','firefox','webkit'].every(n=>result.browsers[n]==='PASS')&&
   result.recovery?.backupSha256&&result.recovery.backupSha256===result.recovery.restoredSha256)
   result.status='LOCAL_PASS';
 }catch{result.error='RUNTIME_PROBE_FAILED';}
 console.log(JSON.stringify(result,null,2));if(result.status!=='LOCAL_PASS')process.exitCode=2;
}

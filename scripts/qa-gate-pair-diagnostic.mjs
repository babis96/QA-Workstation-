// Diagnostic only. Match the first two mandatory suite invocations.
import {spawnSync} from 'node:child_process';
import {auditRuntime} from '../lib/runtime-preflight.mjs';
const runtime=auditRuntime({root:process.cwd()});
if(!runtime.ready)throw Error('RUNTIME_NOT_READY');
const env={...process.env};delete env.NODE_TEST_CONTEXT;
for(let attempt=1;attempt<=4;attempt++){
 let failed=false;
 for(const file of ['tests/phase-eh-browser.test.mjs']){
  const r=spawnSync(process.execPath,['--test','--test-reporter=tap','--test-concurrency=1',file],
   {cwd:process.cwd(),env,encoding:'utf8',timeout:1800000,maxBuffer:32*1024*1024});
  const output=(r.stdout||'')+'\n'+(r.stderr||'');
  console.log('PAIR_DIAG '+attempt+' '+file+' exit='+r.status);
  for(const line of output.split('\n')){
   const match=/^# PDF_DIAG (\{.*\})$/.exec(line);
   if(!match)continue;
   let d;try{d=JSON.parse(match[1]);}catch{continue;}
   if(!Number.isSafeInteger(d.bytes)||!Array.isArray(d.hits))continue;
   const valid=d.hits.every(h=>['OpenAction','AA','Launch','SubmitForm','ImportData','GoToR','GoToE','RichMedia','XFA','AcroForm'].includes(h.name)&&
    ['syntax','literal','hex','comment','stream'].includes(h.context)&&
    ['dictionary','reference','array','literal','hex','name','number','other'].includes(h.after)&&
    ['page','catalog','annotation','other'].includes(h.object));
   if(valid)console.log('SAFE_PDF_CONTEXT '+JSON.stringify({bytes:d.bytes,hits:d.hits}));
  }
  if(r.status!==0){
   for(const line of output.split('\n')){
    const m=/^not ok \d+ - (H-\d\d|F-\d\d|E-\d\d)\b/.exec(line);
    if(m)console.log('PAIR_FAILED_TEST '+m[1]);
   }
   failed=true;break;
  }
 }
 if(failed)break;
}

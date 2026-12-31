import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {buildFirstClientTrace,executedTraceNames} from '../lib/first-client-trace.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
try{
 const mode=process.argv[2]||'--summary';
 if(process.argv.length>3||!['--summary','--print','--check'].includes(mode))throw Error('USAGE');
 const report=buildFirstClientTrace(root),bytes=JSON.stringify(report,null,2)+'\n';
 if(mode==='--print')process.stdout.write(bytes);
 else if(mode==='--check'){
  if(fs.readFileSync(new URL('../docs/first-client-trace-audit.json',import.meta.url),'utf8')!==bytes)
   throw Error('TRACE_SNAPSHOT_STALE');
  console.log(JSON.stringify({status:'STRUCTURE_VALID',...report.counts}));
 }else{
  const executed=executedTraceNames(root,process.env);
  const candidates=report.requirements.flatMap(r=>r.bindings);
  const matched=candidates.filter(b=>executed.has(JSON.stringify([b.test.path,b.test.name]))).length;
  console.log(JSON.stringify({status:'SEMANTIC_REVIEW_REQUIRED',...report.counts,
   independentlyAnchoredNamedExecutions:matched,certifiedByThisAudit:0},null,2));
 }
}catch(e){console.error(/^[A-Z_]+$/.test(e.message)?e.message:'TRACE_AUDIT_FAILED');process.exitCode=2;}

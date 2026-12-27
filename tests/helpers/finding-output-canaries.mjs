import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../../',import.meta.url));
export function verifyFindingOutputCanaries(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-findings-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const report=path.join(dir,'results.json'),state=path.join(dir,'state.json');
 const raw={slug:'fixture',environment:'local',baseUrl:'http://127.0.0.1/',scopeRevision:1,baselineDigest:'a'.repeat(64),buildRevision:'fixture',suites:[{file:'checkout.spec.ts',specs:[{file:'checkout.spec.ts',title:'password=CANARY_TITLE',
  tests:[{projectName:'chromium',status:'unexpected',results:[{errors:[{message:'Authorization: Bearer CANARY_ERROR'}]}]}]}]}]};
 fs.writeFileSync(report,JSON.stringify(raw),{mode:0o600});
 const env={...process.env};delete env.QA_SLACK_WEBHOOK;delete env.QA_TEAMS_WEBHOOK;
 const run=(script,args)=>spawnSync(process.execPath,[path.join(root,script),...args],
  {cwd:dir,env,encoding:'utf8',timeout:20000});
 const compare=run('scripts/compare-runs.mjs',['-',report,'--state',state,'--write-state','--json','--issues']);
 assert.equal(compare.status,0,compare.stderr);
 assert.doesNotMatch(compare.stdout+compare.stderr+fs.readFileSync(state,'utf8'),/CANARY_/);
 assert.match(compare.stdout,/REDACTED/);
 const events=path.join(dir,'events.json');
 fs.writeFileSync(events,JSON.stringify({events:[{id:'finding_a',type:'new',severity:'critical',
  title:'Authorization: Bearer CANARY_NOTIFY'}]}),{mode:0o600});
 const notify=run('scripts/notify.mjs',['--events',events]);
 assert.equal(notify.status,0,notify.stderr);
 assert.match(notify.stdout,/DRY-RUN/);
 assert.doesNotMatch(notify.stdout+notify.stderr,/CANARY_/);
}

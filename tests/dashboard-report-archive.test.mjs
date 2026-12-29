import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {archiveRun} from '../dashboard/report-evidence.mjs';

function fixture(t){
 const base=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-archive-'));
 t.after(()=>fs.rmSync(base,{recursive:true,force:true}));
 const root=path.join(base,'private');fs.mkdirSync(root,{mode:0o700});
 return {base,root,summary:{runId:randomUUID(),slug:'tenant-a',rows:[{id:'CART',status:'PASS'}]}};
}
test('report archives are private, exclusive and retain the original bytes',t=>{
 const {root,summary}=fixture(t);
 archiveRun(root,summary);
 const file=path.join(root,'runs',summary.runId+'.json'),original=fs.readFileSync(file);
 assert.equal(fs.statSync(file).mode&0o077,0);
 assert.equal(fs.statSync(path.dirname(file)).mode&0o077,0);
 assert.deepEqual(JSON.parse(original),summary);
 assert.throws(()=>archiveRun(root,{...summary,rows:[]}));
 assert.deepEqual(fs.readFileSync(file),original);
});
test('archive refuses shared directories, symlink destinations, invalid IDs and private values',t=>{
 const {base,root,summary}=fixture(t);
 const shared=path.join(base,'shared');fs.mkdirSync(shared,{mode:0o755});
 // A restrictive caller umask must not turn this negative fixture private.
 fs.chmodSync(shared,0o755);
 assert.throws(()=>archiveRun(shared,summary));
 assert.throws(()=>archiveRun(root,{...summary,runId:'-'.repeat(36)}));
 assert.throws(()=>archiveRun(root,{...summary,extra:{password:'CANARY_PRIVATE'}}));
 assert.deepEqual(fs.readdirSync(root),[]);
 fs.symlinkSync(shared,path.join(root,'runs'),'dir');
 assert.throws(()=>archiveRun(root,summary));
 assert.deepEqual(fs.readdirSync(shared),[]);
});

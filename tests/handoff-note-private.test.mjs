import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const script=fileURLToPath(new URL('../scripts/handoff-add.mjs',import.meta.url));
const repo=fileURLToPath(new URL('../',import.meta.url));
test('handoff notes stay in private storage and never modify the tracked log',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-handoff-note-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const tracked=path.join(repo,'HANDOFF.md'),before=fs.readFileSync(tracked);
 const run=(directory,note='Local regression completed')=>spawnSync(process.execPath,
  [script,'--title','Regression','--note',note,'--by','operator'],
  {encoding:'utf8',env:{PATH:process.env.PATH,...(directory?{QA_PRIVATE_LEGACY_OUTPUT_ROOT:directory}:{})}});
 assert.equal(run().status,2);
 assert.equal(run(repo).status,2);
 const rejected=run(root,'contact alice@private.invalid');
 assert.equal(rejected.status,2);assert.doesNotMatch(rejected.stderr,/alice@private/);
 assert.deepEqual(fs.readdirSync(root),[]);
 const first=run(root),second=run(root);
 assert.equal(first.status,0,first.stderr);assert.equal(second.status,0,second.stderr);
 const a=first.stdout.trim(),b=second.stdout.trim();
 assert.match(a,/^handoff-note-[a-f0-9-]+\.md$/);assert.notEqual(a,b);
 assert.equal(fs.statSync(path.join(root,a)).mode&0o077,0);
 assert.match(fs.readFileSync(path.join(root,a),'utf8'),/Local regression completed/);
 assert.deepEqual(fs.readFileSync(tracked),before);
});

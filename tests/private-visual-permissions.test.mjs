import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {readCompletedVisual} from '../lib/private-visual-evidence.mjs';

test('visual evidence requires private directories and does not infer a capture from legacy files',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-visual-permissions-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const dir=path.join(root,'visual-baseline'),cfg={slug:'alpha',baseUrl:'http://127.0.0.1'};
 assert.equal(readCompletedVisual(dir,cfg),null);
 fs.mkdirSync(dir,{mode:0o755});
 fs.chmodSync(dir,0o755);
 assert.throws(()=>readCompletedVisual(dir,cfg),/PRIVATE_OUTPUT_DIRECTORY_REQUIRED/);
 fs.chmodSync(dir,0o700);
 fs.writeFileSync(path.join(dir,'desktop-home.png'),'legacy',{mode:0o600});
 assert.equal(readCompletedVisual(dir,cfg),null);
});

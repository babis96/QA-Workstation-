import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {sourceManifest,sha} from '../lib/phase-eh-gates.mjs';
test('the source manifest binds PHP and Apache rewrite configuration bytes',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-source-extensions-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const files=['seed.php','fixture.htaccess'];
 for(const file of files)fs.writeFileSync(path.join(root,file),'original');
 const before=sourceManifest(root);
 for(const file of files)assert.equal(before.find(r=>r.path===file)?.sha256,sha('original'));
 fs.writeFileSync(path.join(root,'seed.php'),'changed');
 const after=sourceManifest(root);
 assert.notEqual(after.find(r=>r.path==='seed.php').sha256,before.find(r=>r.path==='seed.php').sha256);
 assert.equal(after.find(r=>r.path==='fixture.htaccess').sha256,before.find(r=>r.path==='fixture.htaccess').sha256);
});

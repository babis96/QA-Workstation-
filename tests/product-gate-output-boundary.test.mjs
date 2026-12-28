import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createProductGateDirectory,writeProductGateOutput,readProductGateOutput} from '../lib/product-gate-output.mjs';

test('product gate output is private, exclusive and scanned before persistence, with hardlink rejection',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-product-gate-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const out=path.join(root,'out');
 createProductGateDirectory(out);
 assert.throws(()=>createProductGateDirectory(out),/EEXIST/);
 assert.throws(()=>writeProductGateOutput(out,'0.tap','password=CANARY_PRIVATE'),/PRIVACY/);
 assert.deepEqual(fs.readdirSync(out),[]);
 writeProductGateOutput(out,'0.tap','ok 1 - safe\n');
 assert.equal(readProductGateOutput(out,'0.tap').toString(),'ok 1 - safe\n');
 assert.equal(fs.statSync(path.join(out,'0.tap')).mode&0o077,0);
 assert.throws(()=>writeProductGateOutput(out,'0.tap','replacement'),/EEXIST/);
 assert.throws(()=>writeProductGateOutput(out,'../other.tap','safe'),/INVALID/);
 fs.symlinkSync(path.join(out,'0.tap'),path.join(out,'1.tap'));
 assert.throws(()=>readProductGateOutput(out,'1.tap'),/SYMLINK/);
 fs.linkSync(path.join(out,'0.tap'),path.join(out,'2.tap'));
 assert.throws(()=>readProductGateOutput(out,'0.tap'));
});

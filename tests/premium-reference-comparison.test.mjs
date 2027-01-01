import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {parsePpm,comparePpm,sha256,V4_REFERENCE_SHA256} from '../lib/premium-reference-comparison.mjs';

const ppm=(w,h,bytes)=>Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`),Buffer.from(bytes)]);
test('physical raster comparison detects color shifts and identical pages',()=>{
 const a=ppm(2,1,[180,25,20,255,255,255]),b=ppm(2,1,[255,255,255,180,25,20]);
 assert.equal(comparePpm(a,a).exactPixelMatch,true);
 const diff=comparePpm(a,b);
 assert.equal(diff.changedPixels,2);assert.equal(diff.changedFraction,1);
 assert.equal(diff.colorBounds.reference.red.left,0);
 assert.equal(diff.colorBounds.candidate.red.left,1);
 assert.equal(diff.exactPixelMatch,false);
 assert.match(sha256(a),/^[a-f0-9]{64}$/);assert.match(V4_REFERENCE_SHA256,/^[a-f0-9]{64}$/);
});
test('raster parser rejects corrupt, oversized and mismatched input',()=>{
 assert.throws(()=>parsePpm(Buffer.from('P6\n1 1\n255\n')),/PPM_INVALID/);
 assert.throws(()=>parsePpm(Buffer.from('P6\n9000 9000\n255\n')),/PPM_INVALID/);
 assert.throws(()=>comparePpm(ppm(1,1,[0,0,0]),ppm(2,1,[0,0,0,0,0,0])),/DIMENSIONS_DIFFER/);
});

test('reference comparison refuses unpinned PDFs and symlinks',t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-v4-compare-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const fake=path.join(dir,'fake.pdf'),link=path.join(dir,'link.pdf');
 fs.writeFileSync(fake,'%PDF-1.7\\n',{mode:0o600});
 fs.symlinkSync(fake,link);
 const script=fileURLToPath(new URL('../scripts/compare-premium-v4-reference.mjs',import.meta.url));
 const run=reference=>spawnSync(process.execPath,[script,'--reference',reference,'--candidate',fake],{encoding:'utf8'});
 assert.equal(run(fake).status,2);
 assert.match(run(fake).stderr,/REFERENCE_SHA256_MISMATCH/);
 assert.equal(run(link).status,2);
 assert.equal(run('relative.pdf').status,2);
});

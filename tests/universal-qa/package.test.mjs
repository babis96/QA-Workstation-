import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync,readFileSync,writeFileSync,mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join,resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { runtimeFingerprint,sha256 } from '../../lib/universal-qa/rehearsal-contract.mjs';

const root=resolve(new URL('../../',import.meta.url).pathname);
function run(cmd,args,options={}){
  return spawnSync(cmd,args,{cwd:root,encoding:'utf8',timeout:120000,...options});
}
function success(r){assert.equal(r.status,0,r.stderr+'\n'+r.stdout);return r.stdout;}
test('deterministic package verifies, rejects tampering and runs from a clean directory',{timeout:180000},()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-package-test-'));
  try{
    const first=join(dir,'first.zip'),second=join(dir,'second.zip'),bad=join(dir,'bad.zip');
    const build=p=>run('python3',['scripts/uqa-package.py','--output',p]);
    const verify=p=>run('python3',['scripts/uqa-package.py','--verify',p]);
    const a=JSON.parse(success(build(first)));success(build(second));
    assert.equal(a.runtimeDigest,runtimeFingerprint());
    assert.equal(sha256(readFileSync(first)),sha256(readFileSync(second)));
    assert.notEqual(build(first).status,0);
    assert.equal(JSON.parse(success(verify(first))).archiveSha256,a.archiveSha256);
    success(run('python3',['-c',
      'import zipfile,sys\nwith zipfile.ZipFile(sys.argv[1]) as a, zipfile.ZipFile(sys.argv[2],"w") as b:\n for i in a.infolist(): b.writestr(i,a.read(i.filename)+(b"tamper" if i.filename=="README.md" else b""))',
      first,bad]));
    assert.notEqual(verify(bad).status,0);
    success(run('python3',['-c',
      'import zipfile,sys\nwith zipfile.ZipFile(sys.argv[1],"a") as z: z.writestr("../escape",b"bad")',bad]));
    assert.notEqual(verify(bad).status,0);
    const dest=join(dir,'unpacked');mkdirSync(dest);
    success(run('python3',['-c','import zipfile,sys\nzipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])',first,dest]));
    const out=success(run(process.execPath,['scripts/uqa-rehearse.mjs','--mode','core'],{cwd:dest}));
    const receipt=JSON.parse(out);
    assert.equal(receipt.status,'PASS',JSON.stringify(receipt));
    assert.equal(receipt.sourceDigest,a.runtimeDigest);
    const parsed=success(run(process.execPath,['--input-type=module','-e',
      "import {parseSiteSource} from './lib/universal-qa/site-discovery.mjs'; console.log(JSON.stringify(parseSiteSource(Buffer.from('<a href=\"/about\">About</a>'),'html')));"],{cwd:dest}));
    assert.deepEqual(JSON.parse(parsed).links,['/about']);
  }finally{rmSync(dir,{recursive:true,force:true});}
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {legacyCoverageDirectory,runLegacyFixture} from './helpers/run-legacy-fixture.mjs';
import coverage from '../lib/output-execution-coverage.cjs';

function suite(){
 const parent=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-output-coverage-'));
 const dir=fs.mkdtempSync(path.join(parent,'suite-'));
 return {parent,dir};
}
test('legacy coverage forwarding accepts only owned private auditor directories',()=>{
 const {parent,dir}=suite();
 try{
  assert.equal(legacyCoverageDirectory(dir),dir);
  assert.equal(legacyCoverageDirectory(parent),null);
  assert.equal(legacyCoverageDirectory(path.join(dir,'..','..')),null);
  fs.chmodSync(dir,0o755);assert.equal(legacyCoverageDirectory(dir),null);fs.chmodSync(dir,0o700);
  const link=path.join(parent,'suite-ABC123');fs.symlinkSync(dir,link);
  assert.equal(legacyCoverageDirectory(link),null);
 }finally{fs.rmSync(parent,{recursive:true,force:true});}
});
test('legacy fixture subprocess contributes actual coverage without forwarding other environment',async()=>{
 const {parent,dir}=suite(),old=process.env.NODE_V8_COVERAGE,secret=process.env.QA_COVERAGE_TEST_SECRET;
 try{
  process.env.NODE_V8_COVERAGE=dir;process.env.QA_COVERAGE_TEST_SECRET='PRIVATE_CANARY';
  await runLegacyFixture('tests/helpers/coverage-child-fixture.cjs',/LEGACY_COVERAGE_OK/);
  const records=fs.readdirSync(dir).filter(n=>n.endsWith('.json')).map(n=>JSON.parse(fs.readFileSync(path.join(dir,n),'utf8')));
  const root=fs.realpathSync(fileURLToPath(new URL('../',import.meta.url)));
  assert.equal(coverage.classifyOutputCoverage(records,{root,target:'tests/helpers/coverage-child-fixture.cjs',
   witness:'performLocalCheck'}),'symbol-observed');
 }finally{
  if(old===undefined)delete process.env.NODE_V8_COVERAGE;else process.env.NODE_V8_COVERAGE=old;
  if(secret===undefined)delete process.env.QA_COVERAGE_TEST_SECRET;else process.env.QA_COVERAGE_TEST_SECRET=secret;
  fs.rmSync(parent,{recursive:true,force:true});
 }
});

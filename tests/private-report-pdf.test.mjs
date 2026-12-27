import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn,spawnSync} from 'node:child_process';
import {createServer} from 'node:http';
import {preparePrivatePdfRender,publishPrivatePdfRender} from '../lib/private-render-stage.mjs';
import {fixturePdf} from './helpers/fixture-pdf.mjs';
import delivery from '../lib/qbe-delivery.cjs';

const root=fileURLToPath(new URL('../',import.meta.url));
function fixture(t,premium=false){
 const cwd=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-private-pdf-'));
 t.after(()=>fs.rmSync(cwd,{recursive:true,force:true}));
 const docs=path.join(cwd,'docs');fs.mkdirSync(docs,{mode:0o700});
 const scope={client:'fixture',environment:'local',origin:'http://127.0.0.1',id:'cart',variant:'default'};
 const results={stats:{startTime:'2026-12-27T00:00:00Z'},suites:[{title:'Fixture',
  specs:[{title:'Cart',tests:[{projectName:'chromium',status:'expected',results:[{status:'passed'}],
   annotations:[{type:'checkout-scope',description:JSON.stringify(scope)}]}]}]}]};
 fs.writeFileSync(path.join(cwd,'results.json'),JSON.stringify(results),{mode:0o600});
 const html='<!doctype html><html><body><main id="app" data-ready="true">Offline report</main></body></html>';
 fs.writeFileSync(path.join(docs,'index.html'),html,{mode:0o600});
 if(premium)for(const lang of ['el','en'])fs.writeFileSync(path.join(docs,'premium-'+lang+'.html'),html,{mode:0o600});
 const env={QA_SYNTHETIC_DEMO:'1',QA_REPORT_SITE:'Fixture'};
 return {cwd,docs,scope,env,options:{cwd,site:'Fixture',premium,env}};
}
test('PDF rendering rejects missing scope and nonprivate destinations before launch',t=>{
 const f=fixture(t);
 assert.throws(()=>preparePrivatePdfRender({...f.options,site:''}),/PRIVATE_STAGE_REQUIRED/);
 assert.throws(()=>preparePrivatePdfRender({...f.options,env:{}}),/PRIVATE_STAGE_REQUIRED/);
 fs.chmodSync(f.docs,0o755);
 assert.throws(()=>preparePrivatePdfRender(f.options),/PRIVATE_OUTPUT_DIRECTORY_REQUIRED/);
 fs.chmodSync(f.docs,0o700);
 const child=spawnSync(process.execPath,[path.join(root,'report-pdf.mjs')],{
  cwd:f.cwd,env:{PATH:process.env.PATH},encoding:'utf8'});
 assert.notEqual(child.status,0);assert.match(child.stderr,/PRIVATE_STAGE_REQUIRED/);
 assert.equal(fs.existsSync(path.join(f.docs,'report.pdf')),false);
});
test('PDF plans reject changed inputs and symlinks before publication',t=>{
 const f=fixture(t),plan=preparePrivatePdfRender(f.options);
 const html=path.join(f.docs,'index.html'),original=fs.readFileSync(html);
 fs.writeFileSync(html,'changed');
 assert.throws(()=>publishPrivatePdfRender(plan,{index:fixturePdf('Safe report')}),/STAGE_CHANGED/);
 fs.writeFileSync(html,original);
 const results=path.join(f.cwd,'results.json'),bytes=fs.readFileSync(results);
 fs.writeFileSync(results,Buffer.concat([bytes,Buffer.from(' ')]));
 assert.throws(()=>publishPrivatePdfRender(plan,{index:fixturePdf('Safe report')}),/STAGE_CHANGED/);
 fs.writeFileSync(results,bytes);
 fs.unlinkSync(html);fs.symlinkSync(results,html);
 assert.throws(()=>publishPrivatePdfRender(plan,{index:fixturePdf('Safe report')}),/SYMLINK_BLOCKED/);
 assert.equal(fs.existsSync(path.join(f.docs,'report.pdf')),false);
});
test('PDF admission rejects mixed sites and changed private policies',t=>{
 const f=fixture(t),results=path.join(f.cwd,'results.json'),original=fs.readFileSync(results);
 assert.throws(()=>preparePrivatePdfRender({...f.options,site:'Other'}),/SCOPE_MISMATCH/);
 const mixed=JSON.parse(original);
 mixed.suites.push({...mixed.suites[0],title:'Other'});
 fs.writeFileSync(results,JSON.stringify(mixed));
 assert.throws(()=>preparePrivatePdfRender(f.options),/SCOPE_MISMATCH/);
 fs.writeFileSync(results,original);
 const stage=fs.mkdtempSync(path.join(f.cwd,'.qa-export-'));
 fs.mkdirSync(path.join(stage,'docs'),{mode:0o700});
 fs.copyFileSync(results,path.join(stage,'results.json'));
 fs.copyFileSync(path.join(f.docs,'index.html'),path.join(stage,'docs','index.html'));
 const scope={target:'http://127.0.0.1/',paths:['/cart']};
 const scopePath=path.join(f.cwd,'scope.json'),policyPath=path.join(f.cwd,'policy.json');
 fs.writeFileSync(scopePath,JSON.stringify(scope),{mode:0o600});
 const policy={scope:{tenantId:'fixture',orderId:'order',runId:'run'},testScopePath:scopePath};
 fs.writeFileSync(policyPath,JSON.stringify(policy),{mode:0o600});
 const plan=preparePrivatePdfRender({cwd:stage,site:'Fixture',env:{QA_PRIVATE_RENDER_ROOT:stage,
  QA_PRIVATE_RENDER_SCOPE_DIGEST:delivery.canonicalScopeDigest(scope),QBE_LOCAL_POLICY:policyPath}});
 fs.writeFileSync(policyPath,JSON.stringify({...policy,scope:{...policy.scope,orderId:'other'}}));
 assert.throws(()=>publishPrivatePdfRender(plan,{index:fixturePdf('Safe report')}),/STAGE_CHANGED/);
 assert.equal(fs.existsSync(path.join(stage,'docs','report.pdf')),false);
});
test('PDF batch rejects private text and invalid bytes before writing any file',t=>{
 const f=fixture(t,true),plan=preparePrivatePdfRender(f.options);
 const good=fixturePdf('Safe report'),bad=fixturePdf('password=CANARY_SECRET_VALUE');
 assert.throws(()=>publishPrivatePdfRender(plan,{'index':good,'premium-el':bad,'premium-en':good}),/PRIVACY_REVIEW_REQUIRED/);
 assert.throws(()=>publishPrivatePdfRender(plan,{'index':good,'premium-el':Buffer.from('not a PDF'),'premium-en':good}),/PDF_INVALID/);
 assert.deepEqual(fs.readdirSync(f.docs).filter(n=>n.endsWith('.pdf')),[]);
 assert.throws(()=>publishPrivatePdfRender(plan,{index:good}),/PDF_INVALID/);
});
test('PDF collision preserves existing bytes and successful output is private and exclusive',t=>{
 const f=fixture(t),plan=preparePrivatePdfRender(f.options),pdf=fixturePdf('Safe report');
 const target=path.join(f.docs,'report.pdf');
 fs.writeFileSync(target,'existing',{mode:0o600});
 assert.throws(()=>publishPrivatePdfRender(plan,{index:pdf}),/PDF_EXISTS/);
 assert.equal(fs.readFileSync(target,'utf8'),'existing');
 fs.unlinkSync(target);publishPrivatePdfRender(plan,{index:pdf});
 assert.deepEqual(fs.readFileSync(target),pdf);assert.equal(fs.statSync(target).mode&0o777,0o600);
 assert.throws(()=>publishPrivatePdfRender(plan,{index:pdf}),/PDF_INVALID/);
});
test('PDF renderer uses admitted bytes and blocks network requests',{timeout:60000},async t=>{
 const f=fixture(t);let hits=0;
 const server=createServer((req,res)=>{hits++;res.end('unexpected');});
 await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
 t.after(()=>{server.closeAllConnections();server.close();});
 const url='http://127.0.0.1:'+server.address().port+'/probe';
 fs.writeFileSync(path.join(f.docs,'index.html'),`<!doctype html><html><body><main id="app">Offline report</main>
 <script>fetch('${url}',{mode:'no-cors'}).then(()=>{},()=>{document.querySelector('#app').dataset.ready='true'});</script></body></html>`);
 const env={...process.env,...f.env};
 for(const k of Object.keys(env))if(/^(?:QA_PRIVATE_|QBE_)/.test(k))delete env[k];
 const child=spawn(process.execPath,[path.join(root,'report-pdf.mjs')],{cwd:f.cwd,env,stdio:['ignore','pipe','pipe']});
 let error='';child.stderr.on('data',b=>error+=b.toString());child.stdout.resume();
 const status=await new Promise((resolve,reject)=>{child.once('error',reject);child.once('close',resolve);});
 assert.equal(status,0,error);assert.equal(hits,0);
 const bytes=fs.readFileSync(path.join(f.docs,'report.pdf'));
 assert.equal(bytes.subarray(0,5).toString(),'%PDF-');assert.ok(bytes.subarray(-1024).includes(Buffer.from('%%EOF')));
});

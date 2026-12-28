import fs from 'node:fs';
import path from 'node:path';
import {requirePrivateOutputDirectory,writePrivateReportPdfBundle} from './legacy-private-output.mjs';
import {readPrivateBytes} from './private-record-store.mjs';
import fixtureDelivery from './qbe-delivery.cjs';
import {assertClientDeliveryPdfs,assertClientPdfPrivacy} from './client-artifact-privacy.mjs';
import {renderCheckedPdfVisuals,checkedVisualMetadata} from './verified-pdf-visuals.mjs';

const plans=new WeakMap();
// Fixture exports are opt-in and may only target the explicitly owned private root.
export function preparePrivateFixtureExport(directory, names, env=process.env){
 if(!directory)return null;
 const root=requirePrivateOutputDirectory(directory,{root:env.QA_PRIVATE_LEGACY_OUTPUT_ROOT});
 if(!Array.isArray(names)||!names.length||new Set(names).size!==names.length||
  names.some(name=>!['report.pdf','premium-el.pdf','premium-en.pdf','el','en'].includes(name)))
  throw Error('FIXTURE_EXPORT_NAME_INVALID');
 for(const name of names){
  try{fs.lstatSync(path.join(root,name));throw Error('FIXTURE_EXPORT_EXISTS');}
  catch(error){if(error.code!=='ENOENT')throw error;}
 }
 const plan=Object.freeze({});
 plans.set(plan,{root,names:[...names]});
 return plan;
}

// Publish only checked PDFs and the visual results produced in a private scratch directory.
export function publishPrivateFixtureExport(plan, pdfs, visuals={}){
 if(!plan)return;
 const saved=plans.get(plan);
 if(!saved)throw Error('FIXTURE_EXPORT_PLAN_INVALID');
 const checked={root:requirePrivateOutputDirectory(saved.root,{root:saved.root}),names:saved.names};
 for(const name of checked.names){
  try{fs.lstatSync(path.join(checked.root,name));throw Error('FIXTURE_EXPORT_EXISTS');}
  catch(error){if(error.code!=='ENOENT')throw error;}
 }
 const expected=[...Object.keys(pdfs),...Object.keys(visuals)];
 if(expected.length!==checked.names.length||expected.some(name=>!checked.names.includes(name)))
  throw Error('FIXTURE_EXPORT_NAME_INVALID');
 const created=[];
 try{
  for(const [lang,source] of Object.entries(visuals)){
   if(!['el','en'].includes(lang)||!path.isAbsolute(source))throw Error('FIXTURE_EXPORT_NAME_INVALID');
   requirePrivateOutputDirectory(source,{root:source});
   const pdf=pdfs['premium-'+lang+'.pdf'];
   assertClientPdfPrivacy(pdf);
   const rendered=renderCheckedPdfVisuals(pdf,{dpi:110,synthetic:true});
   try{
    const names=fs.readdirSync(source).sort();
    const expected=[...rendered.names,'visual-checks.json'].sort();
    if(JSON.stringify(names)!==JSON.stringify(expected))throw Error('FIXTURE_EXPORT_FILE_INVALID');
    const entries=[];
    for(const name of rendered.names){
     const bytes=readPrivateBytes(path.join(source,name),16000000);
     const expectedBytes=readPrivateBytes(path.join(rendered.directory,name),16000000);
     if(!bytes.equals(expectedBytes))throw Error('FIXTURE_EXPORT_FILE_INVALID');
     entries.push([name,bytes]);
    }
    const meta=readPrivateBytes(path.join(source,'visual-checks.json'),1000000);
    entries.push(['visual-checks.json',checkedVisualMetadata(meta,lang,rendered.pages)]);
    const target=path.join(checked.root,lang);
    fs.mkdirSync(target,{mode:0o700});created.push(target);
    for(const [name,bytes] of entries)
     fs.writeFileSync(path.join(target,name),bytes,{flag:'wx',mode:0o600});
   }finally{rendered.dispose();}
  }
  writePrivateReportPdfBundle(checked.root,pdfs);
  plans.delete(plan);
 }catch(error){
  for(const dir of created)fs.rmSync(dir,{recursive:true,force:true});
  throw error;
 }
}

// Copy a completed synthetic package into a new private directory. Verify
// its receipt on both sides and never replace an existing package.
export function exportPrivateFixturePackage(source,directory,name,env=process.env){
 if(!directory)return;
 const root=requirePrivateOutputDirectory(directory,{root:env.QA_PRIVATE_LEGACY_OUTPUT_ROOT});
 if(!['checkout','baseline','delivery'].includes(name))throw Error('FIXTURE_EXPORT_NAME_INVALID');
 requirePrivateOutputDirectory(source,{root:source});
 fixtureDelivery.inspectPackage(source);
 const manifest=JSON.parse(readPrivateBytes(path.join(source,'receipt.json'),1000000).toString('utf8'));
 if(manifest.scope?.tenantId!=='fixture'||manifest.scope?.orderId!=='fixture-order'||
  manifest.scope?.runId!=='fixture-run')throw Error('FIXTURE_EXPORT_SCOPE_MISMATCH');
 assertClientDeliveryPdfs(source,manifest);
 const target=path.join(root,name);
 fs.mkdirSync(target,{mode:0o700});
 try{
  for(const file of fs.readdirSync(source)){
   const bytes=readPrivateBytes(path.join(source,file),50000000);
   fs.writeFileSync(path.join(target,file),bytes,{flag:'wx',mode:0o600});
  }
  fixtureDelivery.inspectPackage(target);
 }catch(error){fs.rmSync(target,{recursive:true,force:true});throw error;}
}

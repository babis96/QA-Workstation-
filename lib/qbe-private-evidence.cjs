'use strict';
const path=require('node:path');
const {createPublicKey}=require('node:crypto');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const {validateEvidenceMetadata,sealEvidenceReceipt,verifyEvidenceReceipt}=require('./evidence-receipt.cjs');
function location(destination){
 const target=assertPrivatePath(destination);
 if(path.extname(target)!=='.png'||path.basename(target).length>110)throw Error('QBE_SCREENSHOT_FORMAT');
 return target;
}
// Legacy unscoped screenshots are blocked. The signer is supplied by the
// trusted recorder and the verifier receives its public key separately.
async function capturePrivateScreenshot(page,destination,metadata,signer){
 if(!metadata||!signer?.privateKey||!signer.signerId)throw Error('QBE_SCREENSHOT_SCOPE_REQUIRED');
 const input=validateEvidenceMetadata({...metadata,kind:'screenshot',maskPolicy:'fixture-private-fields-v1'});
 const target=location(destination),root=path.dirname(target);
 const {requirePrivateOutputDirectory,writePrivateBundle}=await import('./legacy-private-output.mjs');
 requirePrivateOutputDirectory(root,{root});
 const {assertFixtureTarget}=await import('./qbe-execution-gateway.mjs');
 const {captureMaskedFixture}=await import('./fixture-screenshot.mjs');
 const targetUrl=assertFixtureTarget(page.url()).href;
 const engine=page.context().browser()?.browserType().name(),viewport=page.viewportSize();
 if(engine!==input.engine||!viewport||viewport.width!==input.viewport.width||viewport.height!==input.viewport.height)
  throw Error('QBE_SCREENSHOT_CONTEXT_MISMATCH');
 const bytes=await captureMaskedFixture(page);
 if(page.url()!==targetUrl)throw Error('QBE_SCREENSHOT_TARGET_CHANGED');
 const receipt=sealEvidenceReceipt(bytes,input,signer);
 writePrivateBundle(root,{[path.basename(target)]:bytes,
  [path.basename(target)+'.receipt.json']:Buffer.from(JSON.stringify(receipt,null,2)+'\n')},
  {root,evidence:{expected:input,trustedKeys:new Map([[signer.signerId,createPublicKey(signer.privateKey)]]),maxAgeMs:60000}});
 return target;
}
async function verifyPrivateScreenshot(destination,options){
 const target=location(destination),root=path.dirname(target);
 const {requirePrivateOutputDirectory}=await import('./legacy-private-output.mjs');
 const {readPrivateBytes,readPrivateJson}=await import('./private-record-store.mjs');
 requirePrivateOutputDirectory(root,{root});
 const bytes=readPrivateBytes(target,16000000),receipt=readPrivateJson(target+'.receipt.json',65536);
 return verifyEvidenceReceipt(bytes,receipt,{...options,
  expected:{...options?.expected,kind:'screenshot',maskPolicy:'fixture-private-fields-v1'}});
}
module.exports={capturePrivateScreenshot,verifyPrivateScreenshot};

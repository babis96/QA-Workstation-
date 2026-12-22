'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const sha=b=>createHash('sha256').update(b).digest('hex');
function inspectPackage(dir){
 dir=assertPrivatePath(dir);
 const read=name=>{const p=assertPrivatePath(path.join(dir,name));const st=fs.lstatSync(p);if(!st.isFile()||st.nlink!==1||st.size>50000000)throw Error('invalid_delivery_file');return fs.readFileSync(p)};
 const receipt=read('receipt.json');
 const manifest=JSON.parse(receipt);
 if(manifest.version!==1||Object.keys(manifest.files||{}).sort().join(',')!=='index.html,report.pdf')throw Error('invalid_manifest');
 for(const name of ['index.html','report.pdf'])if(sha(read(name))!==manifest.files[name])throw Error('delivery_checksum_mismatch');
 return sha(receipt);
}
function requireApproval(store,scope,dir){
 const digest=inspectPackage(dir);
 if(!store.getDeliveryApproval(scope,digest))throw Error('delivery_approval_required');
 return digest;
}
module.exports={inspectPackage,requireApproval};

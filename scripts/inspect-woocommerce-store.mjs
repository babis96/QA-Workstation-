import path from 'node:path';
import fs from 'node:fs';
import {readPrivateJson} from '../lib/private-record-store.mjs';
import {requirePrivateOutputDirectory,writePrivateBundle} from '../lib/legacy-private-output.mjs';
import {createWooReadonlyAdapter} from '../lib/woocommerce-store-readonly.mjs';
const [scopeFile,outFile,...extra]=process.argv.slice(2);
if(!scopeFile||!outFile||extra.length||!path.isAbsolute(scopeFile)||!path.isAbsolute(outFile)){
 console.error('Usage: node scripts/inspect-woocommerce-store.mjs ABS_SCOPE_JSON ABS_NEW_EVIDENCE_JSON');
 process.exit(2);
}
let adapter;
try{
 const root=path.dirname(scopeFile);
 requirePrivateOutputDirectory(root,{root});
 if(path.dirname(outFile)!==root)throw Error('WC_PRIVATE_OUTPUT_REQUIRED');
 try{fs.lstatSync(outFile);throw Error('WC_OUTPUT_EXISTS');}catch(error){if(error.code!=='ENOENT')throw error;}
 const stat=fs.lstatSync(scopeFile);
 if(!stat.isFile()||stat.nlink!==1||(stat.mode&0o077)!==0)throw Error('WC_PRIVATE_SCOPE_REQUIRED');
 const scope=readPrivateJson(scopeFile,65536);
 adapter=createWooReadonlyAdapter(scope);
 const products=[];
 for(const p of scope.products)products.push(await adapter.readProduct(p.id));
 const out=path.basename(outFile);
 writePrivateBundle(root,{[out]:Buffer.from(JSON.stringify({version:1,products,usage:adapter.usage()},null,2)+'\n')},{root});
 console.log('WooCommerce read-only evidence saved.');
}catch(error){
 console.error(/^WC_/.test(error.message||'')?error.message:'WC_PRIVATE_INSPECTION_FAILED');
 process.exitCode=1;
}finally{adapter?.stop();}

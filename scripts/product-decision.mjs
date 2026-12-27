import {productGateDecision} from '../lib/product-gate-attestation.mjs';
const result=productGateDecision();
console.log(JSON.stringify(result,null,2));
process.exitCode=result.status==='VERIFIED_LOCAL'?0:2;

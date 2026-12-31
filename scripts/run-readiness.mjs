// ΤΒ-018 · Προέλεγχος: είναι το site έτοιμο για εκτέλεση; node scripts/run-readiness.mjs https://staging.example.gr [--json]
// Έξοδος 0 = έτοιμο, 3 = μη εκτελέσιμο (συντήρηση, φραγή, μη προσβάσιμο, σφάλμα). Δεν παράγει ευρήματα αγοραστή.
import { createRequire } from 'node:module';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
const require = createRequire(import.meta.url);
const { classifyReadiness } = require('../lib/readiness.cjs');
const url = process.argv[2];
if (!url) { console.error('Χρήση: node scripts/run-readiness.mjs <baseURL> [--json]'); process.exit(2); }
let input;
try {
 const origin=new URL(url).origin;
 input=await withReservedRunner(url,async runner=>{
  const response=await runner.fetch(url,{signal:AbortSignal.timeout(10000)});
  return {status:response.status,headers:Object.fromEntries(response.headers),body:await response.text(),origin};
 },{requireTargetBinding:true});
} catch (e) { input = { error: /^QBE_[A-Z_]+$/.test(e.message||'')?e.message:'REQUEST_UNAVAILABLE' }; }
const out = classifyReadiness(input);
console.log(process.argv.includes('--json') ? JSON.stringify(out) : `${out.runnable ? 'ΕΤΟΙΜΟ' : 'ΜΗ ΕΚΤΕΛΕΣΙΜΟ'} · ${out.state} · ${out.reason}`);
process.exit(out.runnable ? 0 : 3);

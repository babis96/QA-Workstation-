// ΤΒ-018 · Προέλεγχος: είναι το site έτοιμο για εκτέλεση; node scripts/run-readiness.mjs https://staging.example.gr [--json]
// Έξοδος 0 = έτοιμο, 3 = μη εκτελέσιμο (συντήρηση, φραγή, μη προσβάσιμο, σφάλμα). Δεν παράγει ευρήματα αγοραστή.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { classifyReadiness } = require('../lib/readiness.cjs'), { request } = require('../lib/http-checks.cjs');
const url = process.argv[2];
if (!url) { console.error('Χρήση: node scripts/run-readiness.mjs <baseURL> [--json]'); process.exit(2); }
const origin = new URL(url).origin;
let input;
try { const r = await request(url); input = { status: r.status, headers: r.headers, body: r.body, origin, location: r.headers.location || '' }; }
catch (e) { input = { error: e.cause?.code || e.name }; }
const out = classifyReadiness(input);
console.log(process.argv.includes('--json') ? JSON.stringify(out) : `${out.runnable ? 'ΕΤΟΙΜΟ' : 'ΜΗ ΕΚΤΕΛΕΣΙΜΟ'} · ${out.state} · ${out.reason}`);
process.exit(out.runnable ? 0 : 3);
import fs from 'node:fs';
import {digest,sourceDigest} from '../lib/product-gate-verifier.mjs';
console.log(JSON.stringify({manifestSha:digest(fs.readFileSync('config/product-mandatory-gates.json')),sourceSha:sourceDigest(process.cwd())},null,2));

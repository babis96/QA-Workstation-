import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
function argVal(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 && i + 1 < process.argv.length ? process.argv[i + 1] : null;
}
const nonInteractive = process.argv.includes('--non-interactive');
let slug = argVal('--slug') || '';
let name = argVal('--name') || '';
let baseUrl = argVal('--base-url') || '';
let apiProductPath = argVal('--product') || '';
let apiListPath = argVal('--list') || '';
let notFoundPath = argVal('--not-found') || '';
let healthPath = argVal('--health') || '';
if (!nonInteractive) {
  const rl = readline.createInterface({ input, output });
  try {
    if (!slug) slug = (await rl.question('Client slug (px demo-shop): ')).trim();
    if (!name) name = (await rl.question('Client name: ')).trim();
    if (!baseUrl) baseUrl = (await rl.question('Base URL (https://...): ')).trim();
    if (!apiProductPath) apiProductPath = (await rl.question('Sample JSON endpoint [/products/1]: ')).trim();
    if (!apiListPath) apiListPath = (await rl.question('List JSON endpoint [/products?limit=3]: ')).trim();
    if (!notFoundPath) notFoundPath = (await rl.question('404 check endpoint [/products/99999999]: ')).trim();
    if (!healthPath) healthPath = (await rl.question('Health endpoint (empty if none): ')).trim();
  } finally {
    rl.close();
  }
}
slug = (slug || 'demo-shop').trim();
name = (name || slug).trim();
baseUrl = (baseUrl || 'https://fakestoreapi.com').trim();
apiProductPath = (apiProductPath || '/products/1').trim();
apiListPath = (apiListPath || '/products?limit=3').trim();
notFoundPath = (notFoundPath || '/products/99999999').trim();
healthPath = healthPath.trim();
const dir = path.join(process.cwd(), 'engagements', slug);
fs.mkdirSync(dir, { recursive: true });
const cfg = { slug, name, createdAt: new Date().toISOString(), mode: 'readonly', baseUrl, healthPath, checks: { product: apiProductPath, list: apiListPath, notFound: notFoundPath }, gates: { failOnMissingHeaders: false } };
const file = path.join(dir, 'client-config.json');
fs.writeFileSync(file, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
console.log('Saved:', file);

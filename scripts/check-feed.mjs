// ΤΒ-031 · Σύγκριση feed προϊόντων (Google Merchant RSS) με τις σελίδες προϊόντος: τιμή, νόμισμα, διαθεσιμότητα.
// node scripts/check-feed.mjs https://shop.example.gr/feed.xml [--max 20]
// Ζητά μόνο σελίδες του ίδιου origin με το feed. Έξοδος 1 αν βρεθεί ασυμφωνία.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { parseFeed, pageOffer, compareItem } = require('../lib/feed.cjs'), { request } = require('../lib/http-checks.cjs');
const args = process.argv.slice(2), feedUrl = args[0], max = Number(args[args.indexOf('--max') + 1]) || 20;
if (!feedUrl || feedUrl.startsWith('--')) { console.error('Χρήση: node scripts/check-feed.mjs <feedUrl> [--max 20]'); process.exit(2); }
const origin = new URL(feedUrl).origin, feed = await request(feedUrl);
if (feed.status !== 200) { console.error(`ΛΑΘΟΣ · το feed απάντησε ${feed.status}`); process.exit(1); }
const items = parseFeed(feed.body);
if (!items.length) { console.error('ΛΑΘΟΣ · το feed δεν περιέχει προϊόντα'); process.exit(1); }
let errors = 0;
for (const it of items.slice(0, max)) {
  let r;
  try { if (new URL(it.link).origin !== origin) { console.log(`ΠΡΟΣΟΧΗ · FEED-LINK-OFF-ORIGIN ${it.id}`); continue; } const p = await request(it.link); r = compareItem(it, p.status < 400 ? pageOffer(p.body) : null, p.status); }
  catch { r = { errors: [`FEED-LINK-UNREACHABLE ${it.id}`], warnings: [] }; }
  r.warnings.forEach(w => console.log('ΠΡΟΣΟΧΗ · ' + w)); r.errors.forEach(e => { errors++; console.log('ΛΑΘΟΣ · ' + e); });
}
console.log(errors ? `ΑΣΥΜΦΩΝΙΕΣ: ${errors}` : `Συμφωνία feed και σελίδων (${Math.min(items.length, max)} προϊόντα).`);
process.exit(errors ? 1 : 0);
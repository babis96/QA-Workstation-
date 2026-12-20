'use strict';
// ΤΒ-031 · Ακεραιότητα feed προϊόντων (Google Merchant RSS): σύγκριση τιμής, νομίσματος και διαθεσιμότητας με τη σελίδα προϊόντος.
// Διαβάζει δεδομένα JSON-LD από το HTML της σελίδας (όχι από JavaScript που εκτελείται στον browser).
const tag = (s, name) => { const m = s.match(new RegExp(`<${name}>\\s*(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?\\s*</${name}>`, 'i')); return m ? m[1].trim() : ''; };
function money(s) { const m = String(s || '').match(/(-?\d+(?:[.,]\d+)?)\s*([A-Z]{3})?/); return m ? { cents: Math.round(parseFloat(m[1].replace(',', '.')) * 100), currency: m[2] || '' } : null; }
const avail = s => { const v = String(s || '').toLowerCase().replace(/[\s_-]+/g, ''); return /outofstock|soldout/.test(v) ? 'out_of_stock' : /instock/.test(v) ? 'in_stock' : /preorder/.test(v) ? 'preorder' : /backorder/.test(v) ? 'backorder' : v; };

function parseFeed(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map(m => {
    const it = m[1], sale = money(tag(it, 'g:sale_price'));
    return { id: tag(it, 'g:id') || tag(it, 'id'), link: tag(it, 'link') || tag(it, 'g:link'), price: money(tag(it, 'g:price')), sale, availability: avail(tag(it, 'g:availability')) };
  });
}

function pageOffer(html) {
  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let data; try { data = JSON.parse(m[1]); } catch { continue; }
    const stack = [].concat(data);
    while (stack.length) {
      const o = stack.pop(); if (!o || typeof o !== 'object') continue;
      if (Array.isArray(o)) { stack.push(...o); continue; }
      if (o['@graph']) stack.push(...[].concat(o['@graph']));
      if ([].concat(o['@type'] || []).includes('Product') && o.offers) {
        const f = [].concat(o.offers)[0] || {}, price = f.price ?? f.lowPrice;
        return { price: price === undefined ? null : money(String(price)), currency: f.priceCurrency || '', availability: avail(f.availability) };
      }
    }
  }
  return null;
}

function compareItem(item, page, status = 200) {
  const errors = [], warnings = [], id = item.id || item.link;
  if (status >= 400) return { errors: [`FEED-LINK-${status} ${id}`], warnings };
  if (!page) return { errors, warnings: [`FEED-NO-STRUCTURED-DATA ${id}`] };
  const want = item.sale || item.price;
  if (want && page.price && want.cents !== page.price.cents) errors.push(`FEED-PRICE-MISMATCH ${id} feed ${(want.cents / 100).toFixed(2)} σελίδα ${(page.price.cents / 100).toFixed(2)}`);
  const cur = (want && want.currency) || '';
  if (cur && page.currency && cur !== page.currency) errors.push(`FEED-CURRENCY-MISMATCH ${id} feed ${cur} σελίδα ${page.currency}`);
  if (item.availability && page.availability && item.availability !== page.availability) errors.push(`FEED-AVAILABILITY-MISMATCH ${id} feed ${item.availability} σελίδα ${page.availability}`);
  return { errors, warnings };
}

module.exports = { parseFeed, pageOffer, compareItem, money };
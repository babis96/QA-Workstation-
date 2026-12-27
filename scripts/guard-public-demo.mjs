import fs from 'node:fs';
const cfg = JSON.parse(fs.readFileSync('sites.json','utf8'));
const sites = cfg.sites;
const allowed = new Set(['name','baseURL','search','searchTerm','product','addToCart','cartPath','pages']);
if (!Array.isArray(sites) || sites.length !== 1 || sites[0].baseURL !== 'https://practicesoftwaretesting.com' ||
    sites[0].name !== 'practicesoftwaretesting.com' || Object.keys(sites[0]).some(k=>!allowed.has(k)) || process.env.SITE_URL || process.env.QA_USER || process.env.QA_PASS || process.env.QA_SITES)
  throw Error('Public workflow accepts the demo site only. Run customer QA locally or in a private repository.');
for (const p of sites[0].pages || []) for (const url of [p.path,p.finalPath,...(p.links || []).map(x=>x.path)].filter(Boolean))
  if (new URL(url,sites[0].baseURL).origin !== sites[0].baseURL) throw Error('External target in public demo scope');
console.log('Public demo scope verified');

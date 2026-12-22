import fs from 'node:fs';
let s=fs.readFileSync('dashboard/server.mjs','utf8'); if(!s.includes('/portal/onboarding.html')){ s=s.replace('/api/brand', '/portal/onboarding.html'); }
fs.writeFileSync('dashboard/server.mjs', s, 'utf8'); console.log('PATCHED_SERVER_OK');

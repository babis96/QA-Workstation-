import { DatabaseSync } from 'node:sqlite';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { graphqlExampleUrl } from './graphql-example.mjs';

export const fixturePaths=Object.freeze(['/','/about','/missing','/api/items','/graphql','/events','/records','/workflow','/ai','/studio','/stack/ui','/stack/ui-stale','/stack/api','/stack/api-stale','/stack/data',
  '/site','/site/en','/site/el','/site/sitemap.xml']);
export async function startOwnedFixture(port=0){
  if(!Number.isInteger(port)||port<0||port>65535)throw Error('UQA_PORT');
  const db=new DatabaseSync(':memory:');
  db.exec("CREATE TABLE stack(id TEXT PRIMARY KEY,owner TEXT NOT NULL,amountCents INTEGER NOT NULL,status TEXT NOT NULL);"+
    "INSERT INTO stack VALUES('record1','team1',1250,'active')");
  const server=createServer((req,res)=>{
    res.setHeader('cache-control','no-store');
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
    const url=new URL(req.url,'http://127.0.0.1');
    if(req.url==='/site/sitemap.xml'){
      res.setHeader('content-type','application/xml');
      const base='http://127.0.0.1:'+server.address().port;
      return res.end('<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
        ['/site/en','/site/el'].map(p=>'<url><loc>'+base+p+'</loc></url>').join('')+'</urlset>');
    }
    if(['/site','/site/en','/site/el'].includes(req.url)){
      res.setHeader('content-type','text/html; charset=utf-8');
      const lang=req.url==='/site/el'?'el':'en';
      return res.end('<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+
        (lang==='el'?'/site/el':'/site/en')+'"></head><body><main>'+
        '<a href="/site/en">English</a><a href="/site/el">Greek</a>'+
        '<a href="https://outside.example/">External</a><a href="/site/en?preview=1">Preview</a></main></body></html>');
    }
    if(['/stack/ui','/stack/ui-stale','/stack/api','/stack/api-stale','/stack/data'].includes(req.url)){
      const row={...db.prepare('SELECT id,owner,amountCents,status FROM stack WHERE id=?').get('record1')};
      if(req.url.endsWith('-stale'))row.amountCents=1200;
      if(req.url.startsWith('/stack/ui')){
        res.setHeader('content-type','text/html; charset=utf-8');
        return res.end('<!doctype html><html lang="en"><title>Record</title><main>'+
          Object.entries(row).map(([field,value])=>'<output data-field="'+field+'">'+value+'</output>').join('')+
          '</main></html>');
      }
      res.setHeader('content-type','application/json');return res.end(JSON.stringify(row));
    }
    if(url.pathname==='/graphql'){
      const result=graphqlExampleUrl(url.href);
      res.setHeader('content-type','application/json');
      if(!result){res.writeHead(400);return res.end(JSON.stringify({errors:[{message:'Unsupported operation'}]}));}
      return res.end(JSON.stringify(result));
    }
    if(req.url==='/api/items'){
      res.setHeader('content-type','application/json');
      return res.end(JSON.stringify({items:[{id:'sample1',amount:1250,currency:'EUR'}]}));
    }
    res.setHeader('content-type','text/html; charset=utf-8');
    if(req.url==='/')return res.end('<!doctype html><html lang="en"><title>QA fixture</title><main><h1>QA fixture</h1><a href="/about">About</a><a href="/missing">Missing</a><form><label>Email<input type="email" required></label></form></main></html>');
    if(req.url==='/studio')return res.end(`<!doctype html><html lang="en"><title>Studio fixture</title><main>
      <h1>Account request</h1><label>Name <input data-testid="name" data-uqa-variable="name"></label>
      <label>Team <select data-testid="team" data-uqa-variable="team"><option value="sales">Sales</option>
      <option value="support">Support</option></select></label>
      <label><input type="checkbox" data-testid="terms"> Accept</label>
      <button type="button" data-testid="submit">Submit</button><p data-testid="result" hidden></p>
      </main><script>
      document.querySelector('[data-testid="submit"]').onclick=()=>{
        const result=document.querySelector('[data-testid="result"]');
        result.textContent=document.querySelector('[data-testid="terms"]').checked?'Request accepted':'Terms required';
        result.hidden=false;
      };
      </script></html>`);
    if(req.url==='/about')return res.end('<!doctype html><html lang="en"><title>About</title><main><h1>About</h1><a href="/">Home</a></main></html>');
    res.writeHead(404);res.end('Fixture resource not found');
  });
  try{server.listen(port,'127.0.0.1');await once(server,'listening');}
  catch(error){db.close();throw error;}
  return {origin:'http://127.0.0.1:'+server.address().port,
    close:()=>new Promise(resolve=>{server.close(()=>{db.close();resolve();});server.closeAllConnections();})};
}

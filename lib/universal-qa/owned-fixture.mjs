import { createServer } from 'node:http';
import { once } from 'node:events';
import { graphqlExampleUrl } from './graphql-example.mjs';

export const fixturePaths=Object.freeze(['/','/about','/missing','/api/items','/graphql','/events','/records','/workflow','/ai','/studio']);
export async function startOwnedFixture(port=0){
  if(!Number.isInteger(port)||port<0||port>65535)throw Error('UQA_PORT');
  const server=createServer((req,res)=>{
    res.setHeader('cache-control','no-store');
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
    const url=new URL(req.url,'http://127.0.0.1');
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
  server.listen(port,'127.0.0.1');await once(server,'listening');
  return {origin:'http://127.0.0.1:'+server.address().port,
    close:()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections();})};
}

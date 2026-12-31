// An owned, ephemeral loopback laboratory. It cannot target a merchant or production.
import {createServer} from 'node:http';
import {randomBytes,randomUUID,createPublicKey,KeyObject,verify} from 'node:crypto';

const labs=new WeakMap();
const fail=code=>{throw Error(code);};
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&
 Object.keys(v).sort().join(',')===keys.slice().sort().join(',');
const scopeKeys=['tenantId','orderId','runId'];
const effects='isolated-no-reservations-messages-recovery-payments';
const actions=['cart-read','cart-add','checkout-preview','cart-remove'];
// Fixed field order prevents ambiguous signed representations.
export function ownedCartGrantBytes(p){
 return Buffer.from(JSON.stringify([p.version,p.labId,p.origin,...scopeKeys.map(k=>p.scope?.[k]),
  p.sku,p.variant,p.quantity,p.effects,p.actions,p.nonce,p.issuedAt,p.expiresAt,p.maxRequests,p.durationMs]));
}

export async function createOwnedCartLab({scope,approverPublicKey,fault=null}={}){
 if(!exact(scope,scopeKeys)||!scopeKeys.every(k=>id(scope[k]))||
  ![null,'lost-add-response','wrong-quantity','cleanup-fails'].includes(fault))fail('CART_LAB_CONFIG_INVALID');
 let key;try{key=approverPublicKey instanceof KeyObject&&approverPublicKey.type==='public'?approverPublicKey:createPublicKey(approverPublicKey);}catch{fail('CART_LAB_KEY_INVALID');}
 if(key.asymmetricKeyType!=='ed25519')fail('CART_LAB_KEY_INVALID');
 const frozenScope=Object.freeze({...scope}),labId=randomUUID(),secret=randomBytes(32).toString('hex');
 const lines=[{sku:'existing',variant:'standard',quantity:1,owner:null}],used=new Set();
 const state={scope:frozenScope,key,labId,secret,lines,used,active:null,stopped:false,closed:false,
  adds:0,removes:0,requests:0,fault};
 const server=createServer(async(req,res)=>{
  const reply=(status,data)=>{if(!res.destroyed){res.writeHead(status,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify(data));}};
  try{
   const a=state.active;
   if(!a||state.stopped||state.closed||req.headers['x-qa-lab']!==secret||
    req.headers['x-qa-session']!==a.nonce||Date.now()>=a.deadline||a.requests>=a.maxRequests)
    return reply(403,{error:'CART_LAB_REQUEST_DENIED'});
   a.requests++;state.requests++;
   const route=req.method+' '+req.url;
   if(route==='GET /cart')return reply(200,{lines});
   if(route==='GET /checkout/preview')return reply(200,{submitted:false,identityCollected:false,paymentIntent:false,lines});
   if(route!=='POST /cart/items'&&route!=='DELETE /cart/items')return reply(405,{error:'ACTION_BLOCKED'});
   let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>1024)return reply(413,{error:'BODY_LIMIT'});}
   let input;try{input=JSON.parse(body);}catch{return reply(400,{error:'BODY_INVALID'});}
   if(!exact(input,['sku','variant','quantity'])||input.sku!==a.sku||input.variant!==a.variant||input.quantity!==a.quantity)
    return reply(403,{error:'ITEM_SCOPE_MISMATCH'});
   if(route==='POST /cart/items'){
    if(a.added||lines.some(l=>l.sku===a.sku&&l.variant===a.variant))return reply(409,{error:'DUPLICATE_ADD'});
    a.added=true;state.adds++;
    lines.push({...input,quantity:state.fault==='wrong-quantity'?input.quantity+1:input.quantity,owner:a.nonce});
    if(state.fault==='lost-add-response'){req.socket.destroy();return;}
    return reply(200,{added:true});
   }
   const index=lines.findIndex(l=>l.owner===a.nonce&&l.sku===a.sku&&l.variant===a.variant);
   if(index<0||a.removed)return reply(409,{error:'NOT_OWNED'});
   if(state.fault==='cleanup-fails')return reply(500,{error:'CLEANUP_FAILED'});
   a.removed=true;state.removes++;lines.splice(index,1);return reply(200,{removed:true});
  }catch{return reply(500,{error:'CART_LAB_ERROR'});}
 });
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 state.origin='http://127.0.0.1:'+server.address().port;
 const handle=Object.freeze({labId,origin:state.origin,
  snapshot:()=>({lines:structuredClone(lines),adds:state.adds,removes:state.removes,requests:state.requests}),
  stop:()=>{state.stopped=true;state.active?.controller.abort();},
  close:async()=>{state.closed=true;state.active?.controller.abort();labs.delete(handle);
   server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}});
 labs.set(handle,state);return handle;
}

export async function runOwnedCartJourney(handle,grant){
 const s=labs.get(handle),p=grant?.payload,now=Date.now();
 if(!s||s.closed||s.stopped||s.active)fail('CART_LAB_UNAVAILABLE');
 if(!exact(grant,['payload','signature'])||!exact(p,['version','labId','origin','scope','sku','variant','quantity',
  'effects','actions','nonce','issuedAt','expiresAt','maxRequests','durationMs'])||
  p.version!==1||p.labId!==s.labId||p.origin!==s.origin||!exact(p.scope,scopeKeys)||
  !scopeKeys.every(k=>p.scope[k]===s.scope[k])||!id(p.sku)||!id(p.variant)||
  !Number.isSafeInteger(p.quantity)||p.quantity<1||p.quantity>2||p.effects!==effects||
  JSON.stringify(p.actions)!==JSON.stringify(actions)||typeof p.nonce!=='string'||!/^[a-f0-9]{32}$/.test(p.nonce)||
  ![p.issuedAt,p.expiresAt,p.maxRequests,p.durationMs].every(Number.isSafeInteger)||
  p.issuedAt>now||p.expiresAt<=now||p.expiresAt-p.issuedAt>60000||
  p.maxRequests<7||p.maxRequests>10||p.durationMs<100||p.durationMs>30000)
  fail('CART_GRANT_SCOPE_INVALID');
 let valid=false;
 try{const sig=Buffer.from(grant.signature,'base64');valid=sig.length===64&&sig.toString('base64')===grant.signature&&
  verify(null,ownedCartGrantBytes(p),s.key,sig);}catch{}
 if(!valid)fail('CART_GRANT_SIGNATURE_INVALID');
 if(s.used.has(p.nonce))fail('CART_GRANT_REPLAY');
 s.used.add(p.nonce);
 const controller=new AbortController(),deadline=Math.min(p.expiresAt,now+p.durationMs);
 const a={nonce:p.nonce,sku:p.sku,variant:p.variant,quantity:p.quantity,maxRequests:p.maxRequests,deadline,
  requests:0,controller,added:false,removed:false};
 s.active=a;
 const timer=setTimeout(()=>controller.abort(),Math.max(1,deadline-Date.now()));
 const item={sku:p.sku,variant:p.variant,quantity:p.quantity};
 const request=async(method,route,body)=>{
  if(s.stopped||controller.signal.aborted||Date.now()>=deadline)fail('CART_LAB_STOPPED');
  const r=await fetch(s.origin+route,{method,redirect:'error',signal:controller.signal,
   headers:{'x-qa-lab':s.secret,'x-qa-session':a.nonce,...(body?{'content-type':'application/json'}:{})},
   ...(body?{body:JSON.stringify(body)}:{})});
  if(!r.ok)fail('CART_LAB_HTTP_'+r.status);
  return r.json();
 };
 let error=null,mutationAttempted=false,cleaned=false,preview=false;
 try{
  const before=await request('GET','/cart');
  if(before.lines.some(l=>l.sku===item.sku&&l.variant===item.variant))fail('CART_ITEM_ALREADY_PRESENT');
  mutationAttempted=true;
  try{await request('POST','/cart/items',item);}catch{fail('CART_MUTATION_UNCERTAIN');} // Never retry.
  const after=await request('GET','/cart');
  const owned=after.lines.filter(l=>l.owner===a.nonce);
  if(owned.length!==1||owned[0].sku!==item.sku||owned[0].variant!==item.variant||
   owned[0].quantity!==item.quantity||after.lines.length!==before.lines.length+1)fail('CART_DELTA_MISMATCH');
  const checkout=await request('GET','/checkout/preview');
  if(checkout.submitted!==false||checkout.identityCollected!==false||checkout.paymentIntent!==false||
   JSON.stringify(checkout.lines)!==JSON.stringify(after.lines))fail('CHECKOUT_BOUNDARY_MISMATCH');
  preview=true;
 }catch(e){error=e;}
 // Reconcile only the line owned by this grant. A failed cleanup is an incident.
 if(mutationAttempted){
  try{
   const current=await request('GET','/cart'),owned=current.lines.filter(l=>l.owner===a.nonce);
   if(owned.length===1&&owned[0].sku===item.sku&&owned[0].variant===item.variant){
    await request('DELETE','/cart/items',item);
    const final=await request('GET','/cart');
    cleaned=!final.lines.some(l=>l.owner===a.nonce);
   }else if(!owned.length&&!a.added)cleaned=true;
  }catch{}
 }
 clearTimeout(timer);s.active=null;
 if(mutationAttempted&&!cleaned){s.stopped=true;fail('CART_CLEANUP_INCIDENT');}
 if(error)throw error;
 return {status:'observed',cartDeltaVerified:true,checkoutPreviewVerified:preview,cleanupVerified:cleaned,
  requests:a.requests,synthetic:true};
}

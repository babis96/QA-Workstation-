// A small DOM model for exercising the serialized inspection logic in Node.
// Browser integration is tested separately with Playwright.
import vm from 'node:vm';
export function selectorPage(specs,url='http://127.0.0.1:1234/cart'){
 class Element{
  constructor(tag,attrs={},text='',parent=null){this.localName=tag;this.attrs=attrs;this.textContent=text;
   this.parentElement=parent;this.id=attrs.id||'';this.type=attrs.type||(tag==='button'?'submit':tag==='input'?'text':'');
   this.isConnected=true;this.labels=[];this.index=elements.length;elements.push(this);}
  getAttribute(k){return this.attrs[k]??null;}
  hasAttribute(k){return Object.hasOwn(this.attrs,k);}
  contains(other){for(let n=other;n;n=n.parentElement)if(n===this)return true;return false;}
  matches(selector){return selector===':disabled'?this.hasAttribute('disabled'):matches(this,selector);}
  closest(selector){
   for(let n=this;n;n=n.parentElement){
    if(selector==='[hidden],[inert]'&&(n.hasAttribute('hidden')||n.hasAttribute('inert')))return n;
    if(selector==='[aria-disabled="true"]'&&n.getAttribute('aria-disabled')==='true')return n;
    if(selector.startsWith('a,button,')&&['a','button','input','select','textarea'].includes(n.localName))return n;
   }return null;
  }
  getClientRects(){return [this.getBoundingClientRect()];}
  getBoundingClientRect(){const left=this.index*40;return {left,right:left+30,top:10,bottom:40,width:30,height:30};}
 }
 const elements=[];
 function matches(e,s){
  if(/^#[a-zA-Z0-9_-]+$/.test(s))return e.id===s.slice(1);
  if(['input','button','select','a','form','div'].includes(s))return e.localName===s;
  throw Error('invalid selector');
 }
 for(const s of specs)new Element(s.tag,s.attrs,s.text,s.parent===undefined?null:elements[s.parent]);
 const document={
  querySelectorAll(s){return elements.filter(e=>matches(e,s));},
  getElementById(id){return elements.find(e=>e.id===id)||null;},
  elementFromPoint(x){const e=elements.find(n=>x>=n.index*40&&x<n.index*40+30);return e?.attrs.covered?elements[0]:e;}
 };
 const context={Element,document,innerWidth:1000,innerHeight:800,CSS:{escape:s=>s},
  getComputedStyle:e=>({display:e.attrs.hiddenStyle?'none':'block',visibility:'visible',opacity:'1'})};
 return {url:()=>url,async evaluate(fn,args){
  return structuredClone(vm.runInNewContext('('+fn.toString()+')(args)',{...context,args}));
 },locator(s){return {count:async()=>document.querySelectorAll(s).length};}};
}

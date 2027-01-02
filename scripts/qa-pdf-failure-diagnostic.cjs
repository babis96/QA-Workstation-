'use strict';
// Capture only a classification if the existing privacy guard rejects a PDF.
const original=Buffer.prototype.toString, NativeError=Error;
const banned=new Set(['OpenAction','AA','Launch','SubmitForm','ImportData','GoToR','GoToE','RichMedia','XFA','AcroForm']);
let lastPdf=null;
function contextAt(s,position){
 let state='syntax',depth=0;
 for(let i=0;i<position;i++){
  const c=s[i],next=s[i+1];
  if(state==='literal'){
   if(c==='\\'){i++;if(s[i]==='\r'&&s[i+1]==='\n')i++;continue;}
   if(c==='(')depth++;
   if(c===')'&&--depth===0)state='syntax';
   continue;
  }
  if(state==='comment'){if(c==='\r'||c==='\n')state='syntax';continue;}
  if(state==='hex'){if(c==='>')state='syntax';continue;}
  if(c==='%'){state='comment';continue;}
  if(c==='('){state='literal';depth=1;continue;}
  if(c==='<'){if(next==='<'){i++;continue;}state='hex';continue;}
  if((c==='\r'||c==='\n')&&/^\r?\nstream\r?\n/.test(s.slice(i,i+12))){
   const start=s.indexOf('stream',i)+6, end=s.indexOf('endstream',start);
   if(end<0||position<end)return 'stream';
   i=end+8;
  }
 }
 return state;
}
Buffer.prototype.toString=function(...args){
 const s=Reflect.apply(original,this,args);
 if(args[0]==='latin1'&&s.startsWith('%PDF-'))lastPdf=s;
 return s;
};
function classify(){
 if(!lastPdf)return;
 const s=lastPdf,hits=[];
 const delimiters='\\x00\\x09\\x0a\\x0c\\x0d\\x20()<>\\[\\]{}\\/%';
 for(const m of s.matchAll(new RegExp('/([^'+delimiters+']+)','g'))){
  const name=m[1].replace(/#([0-9a-f]{2})/gi,(_,hex)=>String.fromCharCode(parseInt(hex,16)));
  if(!banned.has(name))continue;
  const after=s.slice(m.index+m[0].length).trimStart();
  const kind=after.startsWith('<<')?'dictionary':/^\d+\s+\d+\s+R\b/.test(after)?'reference':
   after.startsWith('[')?'array':after.startsWith('(')?'literal':after.startsWith('<')?'hex':
   after.startsWith('/')?'name':/^\d/.test(after)?'number':'other';
  const context=contextAt(s,m.index),object=s.slice(Math.max(0,s.lastIndexOf('endobj',m.index)),m.index);
  const type=/\/Type\s*\/Page\b/.test(object)?'page':/\/Type\s*\/Catalog\b/.test(object)?'catalog':
   /\/Type\s*\/Annot\b|\/Subtype\s*\/Link\b/.test(object)?'annotation':'other';
  hits.push({name,context,after:kind,object:type});
 }
 process.stderr.write('PDF_DIAG '+JSON.stringify({bytes:s.length,hits})+'\n');
}
function inspect(args){
 if(args[0]==='CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PDF_ACTIVE_ACTION'){
  try{classify();}catch{}
 }
}
globalThis.Error=new Proxy(NativeError,{
 apply(target,receiver,args){inspect(args);return Reflect.apply(target,receiver,args);},
 construct(target,args,newTarget){inspect(args);return Reflect.construct(target,args,newTarget);}
});

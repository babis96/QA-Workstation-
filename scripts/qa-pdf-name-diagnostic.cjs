'use strict';
// Diagnostic only. Observe the same conservative scan without changing its decision.
const original=Buffer.prototype.toString;
const banned=new Set(['OpenAction','AA','Launch','SubmitForm','ImportData','GoToR','GoToE','RichMedia','XFA','AcroForm']);
Buffer.prototype.toString=function(...args){
 const value=Reflect.apply(original,this,args);
 if(args[0]!=='latin1'||!value.startsWith('%PDF-'))return value;
 const delimiters='\\x00\\x09\\x0a\\x0c\\x0d\\x20()<>\\[\\]{}\\/%';
 const hits=[];
 for(const m of value.matchAll(new RegExp('/([^'+delimiters+']+)','g'))){
  const name=m[1].replace(/#([0-9a-f]{2})/gi,(_,hex)=>String.fromCharCode(parseInt(hex,16)));
  if(!banned.has(name))continue;
  const before=value.slice(0,m.index);
  const streamStart=Array.from(before.matchAll(/\r?\nstream\r?\n/g)).at(-1)?.index??-1;
  const streamEnd=Array.from(before.matchAll(/\r?\nendstream\b/g)).at(-1)?.index??-1;
  hits.push({name,location:streamStart>streamEnd?'possible-stream':'outside-stream'});
 }
 if(hits.length&&new Error().stack.includes('assertPassivePdfNames'))
  process.stderr.write('PDF_DIAG '+JSON.stringify({bytes:this.length,hits})+'\n');
 return value;
};

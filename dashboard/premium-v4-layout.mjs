// Frozen visual components for the Canva V4 report design.
const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mark=(color)=>'<svg class="brand-mark" viewBox="0 0 32 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M1 22H31M4 22V15M11 22V9M18 22V13M25 22V3M31 22V16" fill="none" stroke="'+color+'" stroke-width="1.8" stroke-linecap="square"/></svg>';
export const brandMarkup=color=>'<span class="brand-lockup">'+mark(color)+'<span>QA WORKSTATION</span></span>';
export function tickGauge({coverage,score,scoreText,label,detail}){
 const ticks=(count,outer,value,active)=>{
  const radius=outer?101:83,inside=outer?91:71;
  return Array.from({length:count},(_,i)=>{
   const a=(135+270*i/(count-1))*Math.PI/180;
   const xy=r=>[104+r*Math.cos(a),104+r*Math.sin(a)].map(n=>n.toFixed(2));
   const [x1,y1]=xy(inside),[x2,y2]=xy(radius);
   return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(i<Math.round(value*count/100)?active:'#293E59')+'" stroke-width="'+(outer?3:1.35)+'"/>';
  }).join('');
 };
 return '<div class="gauge" aria-label="'+esc(label+' '+scoreText+' · '+detail)+'"><svg viewBox="0 0 208 208" aria-hidden="true">'+ticks(40,true,coverage,'#9DB2D6')+ticks(100,false,score,'#FFFFFF')+'</svg><div class="gauge-label"><strong>'+esc(scoreText)+'</strong><span>'+esc(label)+'</span><small>'+esc(detail)+'</small></div></div>';
}
// CSS string literals in page margin boxes must never contain a closing style tag.
export const cssString=value=>JSON.stringify(String(value).replace(/[\u0000-\u001f\u007f]+/g,' ')).replace(/</g,'\\3c ').replace(/>/g,'\\3e ');
export function runningPages({title,client,groups,synthetic,reference}){
 const names=groups.map((section,i)=>{
  const header=cssString([title,client,section].join(' · '));
  return '@page report'+i+'{'+(i===0?'margin:0 0 22mm;@top-left{content:none}@top-right{content:none}@bottom-left{margin-left:15mm}@bottom-right{margin-right:15mm}':'@top-right{content:'+header+'}')+'}';
 }).join('');
 const footer=cssString('QA WORKSTATION'+(synthetic?' · SYNTHETIC DEMO':'')+' · '+reference);
 // The same mark is used in page margins and the cover.
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="32" height="24" viewBox="0 0 32 24"><path d="M1 22H31M4 22V15M11 22V9M18 22V13M25 22V3M31 22V16" fill="none" stroke="#0B1F3A" stroke-width="1.8"/></svg>';
 const logo='data:image/svg+xml,'+encodeURIComponent(svg);
 return '@page{@top-left{content:url("'+logo+'") "  QA WORKSTATION"}@bottom-left{content:'+footer+'}}'+names+
  groups.map((_,i)=>'.page-group[data-page-group="'+i+'"]{page:report'+i+'}').join('');
}

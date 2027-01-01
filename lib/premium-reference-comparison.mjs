import {createHash} from 'node:crypto';

export const V4_REFERENCE_SHA256='e13bf6b1456a74122585f22e6fe1ac3856284888843727430a01f2fbbb740746';
export const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');

export function parsePpm(bytes) {
 if (!Buffer.isBuffer(bytes)) throw Error('PPM_INVALID');
 const header=/^P6\s+(\d+)\s+(\d+)\s+255\s/.exec(bytes.subarray(0,100).toString('latin1'));
 if (!header) throw Error('PPM_INVALID');
 const [width,height]=header.slice(1).map(Number);
 if (!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||
     width*height>4000000||bytes.length!==header[0].length+width*height*3) throw Error('PPM_INVALID');
 return {width,height,rgb:bytes.subarray(header[0].length)};
}

function colorClass(r,g,b) {
 if (r<55&&g<85&&b<125&&b>r) return 'navy';
 if (r>110&&r>g*1.6&&r>b*1.5) return 'red';
 if (g>65&&g>r*1.25&&g>b*1.1) return 'green';
 return null;
}

// Color bounds and pixel differences are diagnostics. Text, antialiasing and
// rasterization also affect them, so they cannot grant visual approval.
export function comparePpm(reference,candidate) {
 const a=parsePpm(reference),b=parsePpm(candidate);
 if(a.width!==b.width||a.height!==b.height)throw Error('PPM_DIMENSIONS_DIFFER');
 const bounds=()=>Object.fromEntries(['navy','red','green'].map(k=>[k,null]));
 const left=bounds(),right=bounds();
 function include(out,kind,x,y) {
  if(!kind)return;
  const box=out[kind];
  if(!box){out[kind]={left:x,top:y,right:x,bottom:y,pixels:1};return;}
  box.left=Math.min(box.left,x);box.right=Math.max(box.right,x);
  box.top=Math.min(box.top,y);box.bottom=Math.max(box.bottom,y);box.pixels++;
 }
 let changed=0,absolute=0;
 for(let i=0;i<a.rgb.length;i+=3){
  const x=(i/3)%a.width,y=Math.floor(i/3/a.width);
  const [ar,ag,ab]=[a.rgb[i],a.rgb[i+1],a.rgb[i+2]];
  const [br,bg,bb]=[b.rgb[i],b.rgb[i+1],b.rgb[i+2]];
  const delta=Math.abs(ar-br)+Math.abs(ag-bg)+Math.abs(ab-bb);
  absolute+=delta;if(delta>24)changed++;
  include(left,colorClass(ar,ag,ab),x,y);include(right,colorClass(br,bg,bb),x,y);
 }
 const pixels=a.width*a.height;
 return {width:a.width,height:a.height,changedPixels:changed,totalPixels:pixels,
  changedFraction:Number((changed/pixels).toFixed(6)),
  meanAbsoluteChannelDifference:Number((absolute/(pixels*3)).toFixed(4)),
  exactPixelMatch:absolute===0,colorBounds:{reference:left,candidate:right}};
}

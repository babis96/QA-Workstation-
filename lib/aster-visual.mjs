import {createHash} from 'node:crypto';
import {validateOrigin} from './aster-arena.mjs';
export const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');
export function referenceUrl(value,origin,targets){
  origin=validateOrigin(origin);
  const u=new URL(value);
  if(u.origin!==origin||u.username||u.password||u.search||u.hash||
    !/^\/arena\/t\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(u.pathname)||
    targets.some(t=>t.url===u.href))throw Error('Use a separate, approved clean Aster target as reference');
  return u.href;
}
export function visualThreshold(value='0.02'){
  const n=Number(value);
  if(!Number.isFinite(n)||n<0||n>0.1||String(value).trim()==='')throw Error('Threshold must be between 0 and 0.1');
  return n;
}
// PNGs are decoded by the selected browser. Differences above 16 per channel
// count towards the ratio. This produces a review image without extra packages.
export async function comparePng(page,reference,actual,threshold){
  return page.evaluate(async({a,b,threshold})=>{
    const load=data=>new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src='data:image/png;base64,'+data;});
    const [x,y]=await Promise.all([load(a),load(b)]);
    if(x.width!==y.width||x.height!==y.height)throw Error('Screenshot dimensions differ');
    const canvas=()=>{const c=document.createElement('canvas');c.width=x.width;c.height=x.height;return c;};
    const c=canvas(),ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(x,0,0);
    const left=ctx.getImageData(0,0,c.width,c.height).data;
    ctx.clearRect(0,0,c.width,c.height);ctx.drawImage(y,0,0);
    const right=ctx.getImageData(0,0,c.width,c.height).data;
    const diff=ctx.createImageData(c.width,c.height);let changed=0;
    for(let i=0;i<left.length;i+=4){
      const different=Math.abs(left[i]-right[i])>16||Math.abs(left[i+1]-right[i+1])>16||
        Math.abs(left[i+2]-right[i+2])>16||Math.abs(left[i+3]-right[i+3])>16;
      if(different){changed++;diff.data[i]=230;diff.data[i+1]=35;diff.data[i+2]=60;diff.data[i+3]=255;}
    }
    const ratio=changed/(c.width*c.height);
    let image=null;if(ratio>threshold){ctx.putImageData(diff,0,0);image=c.toDataURL('image/png').split(',')[1];}
    return {ratio,changed,width:c.width,height:c.height,image};
  },{a:reference.toString('base64'),b:actual.toString('base64'),threshold});
}

import { inflateSync, deflateSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { digest, freeze, identifier, snapshot } from './contracts.mjs';

const signature=Buffer.from([137,80,78,71,13,10,26,10]);
const sha=b=>createHash('sha256').update(b).digest('hex');
function crc32(bytes) {
  let c=0xffffffff;
  for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}
  return (c^0xffffffff)>>>0;
}
function paeth(a,b,c) {
  const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);
  return pa<=pb&&pa<=pc?a:pb<=pc?b:c;
}
// Supports non-interlaced 8-bit RGB/RGBA screenshots. Other PNG formats are rejected.
export function decodePng(input) {
  const b=Buffer.from(input);
  if(b.length>32_000_000||!b.subarray(0,8).equals(signature))throw Error('UQA_PNG');
  let offset=8,width,height,channels,ended=false;const chunks=[];
  while(offset+12<=b.length) {
    const n=b.readUInt32BE(offset),type=b.toString('ascii',offset+4,offset+8);
    if(n>b.length-offset-12)throw Error('UQA_PNG_LENGTH');
    const data=b.subarray(offset+8,offset+8+n);
    if(crc32(b.subarray(offset+4,offset+8+n))!==b.readUInt32BE(offset+8+n))throw Error('UQA_PNG_CRC');
    if(type==='IHDR'){
      if(width!==undefined||n!==13||offset!==8)throw Error('UQA_PNG_HEADER');
      width=data.readUInt32BE(0);height=data.readUInt32BE(4);
      channels=data[9]===2?3:data[9]===6?4:0;
      if(!width||!height||width*height>4_000_000||data[8]!==8||!channels||data[10]||data[11]||data[12])
        throw Error('UQA_PNG_FORMAT');
    }else if(type==='IDAT'){if(!width)throw Error('UQA_PNG_HEADER');chunks.push(data);}
    else if(type==='IEND'){ended=true;offset+=12+n;break;}
    else if(type[0]===type[0].toUpperCase() && type!=='PLTE')throw Error('UQA_PNG_CHUNK');
    offset+=12+n;
  }
  if(!ended||offset!==b.length||!chunks.length)throw Error('UQA_PNG_END');
  const stride=width*channels, expected=(stride+1)*height;
  const raw=inflateSync(Buffer.concat(chunks),{maxOutputLength:expected});
  if(raw.length!==expected)throw Error('UQA_PNG_PIXELS');
  const pixels=Buffer.alloc(width*height*4),prev=Buffer.alloc(stride),row=Buffer.alloc(stride);
  let at=0,out=0;
  for(let y=0;y<height;y++){
    const filter=raw[at++];if(filter>4)throw Error('UQA_PNG_FILTER');
    for(let x=0;x<stride;x++){
      const a=x>=channels?row[x-channels]:0,bb=prev[x],c=x>=channels?prev[x-channels]:0;
      const prediction=[0,a,bb,Math.floor((a+bb)/2),paeth(a,bb,c)][filter];
      row[x]=(raw[at++]+prediction)&255;
    }
    for(let x=0;x<stride;x+=channels){
      pixels[out++]=row[x];pixels[out++]=row[x+1];pixels[out++]=row[x+2];
      pixels[out++]=channels===4?row[x+3]:255;
    }
    row.copy(prev);
  }
  return {width,height,pixels};
}
function chunk(type,data) {
  const t=Buffer.from(type),out=Buffer.alloc(data.length+12);
  out.writeUInt32BE(data.length);t.copy(out,4);data.copy(out,8);
  out.writeUInt32BE(crc32(out.subarray(4,8+data.length)),8+data.length);return out;
}
export function encodePng(width,height,pixels) {
  if(!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||
      width*height>4_000_000||pixels.length!==width*height*4)throw Error('UQA_PNG_PIXELS');
  const header=Buffer.alloc(13);header.writeUInt32BE(width);header.writeUInt32BE(height,4);
  header[8]=8;header[9]=6;
  const raw=Buffer.alloc((width*4+1)*height);
  for(let y=0;y<height;y++)Buffer.from(pixels.subarray(y*width*4,(y+1)*width*4)).copy(raw,y*(width*4+1)+1);
  return Buffer.concat([signature,chunk('IHDR',header),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
}
export function visualDiff(before,after,{threshold=0,masks=[]}={}) {
  const a=decodePng(before),b=decodePng(after);
  if(a.width!==b.width||a.height!==b.height)throw Error('UQA_VISUAL_DIMENSIONS');
  if(!Number.isInteger(threshold)||threshold<0||threshold>255||!Array.isArray(masks)||masks.length>100)
    throw Error('UQA_VISUAL_OPTIONS');
  const {width,height}=a,masked=new Uint8Array(width*height);
  for(const m of masks){
    if(!['x','y','width','height'].every(k=>Number.isSafeInteger(m[k]))||m.x<0||m.y<0||m.width<1||m.height<1||
      m.x+m.width>width||m.y+m.height>height)throw Error('UQA_VISUAL_MASK');
    for(let y=m.y;y<m.y+m.height;y++)masked.fill(1,y*width+m.x,y*width+m.x+m.width);
  }
  const heat=Buffer.alloc(width*height*4);let changed=0,compared=0,minX=width,minY=height,maxX=-1,maxY=-1;
  for(let i=0;i<width*height;i++){
    const j=i*4;
    if(masked[i]){heat[j+3]=255;continue;}
    compared++;let delta=0;
    for(let k=0;k<4;k++)delta=Math.max(delta,Math.abs(a.pixels[j+k]-b.pixels[j+k]));
    const different=delta>threshold;
    heat[j]=different?255:Math.floor(b.pixels[j]/3);
    heat[j+1]=different?30:Math.floor(b.pixels[j+1]/3);
    heat[j+2]=different?30:Math.floor(b.pixels[j+2]/3);heat[j+3]=255;
    if(different){const x=i%width,y=Math.floor(i/width);changed++;
      minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}
  }
  if(!compared)throw Error('UQA_VISUAL_EMPTY');
  return {width,height,compared,changed,ratio:changed/compared,
    bounds:changed?{x:minX,y:minY,width:maxX-minX+1,height:maxY-minY+1}:null,
    heatmap:encodePng(width,height,heat),beforeDigest:sha(before),afterDigest:sha(after)};
}
export function proposeBaseline({png,context,revision,policy={threshold:0,masks:[],maxRatio:0}}) {
  for(const k of ['tenant','project','browser','browserVersion','theme','fontRevision'])identifier(context[k]);
  if(!Number.isSafeInteger(revision)||revision<1||!Number.isFinite(context.scale)||context.scale<=0||
    !['viewportWidth','viewportHeight'].every(k=>Number.isSafeInteger(context[k])&&context[k]>0)||
    !Number.isFinite(policy.maxRatio)||policy.maxRatio<0||policy.maxRatio>1)
    throw Error('UQA_VISUAL_CONTEXT');
  const image=decodePng(png);
  visualDiff(png,png,policy); // Validate masks and thresholds before review.
  const body={context:snapshot(context),policy:snapshot(policy),revision,width:image.width,height:image.height,pngDigest:sha(png)};
  return freeze({...body,digest:digest(body)});
}
export function approveBaseline(input,verifyReview) {
  const proposal=proposeBaseline(input),{digest:hash,...body}=proposal;
  const {review}=input;
  if(!review||review.baselineDigest!==hash||typeof verifyReview!=='function'||verifyReview({body,review})!==true)
    throw Error('UQA_VISUAL_REVIEW');
  return proposal;
}
export function compareBaseline({baseline,baselinePng,currentPng,context}) {
  const {digest:hash,...body}=baseline;
  if(hash!==digest(body)||body.pngDigest!==sha(baselinePng)||digest(body.context)!==digest(context))
    throw Error('UQA_VISUAL_NOT_COMPARABLE');
  const diff=visualDiff(baselinePng,currentPng,body.policy);
  return {...diff,verdict:diff.ratio<=body.policy.maxRatio?'PASS':'FAIL'};
}

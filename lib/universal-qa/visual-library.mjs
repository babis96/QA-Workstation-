import { digest,identifier } from './contracts.mjs';
import { proposeBaseline,approveBaseline,compareBaseline,decodePng,encodePng } from './visual.mjs';

export function visualBytes(encoded){
  if(typeof encoded!=='string'||encoded.length>933336||!(/^[A-Za-z0-9+/]+={0,2}$/).test(encoded))
    throw Error('UQA_VISUAL_BYTES');
  const bytes=Buffer.from(encoded,'base64');
  if(bytes.length>700000||bytes.toString('base64')!==encoded)throw Error('UQA_VISUAL_BYTES');
  return bytes;
}
export function visualContext(input,scope){
  if(!input||typeof input!=='object'||Array.isArray(input)||
    Object.keys(input).sort().join(',')!=='browser,browserVersion,fontRevision,frame,scale,theme,viewportHeight,viewportWidth'||
    !['chromium','firefox','webkit'].includes(input.browser)||
    !Number.isSafeInteger(input.viewportWidth)||input.viewportWidth<1||input.viewportWidth>3840||
    !Number.isSafeInteger(input.viewportHeight)||input.viewportHeight<1||input.viewportHeight>2160||
    ![1,1.25,1.5,2,3].includes(input.scale))throw Error('UQA_VISUAL_CONTEXT');
  for(const k of ['browserVersion','fontRevision','frame','theme'])identifier(input[k]);
  return {...input,tenant:scope.tenant,project:scope.project};
}
export function visualProposal({png,context,revision,policy}){
  if(!policy||typeof policy!=='object'||Array.isArray(policy)||
    Object.keys(policy).sort().join(',')!=='masks,maxRatio,threshold'||
    !Number.isSafeInteger(revision)||revision<1||revision>9999)throw Error('UQA_VISUAL_POLICY');
  const image=decodePng(png);
  if(image.width!==Math.round(context.viewportWidth*context.scale)||
    image.height!==Math.round(context.viewportHeight*context.scale))throw Error('UQA_VISUAL_DIMENSIONS');
  return proposeBaseline({png,context,revision,policy});
}
export function reviewVisual(proposal,png,review){
  const {context,revision,policy}=proposal;
  return approveBaseline({png,context,revision,policy,review},({body,review:r})=>
    digest(body)===digest((({digest:unused,...rest})=>rest)(proposal))&&r.baselineDigest===proposal.digest);
}
export function compareVisual(proposal,baselinePng,currentPng,context){
  const diff=compareBaseline({baseline:proposal,baselinePng,currentPng,context});
  const a=decodePng(baselinePng),b=decodePng(currentPng),pixels=Buffer.alloc(a.pixels.length);
  for(let i=0;i<pixels.length;i+=4){
    for(let k=0;k<3;k++)pixels[i+k]=Math.round((a.pixels[i+k]+b.pixels[i+k])/2);
    pixels[i+3]=255;
  }
  const {heatmap,...metrics}=diff;
  return {metrics,heatmap:heatmap.toString('base64'),overlay:encodePng(a.width,a.height,pixels).toString('base64')};
}

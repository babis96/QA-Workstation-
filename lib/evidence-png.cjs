'use strict';
const {inflateSync}=require('node:zlib');
// Accept a bounded, non-interlaced PNG with a small set of nontext chunks.
// Bytes remain unchanged so the recorded digest identifies the uploaded file.
const table=Uint32Array.from({length:256},(_,n)=>{
 let c=n;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);return c>>>0;
});
function crc(bytes){
 let c=0xffffffff;
 for(const b of bytes)c=table[(c^b)&255]^(c>>>8);
 return (c^0xffffffff)>>>0;
}
const fail=()=>{throw Error('INVALID_PNG_EVIDENCE');};
function inspectEvidencePng(bytes){
 if(!Buffer.isBuffer(bytes)||bytes.length<45||bytes.length>5*1024*1024||
  !bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')))fail();
 let offset=8,count=0,header=null,ended=false,started=false,afterData=false,palette=false;
 const data=[],seen=new Set();
 while(offset<bytes.length){
  if(++count>1000||offset+12>bytes.length)fail();
  const length=bytes.readUInt32BE(offset),end=offset+12+length;
  if(length>5*1024*1024||end>bytes.length)fail();
  const type=bytes.toString('ascii',offset+4,offset+8),body=bytes.subarray(offset+8,offset+8+length);
  if(!/^[A-Za-z][A-Za-z][A-Z][A-Za-z]$/.test(type)||crc(bytes.subarray(offset+4,offset+8+length))!==bytes.readUInt32BE(offset+8+length))fail();
  if(!header&&type!=='IHDR')fail();
  if(type==='IHDR'){
   if(header||length!==13)fail();
   const width=body.readUInt32BE(0),height=body.readUInt32BE(4),depth=body[8],color=body[9];
   const channels=({0:1,2:3,3:1,4:2,6:4})[color];
   if(!width||!height||width>4096||height>4096||width*height>8000000||
    depth!==8||!channels||body[10]!==0||body[11]!==0||body[12]!==0)fail();
   header={width,height,color,channels};
  }else if(type==='IDAT'){
   if(afterData||!length||(header.color===3&&!palette))fail();
   started=true;data.push(body);
  }else if(type==='IEND'){
   if(length||!started||end!==bytes.length)fail();
   ended=true;
  }else{
   if(started||seen.has(type))fail();seen.add(type);
   // Text, EXIF, ICC profiles and unknown chunks need separate review.
   const lengths={sRGB:1,gAMA:4,cHRM:32,pHYs:9};
   if(type==='PLTE'){
    if(header.color===0||header.color===4||!length||length%3||length>768)fail();
    palette=true;
   }else if(type==='tRNS'){
    if(!((header.color===0&&length===2)||(header.color===2&&length===6)||
     (header.color===3&&palette&&length>0&&length<=256)))fail();
   }else if(!Object.hasOwn(lengths,type)||length!==lengths[type])fail();
   if(type==='sRGB'&&body[0]>3)fail();
   if(type==='pHYs'&&body[8]>1)fail();
   }
  if(started&&type!=='IDAT')afterData=true;
  offset=end;
 }
 if(!ended||!header||!data.length)fail();
 const stride=1+header.width*header.channels,expected=stride*header.height;
 try{
  const compressed=Buffer.concat(data),result=inflateSync(compressed,{maxOutputLength:expected+1,info:true});
  if(result.buffer.length!==expected||result.engine.bytesWritten!==compressed.length)fail();
  for(let y=0;y<header.height;y++)if(result.buffer[y*stride]>4)fail();
 }catch{fail();}
 return {width:header.width,height:header.height};
}

// Browser encoders may attach ancillary profiles or comments. Remove them
// before signing, then validate the exact bytes that will be retained.
function normalizeCapturedPng(bytes){
 if(!Buffer.isBuffer(bytes)||bytes.length<45||bytes.length>5*1024*1024||
  !bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')))fail();
 let offset=8,count=0,ended=false,started=false,afterData=false;
 const kept=[bytes.subarray(0,8)],core=new Set(['IHDR','PLTE','tRNS','IDAT','IEND']);
 while(offset<bytes.length){
  if(++count>1000||offset+12>bytes.length)fail();
  const length=bytes.readUInt32BE(offset),end=offset+12+length;
  if(length>5*1024*1024||end>bytes.length)fail();
  const type=bytes.toString('ascii',offset+4,offset+8);
  if(!/^[A-Za-z][A-Za-z][A-Z][A-Za-z]$/.test(type)||
   crc(bytes.subarray(offset+4,offset+8+length))!==bytes.readUInt32BE(offset+8+length))fail();
  if(!core.has(type)&&/^[A-Z]/.test(type))fail();
  if(type==='IDAT'){if(afterData)fail();started=true;}
  else if(started)afterData=true;
  if(type==='IEND'){if(end!==bytes.length)fail();ended=true;}
  if(core.has(type))kept.push(bytes.subarray(offset,end));
  offset=end;
 }
 if(!ended)fail();
 const normalized=Buffer.concat(kept);
 inspectEvidencePng(normalized);
 return normalized;
}
module.exports={inspectEvidencePng,normalizeCapturedPng};

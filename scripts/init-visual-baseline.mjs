import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {createHash,randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {validSlug} from '../dashboard/report-contract.mjs';
import {evaluateVisualBaseline} from '../dashboard/visual-baseline.mjs';
import {captureFixtureVisual,visualFixtureTarget,VISUAL_MASK_POLICY} from '../lib/fixture-visual-capture.mjs';

const hash=b=>createHash('sha256').update(b).digest('hex');
function inspect(file,limit){
 try{
  const s=fs.lstatSync(file);
  if(!s.isFile()||s.isSymbolicLink()||s.nlink!==1||s.size>limit)throw Error('VISUAL_FILE_INVALID');
  return s;
 }catch(error){if(error.code==='ENOENT')return null;throw error;}
}
function read(file,limit){
 const before=inspect(file,limit);
 if(!before)return null;
 const fd=fs.openSync(file,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
 try{
  const s=fs.fstatSync(fd);
  if(!s.isFile()||s.nlink!==1||s.dev!==before.dev||s.ino!==before.ino||s.size>limit)
   throw Error('VISUAL_FILE_INVALID');
  const bytes=fs.readFileSync(fd);
  if(bytes.length>limit)throw Error('VISUAL_FILE_INVALID');
  return bytes;
 }finally{fs.closeSync(fd);}
}
function write(file,bytes){
 inspect(file,20000000);
 const temp=path.join(path.dirname(file),'.visual-'+randomUUID()+'.tmp');
 try{
  const fd=fs.openSync(temp,'wx',0o600);
  try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  fs.renameSync(temp,file);
 }finally{fs.rmSync(temp,{force:true});}
}
function validPng(b){
 return Buffer.isBuffer(b)&&b.length>=24&&b.length<=20000000&&
  b.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))&&b.toString('ascii',12,16)==='IHDR';
}
function metadata(bytes){
 if(!bytes)return null;
 try{return JSON.parse(bytes.toString('utf8'));}catch{throw Error('VISUAL_METADATA_INVALID');}
}
function reference(dir,cfg){
 const meta=metadata(read(path.join(dir,'reference.json'),1000000));
 const bytes=read(path.join(dir,'desktop-home.png'),20000000);
 if(!meta&&!bytes)return null;
 if(!meta||!validPng(bytes)||meta.version!==2||meta.slug!==cfg.slug||meta.baseUrl!==cfg.baseUrl||
  meta.width!==1440||meta.height!==900||meta.browser!=='chromium'||
  meta.maskPolicy!==VISUAL_MASK_POLICY||meta.hash!==hash(bytes))
  throw Error('VISUAL_REFERENCE_REVIEW_REQUIRED');
 return {meta,bytes};
}
export async function runFixtureVisual(configFile,{executablePath}={}){
 const absolute=path.resolve(configFile||'');
 if(path.relative(absolute,fs.realpathSync(absolute))!=='')throw Error('VISUAL_PATH_INVALID');
 const raw=read(absolute,1000000);
 if(!raw)throw Error('VISUAL_CONFIG_REQUIRED');
 const cfg=metadata(raw);
 if(!validSlug(cfg?.slug)||typeof cfg.baseUrl!=='string')throw Error('VISUAL_CONFIG_INVALID');
 visualFixtureTarget(cfg.baseUrl); // Reject external targets before creating files or starting a browser.
 const parent=path.dirname(absolute),dir=path.join(parent,'visual-baseline');
 fs.mkdirSync(dir,{recursive:true,mode:0o700});
 if(path.relative(dir,fs.realpathSync(dir))!=='')throw Error('VISUAL_PATH_INVALID');
 const lock=path.join(dir,'.visual-lock.sqlite');
 inspect(lock,10000000);
 const fd=fs.openSync(lock,fs.constants.O_RDWR|fs.constants.O_CREAT|(fs.constants.O_NOFOLLOW||0),0o600);
 try{
  const s=fs.fstatSync(fd);
  if(!s.isFile()||s.nlink!==1)throw Error('VISUAL_PATH_INVALID');
  fs.fchmodSync(fd,0o600);
 }finally{fs.closeSync(fd);}
 let db,locked=false;
 try{
  db=new DatabaseSync(lock);
  db.exec('PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS locks(id INTEGER PRIMARY KEY); BEGIN IMMEDIATE;');locked=true;
  const previous=reference(dir,cfg);
  const comparisonFile=path.join(dir,'comparison.json');
  if(inspect(comparisonFile,1000000))fs.unlinkSync(comparisonFile);
  for(const name of fs.readdirSync(dir)){
   if(/^\.visual-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.tmp$/.test(name)){
    const candidate=path.join(dir,name);if(inspect(candidate,20000000))fs.unlinkSync(candidate);
   }
  }
  const {bytes,diffPct}=await withReservedRunner(cfg.baseUrl,runner=>{
   if(runner.scope.tenantId!==cfg.slug)throw Error('QBE_RESERVATION_SCOPE_MISMATCH');
   return captureFixtureVisual(cfg.baseUrl,{reference:previous?.bytes,executablePath,guard:runner.guard});
  },{requireTargetBinding:true});
  if(!validPng(bytes))throw Error('VISUAL_CAPTURE_INVALID');
  const info={version:2,width:1440,height:900,browser:'chromium',slug:cfg.slug,baseUrl:cfg.baseUrl,
   maskPolicy:VISUAL_MASK_POLICY,capturedAt:new Date().toISOString(),hash:hash(bytes)};
  let result;
  if(!previous){
   write(path.join(dir,'desktop-home.png'),bytes);
   write(path.join(dir,'reference.json'),JSON.stringify(info));
   result={status:'REFERENCE_ONLY',canCompare:false};
  }else{
   const comparison=evaluateVisualBaseline({baseline:previous.meta,candidate:info,diffPct});
   if(!comparison.canCompare)throw Error('VISUAL_COMPARISON_INVALID');
   write(path.join(dir,'candidate.png'),bytes);
   write(comparisonFile,JSON.stringify({baseline:previous.meta,candidate:info,comparison}));
   result=comparison;
  }
  db.exec('COMMIT');locked=false;return result;
 }finally{
  if(locked)try{db.exec('ROLLBACK');}catch{}
  db?.close();
 }
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  if(!process.argv[2])throw Error('VISUAL_CONFIG_REQUIRED');
  const result=await runFixtureVisual(process.argv[2],{executablePath:process.env.QA_EH_CHROMIUM});
  console.log(JSON.stringify(result));
  process.exitCode=result.status==='PASS'?0:result.status==='REFERENCE_ONLY'?2:1;
 }catch(error){console.error('Visual capture blocked:',error.message);process.exitCode=2;}
}

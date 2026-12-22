'use strict';
const fs=require('node:fs');
const path=require('node:path');
function assertPrivatePath(value){
 if(typeof value!=='string'||!path.isAbsolute(value)) throw Error('QBE_PRIVATE_ABSOLUTE_PATH_REQUIRED');
 const target=path.resolve(value);
 let cursor=target;
 while(true){
  let stat;
  try{stat=fs.lstatSync(cursor)}catch(e){if(e.code!=='ENOENT')throw e;}
  if(stat?.isSymbolicLink())throw Error('QBE_PRIVATE_SYMLINK_BLOCKED');
  if(stat?.isDirectory()&&fs.existsSync(path.join(cursor,'.git')))throw Error('QBE_PRIVATE_GIT_WORKTREE_BLOCKED');
  const parent=path.dirname(cursor);
  if(parent===cursor)break;
  cursor=parent;
 }
 return target;
}
module.exports={assertPrivatePath};

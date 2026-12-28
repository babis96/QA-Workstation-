import {spawn} from 'node:child_process';

// Process output can contain credentials split across chunks. Only lifecycle
// events cross this boundary, and command arguments never enter the stream.
export function streamPrivateCommandStatus(res,command,args,{cwd}={}){
 res.writeHead(200,{'content-type':'text/event-stream; charset=utf-8',
  'cache-control':'no-store','connection':'keep-alive'});
 const send=(type,value)=>{if(!res.destroyed&&!res.writableEnded)
  res.write('event: '+type+'\ndata: '+JSON.stringify(value)+'\n\n');};
 send('log','Status: started');
 let finished=false,child;
 const finish=code=>{
  if(finished)return;
  finished=true;
  const exitCode=code===0?0:1;
  send('done',{exitCode});
  if(!res.destroyed&&!res.writableEnded)res.end();
 };
 try{child=spawn(command,args,{cwd,shell:false,stdio:['ignore','pipe','pipe']});}
 catch{finish(1);return;}
 child.stdout.resume();
 child.stderr.resume();
 child.on('error',()=>finish(1));
 child.on('close',code=>finish(code));
 res.on('close',()=>{if(!finished){finished=true;child.kill();}});
}

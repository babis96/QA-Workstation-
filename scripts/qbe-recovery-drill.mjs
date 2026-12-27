import drill from '../lib/qbe-recovery-drill.cjs';
const args=process.argv.slice(2);
if(args.length!==1||!['--local','--wsl'].includes(args[0])){
 console.error('Usage: node scripts/qbe-recovery-drill.mjs --local|--wsl');
 process.exitCode=2;
}else{
 try{
  const result=await drill.runRecoveryDrill({mode:args[0]==='--wsl'?'wsl':'local'});
  console.log(JSON.stringify(result,null,2));
 }catch(e){console.error(e.message);process.exitCode=1;}
}

import host from '../lib/qbe-host-stop.cjs';
const [operation,file]=process.argv.slice(2);
if(!['initialize','stop','resume','status'].includes(operation)||!file||process.argv.length!==4)
 throw Error('Usage: node scripts/qbe-host-stop.mjs initialize|stop|resume|status ABSOLUTE_PRIVATE_STORE');
const store=host.openHostStopStore(file,{initialize:operation==='initialize'});
try{
 if(operation==='stop'||operation==='resume')store.setExecutionStop(operation==='stop');
 console.log(JSON.stringify(store.getExecutionStopState()));
}finally{store.close();}

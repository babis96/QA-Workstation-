export function dataExample(){
  const seed=[{id:'record1',owner:'team1',amountCents:1250,status:'active'}];
  return {version:1,mode:'layers',owners:['team1'],seed,changes:[],simulateRollback:false,
    api:structuredClone(seed),ui:structuredClone(seed)};
}

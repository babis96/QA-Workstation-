export function businessExample(){
  const edge=(from,action,role,to,extra={})=>({from,action,role,to,bindOwner:false,ownerOnly:false,guard:null,...extra});
  const definition={version:1,initial:'draft',states:['draft','review','approved'],roles:['author','editor'],
    transitions:[edge('draft','submit','author','review',{bindOwner:true,guard:{field:'complete',equals:true}}),
      edge('review','approve','editor','approved'),edge('review','withdraw','author','draft',{ownerOnly:true})]};
  const event=(operation,actor,role,action,revision,data,expected)=>({operation,actor,role,action,revision,data,
    entity:'request1',expected:{...expected}});
  const outcome=(status,state,owner,revision,replayed=false)=>({status,state,owner,revision,replayed});
  const submit=event('op1','alice','author','submit',0,{complete:true},outcome('ok','review','alice',1));
  return {version:1,definition,events:[submit,
    {...structuredClone(submit),expected:outcome('ok','review','alice',1,true)},
    event('op2','bob','author','withdraw',1,{},outcome('denied','review','alice',1)),
    event('op3','editor1','editor','approve',0,{},outcome('conflict','review','alice',1)),
    event('op4','editor1','editor','approve',1,{},outcome('ok','approved','alice',2))]};
}

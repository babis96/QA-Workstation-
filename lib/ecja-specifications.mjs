// Join the six normative tables by ID. Table order is not an identity.
const expected=Array.from({length:121},(_,i)=>'ECJA-T'+String(i+1).padStart(3,'0'));
const widths=[2,7,3,6,3,5];
export function mergeEcjaSpecifications(catalogDocument,specificationDocument){
 if(!catalogDocument||!specificationDocument||typeof catalogDocument.source?.ref!=='string'||
  catalogDocument.source.ref!==specificationDocument.source||!Array.isArray(catalogDocument.cases)||
  !Array.isArray(specificationDocument.tables)||specificationDocument.tables.length!==widths.length)
  throw Error('ECJA_SPEC_SOURCE_MISMATCH');
 const catalog=new Map();
 for(const row of catalogDocument.cases){
  if(!row||!expected.includes(row.id)||catalog.has(row.id)||typeof row.title!=='string'||!row.title.trim())
   throw Error('ECJA_CATALOG_INVALID');
  catalog.set(row.id,row);
 }
 if(catalog.size!==expected.length)throw Error('ECJA_CATALOG_INCOMPLETE');
 const tables=specificationDocument.tables.map((table,index)=>{
  if(!Array.isArray(table))throw Error('ECJA_SPEC_INVALID');
  const map=new Map();
  for(const row of table){
   if(!row||!catalog.has(row.id)||map.has(row.id)||!Array.isArray(row.fields)||
    row.fields.length!==widths[index]||row.fields.some(v=>typeof v!=='string'||!v.trim()))
    throw Error('ECJA_SPEC_INVALID');
   if((index===0||index===4)&&row.fields[0]!==catalog.get(row.id).title)throw Error('ECJA_SPEC_TITLE_MISMATCH');
   map.set(row.id,[...row.fields]);
  }
  if(map.size!==expected.length)throw Error('ECJA_SPEC_INCOMPLETE');
  return map;
 });
 return expected.map(id=>({...catalog.get(id),specifications:tables.map(table=>table.get(id))}));
}

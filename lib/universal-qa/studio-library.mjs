import { digest,exactPath,identifier,snapshot,freeze } from './contracts.mjs';
import { validateStudioScenario } from './studio-scenario.mjs';

export function studioVersion(input,revision,author){
  if(!input||typeof input!=='object'||Array.isArray(input)||
    Object.keys(input).sort().join(',')!=='id,requirements,scenario,title'||
    !Number.isSafeInteger(revision)||revision<1||revision>9999||
    typeof input.title!=='string'||!input.title.trim()||input.title.length>120||
    !Array.isArray(input.requirements)||!input.requirements.length||input.requirements.length>30)
    throw Error('UQA_STUDIO_VERSION');
  if(typeof input.id!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(input.id)||
    !Array.isArray(input.scenario?.steps))throw Error('UQA_STUDIO_VERSION');
  identifier(input.id);identifier(author);
  const requirements=input.requirements.map(identifier);
  if(new Set(requirements).size!==requirements.length)throw Error('UQA_STUDIO_REQUIREMENTS');
  const paths=input.scenario?.steps?.filter(s=>s?.op==='goto').map(s=>exactPath(s.path));
  if(!paths?.length||paths.length>20)throw Error('UQA_STUDIO_PATH');
  validateStudioScenario(input.scenario,paths);
  const body=snapshot({id:input.id,revision,author,title:input.title.trim(),
    requirements,scenario:input.scenario});
  return freeze({...body,digest:digest(body)});
}
export function verifyStudioVersion(version){
  if(!version||typeof version!=='object')throw Error('UQA_STUDIO_VERSION');
  const {digest:hash,...body}=version;
  const rebuilt=studioVersion({id:body.id,title:body.title,requirements:body.requirements,scenario:body.scenario},
    body.revision,body.author);
  if(hash!==rebuilt.digest||digest(body)!==hash)throw Error('UQA_STUDIO_CHANGED');
  return rebuilt;
}

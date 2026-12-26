import fs from 'node:fs';
import {assertPrivatePath} from '../lib/qbe-private-path.cjs';
import {openStore} from '../lib/qbe-store.cjs';
const [database,inputFile]=process.argv.slice(2);
if(!database||!inputFile)throw Error('Usage: qbe-intake-draft.mjs ABS_DATABASE ABS_PRIVATE_INPUT_JSON');
const input=JSON.parse(fs.readFileSync(assertPrivatePath(inputFile),'utf8'));
if(!input.scope||!input.details)throw Error('INTAKE_INVALID');
const store=openStore(assertPrivatePath(database));
try{console.log(JSON.stringify(store.saveIntakeDraft(input.scope,input.details,input.expectedRevision??0),null,2));}
finally{store.close();}

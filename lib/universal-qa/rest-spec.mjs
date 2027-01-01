import { validateShape } from './api.mjs';

// Validate the supported JSON Schema subset before a plan can be signed.
export function validateRestSchema(schema){
  validateShape(null,schema);
  return true;
}

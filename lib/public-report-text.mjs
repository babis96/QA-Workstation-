import {cleanText} from './phase-privacy.mjs';

// Render only bounded, redacted values in exported reports and console output.
export function publicMarkdownText(value,fallback='-'){
 if(typeof value!=='string'||!value.trim())return fallback;
 return cleanText(value.slice(0,2000)).replace(/[\r\n\t]+/g,' ')
  .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  .replace(/([\\|`])/g,'\\$1');
}
export const publicCount=value=>Number.isSafeInteger(value)&&value>=0?value:0;
export const publicDecision=value=>['GO','NO-GO','INCOMPLETE'].includes(value)?value:'INCOMPLETE';
export const publicGateId=value=>typeof value==='string'&&/^TB-(?:\d{3}|OPS|SEC)$/.test(value)?value:'UNKNOWN';

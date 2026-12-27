const statuses=new Set(['Status: started','Status: completed','Status: failed']);

// Clipboard data is projected from the reviewed status vocabulary or a
// strictly bounded retest command. Arbitrary displayed text is never copied.
export function projectClipboardText(value,kind){
 if(typeof value!=='string'||value.length>100000)throw Error('CLIPBOARD_REVIEW_REQUIRED');
 if(kind==='output'){
  const lines=[...new Set(value.split(/\r?\n/).filter(line=>statuses.has(line)))];
  if(!lines.length)throw Error('CLIPBOARD_REVIEW_REQUIRED');
  return lines.join('\n');
 }
 if(kind==='retest'&&/^\.\\qa\.ps1 retest [a-z0-9][a-z0-9_-]{0,63} -RunId [a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(value))
  return value;
 throw Error('CLIPBOARD_REVIEW_REQUIRED');
}

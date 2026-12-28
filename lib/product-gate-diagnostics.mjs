// The detailed TAP is kept in the private gate directory. Expose a bounded
// excerpt of the first top-level failure so cascading failures do not hide it.
export function firstGateFailure(tap,stderr){
 if(typeof tap!=='string'||typeof stderr!=='string')throw Error('INVALID_GATE_DIAGNOSTICS');
 const lines=tap.split('\n');
 const index=lines.findIndex(line=>/^not ok \d+ - /.test(line));
 if(index<0)return (stderr||tap||'No TAP or stderr was captured.').slice(0,12000);
 const start=index>0&&/^# Subtest: /.test(lines[index-1])?index-1:index;
 let end=index+1;
 while(end<lines.length&&end<index+100){
  if(/^  \.\.\.\s*$/.test(lines[end])){end++;break;}
  if(/^# Subtest: |^(?:not )?ok \d+ - |^1\.\.\d+/.test(lines[end]))break;
  end++;
 }
 return lines.slice(start,end).join('\n').slice(0,12000);
}

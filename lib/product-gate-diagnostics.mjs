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

// CI receives only pinned test names and a fixed set of diagnostic categories.
export function safeGateFailure(tap,stderr,required){
 if(typeof tap!=='string'||typeof stderr!=='string'||!Array.isArray(required))throw Error('INVALID_GATE_DIAGNOSTICS');
 const categories=[
  ['ASSERTION',/ERR_ASSERTION|AssertionError|Expected values to be/],
  ['TIMEOUT',/TimeoutError|timed out|timeout of \d+ms/i],
  ['BROWSER',/browserType\.launch|Browser.*closed|Target.*closed|Executable doesn't exist/i],
  ['PDF',/printToPDF|\.pdf\b|\bPDF\b/],
  ['SIGNATURE',/SIGNATURE|SIGNED_|signature/i],
  ['APPROVAL',/APPROVAL|REVIEW|AUTHORIZATION|approval/i],
  ['SCOPE',/SCOPE|scope mismatch|scope binding/i],
  ['PRIVACY',/PRIVACY|private.*required|redact/i],
  ['SELECTOR',/SELECTOR|locator\(/i],
  ['STOPPED',/STOPPED|cancelled|aborted/i],
  ['MISSING',/ENOENT|not found|missing|required/i],
  ['RESOURCE_LIMIT',/ENOMEM|ENOSPC|EAGAIN|SIGKILL|out of memory/i]
 ];
 const matches=[...tap.matchAll(/^not ok \d+ - (.*)$/gm)];
 if(!matches.length)return [{name:'RUNNER',signals:categories.filter(([,r])=>r.test(stderr)).map(([n])=>n)}];
 return matches.filter(m=>required.includes(m[1])).map(m=>{
  const rest=tap.slice(m.index,m.index+16000),end=rest.indexOf('\n  ...');
  const detail=rest.slice(rest.indexOf('\n')+1);
  const block=end<0?detail.split(/\n(?:# Subtest: |(?:not )?ok \d+ - )/)[0]:rest.slice(rest.indexOf('\n')+1,end);
  const result={name:m[1],signals:categories.filter(([,r])=>r.test(block)).map(([n])=>n)};
  // Stack locations and codes are drawn from a fixed allowlist. Never emit
  // assertion values, paths from the runner, URLs, credentials or raw errors.
  const allowedFiles=[
   'tests/phase-eh-browser.test.mjs','tests/helpers/pdf-capture-check.mjs',
   'tests/helpers/printed-result-check.mjs','tests/helpers/printed-finding-check.mjs',
   'tests/helpers/commerce-sandbox-check.mjs','tests/helpers/order-receipt-check.mjs',
   'lib/phase-eh-service.mjs','lib/qbe-store.cjs','lib/qbe-delivery-reviews.cjs',
   'lib/finding-assessment.mjs','lib/qbe-order-fixture.cjs',
   'lib/client-artifact-privacy.mjs','lib/client-pdf-structure.mjs'
  ];
  const locations=[];
  for(const file of allowedFiles){
   const escaped=file.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
   for(const hit of block.matchAll(new RegExp(escaped+':([0-9]{1,6}):([0-9]{1,6})','g'))){
    const location=file+':'+hit[1]+':'+hit[2];
    if(!locations.includes(location))locations.push(location);
   }
  }
  const codes=['fixture_execution_approval_required','fixture_review_required','fixture_exceptions_open',
   'SIGNED_EVIDENCE_TRUST_REQUIRED','FIXTURE_RETEST_BINDING_INVALID','FINDING_REVIEW_SIGNATURE_INVALID',
   'DELIVERY_REVIEW_REQUIRED','DELIVERY_REVIEW_REJECTED','DELIVERY_REVIEW_SIGNATURE_INVALID',
   'DELIVERY_REVIEW_IDENTITY_REQUIRED','DELIVERY_REVIEW_SCOPE_INVALID','DELIVERY_SCOPE_MISMATCH',
   'INVALID_DESTINATION','ERR_ASSERTION','PRINTED_CAPTURE_MISMATCH','PRIVATE_TRUST_INVALID',
   'ORDER_VISUAL','NOTO_FONT_MISSING','INVALID_PDF_CONTENT','INVALID_PDF_PAGES','RASTER_PAGE_COUNT',
   'INVALID_RASTER_SIZE','INVALID_RASTER','SPARSE_PAGE_','PRIVATE_RECORD_INVALID','VISUAL_CHECK_FAILED',
   'CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED','CLIENT_ARTIFACT_PDF_TEXT_UNAVAILABLE',
   'CLIENT_ARTIFACT_PDF_STRUCTURE_UNAVAILABLE','CLIENT_ARTIFACT_PDF_INVALID',
   'PDF_JAVASCRIPT','PDF_EMBEDDED_FILES','PDF_OBJECT_STREAM','PDF_ACTIVE_ACTION',
   'PDF_DOCUMENT','PDF_XMP_METADATA','PDF_METADATA_FIELD','PDF_LINKS',
   'SECRET_LEAK','PII_LEAK','PERSONAL_DATA','TOKEN_OR_JWT','URL_CREDENTIALS',
   'URL_PARAMETERS','URL_ENCODING','PRIVATE_FIELD','PRIVATE_HEADER','PRIVATE_TEXT','STRUCTURE_LIMIT'];
  const found=codes.filter(code=>block.includes(code));
  if(locations.length)result.locations=locations.slice(0,8);
  if(found.length)result.codes=found;
  return result;
 });
}

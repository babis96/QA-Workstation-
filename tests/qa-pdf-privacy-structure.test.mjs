import test from 'node:test';
import assert from 'node:assert/strict';
import {assertClientArtifactText,assertClientPdfPrivacy} from '../lib/client-artifact-privacy.mjs';
import {inspectClientPdfStructure} from '../lib/client-pdf-structure.mjs';

// Real, minimal PDFs with separate document objects and a valid xref table.
function pdf({catalog='',page='',trailer='',objects=[],text='QA report'}={}){
 const stream='BT /F1 12 Tf 72 720 Td ('+text+') Tj ET\n';
 const all=['<< /Type /Catalog /Pages 2 0 R '+catalog+' >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R '+page+' >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'endstream',...objects];
 let out='%PDF-1.4\n';const offsets=[0];
 for(const [i,obj] of all.entries()){offsets.push(Buffer.byteLength(out));out+=(i+1)+' 0 obj\n'+obj+'\nendobj\n';}
 const xref=Buffer.byteLength(out);out+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n';
 for(const offset of offsets.slice(1))out+=String(offset).padStart(10,'0')+' 00000 n \n';
 return Buffer.from(out+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R '+trailer+' >>\nstartxref\n'+xref+'\n%%EOF\n');
}
test('PDF metadata is checked beyond visible text',()=>{
 assert.equal(assertClientPdfPrivacy(pdf()),true);
 assert.equal(assertClientPdfPrivacy(pdf({trailer:'/Info 6 0 R',objects:['<< /Title (QA report) >>']})),true);
 assert.throws(()=>assertClientPdfPrivacy(pdf({trailer:'/Info 6 0 R',objects:['<< /Author (Private Person) >>']})),/METADATA_FIELD/);
 assert.throws(()=>assertClientPdfPrivacy(pdf({trailer:'/Info 6 0 R',objects:['<< /Title (buyer@merchant.test) >>']})),/PRIVACY_REVIEW_REQUIRED/);
 assert.throws(()=>assertClientPdfPrivacy(pdf({trailer:'/Info 6 0 R',objects:['<< /HiddenField (CANARY) >>']})),/METADATA_FIELD/);
 const xmp='<x:xmpmeta xmlns:x="adobe:ns:meta/">private CANARY</x:xmpmeta>';
 const document=pdf({catalog:'/Metadata 6 0 R',objects:[
  '<< /Type /Metadata /Subtype /XML /Length '+Buffer.byteLength(xmp)+' >>\nstream\n'+xmp+'\nendstream']});
 assert.throws(()=>assertClientPdfPrivacy(document),/XMP_METADATA/);
});
test('PDF embedded files and JavaScript are refused before delivery',()=>{
 const attachment=pdf({catalog:'/Names << /EmbeddedFiles << /Names [(secret.txt) 6 0 R] >> >>',
  objects:['<< /Type /Filespec /F (secret.txt) /EF << /F 7 0 R >> >>','<< /Type /EmbeddedFile /Length 6 >>\nstream\nsecret\nendstream']});
 const js=pdf({catalog:'/OpenAction 6 0 R',objects:['<< /S /JavaScript /JS (app.alert\\(1\\)) >>']});
 assert.throws(()=>assertClientPdfPrivacy(attachment),/EMBEDDED_FILES/);
 assert.throws(()=>assertClientPdfPrivacy(js),/JAVASCRIPT/);
});
test('PDF name encodings and compressed object streams cannot hide actions',()=>{
 const encoded=pdf({catalog:'/OpenAction 6 0 R',objects:['<< /S /Java#53cript /J#53 (alert) >>']});
 assert.throws(()=>inspectClientPdfStructure(encoded),/JAVASCRIPT/);
 const compressed=pdf({objects:['<< /Type /Obj#53tm /Length 0 >>\\nstream\\nendstream']});
 assert.throws(()=>inspectClientPdfStructure(compressed),/OBJECT_STREAM/);
 const action=pdf({catalog:'/OpenAction << /S /Launch /F (example) >>'});
 assert.throws(()=>inspectClientPdfStructure(action),/ACTIVE_ACTION/);
});
test('PDF page links reject private parameters and non-web actions',()=>{
 const linked=uri=>pdf({page:'/Annots [6 0 R]',objects:[
  '<< /Type /Annot /Subtype /Link /Rect [0 0 100 20] /A << /S /URI /URI ('+uri+') >> >>']});
 assert.deepEqual(inspectClientPdfStructure(linked('https://example.test/help')).links,['https://example.test/help']);
 assert.equal(assertClientPdfPrivacy(linked('https://example.test/help')),true);
 for(const uri of ['https://example.test/help?token=CANARY','https://user@example.test/help','mailto:buyer@merchant.test'])
  assert.throws(()=>assertClientPdfPrivacy(linked(uri)),/PRIVACY_REVIEW_REQUIRED/);
});
test('malformed PDF structures fail closed',()=>{
 assert.throws(()=>assertClientPdfPrivacy(Buffer.from('%PDF-1.4\ninvalid')),/UNAVAILABLE|PRIVACY_REVIEW_REQUIRED/);
});

test('PDF visible text rejects encoded and unknown URL parameters',()=>{
 assert.equal(assertClientArtifactText('See https://example.test/help'),true);
 assert.equal(assertClientPdfPrivacy(pdf({text:'https://example.test/help'})),true);
 for(const value of [
  'https://example.test/help?opaque=CANARY',
  'https://example.test/help%3Fopaque%3DCANARY',
  'https://example.test/a%20b%3Fopaque%3DCANARY',
  'https://example.test/%E0%A4%A',
  'https%3A%2F%2Fexample.test%2Fhelp%3Fopaque%3DCANARY',
  'https://example.test/help#CANARY',
  ['https:','//user:','CANARY','@example.test/help'].join('')
 ]){
  assert.throws(()=>assertClientArtifactText(value),/PRIVACY_REVIEW_REQUIRED/);
  assert.throws(()=>assertClientPdfPrivacy(pdf({text:value})),/PRIVACY_REVIEW_REQUIRED/);
 }
});

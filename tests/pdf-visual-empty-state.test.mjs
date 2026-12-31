import test from 'node:test';
import assert from 'node:assert/strict';
import {isIntentionalEmptyDetailPage,checkDeliveryVisual} from '../lib/phase-eh-visual.mjs';

test('only a complete localized empty findings page may be sparse',()=>{
 const en='Findings in detail\nNo recorded data\nOriginal automated logs are retained separately for authorized technical review.';
 const el='Αναλυτικά ευρήματα\nΔεν υπάρχουν καταγεγραμμένα δεδομένα\nΤα πρωτογενή αυτοματοποιημένα logs διατηρούνται χωριστά για εξουσιοδοτημένο τεχνικό έλεγχο.';
 assert.equal(isIntentionalEmptyDetailPage(en,'en'),true);
 assert.equal(isIntentionalEmptyDetailPage(el,'el'),true);
 for(const text of ['', 'No recorded data', 'Findings in detail No recorded data',en.replace('No recorded data','Finding')])
  assert.equal(isIntentionalEmptyDetailPage(text,'en'),false);
 assert.equal(isIntentionalEmptyDetailPage(en,'el'),false);
 assert.throws(()=>checkDeliveryVisual('/tmp/does-not-exist','invalid'),/INVALID_PDF_LANGUAGE/);
});

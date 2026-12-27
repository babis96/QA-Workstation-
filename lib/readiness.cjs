'use strict';
// ΤΒ-018 · Προέλεγχος εκτέλεσης. Ξεχωρίζει «το site δεν είναι έτοιμο για έλεγχο» από «ο έλεγχος βρήκε βλάβη».
const MAINT = /maintenance|under construction|coming soon|back soon|συντήρηση|επιστρέφουμε σύντομα|σύντομα κοντά σας/i;
const WEAK_BLOCK = /captcha|access denied|are you a robot|verify you are human/i;
const STRONG_BLOCK = /cf-chl|__cf_chl|just a moment\.\.\.|attention required! \| cloudflare|pardon our interruption|_incapsula_resource|ddos-guard/i;
// Ασθενείς ενδείξεις μετρούν μόνο σε μικρή σελίδα ή στον τίτλο: μια κανονική σελίδα που αναφέρει «captcha» ή «maintenance» δεν είναι φραγή.
function signals(body) {
  const title = ((body.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '') + ' ' + ((body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '');
  const text = body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return { head: title, text, small: text.length < 1500 };
}

function classifyReadiness({ status, headers = {}, body = '', error = null, origin = '', location = '' }) {
  const sg = signals(body);
  if (error) return { state: 'unreachable', runnable: false, reason: `το site δεν είναι προσβάσιμο (${error})` };
  if (status === 503 || headers['retry-after']) return { state: 'maintenance', runnable: false, reason: `το site δηλώνει προσωρινή μη διαθεσιμότητα (${status})` };
  if (headers['cf-mitigated'] === 'challenge' || [401, 403, 429].includes(status) || (status < 400 && (STRONG_BLOCK.test(body.slice(0, 20000)) || (WEAK_BLOCK.test(sg.head) || (sg.small && WEAK_BLOCK.test(sg.text))))))
    return { state: 'blocked', runnable: false, reason: `φραγή πρόσβασης ή bot protection (${status})` };
  if (status >= 300 && status < 400) {
    try { if (location && origin && new URL(location, origin).origin !== origin) return { state: 'misconfigured', runnable: false, reason: `η αρχική ανακατευθύνει εκτός origin (${new URL(location, origin).origin})` }; } catch {}
    return { state: 'ready', runnable: true, reason: 'ανακατεύθυνση εντός του site' };
  }
  if (status >= 500) return { state: 'error', runnable: false, reason: `σφάλμα διακομιστή ${status}` };
  if (status >= 400) return { state: 'error', runnable: false, reason: `η αρχική απαντά ${status}` };
  if (MAINT.test(sg.head) || (sg.small && MAINT.test(sg.text))) return { state: 'maintenance', runnable: false, reason: 'η σελίδα εμφανίζει μήνυμα συντήρησης' };
  return { state: 'ready', runnable: true, reason: 'το site απαντά κανονικά' };
}

module.exports = { classifyReadiness };
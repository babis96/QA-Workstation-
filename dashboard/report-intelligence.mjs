import {buildJourneyEvidence} from './journey-evidence.mjs';
import failureCause from '../lib/legacy-failure-cause.cjs';
// Deterministic interpretation; unknown failures remain unknown.
const definitions={
 'CART-TOTAL':['Incorrect total','Λανθασμένο σύνολο','total','Reconcile total with approved baseline','Συμφωνήστε το σύνολο με την εγκεκριμένη τιμή'],
 'CART-PRICE':['Incorrect price','Λανθασμένη τιμή','price','Verify displayed price','Ελέγξτε την εμφανιζόμενη τιμή'],
 'CART-TAX':['Incorrect tax','Λανθασμένος φόρος','tax','Verify tax calculation','Ελέγξτε τον υπολογισμό φόρου'],
 'CART-SHIPPING':['Incorrect shipping','Λανθασμένα μεταφορικά','shipping','Verify shipping calculation','Ελέγξτε τον υπολογισμό μεταφορικών'],
 'CART-DISCOUNT':['Incorrect discount','Λανθασμένη έκπτωση','discount','Verify discount calculation','Ελέγξτε τον υπολογισμό έκπτωσης'],
 'CART-PRECISION':['Incorrect precision','Λανθασμένη ακρίβεια','precision','Verify monetary precision','Ελέγξτε τη νομισματική ακρίβεια'],
 'CART-STOCK':['Incorrect stock','Λανθασμένο απόθεμα','stock','Verify stock availability','Ελέγξτε τη διαθεσιμότητα'],
 'SELECTOR-VISIBILITY':['Element visibility assertion failed','Αποτυχία ελέγχου ορατότητας','', 'Review the selector evidence','Ελέγξτε τα στοιχεία επιλογέα'],
 'CART-SKU':['Incorrect product','Λανθασμένο προϊόν','sku','Verify cart product identity','Ελέγξτε την ταυτότητα προϊόντος στο καλάθι'],
 'CART-VARIANT':['Incorrect variant','Λανθασμένη παραλλαγή','variant','Preserve selected variant in cart','Διατηρήστε την επιλεγμένη παραλλαγή στο καλάθι'],
 'CART-QUANTITY':['Incorrect quantity','Λανθασμένη ποσότητα','quantity','Verify cart quantity persistence','Ελέγξτε τη διατήρηση ποσότητας'],
 'CART-CURRENCY':['Incorrect currency','Λανθασμένο νόμισμα','currency','Verify currency across checkout','Ελέγξτε το νόμισμα σε όλο το checkout'],
 'CART-SUBTOTAL':['Incorrect subtotal','Λανθασμένο υποσύνολο','subtotal','Reconcile cart subtotal with approved baseline','Συμφωνήστε το υποσύνολο με την εγκεκριμένη τιμή'],
 'CHECKOUT-ENTRY':['Checkout entry unavailable','Μη διαθέσιμη είσοδος checkout',null,'Restore access to checkout','Αποκαταστήστε την πρόσβαση στο checkout'],
 'CHECKOUT-FORM':['Checkout form unavailable','Μη διαθέσιμη φόρμα checkout',null,'Restore checkout form','Αποκαταστήστε τη φόρμα checkout']
};
export function buildReportIntelligence(data,lang){
 if(!['en','el'].includes(lang))throw Error('Unsupported language');
 const el=lang==='el', L=(en,gr)=>el?gr:en;
 const key=x=>x.identity||x.name;
 const coverage=new Map();
 for(const c of data.coverage){if(coverage.has(key(c)))throw Error('Duplicate coverage identity');coverage.set(key(c),c);}
 const groups=new Map(), seen=new Set(), financial=[];
 for(const f of data.failures){
   const id=key(f), c=coverage.get(id);
   if(!c||seen.has(id)||c.status!==f.status)throw Error('Unmatched or duplicate failure');
   seen.add(id);
   const code=failureCause.classifyLegacyFailure(f.error).code;
   const d=definitions[code];
   const groupKey=d?code:'UNKNOWN:'+id;
   const g=groups.get(groupKey)||{code:code||'UNKNOWN',title:d?d[el?1:0]:L('Unclassified failure','Μη ταξινομημένη αποτυχία'),action:d?d[el?4:3]:L('Review original evidence','Ελέγξτε τα πρωτογενή στοιχεία'),cases:[],profiles:[],severity:null};
   const actual=/^Received(?: string)?:\s*([^\r\n]*)/m.exec(String(f.error))?.[1];
   let observed=null;
   if(actual!==undefined){try{const v=JSON.parse(actual);if(typeof v==='string'||typeof v==='number')observed=v;}catch{if(/^[A-Z]{3}$|^-?\d+(?:\.\d+)?$/.test(actual))observed=actual;}}
   const visibility=['CHECKOUT-ENTRY','CHECKOUT-FORM','SELECTOR-VISIBILITY'].includes(code);
   const item={id,scenario:c.scope?.id||c.name,profile:c.project,status:f.status,expected:d?.[2]?c.scope?.[d[2]]??null:visibility?L('Visible','Ορατό'):null,actual:visibility&&actual==='hidden'?L('Hidden','Κρυφό'):visibility&&observed===null?L('Visibility not confirmed','Δεν επιβεβαιώθηκε η ορατότητα'):observed,currency:c.scope?.currency??null};
   g.cases.push(item);if(!g.profiles.includes(c.project))g.profiles.push(c.project);groups.set(groupKey,g);
   if(['CART-SUBTOTAL','CART-CURRENCY','CART-TOTAL','CART-PRICE','CART-TAX','CART-SHIPPING','CART-DISCOUNT','CART-PRECISION'].includes(code))financial.push({code,...item});
 }
 const run=data.history.at(-1);
 const counts={expected:run.passed,unexpected:run.failed,skipped:run.skipped,flaky:run.flaky};
 for(const [status,n] of Object.entries(counts))if(data.coverage.filter(c=>c.status===status).length!==n)throw Error('Coverage count mismatch: '+status);
 if(seen.size!==run.failed+run.flaky)throw Error('Failure count mismatch');
 return {groups:[...groups.values()],financial,journey:buildJourneyEvidence([...groups.values()],data.coverage),rawEvidence:data.failures.map(f=>({id:key(f),error:f.error})),synthetic:data.synthetic===true,decision:run.failed||run.flaky?'NO-GO':'REVIEW',language:lang};
}


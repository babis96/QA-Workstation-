// Synthetic data transcribed from the supplied Canva V4 design example.
export function checkoutDesignFixture(){
 const client='Checkout Demo',runKey='20261225-2127';
 const profiles=['desktop','Firefox','WebKit','mobile'];
 const scenarios=['healthy','variant','subtotal','entry','empty','blocked','excluded','fx-currency'];
 const codes={variant:'CART-VARIANT',subtotal:'CART-SUBTOTAL',entry:'CHECKOUT-ENTRY',empty:'CART-SKU','fx-currency':'CART-CURRENCY'};
 const values={variant:{variant:'M'},subtotal:{subtotal:'24.00',currency:'EUR'},empty:{sku:'T42'},'fx-currency':{currency:'EUR'}};
 const actual={variant:'S',subtotal:'23.98',entry:'hidden',empty:'Not confirmed in cart','fx-currency':'USD'};
 const coverage=[],failures=[];
 for(const id of scenarios)for(const project of profiles){
  const identity=id+':'+project;
  const status=['blocked','excluded'].includes(id)?'skipped':
   id==='healthy'||(id==='fx-currency'&&project!=='Firefox')?'expected':'unexpected';
  coverage.push({identity,name:id,site:client,project,status,scope:{id,...values[id],...(['healthy','fx-currency'].includes(id)&&status==='expected'?{journeyStage:'checkout-form'}:{})},
   attempts:1,...(status==='skipped'?{reason:id==='blocked'?'BLOCKED':'OUT-OF-SCOPE'}:{})});
  if(status==='unexpected')failures.push({identity,name:id,project,status,
   error:codes[id]+'\nReceived string: '+JSON.stringify(actual[id])});
 }
 return {client,runKey,synthetic:true,coverage,failures,
  manual:[{title:'Wrong size in cart',source:'variant:desktop',decision:'confirmed',
   steps:'Search T42, select size M, add to cart. The cart shows a different size from the one selected.',
   context:'Chromium desktop only (manual check)',location:'Cart, desktop',expected:'Cart shows size M',actual:'Cart shows size S',
   impact:'Buyer receives the wrong size.',correction:'Same correction as CART-VARIANT. Retest manually with T42, size M.',
   translations:{el:{title:'Λανθασμένο μέγεθος στο καλάθι',steps:'Αναζητήστε T42, επιλέξτε M και προσθέστε το στο καλάθι. Εμφανίζεται διαφορετικό μέγεθος.',
    context:'Μόνο Chromium desktop (χειροκίνητος έλεγχος)',location:'Καλάθι, desktop',expected:'Το καλάθι δείχνει M',actual:'Το καλάθι δείχνει S',
    impact:'Ο αγοραστής παραλαμβάνει λάθος μέγεθος.',correction:'Ίδια διόρθωση με CART-VARIANT. Επανέλεγχος με T42, μέγεθος M.'}}}],
  history:[{runKey,t:'2026-12-25T21:27:00Z',passed:7,failed:17,skipped:8,flaky:0,warns:0}]};
}

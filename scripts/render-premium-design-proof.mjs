import {newAsterOutput,writeAsterOutput} from '../lib/aster-private-output.mjs';
// Offline design proof only. The labelled slot is a reference annotation, never client evidence.
import path from 'node:path';
import {chromium} from '@playwright/test';
import {renderPremium} from '../dashboard/premium-report.mjs';
import {verifyPremiumPage} from '../dashboard/premium-quality-gate.mjs';
import {checkoutDesignFixture} from '../tests/fixtures/premium-v4-checkout.mjs';
import {assertClientPdfPrivacy} from '../lib/client-artifact-privacy.mjs';

const output=process.argv[2];
if(!output||process.argv.length!==3)throw Error('Provide a new output PDF path');
const destination=newAsterOutput(path.resolve(output));
if(path.extname(destination)!=='.pdf')throw Error('PDF_OUTPUT_REQUIRED');
const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
try{
 const context=await browser.newContext({offline:true,serviceWorkers:'block',viewport:{width:794,height:1123}});
 await context.route('**/*',r=>r.abort());
 const page=await context.newPage();
 const html=renderPremium(checkoutDesignFixture(),'en');
 await page.setContent(html,{waitUntil:'load'});
 await page.evaluate(()=>document.fonts.ready);
 await verifyPremiumPage(page,'en',true);
 // This annotation reproduces the empty image slot in the supplied design reference.
 // The client renderer never emits it and never substitutes it for approved evidence.
 const slot='<figure class="evidence proof-slot"><div class="caption"><strong>E-001 · M-001 · Chromium desktop · Cart</strong><span>Original browser evidence · 640 × 320 px</span></div>'+
  '<div class="frame"><div>EVIDENCE IMAGE SLOT<small>Full content width, 2:1 as the original, scaled 1.07× and never cropped.</small></div></div>'+
  '<figcaption>Figure E-001. Cart after selecting size M and adding T42. The cart row reads T42 · S · 2 · 24.00 EUR: expected size M, actual size S. Evidence supports M-001 and the related automated failure CART-VARIANT.</figcaption></figure>';
 let proof=html.replace('</head>','<style>.proof-slot .frame{aspect-ratio:2 / 1;display:grid;place-items:center;text-align:center;color:#4B5565;font-size:12px;font-weight:700;letter-spacing:.08em}.proof-slot small{display:block;font-weight:400;letter-spacing:0;font-size:11.33px;margin-top:8px}</style></head>')
  .replace(/(<article class="finding">[\s\S]*?)(<\/article>)/,(_,a,b)=>a+slot+b);
 // The synthetic evidence slot occupies the same space as approved evidence.
 let findingIndex=0;
 proof=proof.replace(/<article class="finding">/g,match=>++findingIndex===3?'<h2 class="finding-continuation">Automated findings (continued)</h2>'+match:match);
 if(proof===html)throw Error('No reference finding');
 await page.setContent(proof,{waitUntil:'load'});
 await page.evaluate(()=>document.fonts.ready);
 const pdf=await page.pdf({format:'A4',printBackground:true,preferCSSPageSize:true});
 assertClientPdfPrivacy(pdf);
 writeAsterOutput(destination,pdf);
 console.log('Synthetic Canva V4 design proof written');
}finally{await browser.close();}

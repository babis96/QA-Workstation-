import test from 'node:test';
import assert from 'node:assert/strict';
import {renderPremium} from '../dashboard/premium-report.mjs';
import {checkoutDesignFixture} from './fixtures/premium-v4-checkout.mjs';

test('V4 chart labels and compatibility headers retain their values',()=>{
 const html=renderPremium(checkoutDesignFixture(),'en');
 assert.match(html,/Failing profiles per automated issue group \(of 4\)/);
 const matrix=html.split('<section id="compatibility"')[1].split('</section>')[0];
 assert.match(matrix,/<th class="num">Desktop<\/th>/);
 assert.match(matrix,/<td class="num fail">FAIL<\/td>/);
 assert.doesNotMatch(html,/<h2 class="finding-continuation">/);
});

test('approved evidence with linked findings gets a continuation heading',()=>{
 const data=checkoutDesignFixture();
 data.manual[0].evidenceApproved=true;
 data.manual[0].image='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a0uQAAAAASUVORK5CYII=';
 const html=renderPremium(data,'en');
 assert.equal((html.match(/<h2 class="finding-continuation">/g)||[]).length,1);
 assert.match(html,/Automated findings \(continued\)/);
});

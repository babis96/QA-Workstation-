// Integer-cents eCommerce Pricing & Shipping Rule Engine (TB v1.0, AO-019, AO-020)
// Eliminates floating-point drift and generates exact boundary test cases.

/**
 * Computes expected checkout total in integer cents.
 * @param {object} p
 * @param {number} p.subtotalCents
 * @param {number} [p.discountPercent=0]
 * @param {number} [p.freeShippingThresholdCents=5000]
 * @param {number} [p.shippingCents=400]
 * @param {'after-discount'|'before-discount'} [p.shippingBasis='after-discount']
 */
export function computeCheckoutTotal({
  subtotalCents,
  discountPercent = 0,
  freeShippingThresholdCents = 5000,
  shippingCents = 400,
  shippingBasis = 'after-discount',
}) {
  const discountCents = Math.round((subtotalCents * discountPercent) / 100);
  const afterDiscountCents = Math.max(0, subtotalCents - discountCents);
  const basisCents = shippingBasis === 'before-discount' ? subtotalCents : afterDiscountCents;
  const appliedShippingCents = basisCents >= freeShippingThresholdCents ? 0 : shippingCents;
  return {
    subtotalCents,
    discountCents,
    afterDiscountCents,
    appliedShippingCents,
    totalCents: afterDiscountCents + appliedShippingCents,
    shippingBasis,
  };
}

/**
 * Generates the three mandatory shipping threshold boundary cases (below / equal / above).
 */
export function generateShippingBoundaryCases({
  freeShippingThresholdCents = 5000,
  shippingCents = 400,
} = {}) {
  return [freeShippingThresholdCents - 1, freeShippingThresholdCents, freeShippingThresholdCents + 1].map(
    (afterDiscountCents) => {
      const r = computeCheckoutTotal({
        subtotalCents: afterDiscountCents,
        discountPercent: 0,
        freeShippingThresholdCents,
        shippingCents,
        shippingBasis: 'after-discount',
      });
      return {
        afterDiscountCents,
        expectedShippingCents: r.appliedShippingCents,
        expectedTotalCents: r.totalCents,
      };
    }
  );
}

/** Synthetic tax-exclusive fixture: discount before tax, shipping untaxed. */
export function computeFixtureInvoice({unitCents,quantity,discountPercent=0,vatPercent=0}){
 if(![unitCents,quantity,discountPercent,vatPercent].every(Number.isSafeInteger)||unitCents<0||unitCents>1000000||quantity<1||quantity>100||discountPercent<0||discountPercent>100||vatPercent<0||vatPercent>100)throw Error('invalid_fixture_invoice');
 const base=computeCheckoutTotal({subtotalCents:unitCents*quantity,discountPercent});
 const vatCents=Math.round(base.afterDiscountCents*vatPercent/100);
 return {...base,vatCents,totalCents:base.totalCents+vatCents};
}

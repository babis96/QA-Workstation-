export function calculateOrderTotalsCents(input = {}) {
  const items = Array.isArray(input.items) ? input.items : [];
  const subtotalCents = items.reduce((sum, it) => sum + Math.round(Number(it.unitCents || 0)) * Math.max(0, Math.round(Number(it.qty || 0))), 0);
  const discountCents = Math.max(0, Math.min(subtotalCents, Math.round(Number(input.discountCents || 0))));
  const afterDiscountCents = subtotalCents - discountCents;
  const freeShippingThresholdCents = Number.isFinite(Number(input.freeShippingThresholdCents)) ? Math.round(Number(input.freeShippingThresholdCents)) : 5000;
  const shippingFeeCents = Number.isFinite(Number(input.shippingFeeCents)) ? Math.round(Number(input.shippingFeeCents)) : 0;
  const shippingCents = afterDiscountCents >= freeShippingThresholdCents ? 0 : shippingFeeCents;
  const vatRate = Number.isFinite(Number(input.vatRate)) ? Number(input.vatRate) : 0;
  const taxCents = Math.round(afterDiscountCents * vatRate);
  const totalCents = afterDiscountCents + shippingCents + taxCents;
  return { subtotalCents, discountCents, afterDiscountCents, shippingCents, taxCents, totalCents };
}
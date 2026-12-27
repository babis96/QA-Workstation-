import assert from "node:assert/strict";
import { calculateOrderTotalsCents } from "../dashboard/money-check.mjs";
const t1 = calculateOrderTotalsCents({ items: [{ unitCents: 4999, qty: 1 }], shippingFeeCents: 500, freeShippingThresholdCents: 5000 });
assert.equal(t1.shippingCents, 500); assert.equal(t1.totalCents, 5499);
const t2 = calculateOrderTotalsCents({ items: [{ unitCents: 5000, qty: 1 }], shippingFeeCents: 500, freeShippingThresholdCents: 5000 });
assert.equal(t2.shippingCents, 0); assert.equal(t2.totalCents, 5000);
const t3 = calculateOrderTotalsCents({ items: [{ unitCents: 5001, qty: 1 }], shippingFeeCents: 500, freeShippingThresholdCents: 5000 });
assert.equal(t3.shippingCents, 0); assert.equal(t3.totalCents, 5001);
console.log("VERIFY_MONEY_TB_066_OK");
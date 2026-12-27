import assert from "node:assert/strict";
import { evaluateVisualBaseline } from "../dashboard/visual-baseline.mjs";
const refOnly = evaluateVisualBaseline({ browser: "chromium", baseline: { width: 1440, height: 900, browser: "chromium" } });
assert.equal(refOnly.status, "REFERENCE_ONLY"); assert.equal(refOnly.canCompare, false); assert.equal(refOnly.mobileNote, "Mobile not captured");
const mismatch = evaluateVisualBaseline({ browser: "chromium", baseline: { width: 1440, height: 900, browser: "chromium" }, candidate: { width: 390, height: 844, browser: "chromium" } });
assert.equal(mismatch.status, "MISMATCH_ERROR"); assert.equal(mismatch.canCompare, false);
const pass = evaluateVisualBaseline({ browser: "chromium", diffPct: 0.1, baseline: { width: 1440, height: 900, browser: "chromium" }, candidate: { width: 1440, height: 900, browser: "chromium" } });
assert.equal(pass.status, "PASS"); assert.equal(pass.canCompare, true);
console.log("VERIFY_VISUAL_TB_063_OK");
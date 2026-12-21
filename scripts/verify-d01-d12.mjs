import assert from "node:assert/strict";
import { evaluateReportContract } from "../dashboard/report-contract.mjs";
import { evaluateVisualBaseline } from "../dashboard/visual-baseline.mjs";
import { calculateOrderTotalsCents } from "../dashboard/money-check.mjs";
import { inspectExportPrivacy } from "../dashboard/privacy-guard.mjs";
const cases = [
  { id: "D01", ok: evaluateReportContract({ slug: "demo-shop", clientName: "Demo Shop", hasApprovedPlan: false, checks: [{ id: "API-PRODUCT", status: "WARN", severity: "CONDITION" }] }).policyDecision === "INCOMPLETE" },
  { id: "D02", ok: evaluateReportContract({ slug: "clean-shop", clientName: "Clean Shop", hasApprovedPlan: true, plannedTotal: 1, checks: [{ id: "CHK-1", status: "PASS" }] }).policyDecision === "GO" },
  { id: "D03", ok: evaluateReportContract({ slug: "demo-shop", clientName: "Demo Shop", checks: [] }).exportAllowed === false },
  { id: "D04", ok: evaluateReportContract({ slug: "demo-shop", clientName: "Demo Shop", hasApprovedPlan: true, plannedTotal: 1, checks: [{ id: "CHK-1", status: "FAIL", severity: "BLOCKER" }] }).policyDecision === "NO-GO" },
  { id: "D08", ok: evaluateVisualBaseline({ browser: "chromium", baseline: { width: 1440, height: 900, browser: "chromium" }, candidate: { width: 390, height: 844, browser: "chromium" } }).status === "MISMATCH_ERROR" },
  { id: "D10", ok: inspectExportPrivacy({ slug: "demo-shop", expectedSlug: "other-shop", text: "api_key=secret12345" }).findings.length === 2 },
  { id: "D11", ok: evaluateReportContract({ slug: "demo-shop", clientName: "Demo Shop", hasApprovedPlan: true, plannedTotal: 1, checks: [{ id: "CHK-1", status: "WARN", severity: "CONDITION" }] }).policyDecision === "GO WITH CONDITIONS" },
  { id: "D12", ok: evaluateReportContract({ slug: "demo-shop", clientName: "Demo Shop", hasCorruptEvidence: true, checks: [{ id: "CHK-1", status: "PASS" }] }).exportAllowed === false },
  { id: "MONEY", ok: calculateOrderTotalsCents({ items: [{ unitCents: 5000, qty: 1 }], shippingFeeCents: 500 }).totalCents === 5000 }
];
for (const c of cases) assert.equal(c.ok, true, "Failed case: " + c.id);
console.log("VERIFY_D01_D12_SUITE_OK (" + cases.length + " checks)");
# Canva V4 client report design

The supplied **QA Workstation — Premium Report V4 (Checkout Demo)(3).pdf** is the visual reference. Its SHA-256 is `e13bf6b1456a74122585f22e6fe1ac3856284888843727430a01f2fbbb740746`. Pages 1–9 show the synthetic report. Pages 10–12 contain design specifications and are not client report pages.

The premium renderer uses an A4 layout, a full-bleed navy cover, Noto Sans, the two-ring score gauge, eight cover metrics, numbered sections, status colors, compact tables, horizontal charts and running page headers and footers. English and Greek use the same components. The bundled fonts are distributed under the license in `dashboard/fonts/OFL.txt`.

## Design lock

The runtime checks `dashboard/premium-design-lock.json` against a pinned digest and verifies every listed file before rendering. The regression test independently pins the approved manifest digest and exercises tampering. An unexpected design change stops rendering. There is no automatic baseline update.

Report data remains dynamic. Page breaks depend on the amount of evidence and the selected language. Only approved embedded images appear in client reports. Missing evidence is never replaced with a screenshot or a placeholder. Findings, release decisions and financial claims retain their evidence and review requirements.

## Verification

Run the following checks from the repository root.

~~~sh
node --test tests/premium-design-lock.test.mjs tests/premium-editorial-layout.test.mjs tests/client-report-premium-render.test.mjs tests/premium-financial-report.test.mjs
~~~

An offline synthetic design proof can be generated with a new output path. It includes the empty image slot visible in the reference. That annotation is confined to the proof and is never emitted in client reports.

~~~sh
node scripts/render-premium-design-proof.mjs /private/owner-only/Canva-V4-Design-Proof.pdf
~~~

Set `QA_EH_CHROMIUM` to an installed Chromium executable when the Playwright browser is unavailable. The proof uses synthetic data and does not certify a customer.

The design stays fixed until the owner explicitly requests a new version. A new version requires a separate reference, review, updated lock and regression baseline.

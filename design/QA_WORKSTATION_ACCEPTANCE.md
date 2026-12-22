# QA Workstation — technical release acceptance

Evidence baseline: commit `86898411ed69f3494ab2f3f213dedaa76eee570f`, [GitHub Actions regression 50445828075](https://github.com/babis96/QA-Workstation-/actions/runs/50445828075). All five independent gates must succeed on the evidence commit; intentionally faulty fixtures must fail for their specified reasons. This record certifies reproducible local fixtures, not a customer's live system.

| TB | Technical acceptance and evidence |
|---|---|
| 001–004 | Checkout: versioned client scope, required/excluded/blocked/failed classification, delayed cart updates, wrong variant, wrong subtotal, missing cart/checkout. Both reports include browser attribution. |
| 005 | Report: stable finding identity across title rename, distinct client identity, backward-compatible history, duplicate protection. |
| 006 | Checkout: capture real browser screenshot, enter all manual fields, link an automated failure, persist notes, export the approved text and image, reject unknown source and mismatched run. |
| 007 | Report and checkout: multipage Greek PDF, complete multiline evidence, 360 px HTML without horizontal overflow, exact browser attribution. |
| 008 | Report: reject mixed customer/environment scopes, require screenshot publication approval, bind notes to a run, restrict the public workflow to demo configuration. Private evidence must be kept in the agreed location and deleted under the client's retention agreement. No customer data belongs in the public workflow. |
| 009 | Report: terminate exporter before PDF, verify no published package and stale lock protection, recover after confirming process ended, two simultaneous exports yield only one package, failed storage cannot publish, SHA-256 receipt and no overwrite. |
| 010 | Pricing: 32/32 clean (four profiles), 12 known faults detected and 20 unaffected cases pass, six exact UI/API PDF discrepancy rows including €49.99, €50.00 and €50.01. |
| 011 | Journey: local checkout keyboard trap, missing focus ring, mobile overlay, missing labels, menu and variant, validation-error focus. Validation only on approved loopback and non-submitting button. |
| 012 | Journey/report: cold context samples and median, one delayed sample vs sustained latency, product-only delay attributed by page and device, reject comparisons with changed conditions. |
| 013 | Sandbox: local payment success, decline, cancel, repeat submit with a single order and correct amount/currency, detect duplicate order. Production payments not performed. |
| 014 | Sandbox: local fake inbox/CRM receipt check and false-success fault, GET/HEAD contract checks for status, headers, JSON types/values, latency, no redirect following. External provider not certified. |
| 015 | **External acceptance pending.** Requires an actual consenting customer and approved private staging, review of evidence, reproduction by their developer, feedback and retest. |
| Cross-browser | Chromium desktop/mobile, Firefox and WebKit checkout/pricing fixtures. Mobile is emulated, not a physical device. |

## Operation
The dashboard's eShop roadmap has 15 milestones (including cross-browser and excluding the separately tracked CRM extension). With all technical gates certified this means 14/15 = 93%, not commercial readiness or a 100% guarantee that a client's site is defect-free. Keep PR #4 open until review. No external payment, form submission, paid API, or main-branch change is authorized by this record.

The public regression uses standard `ubuntu-latest` runners. A failing matrix job does not cancel other gates. Re-run the regression after any relevant change; the linked evidence is specific to its commit.


## Integrated business-engine checkpoint — 2026-12-22

Evidence: commit `d12df1cc8bcc82ca1b4a0adcb9abf68b15d599bb`, [CI 51178780637](https://github.com/babis96/QA-Workstation-/actions/runs/51178780637), 116 passed, 0 failed, 0 skipped. Test 62 verifies three financial evidence payloads with two cases each, rejects missing financial report evidence, generates a pending PDF and checks extracted 124,28 and dynamic-1-0 plus scope receipt. TAP escaping repair restores evidence transfer. This is additional fixture evidence, not a rerun of all five historical gates or a customer acceptance.

Next commercial gate: TB-015 remains open. Follow [QA_PILOT_PROTOCOL.md](QA_PILOT_PROTOCOL.md): obtain written consent and approved private staging, agree journeys and safe stop, execute privately, review/redact report, obtain developer reproduction, retest and owner coverage acknowledgement. Do not mark the pilot passed from synthetic evidence. The historical eShop milestone count remains 14/15; 116/116 is a separate regression metric.

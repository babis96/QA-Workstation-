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

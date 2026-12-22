# L02 synthetic delivery validation — 2026-12-22

Operator executed the synthetic delivery on Android Termux / Ubuntu proot. Terminal screenshots show start 19:39:13 +01:00, end 19:39:22, exporter real 6.923 s, one-page PDF 49,008 bytes, and receipt SHA-256 checks PASS for index.html and report.pdf. The uploaded PDF was visually reviewed: no visible clipping or overlap; one synthetic cart quantity failure, Desktop Chromium, 1 executed / 1 failed. Grammar defects were identified and corrected in commit 6e4a4207e6ab70ea0988cd6a3be47de665e95276; corrected rendering still requires regression verification.

This is evidence of synthetic report generation, not a live shop test, confirmed manual bug, payment test, customer acceptance or paid sale. Detailed reproduction steps and actual/expected values were not supplied. Exact local source commit and receipt digest were not captured. Do not mark TB-015 complete. The separate business-engine approval workflow is not certified by this run.

Next: verify corrected English output, then obtain a real authorized pilot customer and agree scope before testing.

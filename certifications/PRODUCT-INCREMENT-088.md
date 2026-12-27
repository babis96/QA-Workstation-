# Product increment 088

QA-0357 inspects the actual client PDF bytes before release. Poppler checks
standard and custom metadata, reported page URLs, embedded files and JavaScript.
The gate rejects XMP, unknown metadata, encryption, attachments, JavaScript and
URLs with credentials, queries or fragments. The private scratch directory is
removed after inspection. Runtime preflight also checks for pdfdetach.

Local execution
- 16/16 targeted Node tests passed, including existing fixture export, visual
  boundary and runtime preflight checks.
- 5/5 selected PDF publication tests passed.
- 4/4 structural tests passed with actual synthetic PDF objects, including XMP,
  private metadata, attached files, JavaScript and unsafe page links.
- Python regression suite 76/76 passed.

This is scoped PDF inspection. Poppler does not prove the absence of private
pixels or every PDF action. Other exporters and human review remain open.
The independent CI for this revision has not yet been completed. No customer
file was accessed or published.

Source SHA-256
- `lib/client-pdf-structure.mjs` `d9f992eb99a9075e161e5171279ad5c66040e06bca475dbd499742cc56dceacf`
- `lib/client-artifact-privacy.mjs` `22265e9258a9692f8da45fec3f8a088488be7b45a63796f25db40e7e374bbc1f`
- `lib/runtime-preflight.mjs` `be06b75958a6c5020902f354b2e0f837b1bad26a0e9f9973ed8b4502abeb335a`
- `tests/qa-pdf-privacy-structure.test.mjs` `dfce39ed7148115de2da8b7eb215c167c442b9f678919da07d1f960c1f3cd9f1`

Execution logs SHA-256
- [QA-0357-node.tap](evidence/QA-0357-node.tap) `d2a2302163f0ddf6517faef5d874bbd41910a05df3acb6300e9890b8fcc10f91`
- [QA-0357-report.tap](evidence/QA-0357-report.tap) `311b7d4821e030d39c5e9809a8b3a4f9042ba76d3823b87779e8669a9bfba77f`
- [QA-0357-structure.tap](evidence/QA-0357-structure.tap) `3d14154161c0a0dfaa615073dc30506bd8476c47d0d94e49db1c1f1926fcb504`
- [QA-0357-python.log](evidence/QA-0357-python.log) `681fda1e5c71f6783bdf1d43e5ac00fc8764f4542ba0f452c7c25758ad9f7ab8`

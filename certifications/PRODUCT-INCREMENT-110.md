# Product increment 110

The independent run for increment 109 failed in the real Chromium signed
staging test. No new checkpoint was certified by that run. The signed capture
path now normalizes browser PNGs by removing ancillary chunks after checking
their CRCs, then validates the retained bytes before verifying the visual mask
and signing. It still rejects malformed image data and unknown critical chunks.

A new browser test exercises Chromium, Firefox and WebKit using synthetic
private fields. On failure it reports only PNG chunk types, sizes and header
values. Local tests confirm metadata removal, corruption rejection and strict
verification of signed bytes. The browser test requires the independent CI
environment. The prior nine scoped claims remain pending a new run.

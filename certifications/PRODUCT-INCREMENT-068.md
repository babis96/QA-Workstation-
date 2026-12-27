# Product increment 068

## Scope

FIX-002-08 is covered for the guarded local fixture execution paths. A persisted
SQLite stop generation is advanced on each stop, including when a stop is
followed immediately by resume. Older workers cannot resume their claim.
Reserved HTTP requests are aborted and browser contexts are closed when the
generation changes. Visual capture, discovery and preflight share this guard.

## Verification

The CI jobs exercise a stopped claim in a restarted process, interruption of a
real loopback HTTP response, interruption of a Chromium navigation, and migration
of a version 27 database. The old worker must emit no additional requests.
A fresh reservation after an explicit resume is also tested. The browser guard
retains separate request, byte, page and duration bounds for visual capture.

This certification is conditional on successful `verify` and `independent`
jobs for the commit being assessed. The dedicated WooCommerce job remains in
the same workflow. The stop mechanism cannot recall a request already sent.
Production and external execution remain outside the local fixture policy.

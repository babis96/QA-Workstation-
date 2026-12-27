# Product increment 101

The client artifact guard now rejects browser cookie and storage containers,
private header objects and header pairs, and additional explicit personal fields.
The new canary tests exercise nested JSON, text, encoded URLs and unknown client
summary fields. Rejected private exports are checked before any file is created.

The scoped CI proof validator also requires the named checks and source files
for the proposed privacy, environment boundary and live progress decisions.
The existing certified register remains 61/92. These changes and proposed
decisions await the full primary and independent CI runs.

The guard covers the tested text and structured representations. Arbitrary
image pixels and other active exporters require separate review. No customer,
staging or production system was contacted.

CI run 52159591711 stopped at the strict TAP plan check because the safety
suite contained 11 tests and the scoped manifest listed only one. The manifest
now includes every test in that suite. The verifier reports the failing suite
name on TAP validation errors. The three decisions remain partial pending CI.

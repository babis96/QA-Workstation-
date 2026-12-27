# Product increment 095

[CI run 52139362540](https://github.com/babis96/QA-Workstation-/actions/runs/52139362540)
at 608de4f passed the WooCommerce job but stopped in the verification job
at the P0 check. The independent job did not run. The closed client summary
schema did not accept the older `checks` field used by P0.

The schema now validates `checks` with the same rules as `rows` and rejects
summaries that supply both. A regression covers unknown fields in the
legacy form. Four additional original requirements have source, caller and
mandatory test bindings for limited local fixture scope. There are now 74
bindings for 71 of 200 original requirements. These links do not certify
full acceptance of those requirements.

The local run passed 83 Python tests, 16 supplemental tests in six suites,
the P0 check and the retest lifecycle check. The scoped run used a dirty
development worktree. [Local log](evidence/QA-0367-0368-local.log).
QA-0367 and QA-0368 await independent verification. The certified FIX count
remains 55/92 until a complete CI run and its independent receipt are verified.

# Product increment 108

Private legacy exports now publish through a locked, recoverable transaction
directory. The writer syncs the intent and payload, links the completed file
without replacement, and cleans only its reserved transaction directory.

Tests kill actual writer processes at six phases. Recovery preserves a linked
destination, removes abandoned private payloads, and refuses unsafe links
and unexpected entries. Existing private export, PDF and fixture tests pass
locally. Independent CI for this revision is pending.

The change covers individual file publication. Older unbound temporary files,
interrupted multi-file bundles, unmarked image content and production trust
enrollment require separate review. No external delivery is certified here.

The historical output auditor now requires an actual Node entrypoint execution
or a named function call for each of the 60 routes and 22 additional paths.
Each witness is tied to its passing named test. Module loading alone is
insufficient. The auditor observes only local test execution and does not
approve external output. Browser-dependent checks await the clean CI runner.

The prior scoped checkpoint claims remain pending a new run because the shared
private writer changed. The 21 originally partial decisions still require
their individual acceptance evidence.

[Run 52180941661](https://github.com/babis96/QA-Workstation-/actions/runs/52180941661)
passed the primary, independent and WooCommerce jobs for commit
`69d18c5990a2d311a8730d3cb5252e87de9a0e83`. Its independent and primary
output diagnostics matched. The new private writer requires a fresh run of
the nine scoped claims before those claims can be restored.

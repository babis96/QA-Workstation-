# Product increment 124

The interactive delivery review now loads the separately protected evidence
trust policy and verifies the version 2 package before prompting the reviewer.
The private publication command requires an explicit package digest and
rechecks the package, reviewer identity and role. Recovery uses the same
trusted evidence policy and refuses ambiguous locations.

[Local test output](../evidence/QA-0385-local.tap) records 18 passing tests.
The end-to-end test uses an isolated HTTPS identity provider, an authenticated
test reviewer and a signed synthetic package. It rejects a changed preview
and an incorrect publication digest, then exercises private local publication
and recovery. Additional tests reject foreign tenant trust, private keys in
the public-key policy and unsafe policy permissions.

No real identity provider, human approval or client publication was used.
Independent CI for this revision and real provider enrollment remain open.
The 92-checkpoint register still records 65 verified, 20 partial and 7 blocked.

[Run 52208009679](https://github.com/babis96/QA-Workstation-/actions/runs/52208009679)
passed the primary and WooCommerce jobs, but independent verification failed
on the Git parent check after the suites passed. The push contained two
commits. The workflow now resolves the actual direct parent and verifies that
the previous branch head is on its first-parent history. Three regression
tests cover a multi-commit push, unrelated history and a merge head.

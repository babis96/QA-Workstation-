# Executed test evidence

The register links selected parts of original requirements to an exported
symbol, an active caller and a named mandatory test. Each entry describes
the limited local scope it covers. Multiple tests can be linked to one
requirement.

The independent audit checks the links against the source bytes and the
verified gate receipt. A missing, changed, duplicated or unexecuted binding
fails the audit. Synthetic test receipts are used only by the validator's
unit tests. The CI audit uses the separately verified real receipt.

These bindings do not close an original requirement or establish
production acceptance. Human review, external permissions and any
uncovered acceptance criteria remain tracked separately.

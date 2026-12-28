# WSL browser failure diagnostics

The WSL log for commit `3f17fac5d07b1f05117224f256c9d96793aa33da` records a 120-second timeout in the synthetic screenshot test and a failure in the mandatory browser suite. The mandatory gate retained its detailed TAP in the private output directory. The supplied excerpt does not contain the failing subtest or establish the screenshot timeout cause.

`scripts/qa-browser-capture-diagnose.mjs` runs the same synthetic masked screenshot and PNG checks for one named browser and prints the current stage. The caller must enforce a process timeout. The primary and independent CI jobs include the diagnostic unit tests through their QBE test glob. These tests check invalid input and a missing executable without treating failure as completion. Actual three-browser diagnostic execution remains to be run on WSL.

This change supplies diagnostics only. It does not alter a product requirement, acceptance criterion, timeout in the affected tests, checkpoint status, or operational backlog state. WSL execution and the original mandatory TAP are still needed to investigate the reported failures. The output is not machine-authenticated evidence.

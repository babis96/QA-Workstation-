# Native Windows private comparison

The Windows comparison path now validates the native DACL and owner through
Windows PowerShell. A newly created temporary test directory is restricted
before any test data is written. Comparison writers use a SQLite immediate
transaction, with a zero busy timeout, to serialize updates and release the
lock if the process terminates. The existing Linux flock path is unchanged.

The native Windows test exercises ACL rejection, a concurrent writer,
termination and lock reacquisition, and a persisted comparison state. It must
run on a Windows runner before this work can be verified. Native Windows
private hub and export locking remain fail-closed. Directory fsync is not
available through the POSIX interface on Windows. The file is flushed before
publication, and power-loss durability is not established by this test.

Linux targeted regressions passed locally. No Windows execution or external
checkpoint approval is claimed in this document. The scoped source remains
pending independent CI replay.

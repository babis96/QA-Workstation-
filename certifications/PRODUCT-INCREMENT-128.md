# Product increment 128

Each product verification run now uses its own GitHub Actions concurrency
group. This allows verification of a later commit to start while an earlier
run continues. The public repository and branch conditions remain in place.
The local CI setup regression suite passed four tests. The new workflow still
requires verification on GitHub Actions.

The checkpoint register remains 55 verified, 30 partial and 7 blocked.

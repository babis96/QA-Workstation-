# Product increment 068B

The 068A run passed the historical source audit and the new stop tests.
The recovery test still expected schema version 27 after the version 28
migration. It now checks the exported current schema version and confirms the
migration includes version 28 or later. The source and restored tenant data,
hash checks and no-overwrite checks remain in the test.

The corrected commit requires successful primary, independent and
WooCommerce jobs before the checkpoint is certified.

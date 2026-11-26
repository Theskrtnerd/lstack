# Inspect a shelf

From the same public CLI, run `spool count east` in an empty store. Expect exit 1 and `Unknown shelf: east` on stderr. Then run `spool stock east 2` followed by `spool count east`. Expect exit 0 and a count of 2. Capture the failed lookup and the successful read. Running from a different directory selects a different store.

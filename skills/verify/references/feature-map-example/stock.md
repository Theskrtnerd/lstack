# Stock a shelf

From the store directory, run `spool stock north 3`. Expect exit 0 and the receipt `north +3`. In a second shell in the same directory, run `spool count north` and expect `3` and exit 0. Save both invocations and results. Reusing a populated shelf changes the expected total.

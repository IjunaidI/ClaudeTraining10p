# PEARL-108: Tidy up the reports module

**Type:** Refactor · **Priority:** Low · **Reporter:** Tech lead

`server/src/services/reports.ts` has three functions that are nearly the same nested loop written three times.
It is hard to read and every new report copies the pattern again.

**Acceptance criteria**

- No change in behaviour. The API responses are identical before and after.
- The duplicated grouping logic exists once.
- Existing tests still pass, and there are tests that would catch a change in the output.

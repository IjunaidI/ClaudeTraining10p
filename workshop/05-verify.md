# 5. Run tests and verify evidence (10 min)

**Goal:** separate "Claude says it works" from "here is the proof". Passing tests are necessary, not sufficient.

## Step 1: the three checks

```text
Run the full test suite and the typecheck. Report exactly: how many tests ran, how many failed, and paste any failure output. Do not summarise.
```

## Step 2: verify in the real app, not just in tests

Restart the API so the in-memory data is fresh (stop and re-run `npm run dev`), then:

```text
Verify the fix for the ticket I just closed against the running app on port 3001. Use the exact scenario from the ticket and show me the before/after numbers.
```

Then do the same scenario yourself in the browser. Does what you see match what Claude reported?

## Step 3: mutation check

A test that cannot fail proves nothing. Test the test:

```text
Temporarily revert just the fix (keep the new test), run the test and show me that it fails. Then restore the fix and show me it passes.
```

## Step 4: look for collateral damage

```text
What else calls the code I changed? List the callers and tell me which of them are covered by a test.
```

## Evidence checklist for a bug fix

- [ ] A test that failed before the fix and passes after
- [ ] The full suite passes, with the numbers shown
- [ ] Typecheck passes
- [ ] The ticket's own scenario checked in the running app
- [ ] The diff contains the fix and the test, nothing else

## Talk about it

- Did anyone's "fixed" bug turn out not to be fixed in the browser?
- What evidence does your team's PR template ask for today?

# 6. Refactor and review the diff (10 min)

**Goal:** change the shape of code without changing what it does, and review the result like you would a colleague's PR.

Ticket: [PEARL-108: Tidy up the reports module](../tickets/PEARL-108.md)

## Step 1: pin the behaviour first

```text
Before any refactoring: add characterisation tests for server/src/services/reports.ts that pin the exact current output of every function against the seed data. Run them.
```

## Step 2: refactor under the tests

```text
Now do tickets/PEARL-108.md. Behaviour must not change: the tests you just wrote must pass without being edited. Keep the exported function names and return shapes.
```

If a characterisation test needs editing to pass, the refactor changed behaviour. Stop and find out why.

## Step 3: review the diff

```bash
git diff
```

Read it yourself first. Then get a second opinion:

```text
/code-review
```

`/code-review` looks for correctness bugs in your uncommitted changes. `/simplify` looks for clean-up and reuse.
`/security-review` looks for security problems in the branch. None of them replaces you reading the diff.

## Step 4: commit with a message that explains why

```text
Commit this work as separate commits per ticket, each message saying what was wrong and how the fix was verified.
```

## Talk about it

- Did the review find anything you had missed?
- Refactor commits and bug-fix commits: why keep them apart?

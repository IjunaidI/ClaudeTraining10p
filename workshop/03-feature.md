# 3. Make a targeted feature change (15 min)

**Goal:** ship PEARL-107 as a small, reviewable change with tests, and nothing else in the diff.

## Step 1: implement from the approved plan

If you approved the plan in module 2, Claude is already going. Otherwise:

```text
Implement tickets/PEARL-107.md. Write the tests first, run them to see them fail, then implement until they pass. Do not change anything the ticket does not ask for.
```

Watch what it does. Interrupt with `Esc` if it starts touching unrelated files, and say why.

## Step 2: check the acceptance criteria yourself

```bash
curl -s "http://localhost:3001/api/orders/export.csv?status=paid" | head -5
```

Then in the browser: filter the orders page, click **Export CSV**, open the file.

## Step 3: ask for the evidence

```text
Go through the acceptance criteria in the ticket one by one and show me the evidence for each: the test name, or the command output.
```

## Step 4: look at the diff

```bash
git diff --stat
```

Is every changed file one you expected? If not, ask Claude why it is there, or have it reverted.

## Talk about it

- "Do not change anything the ticket does not ask for": did that sentence matter?
- Did you find a bug while testing the export? (Hold that thought until module 4. Do not fix it here.)

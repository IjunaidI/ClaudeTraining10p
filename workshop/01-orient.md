# 1. Orient in an unfamiliar repository (15 min)

**Goal:** in 15 minutes, know this codebase well enough to be trusted with a ticket, and leave that knowledge behind in `CLAUDE.md`.

## Step 1: ask before you read (5 min)

Ask questions the way you would ask the engineer who wrote it. Try these one at a time:

```text
Give me a tour of this repository: what the app does, how a request flows from the React page to the data, and where the business rules live. Cite files and line numbers.
```

```text
How do I run, test and typecheck this project? Run the tests and tell me what is and is not covered.
```

```text
Trace exactly what happens when I open an invoice in the browser, function by function.
```

Notice: Claude reads the code and runs commands to answer. You did not paste any files.

## Step 2: check one claim (3 min)

Pick one thing Claude told you and verify it by clicking the file reference. Getting into this habit now is the point of the whole session.

## Step 3: create project memory (7 min)

```text
/init
```

Read the `CLAUDE.md` it proposes. Then improve it with what a new teammate would actually need:

```text
Update CLAUDE.md: add that docs/business-rules.md is the source of truth for behaviour, that all money is integer cents, that every bug fix needs a failing test first, and the exact commands for test and typecheck. Keep it under 40 lines.
```

`CLAUDE.md` is loaded into every session in this repository. Short and specific beats long and generic.

## Talk about it

- What did Claude get right faster than you would have? What did it miss?
- What would you put in `CLAUDE.md` for your real project?

**Useful:** `/context` shows what is filling the context window. `/memory` opens the memory files.

# 4. Reproduce and fix a bug (25 min)

**Goal:** practise the bug loop until it is a reflex: **reproduce, failing test, root cause, smallest fix, green.**

Run `/clear` first so the feature work is not in the context.

## Part A: together (10 min). PEARL-101

Ticket: [PEARL-101: The oldest orders are missing from the orders list](../tickets/PEARL-101.md)

**1. Reproduce it yourself.** Open the orders page, go to page 2. Is the ticket right?

**2. Ask Claude to reproduce it, not fix it.**

```text
Read tickets/PEARL-101.md. Reproduce the bug against the running API on port 3001 and show me the output. Do not change any code yet.
```

**3. Failing test first.**

```text
Write the smallest test that fails because of this bug. Run it and show me the failure. Still no fix.
```

Check the test: does it fail for the reason in the ticket, or for some other reason?

**4. Root cause, then fix.**

```text
Explain the root cause in two sentences, then make the smallest change that fixes it. Run the whole test suite.
```

**5. Ask the question that finds the next bug.**

```text
Why did the existing pagination tests not catch this? Is there anything else with the same blind spot?
```

## Part B: on your own (15 min). Pick one

| Ticket | Flavour | Difficulty |
| --- | --- | --- |
| [PEARL-102](../tickets/PEARL-102.md) Tax does not match Finance | The spec decides. Read `docs/business-rules.md` | Medium |
| [PEARL-104](../tickets/PEARL-104.md) Stock went negative | Validation gap. Reproduce through the UI first | Medium |
| [PEARL-106](../tickets/PEARL-106.md) Total changes on every refresh | State is changing somewhere it should not | Hard |
| [PEARL-105](../tickets/PEARL-105.md) Search shows the wrong orders | Front end, timing | Hard |

One prompt that carries the whole loop:

```text
Fix tickets/PEARL-106.md. Work in this order and stop after each step so I can check: (1) reproduce it and show me, (2) write a failing test, (3) explain the root cause, (4) make the smallest fix, (5) run all tests and typecheck.
```

## When Claude goes wrong (it will, at least once)

| What you see | What to do |
| --- | --- |
| It "fixes" the symptom, for example by changing the test or special-casing an order number | Say so plainly: "That hides the symptom. What is the root cause?" |
| It proposes a big rewrite | "Smallest change that makes the failing test pass." |
| It has tried three things and none worked | `Esc` `Esc` to rewind to before the attempts, then give it the evidence you have |
| It says "fixed" without running anything | "Show me the test output." |

## Talk about it

- Which step did you most want to skip? What would have happened?
- PEARL-102 and PEARL-106 are in the same function. Did your fix for one touch the other?

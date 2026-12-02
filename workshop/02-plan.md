# 2. Plan before editing (10 min)

**Goal:** agree the approach before a single file changes. A wrong plan costs one message to fix. A wrong implementation costs a review.

Ticket: [PEARL-107: Export the orders list to CSV](../tickets/PEARL-107.md)

## Step 1: enter plan mode

Press `Shift+Tab` until the mode line says **plan mode** (or start a prompt with `/plan`). In plan mode Claude can read and search but cannot edit.

```text
Read tickets/PEARL-107.md and plan the implementation. Reuse the existing list/filter/sort code rather than duplicating it. Tell me which files change, what tests you will add, and anything in the ticket that is ambiguous.
```

## Step 2: push back on the plan

Do not accept the first plan. Steer it. For example:

```text
Do not add a CSV library, the escaping rules are small enough to write and test. And where does the route go so that /api/orders/export.csv is not captured by /api/orders/:id?
```

Things a good plan for this ticket has:

- It reuses `listOrders` (or extracts the filtering from it) instead of copying it.
- It notices the export must **not** be paginated, and says how.
- It names the tests: header row, escaping, filters honoured.
- It keeps the change small: one route, one function, one link.

## Step 3: approve

When the plan is what you would have written on a good day, approve it and go to module 3.

## Talk about it

- What did the plan catch that you would have hit halfway through coding?
- When is planning overkill? (One-line fixes. Say so and skip it.)

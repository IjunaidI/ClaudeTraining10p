# Workshop agenda (2 hours)

The loop you are practising all session: **steer, test, correct.** You steer Claude with a clear goal, Claude produces
evidence (a failing test, a passing test, a diff), and you correct course from the evidence, not from how confident the answer sounds.

| Time | Module | You will | Ticket |
| --- | --- | --- | --- |
| 0:00 | [0. Setup](00-setup.md) | Get the app and Claude Code running | |
| 0:10 | [1. Orient in an unfamiliar repository](01-orient.md) | Map the codebase, create `CLAUDE.md` | |
| 0:25 | [2. Plan before editing](02-plan.md) | Use plan mode to agree an approach first | PEARL-107 |
| 0:35 | [3. Make a targeted feature change](03-feature.md) | Ship a small feature with tests | PEARL-107 |
| 0:50 | [4. Reproduce and fix a bug](04-bugfix.md) | Failing test first, then the fix | PEARL-101, then your pick |
| 1:15 | [5. Run tests and verify evidence](05-verify.md) | Make Claude prove it, in the running app | |
| 1:25 | [6. Refactor and review the diff](06-refactor-review.md) | Refactor safely, review before commit | PEARL-108 |
| 1:35 | [7. Ticket triage on a schedule, fixes in parallel](07-jira-parallel.md) | Morning Jira summary, plan, parallel sessions | The rest |
| 1:50 | [8. Bonus: Claude Design for front-end developers](08-bonus-claude-design.md) | Design, then hand off to code | |
| 1:57 | Wrap-up | What to take back to your project | |

## Ground rules

- **The tickets describe symptoms.** Do not paste a guess at the cause into your prompt. Let Claude find it and show you.
- **`docs/business-rules.md` is the definition of correct.** Point Claude at it.
- **No fix without a failing test first.** If you cannot make it fail, you do not understand it yet.
- **Read the diff.** You are the reviewer of record for everything Claude writes.
- Stuck or going in circles? Press `Esc` to stop, `Esc` `Esc` (or `/rewind`) to go back, `/clear` to start a fresh context.

## If you fall behind

Every module starts from a working tree. You can skip one and join the next. Modules 4 and 7 have enough tickets
for fast finishers to keep going.

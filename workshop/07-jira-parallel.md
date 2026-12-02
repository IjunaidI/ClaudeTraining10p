# 7. Ticket triage on a schedule, fixes in parallel (15 min)

**Goal:** stop doing by hand what Claude can do before you sit down. Every morning: a summary of your Jira tickets,
a plan, and one isolated session per independent ticket, each bringing back a branch with evidence.

This module has three parts. Part A and B work without Jira. Part C connects the real thing.

## Part A: triage with a project skill (5 min)

This repository ships a skill, [`.claude/skills/triage-tickets/SKILL.md`](../.claude/skills/triage-tickets/SKILL.md). Read it. It is plain Markdown. Then run it:

```text
/triage-tickets
```

It reads your open tickets (from Jira if the Atlassian connector is connected, otherwise from `tickets/`), and returns:

1. a summary table (ticket, type, priority, one-line restatement),
2. a plan per ticket (likely area of the code, how it will be reproduced),
3. **batches**: which tickets touch different files and can run in parallel, and which must go one after another.

It stops there and asks you. Triage is read-only on purpose.

## Part B: fan out (5 min)

Approve a batch:

```text
Start the first batch in parallel: one bug-fixer subagent per ticket, each in its own worktree.
```

Each ticket goes to the [`bug-fixer`](../.claude/agents/bug-fixer.md) subagent. It runs in its own git worktree
(`isolation: worktree`), so parallel fixes cannot overwrite each other, and it must come back with a failing-then-passing test.

While they run, look at what is happening:

- **CLI:** `claude agents` opens the agent view.
- **Desktop app:** each session shows in the sidebar. Open any of them to watch or steer.

Other ways to run tickets in parallel, same idea:

| Way | Command | Good for |
| --- | --- | --- |
| A session per ticket in a worktree | `claude --worktree pearl-109` | You want to steer each one yourself |
| A background session | `claude --bg "Fix tickets/PEARL-110.md following CLAUDE.md"` | Fire and check later |
| A session per ticket in the desktop app | New session, worktree on | Watching several side by side |
| A cloud session | `claude --cloud "Fix PEARL-110 ..."` | Laptop closed. Needs the repo on GitHub |

When they finish, you are the reviewer: read each diff, run module 5's checklist, merge the ones that pass.

**Why batching matters:** PEARL-102 and PEARL-106 are in the same function. Run them in parallel and you get a merge conflict
or, worse, two fixes that each undo the other. The triage step exists to catch that before it happens.

## Part C: make it a morning routine with Jira (5 min, demo)

### Connect Jira once

```bash
claude mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp
```

Then in a Claude Code session run `/mcp` and sign in to Atlassian in the browser. Claude can only see what your Jira account can see.
(In the desktop app and on claude.ai, add **Atlassian** under Connectors instead.)

Try it:

```text
List my open Jira tickets with the label claude-workshop, highest priority first.
```

### Schedule it

Pick the one that fits. The prompt is the same for all three: [`prompts/morning-triage.md`](prompts/morning-triage.md).

| Option | How to create it | Runs | Use it when |
| --- | --- | --- | --- |
| **Desktop scheduled task** | Desktop app, Code tab, **Scheduled**, **New task**. Pick this folder, schedule **Weekdays**, paste the prompt | On your machine, while the app is open and the computer is awake | You want it to see your local checkout. Best fit for this workshop |
| **Cloud scheduled task** | `/schedule` in Claude Code, or claude.ai/code. Cron `0 9 * * 1-5` (UTC unless you set a timezone) | In Anthropic's cloud on a fresh clone, laptop closed | The repo is on GitHub and Atlassian is added as a connector on claude.ai |
| `/loop` | `/loop 30m /triage-tickets` | Only while this session is open | Watching a queue for an afternoon, not a daily job |

### What the scheduled run should and should not do

The scheduled prompt **summarises and plans, then stops**. It does not start fixing code at 9am with nobody watching.
You read the plan with your coffee, then say "start batch 1". Unattended reading is cheap to get wrong. Unattended writing is not.

## Talk about it

- Which of your tickets this sprint were truly independent of each other?
- What would have to be true before you let a scheduled run open pull requests on its own?

# Claude Code Developer Workshop: fixing bugs in an unfamiliar codebase

A 2-hour hands-on session. You will use Claude Code to find your way around a codebase you have never seen,
plan before you edit, ship a small feature, reproduce and fix real bugs, prove the fixes with tests, and review your own diff.

The practice codebase is **Pearl Market**, a small order management app (Express API + React front end, TypeScript, in-memory data).
It works, its tests pass, and it has bugs. The bugs are described in [`tickets/`](tickets/) the way users reported them.

## Before the session

1. Install Node.js 20 or newer and Claude Code, and sign in to Claude Code.
2. Clone this repository, then run:

   ```bash
   npm install
   npm test
   npm run dev
   ```

   You should see 23 passing tests, and the app at http://localhost:5173 (API on port 3001).

## Start here

Open [`workshop/README.md`](workshop/README.md) for the agenda, then work through the modules in order.

| Folder | What is in it |
| --- | --- |
| `workshop/` | The session modules, one file per step |
| `tickets/` | The backlog: bug reports, one feature request, one refactor |
| `docs/` | Business rules. This is the source of truth for what "correct" means |
| `server/` | Express API and business logic |
| `web/` | React front end |
| `.claude/` | A project skill and a subagent used in module 7 |

There is deliberately no `CLAUDE.md` yet. You will create it in module 1.

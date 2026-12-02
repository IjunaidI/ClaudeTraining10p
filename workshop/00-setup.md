# 0. Setup (10 min)

## Check the app

```bash
npm install
```

```bash
npm test
```

```bash
npm run dev
```

- Tests: 23 passing.
- App: http://localhost:5173. Click through Orders, an invoice, New order, Dashboard.

Leave `npm run dev` running in its own terminal for the whole session. The API keeps its data in memory,
so restarting it restores the seed data.

## Start Claude Code

In a second terminal, from the repository root:

```bash
claude
```

Or open the folder in the Claude desktop app (Code tab) or your IDE extension. Everything in this workshop works in all three.

## Make a branch for your work

```bash
git switch -c workshop/<your-name>
```

## Three keys worth knowing now

| Key / command | What it does |
| --- | --- |
| `Shift+Tab` | Cycle permission mode: default, accept edits, plan |
| `Esc` | Stop Claude mid-action. `Esc` `Esc` on an empty prompt opens rewind |
| `/clear` | New conversation, same project. Use it between tickets |

# 8. Bonus: Claude Design for front-end developers (7 min)

**Goal:** see the design-to-code path once, so you know it is there. The Pearl Market UI is deliberately plain. It is a good canvas.

## The idea

Claude Design is where you explore how something should look by talking: layouts, variations, a clickable prototype,
built on your design system. When a direction is chosen, you hand it to Claude Code, which implements it in the real codebase
with the real components. Explore cheaply in design, build once in code.

## Try it (demo, or follow along)

**1. Draft a direction.** In Claude Code:

```text
/design Redesign the Pearl Market dashboard: a row of KPI tiles (revenue this week, orders, average order value, low-stock count), a sales-by-day bar chart, and top products beside low stock. Calm, dense, readable. Show me three directions.
```

The artboards open as an artifact you can comment on. Pick one and ask for changes the way you would in a design review.

**2. Hand off to code.** From a Claude Design project: **Export**, then **Handoff to Claude Code**. Or, if you designed with `/design` in this session, just continue:

```text
Implement direction 2 in web/src/pages/Dashboard.tsx. Use the data already returned by /api/reports/summary, keep it responsive down to 375px, and do not add a chart library.
```

**3. Verify like a front-end developer.** Claude can open the page and look at it:

```text
Open http://localhost:5173/#/dashboard, take a screenshot at desktop and at 375px wide, and compare both to the design. List every difference.
```

## Worth knowing

- The `frontend-design` plugin gives Claude stronger design judgement when it writes UI code:
  `/plugin install frontend-design@claude-plugins-official`
- If your team has a design system, sync it once so designs and code both use your tokens and components rather than generic ones.
- Designs are a proposal. The dashboard still has to pass module 5's checklist: PEARL-103 is a dashboard bug, and a beautiful chart of wrong numbers is still wrong.

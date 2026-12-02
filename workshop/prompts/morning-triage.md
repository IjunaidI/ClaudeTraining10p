# Morning ticket triage (prompt for a scheduled task)

Paste the block below as the prompt of a scheduled task that runs on weekday mornings in this repository.

```text
Run the triage-tickets skill for my open tickets.

Source: my open Jira tickets assigned to me with the label claude-workshop, using the Atlassian connector (JQL: assignee = currentUser() AND labels = claude-workshop AND statusCategory != Done). On a real project, swap the label filter for your sprint: sprint in openSprints(). If the connector is not available, say so in the first line and use the Markdown files in tickets/ instead.

Produce, in this order:
1. A summary table: key, type, priority, status, and a one-line restatement of each ticket in plain words.
2. Anything that changed since yesterday: new tickets, changed priority, new comments.
3. A plan per ticket: the area of the code it probably lives in (with file paths), how to reproduce it, and how big it looks (S/M/L).
4. Batches for parallel work: group tickets that touch different files into the same batch, and put tickets that touch the same files into different batches. Say why for each conflict.
5. Questions for me: anything in a ticket too vague to act on.

This run is read-only. Do not edit files, do not create branches, do not start sessions or subagents, and do not change or comment on any Jira ticket. End with the single line: "Reply 'start batch 1' to begin."
```

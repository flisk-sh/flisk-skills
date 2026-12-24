---
name: agent-setup
description: Audit how a repository, project or whole organisation is set up for coding agents, and close the gaps - where work starts, cloud runs, permissions, self-checking, routines, tools, principles, review. Use when asked to "set this up like Boris Cherny", make a repo agent-ready, or ask why agents need so much help here. Not for one missing document (project-principles) or one schedule (weekly-upkeep).
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Agent setup

Compare what exists with the 12 habits below, then fix what is missing. The habits come from [Boris Cherny's post on how he uses Claude Code](https://x.com/bcherny/status/2135821781680509089) (December 2026). The "check" column is ours.

## Workflow

1. Look before you build. Read the agent instructions, decision records, CI workflows, scheduled tasks and connected tools. A mature repository often has half of this under another name.
2. Fill in the table: **has it** (with a link), **partly**, **missing**, or **does not fit here** (with the reason).
3. Order the gaps by how often they cost someone time. Close the ones you can. List separately what only the owner can do, such as a paid plan, a sign-in or a permission.
4. Record each real choice as a decision record, including what you rejected. "We do not do this, because" stops the next session from proposing it again.
5. Report the table, what changed, and the owner's list.

| # | Habit | Check |
|---|---|---|
| 1 | Work starts in one shared project, with a thread per goal | Does a new session start with context, or ask the same questions again? |
| 2 | Work runs in the cloud; local only for what needs that machine | Can the work go on with the laptop closed? |
| 3 | Auto mode instead of approving each command | Are the hard limits enforced outside the model (branch rules, required checks)? |
| 4 | The agent can check its own work end to end | Is there one command or page that shows a change works? See `verify-change` |
| 5 | Routines do the maintenance | What gets slowly worse because nobody asks? See `weekly-upkeep` |
| 6 | Requests name the result, not the steps | See "Asking" below |
| 7 | The agent has the tools the team uses | Last time it chose wrong, what could it not see? |
| 8 | Product, design and security principles are in the code | See `project-principles` |
| 9 | Review, fixing and landing pull requests are automated | See `code-review` and `steward-pr` |
| 10 | The agent optimises against a number | See `optimize-to-target` |
| 11 | The agent explains systems with visuals | See `explain-code` |
| 12 | People ask for more than they think is possible | Retry what failed when a new model comes out |

## Asking

- Too prescriptive: "Run every test in tests/unit five times, write results.txt, then give me the list to confirm."
- Better: "Fix the root causes of all our flaky tests. Use the CI data to find them. Do it weekly."
- Bigger: not "fix this test" but "fix all of them and keep them fixed". People stay in the loop on architecture and on what cannot be undone.

## Rules

- Do not copy a setup made for a few large repositories into many small ones. Write a shared thing once and link to it.
- Auto mode is each person's own setting. Claude Code ignores `autoMode` rules in a repository's shared settings, so do not commit them there ([docs](https://code.claude.com/docs/en/auto-mode-config.md)).
- Before you add a job, list the ones that run. Two jobs that change the same files conflict with each other.
- Do not rely on a long-running "ask me" session as the team's memory. It ends, and what it knew goes with it. Use `save-learnings`.

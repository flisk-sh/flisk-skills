---
name: loop
description: Run a prompt or check again and again on an interval, or until a condition is met, for example 'check the deploy every 5 minutes' or 'keep going until the tests pass'. Use when the user wants something repeated, polled or watched; not for one-off tasks.
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Loop

Repeat one task until it is done, on a schedule or on its own pace.

## Workflow

1. Pin down three things, asking only if one is missing: the **task** (the exact prompt or command to repeat), the **interval** (every N minutes, or "as fast as it makes sense") and the **stop condition** (a state to reach, a count, or a deadline). No stop condition means the user must stop it; say so.
2. If your tool has a scheduler (Claude Code `/loop`, Flisk Code Scheduled, cron), use it. Pass the same prompt every time so each run starts the same way.
3. If it has none, loop inside the conversation: do one pass, report one line, wait, repeat. Do not busy-poll: pick a wait that matches how fast the thing changes (a CI run of 8 minutes deserves one check near 8 minutes, not eight checks a minute apart).
4. Each pass: read the current state fresh, act only if something changed, and write down what changed. A pass with nothing new says "no change" in one line.
5. Stop when the condition is met, when the same failure repeats three times (report it instead of retrying), or when the user says stop.

## Rules

- Never repeat an action with side effects (sending, merging, deploying, deleting) without the user having approved doing it repeatedly.
- Keep state between passes in a file or the schedule's own record, not in memory you may lose.
- End with what was found, what was done, and why the loop stopped.

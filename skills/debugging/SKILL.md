---
name: debugging
description: Find the root cause of a bug, failing test or error before changing code. Use when something is broken, flaky or unexpectedly slow, and a guess-and-patch fix would be risky.
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Debugging

Understand the failure first. Fix second.

## Workflow

1. **Reproduce.** Get the smallest command or test that fails every time. If it is flaky, run it in a loop and count.
2. **Read the evidence.** The full error, the stack trace, recent logs, `git log` and `git diff` for what changed. Do not skim.
3. **Form one hypothesis** that explains all of the evidence. Write it as a sentence: "X happens because Y."
4. **Test the hypothesis** with a print, a log, a debugger or a smaller test, not with a fix. If it is wrong, drop it and form the next one.
5. **Find the cause, not the symptom.** Keep asking why until the answer is a line of code or a wrong assumption you can name. A null check that hides a bad value is not a fix.
6. **Fix once**, at the cause. Add a test that failed before and passes now.
7. **Check around it.** Does the same mistake exist elsewhere? Run the wider test suite.

## Rules

- Change one thing at a time. Two changes at once hide which one worked.
- After three failed hypotheses, stop and re-read the evidence or ask for help; do not keep patching.
- Say what you verified and what you only believe.

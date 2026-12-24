---
name: verify-change
description: Prove that a change works in the running product before calling it done - open the page, run the command, call the endpoint - and set up a way to do that where none exists. Use after changing behaviour, before a pull request, or when asked "does it really work?". Not for reading a diff for bugs (code-review) or finding the cause of a failure (debugging).
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Verify a change

Passing tests show that the tests pass. Look at the thing itself.

## Workflow

1. Say in one sentence what a person should now see or be able to do.
2. Do exactly that, the way they would:
   - **Page**: open it in a browser, use it, read the console. Check a phone width and a desktop width.
   - **Command**: run it with real arguments and read the output and the exit code.
   - **API or worker**: send a real request. Check the status, the body and the side effect.
   - **Library**: call it from a small script outside the test suite.
   - **CI or a scheduled job**: run it and read the log. A green run may have skipped the step.
3. Try the nearest ways to break it: empty input, the second click, the old data.
4. Confirm the check can fail. Run it against the code without the change, or break it on purpose once.
5. Write in the pull request what you ran and what you saw, with a screenshot for anything visual.

## When there is no way to check

Build the smallest one, because every later session uses it: a start command that works on a clean machine, seed data, a test sign-in, a smoke script. Put the command in `AGENTS.md`.

## Rules

- A `200` is not proof. The page can be empty or its script can throw.
- After a deploy, check the live address and that it serves the new version.
- If you could not check something (no access, blocked host), say which part and why. Never write "verified" for it.
- Stop the servers and browsers you started.

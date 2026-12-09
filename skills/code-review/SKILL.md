---
name: code-review
description: Review a pull request or a set of local changes for correctness, security, performance, tests and design, and report findings by severity. Use when asked to review, check a diff, look over a PR or give feedback on code.
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Code review

Find the problems that matter in a change and say them plainly.

## Workflow

1. Read the description and the linked issue first. Know what the change is meant to do.
2. Read the whole diff once for shape, then again line by line.
3. Check, in order of cost if wrong:
   - **Correctness**: wrong results, off-by-one, unhandled null or error, races, broken edge cases.
   - **Security**: unchecked input, injection, secrets in code or logs, missing auth checks, unsafe file or shell use.
   - **Data**: migrations that lose or lock data, changes that cannot be rolled back.
   - **Tests**: does a test fail without the change? Are the risky paths covered?
   - **Performance**: queries in loops, unbounded growth, work on the hot path.
   - **Design**: does it fit the code around it, and is it the smallest change that works?
4. Run the tests when you can. Do not claim something passes that you did not run.
5. Report findings, worst first. Each one: file and line, what is wrong, a concrete failing case, and a suggested fix.

## Rules

- Separate must-fix from suggestions and nits. Say which is which.
- Do not invent problems to look thorough. "No blocking issues" is a valid result.
- Review the change, not the author. Say what to do, not who got it wrong.

---
name: optimize-to-target
description: Make something measurably faster, smaller or cheaper by looping measure, change, measure until a stated target is met - page load, CI time, bundle size, query time, memory, cost. Use when the request has a number or "make it faster". Not for tidying code (simplify) or for Flisk Docker layers (layer-autoresearch) and Flisk evaluation time (flisk-starlark-perf).
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Optimise to a target

## Workflow

1. Fix the target: **metric**, **percentile**, **where it is measured** and **the number**. "90th percentile CI time under 5 minutes" or "the page shows its content within 500 ms of the click". If no number was given, measure first, then propose one.
2. Write one command that prints the number. Run it several times on the unchanged code and note the spread. An improvement smaller than the spread is noise.
3. Profile. Start with the largest part, not the easiest one.
4. Change one thing. Measure again. Keep it only if the number moved and the tests pass; otherwise revert it. Log every try, also the failed ones:

   | Try | Change | Before | After | Kept |
   |---|---|---|---|---|

5. Repeat until the target is met, or until three different ideas in a row bring nothing. Then report the best result and what the limit is.
6. Keep it: add a budget check in CI, or a scheduled re-measure (`weekly-upkeep`), so it does not creep back.

## Rules

- Measure as the user experiences it. A faster function that no one waits for is not a result.
- Same machine, same data, same cache state before and after. Report cold and warm separately.
- Do not buy speed by removing a check, a feature, accessibility or correctness. If that trade is worth making, it is the owner's decision.
- Report the real numbers, including when the target was missed.

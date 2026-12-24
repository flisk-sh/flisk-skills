---
name: weekly-upkeep
description: Set up or run scheduled maintenance that nobody asks for - dead code, flaky tests, slow CI, bundle size, stale docs, shipped experiments, crashes found by fuzzing. Use when asked for a routine, weekly cleanup or "keep it that way". Not for watching one thing until it finishes (loop) or reaching one number now (optimize-to-target).
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Weekly upkeep

Work on what is green and slowly gets worse.

## Set it up

1. List the scheduled tasks and CI jobs that already run, with what they change. Extend one before you add one.
2. If a fixed rule can do it (dependency updates, formatting, version pins), use a CI job. Keep the agent for what needs judgement.
3. Pick the themes that cost this team time. One task that takes a theme a week, in turn, is a cheap start. Give a theme its own schedule when its changes prove worth it.
4. Write the prompt as a result with limits, for example:

   > Fix the root causes of our flaky tests. Use the CI history to find them. Open at most 4 pull requests, and state the failure rate before and after in each.
5. Decide how you will notice that it stopped: a run that leaves a record, and something that complains when the record is old.

## Each run

1. **Measure first.** Rank by cost and take the worst. If nothing is worth a change, say so and stop.
2. Skip what an open pull request already covers.
3. Make small changes, one topic per pull request, and stay under the cap.
4. Prove it: the number before and after, measured the same way.

| Theme | Evidence to start from | Do not |
|---|---|---|
| Dead code | No references, including dynamic ones, config and public exports | Delete a public API without a deprecation |
| Flaky tests | The same commit both passed and failed in CI | Add retries, skip or raise a timeout to hide it |
| Slow CI | Time per job and step, median and 90th percentile | Drop a check to save time |
| Bundle size | Size per entry point | Remove a feature |
| Stale docs | Run the commands, open the links, compare with the code | Rewrite text that is still true |
| Shipped experiments | Flags at 100% for weeks | Inline one that is still being measured |
| Crashes | Fuzzed inputs, error logs | Swallow the error |

## Rules

- Frequent runs use up the plan's limits even when there is no work. Start weekly.
- A scheduled run has no more rights than a normal one. It does not merge, publish or delete unless the owner approved that for this task.
- If two runs in a row are closed without merging, stop and ask what was wrong.

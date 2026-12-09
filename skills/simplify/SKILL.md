---
name: simplify
description: Review code you just changed for reuse, needless complexity and wasted work, then apply the fixes. Use after finishing a change, before a commit or pull request, or when asked to simplify, clean up or tighten code. Not for hunting bugs.
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Simplify

Make a finished change smaller and clearer without changing what it does.

## Workflow

1. Look at the diff only (`git diff`, or the files you touched). Do not wander into code you did not change.
2. For each hunk ask, in this order:
   - **Reuse**: does the repo already have a helper, type or constant for this? Use it instead of the copy.
   - **Delete**: is any of it dead, unused, or defensive against a case that cannot happen?
   - **Flatten**: can a branch, wrapper, option or layer be removed with the same result?
   - **Cost**: any work repeated in a loop, a read done twice, a request that could be one?
3. Apply the fixes. Keep each one small and obvious.
4. Run the tests and the linter. If behaviour changed, undo that edit.
5. Report in a few lines what you removed or merged, and anything you left on purpose.

## Rules

- Quality only. Do not rename, reformat or reorder code just because you prefer it.
- A shorter version that is harder to read is not simpler.
- Never touch tests to make a simplification pass.

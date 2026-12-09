---
name: commit
description: Write a clear Conventional Commit message for the staged or current changes and commit them. Use when asked to commit, to draft a commit message, or after finishing a change that should be saved.
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Commit

Small commits with messages that say why.

## Workflow

1. Run `git status` and `git diff` (staged and unstaged). Know exactly what will go in.
2. Do not commit secrets (`.env`, keys, tokens) or build output. Warn instead.
3. If the changes are unrelated, split them into separate commits with `git add -p` or by path.
4. Write the message:
   - First line: `type(scope): imperative summary`, at most 72 characters. Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `ci`.
   - Blank line, then a body when the reason is not obvious: why the change, what it affects, and any issue as `Fixes #123`.
5. Commit. Run `git status` after to confirm it is clean.

## Rules

- Commit only when asked, on a branch that is not the default one.
- Never rewrite or force-push shared history.
- Do not skip hooks (`--no-verify`) to get past a failing check; fix the check.

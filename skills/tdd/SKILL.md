---
name: tdd
description: Build or fix code test-first: write a failing test, make it pass with the least code, then clean up. Use when asked for TDD, when adding behaviour that needs a safety net, or when fixing a bug that must not return.
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Test-driven development

Red, green, refactor, in small steps.

## Workflow

1. **Red.** Write one test for the next small behaviour, through the public interface. Run it. It must fail, and fail for the reason you expect. A test that passes first time proves nothing.
2. **Green.** Write the least code that makes it pass. No extra options, no future cases.
3. **Refactor.** With the tests green, remove duplication and improve names. Run the tests after each edit.
4. Repeat with the next behaviour. For a bug, the first test reproduces the bug.

## Rules

- One failing test at a time.
- Test behaviour, not private details. A refactor should not break tests.
- Use the repo's own test runner and style; find the nearest existing test first.
- Never weaken or delete a test to get green. If a test is wrong, say why and fix it on its own.
- Mock only what you cannot run locally (network, clock, payment); use the real thing otherwise.

---
name: save-learnings
description: Turn what a session learned into something the next one will find - a skill, an AGENTS.md line, a decision record or a test - and put it in the right place. Use for "save what we learned", "make a skill from this", "so we don't lose it", or after the same correction came up twice. Not for summarising a conversation.
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Save learnings

A chat ends and its knowledge goes with it. Keep the part that would change what the next session does.

## Workflow

1. Collect candidates: corrections from the user, dead ends, facts that took long to find, steps you repeated. Read the source again, do not write from memory.
2. Keep one only if all three hold: it will come up again, a capable agent would not do it anyway, and you can point to where it was seen. "Write good code" fails the second test.
3. Send each one to the strongest place that fits:

   | It is | Put it in |
   |---|---|
   | A mistake a machine can catch | A test, lint rule or CI check |
   | A procedure with several steps | A skill |
   | A fact or rule about one repository | Its `AGENTS.md` |
   | A choice between alternatives | A decision record (`project-principles`) |
   | What a product should be | `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/SECURITY.md` |
   | Private or personal | Private memory, never a repository |

4. Search for an existing home first. Improve that skill or line instead of adding a second one that competes with it.
5. Write it, then follow the repository's steps for a new entry (index files, links, validation).
6. Test it: read only the new text and try the original task. Is anything missing?

## Writing a skill

- The `description` decides if it is ever used. Say what it does, when to use it in the words people type, and which neighbour to use instead.
- Give the steps, the traps and what "done" looks like. Leave out what the model already knows.
- Prefer the reason to a capital-letter rule. A reader who knows why can handle a new case.
- No dates, counts or versions that go stale, unless the text says how to refresh them.

## In flisk-skills

Add `skills/<name>/SKILL.md`. If it is about working with agents in the style of Boris Cherny, also link it in `plugins/br/skills/`, which gives it the `br:` prefix. Then run `bash scripts/refresh-agents-skills-symlinks.sh`, and add a line to `AGENTS.md`, `llms.txt` and the table in `README.md`. Then run every check in `.github/workflows/validate-skills.yml`.

The repository is public. Remove names, addresses, account details, internal links and anything a customer said.

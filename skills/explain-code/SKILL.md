---
name: explain-code
description: Explain a codebase, system or complex change with something visual and interactive - a diagram, a click-through page or a short video - so a person understands it quickly. Use for "how does this work", onboarding, design discussion, or to accompany a large pull request. Not for written reference docs.
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Explain code

The aim is that the reader can predict what the system does, not that every file is listed.

## Workflow

1. Find out who reads it and what they must decide or do next. That sets the depth.
2. Trace one real path from start to end in the code, such as one request, one command or one job. Run it if you can. Note file and line for each step.
3. Pick the form that fits:
   - **A few boxes and arrows** for structure: a diagram.
   - **Order, state or branches**: an interactive page where the reader steps through the path or changes an input.
   - **Change over time**, or a talk through a screen: a short video.
   - **One fact**: a sentence. Do not build a page for it.
4. Put the main idea first, then the path, then the key decisions with the option that lost, then where it breaks.
5. Check every claim against the code, open the result yourself, and click through it.
6. Offer it with the pull request or design discussion it belongs to, and answer follow-up questions by improving it.

## Rules

- Link each part to its source file, and write the commit it describes. Diagrams go out of date.
- Label what you inferred and did not confirm.
- Use the names from the code. Explain a term the first time.
- Do not publish private code, data or addresses in a page others can open.

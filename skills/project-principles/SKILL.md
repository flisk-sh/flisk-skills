---
name: project-principles
description: Write or update the documents that tell agents and people how a product is built - docs/PRODUCT.md, docs/DESIGN.md, docs/SECURITY.md (a threat model) and decision records (ADRs). Use when an agent keeps guessing the product's intent, adds security nobody wanted, or when asked for principles, a threat model or an ADR. Not for user documentation or API reference.
license: MIT
metadata:
  author: flisk-sh
  version: "1.0"
---

# Project principles

A model that does not know your principles uses its own. Write yours down where it reads them.

## Workflow

1. Collect decisions that were already made: decision records, README, closed discussions, review comments that keep coming back. Link to them. Do not invent principles; mark a guess as a question for the owner.
2. Choose the place. One product: `docs/` in its repository. Many small repositories: write the documents once in a shared repository, link to them from each `AGENTS.md`, and say that a repository's own document wins.
3. Write each document short enough to read before a task, about one page.
4. Point to them from `AGENTS.md`, and say **when** to open each one ("before you add or judge a security measure"). An unlinked document is not read.
5. Test it: take a recent change the owner disagreed with. Would the document have prevented it? If not, it is too vague.

## What each one answers

**PRODUCT.md**: who it is for and what they came for; 5 to 8 principles that rule something out; what we do not build; which principle wins when two collide.

**DESIGN.md**: how a screen should feel; the shared parts to reuse, with their source; what to look at before a change is done (phone and desktop width, themes, keyboard).

**SECURITY.md**, the threat model:
- What we protect, in order.
- Who we defend against, and who is out of scope.
- Rules that are never traded.
- **What we accept.** Without this part an agent assumes the worst and adds sign-ins, warnings and confirmations you do not want.
- A finding names who does it, how, and what they get. Otherwise it is a suggestion.

If the root already has a `SECURITY.md` for reporting vulnerabilities, keep it and link the two. In a public repository, leave out weaknesses that are not fixed yet.

## Decision records

Write one when the choice is hard to reverse, surprising without context, and had a real alternative. Follow the repository's own numbering and headings. If there are none: `docs/adr/NNNN-<decision-as-a-sentence>.md` with Status, Date, Context, Decision, Alternatives (each with the reason it lost) and Consequences (the bad ones too). Do not rewrite an accepted record; add a new one that replaces it.

Before you pick a number, check open pull requests as well as the default branch. Two branches often take the same one.

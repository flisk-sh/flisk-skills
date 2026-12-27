---
name: direct-agents
description: Direct several coding agents, threads or projects at once for one owner - who decides what, how approvals travel, what to report, and how to measure if coordination works. Use for "be the orchestrator", "manage my agents", "the projects are stuck", "they keep asking me", "am I making good decisions", or a coordination review. For one pull request use steward-pr; to repeat one check use loop.
license: MIT
metadata:
  author: flisk-sh
  version: "1.1"
---

# Direct agents

Agents usually build faster than their owner can answer. The time goes on waiting for a yes, asking for the same yes twice, and reports that don't show whether an order was heard. Fix those before you add more agents or more checks.

## Read the policy first

If the owner has written rules for their agents, they win over the general advice below. Look for them before you ask.

**For the projects of flisk-sh** they are in [references/agent-policy.jsonc](references/agent-policy.jsonc), next to this file. If it is missing, read [the source in flisk-sh/gel](https://github.com/flisk-sh/gel/blob/main/templates/shared/agent-policy/agent-policy.jsonc). Use it like this:

- `messages`: who may write to whom, and for what. A route that is not there is closed.
- `models`: which model does which job. When a job names a smaller model than yours, give that job to a helper or thread on that model, with the exact text to send or the thing to look at. If you can't choose a model there, say so instead of claiming it.
- `changes`: what goes live alone and what always asks the owner. If a change fits both, ask.
- `rules`: each one says what controls it. With `none`, nobody else will notice that you broke it.

The file gives no yes to anything it does not name, and only the owner changes it. Never edit the copy here: GEL brings it up to date. **For anyone else**, that file is an example to write your own from.

## Settle these first

1. **One front door.** The owner writes in one place. Agents bring questions to the coordinator, not to the owner.
2. **Who decides what.** Ask the owner once, and keep the answer in their own words where every agent can read it:

   | Change | Who says yes |
   |---|---|
   | Easy to undo, inside the agreed goal | The agent, or the coordinator |
   | Small, reversible, reviewed, all checks passed, going live | The owner each time, or a standing yes that the owner gave |
   | Money, terms, sign-ins, access, secrets, security, privacy, deletes, public releases, switching a feature on for users | The owner, each time |

   A standing yes comes only from the owner. A coordinator can't give it, widen it or infer it from "ok".
3. **Limits the tools enforce.** Require checks to pass before a merge in the repository settings. Keep work that waits for a yes as a draft, so that no merge bot takes it.
4. **Which model does which job.** Passing on messages and looking whether something changed need a small model. Building, reviewing and deciding keep the one the owner chose. Every message costs the reader usage too, so send one only for a result, a problem or a need.
5. **What only the owner can do.** Sign-ins and permission prompts take longest. Ask for them before the work that needs them starts, and check the result while the owner is still there.

## Give an order

Send one message per agent with the goal, what "done" looks like, the limits, and what it may put live. Send one settled instruction, not two that differ. Prefer one goal a day to many short deadlines: drafts that pile up in front of the owner are not progress.

## Carry a yes

- Ask for each yes once, in the place that does the work. If that place doesn't accept a yes passed on by another agent, link the owner to the question there instead of collecting the answer yourself.
- Say what the yes covers: which change, what users will notice, how to undo it, and what was tested on the real thing.
- Before you ask again, check whether it was already given.
- For a broad order such as "merge everything", write back which items it covers and which still need their own yes.

## Report

- Use four different words for four different things: **sent**, **started**, **merged**, **live**. Say one only after you have confirmed it.
- Answer an order with what is done, what is moving, and what holds the rest: a yes, a machine, a limit or another team.
- When the owner repeats a message, the last answer didn't show that it was heard. Don't start the work again. Say what has changed since, and what it waits for.
- Don't promise a later message in a place the owner doesn't watch.
- For anything visible, compare the live result with what the owner approved before you call it done.

## When something is stuck

Find what it waits for before you wake it:

| It waits for | Do |
|---|---|
| A decision that is easy to undo | Decide it now and say so |
| The owner | One question with one link. After two asks without a result, change the method: do it together step by step, or park it |
| Machines or a usage limit | Say so once, stop starting new work, and check less often |
| Another agent | Tell that agent who is waiting, and for what |
| Nothing | Restart it with its next step |

Checks cost usage too. If most rounds of a repeating check find nothing, make it rarer or replace it with an event.

## Measure

Take the numbers from the source (pull requests, checks, messages) and mark what agents say about themselves as self-reported. Compare the same measures each week.

| Measure | What it shows |
|---|---|
| Time from opened to merged: the middle value and the slowest tenth | Whether building or waiting is slow |
| Longest wait for a yes | Whether the owner is the bottleneck |
| Times the same yes was asked again | Whether approvals travel |
| Share of the owner's messages that repeat an earlier one | Whether reports show that they were heard |
| Merges before checks finished, reverts, hours that main was broken | What speed costs |
| Your own corrections: "done" that wasn't | Whether reports can be trusted |

Counting pull requests alone rewards small ones. Always read it next to reverts and to what users got.

## Review decisions

For each decision that mattered, write what was known then, what it led to, and how long it took. Judge it on what was known then, not only on the result. Sort into helped, mixed and cost time. Judge the coordinator by the same rules as the owner, and first.

End with at most five rule changes. Each one names the number that will show whether it works.

## Done when

- The owner can see in one place what is live, what is moving and what waits for them.
- Nothing small and tested waits only because nobody asked.
- The next review has numbers to compare with.

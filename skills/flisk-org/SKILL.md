---
name: flisk-org
description: Work across the flisk-sh GitHub organisation (flisk.sh, flisk.si and its products) - find the right repository, see what automation already does so you do not do it by hand, and get a change merged. Use for org-wide questions or changes, or before opening a pull request in any flisk-sh repository. For the CLI repository's own rules use flisk-contributing; for using Flisk in a project use the other flisk-* skills.
license: MIT
compatibility: Requires GitHub access to flisk-sh. Some steps need write access.
metadata:
  author: flisk-sh
  version: "1.0"
---

# Working in flisk-sh

More than 100 repositories, run mostly by automation. Many jobs you would do by hand already have an owner, and a second one conflicts with it.

## Where things are

| Need | Repository |
|---|---|
| The `flisk` CLI | `flisk-cli` |
| Org automation, CI guards, the merge job, most org-wide decision records | [`gel`](https://github.com/flisk-sh/gel) |
| Shared workflows, north star, org-wide documents | [`.github`](https://github.com/flisk-sh/.github) |
| Deploy tokens and keys | `secrets` |
| The flisk.si home page, shared header and footer | `flisk.si` |
| Skills like this one | `flisk-skills` |

## Before you change anything

1. Read the repository's `AGENTS.md` or `CLAUDE.md`, and `docs/PRODUCT.md`, `docs/DESIGN.md` and `docs/SECURITY.md` where they exist.
2. Read [gel's `AGENTS.md`](https://github.com/flisk-sh/gel/blob/main/AGENTS.md). It lists what not to do by hand, with the command that runs the job instead. Among others: GEL pins, Dependabot alerts, CODEOWNERS, deploy workflows, rollback, files shared between sites, and merging agent pull requests.
3. Read [what GEL does not automate, and why](https://github.com/flisk-sh/gel/blob/main/docs/adr/0035-what-gel-does-not-automate.md) before you propose a new job.
4. See the current state instead of scanning every repository. gel publishes it on branches:

   | Branch of `gel` | File | Shows |
   |---|---|---|
   | `open-issues` | `open-issues.md`, `open-prs.md` | Work that waits for an agent |
   | `red-defaults` | `red-defaults.md` | Default branches that are red, and why |
   | `fix-report` | `status.md` | Every GEL job and whether it works |
   | `site-watch` | `site-watch.json` | Live sites that are broken in a browser |

   Example: `git fetch --depth 1 https://github.com/flisk-sh/gel red-defaults && git show FETCH_HEAD:red-defaults.md`

## Getting a change merged

- Use a `claude/<scope>-<verb>-<object>-<6 hex>` branch. Sign off commits (`git commit -s`).
- **A green `claude/*` pull request is merged by a job, without a person.** If someone has to decide first, open it as a draft or label it `hold`.
- `secrets` and `ship` are never merged by that job.
- A change needed in many repositories is a producer in gel, not many pull requests by hand (see below).
- A decision goes into `docs/adr/` of the repository it is about. Decisions about several repositories go into `gel` (automation) or `.github` (everything else).

## Changing every repository at once

1. Write a producer in gel's `lib/batch/` and register it in `lib/batch/index.mjs`. The interface is in `lib/batch/plan.mjs`, the process in [docs/batch-branch.md](https://github.com/flisk-sh/gel/blob/main/docs/batch-branch.md).
2. Add its name to the table in gel's ADR 0039 and to the lists in the `tests/batch-*.test.mjs` files, which fail when a producer is missing.
3. Skip what people copy (templates, starters, examples), and a target file that is a symlink. GitHub's contents API can return the text of the file a symlink points to, so check for mode `120000` in the git tree.
4. Run the workflow with `dry_run=true`, then for one repository with `only=<name>`, before all of them.

## Adding a scheduled cloud task

1. Read `lib/cloud-tasks.mjs` in gel and the tasks it lists. Extend one if you can; the list is short on purpose.
2. Let the task write its heartbeat file to gel's `cloud-tasks` branch at the start of every run, before it looks for work.
3. Add it to `TASKS` in `lib/cloud-tasks.mjs` and describe it in gel's `AGENTS.md` under the same title, so that a task that stops raises an issue.
4. Run it once before that pull request merges. Otherwise the first alarm is false.

## From a cloud session

- GitHub may allow only REST calls to repositories attached to the session. `gh pr` and `gh issue` use GraphQL and can be refused while `gh api repos/<owner>/<repo>/...` works.
- Repositories are attached by name. If you cannot list the organisation, use the files on gel's branches as the index.
- A live site that the environment's network rules block cannot be checked from there. Say so.

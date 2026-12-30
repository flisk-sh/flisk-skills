#!/usr/bin/env node
// Collects every review comment of one or more repositories, through the GitHub CLI, into comments.jsonl and ledger.json.
// GitHub keeps review feedback in three places (inline comments, the conversation, the text of a review) and gives at
// most 100 items a page. A repository that could not be read to the end is marked incomplete and its comments are left
// out, so a partial read never looks like a whole one.
import { execFile } from 'node:child_process';
import { mkdtempSync, realpathSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, promisify } from 'node:util';

const PAGE = 100;
const REVIEW_READERS = 8;
const run = promisify(execFile);

/** GET a GitHub REST path. Three tries, because one dropped connection should not cost a whole repository. */
export async function ghGet(path) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const { stdout } = await run('gh', ['api', path], { maxBuffer: 64 * 1024 * 1024 });
      return JSON.parse(stdout);
    } catch (error) {
      if (attempt === 3) throw new Error(`${path}: ${String(error.stderr || error.message).trim().slice(0, 300)}`);
    }
  }
}

/** Every item of a list. `until` ends the read early, at the first item that is too old to matter. */
export async function readAll(get, path, until = () => false) {
  const items = [];
  for (let page = 1; ; page += 1) {
    const batch = await get(`${path}${path.includes('?') ? '&' : '?'}per_page=${PAGE}&page=${page}`);
    if (!Array.isArray(batch)) throw new Error(`${path}: expected a list`);
    for (const item of batch) {
      if (until(item)) return items;
      items.push(item);
    }
    if (batch.length < PAGE) return items;
  }
}

const numberIn = (url) => Number(/\/pull\/(\d+)/.exec(url)?.[1]);

function record(repo, kind, item, extra = {}) {
  return {
    repo,
    pr: numberIn(item.html_url),
    kind,
    id: item.id,
    author: item.user?.login ?? null,
    bot: item.user?.type === 'Bot',
    at: item.submitted_at ?? item.created_at,
    url: item.html_url,
    body: item.body,
    ...extra,
  };
}

/** All feedback in one repository: { comments, counts }. Throws when any page cannot be read. */
export async function collectRepo(get, repo, since) {
  const after = since ? `&since=${encodeURIComponent(since)}` : '';
  const inline = await readAll(get, `repos/${repo}/pulls/comments?sort=created&direction=asc${after}`);
  const issueComments = await readAll(get, `repos/${repo}/issues/comments?sort=created&direction=asc${after}`);
  const conversation = issueComments.filter((comment) => numberIn(comment.html_url));

  // A new review moves its pull request to the top of this order, so reading stops at the first one older than `since`.
  const order = since ? 'sort=updated&direction=desc' : 'sort=created&direction=asc';
  const pulls = await readAll(get, `repos/${repo}/pulls?state=all&${order}`, (pull) => Boolean(since) && Date.parse(pull.updated_at) < Date.parse(since));
  const numbers = [...new Set(pulls.map((pull) => pull.number))];
  const reviews = [];
  const queue = [...numbers];
  await Promise.all(Array.from({ length: REVIEW_READERS }, async () => {
    while (queue.length) {
      const number = queue.shift();
      for (const review of await readAll(get, `repos/${repo}/pulls/${number}/reviews`)) {
        if (review.body?.trim() && !(since && Date.parse(review.submitted_at) < Date.parse(since))) reviews.push(review);
      }
    }
  }));

  const comments = [
    ...inline.map((item) => record(repo, 'inline', item, {
      path: item.path,
      line: item.line ?? item.original_line ?? null,
      commit: item.original_commit_id,
      replyTo: item.in_reply_to_id ?? null,
    })),
    ...conversation.map((item) => record(repo, 'conversation', item)),
    ...reviews.map((item) => record(repo, 'review', item, { state: item.state, commit: item.commit_id })),
  ].sort((a, b) => a.pr - b.pr || String(a.at).localeCompare(String(b.at)));
  return {
    comments,
    counts: { pullRequests: numbers.length, inline: inline.length, conversation: conversation.length, reviews: reviews.length },
  };
}

/** Several repositories, one after another. A repository that fails is named in the ledger, and the others go on. */
export async function collect(get, repos, since, startedAt = new Date().toISOString()) {
  const comments = [];
  const ledger = { startedAt, since: since ?? null, repos: {} };
  for (const repo of repos) {
    try {
      const found = await collectRepo(get, repo, since);
      comments.push(...found.comments);
      ledger.repos[repo] = { complete: true, ...found.counts };
    } catch (error) {
      ledger.repos[repo] = { complete: false, error: error.message };
    }
  }
  return { comments, ledger };
}

/** One reviewer's comments, newest last: `author` is a login in any case, `last` keeps only the newest that many. */
export function pick(comments, { author, last } = {}) {
  let out = author ? comments.filter((c) => c.author?.toLowerCase() === author.toLowerCase() && c.body?.trim()) : comments;
  if (last) out = [...out].sort((a, b) => String(a.at).localeCompare(String(b.at))).slice(-last);
  return out;
}

async function main() {
  const { values } = parseArgs({
    options: { repos: { type: 'string' }, org: { type: 'string' }, since: { type: 'string' }, author: { type: 'string' }, last: { type: 'string' } },
  });
  if (!values.repos === !values.org) throw new Error('give either --repos owner/name,owner/name or --org name');
  if (values.since && Number.isNaN(Date.parse(values.since))) throw new Error(`--since is not a date: ${values.since}`);
  if (values.last !== undefined && !/^[1-9]\d*$/.test(values.last)) throw new Error(`--last is not a count: ${values.last}`);
  const since = values.since && new Date(values.since).toISOString();
  const repos = values.repos
    ? values.repos.split(',').map((name) => name.trim()).filter(Boolean)
    : (await readAll(ghGet, `orgs/${values.org}/repos?sort=full_name`)).map((repo) => repo.full_name);

  const { comments: all, ledger } = await collect(ghGet, repos, since);
  const comments = pick(all, { author: values.author, last: values.last && Number(values.last) });
  // what was filtered out is still unread for the next run
  if (values.author || values.last) ledger.filtered = { author: values.author ?? null, last: values.last ? Number(values.last) : null };
  // Always a new folder of its own: no argument decides where this writes, and nothing lands in a checkout.
  const out = mkdtempSync(join(tmpdir(), 'review-comments-'));
  writeFileSync(join(out, 'comments.jsonl'), comments.map((comment) => `${JSON.stringify(comment)}\n`).join(''));
  writeFileSync(join(out, 'ledger.json'), `${JSON.stringify(ledger, null, 2)}\n`);

  const missing = Object.entries(ledger.repos).filter(([, state]) => !state.complete);
  console.log(`${comments.length} comments from ${repos.length - missing.length} of ${repos.length} repositories, in ${out}`);
  for (const [repo, state] of missing) console.error(`not read: ${repo}: ${state.error}`);
  if (missing.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

import assert from 'node:assert/strict';
import test from 'node:test';

import { collect, readAll, pick } from '../skills/comment-to-gel-rule/scripts/collect.mjs';

const user = (login, type = 'User') => ({ login, type });
const at = '2026-02-01T00:00:00Z';
const link = (number, hash = '') => `https://github.com/o/r/pull/${number}${hash}`;

// A GitHub that serves `lists` by path, 100 items a page, and records what was asked.
function github(lists, asked = []) {
  return async (path) => {
    asked.push(path);
    const url = new URL(path, 'https://api.github.com/');
    const list = lists[url.pathname.slice(1)];
    if (list instanceof Error) throw list;
    const page = Number(url.searchParams.get('page'));
    return (list ?? []).slice((page - 1) * 100, page * 100);
  };
}

const repo = (over = {}) => ({
  'repos/o/r/pulls/comments': [{ id: 1, user: user('ann'), created_at: at, html_url: link(7, '#discussion_r1'), body: 'inline', path: 'a.js', line: null, original_line: 4, original_commit_id: 'abc' }],
  'repos/o/r/issues/comments': [
    { id: 2, user: user('ci', 'Bot'), created_at: at, html_url: link(7, '#issuecomment-2'), body: 'conversation' },
    { id: 3, user: user('ann'), created_at: at, html_url: 'https://github.com/o/r/issues/8#issuecomment-3', body: 'not a pull request' },
  ],
  'repos/o/r/pulls': [{ number: 7, updated_at: at }],
  'repos/o/r/pulls/7/reviews': [
    { id: 4, user: user('ann'), submitted_at: at, state: 'CHANGES_REQUESTED', html_url: link(7, '#pullrequestreview-4'), body: 'the whole finding', commit_id: 'abc' },
    { id: 5, user: user('ann'), submitted_at: at, state: 'APPROVED', html_url: link(7, '#pullrequestreview-5'), body: '' },
  ],
  ...over,
});

test('reads inline comments, the conversation and the text of reviews', async () => {
  const { comments, ledger } = await collect(github(repo()), ['o/r']);
  assert.deepEqual(comments.map((c) => [c.kind, c.body]).sort(), [['conversation', 'conversation'], ['inline', 'inline'], ['review', 'the whole finding']]);
  assert.deepEqual(ledger.repos['o/r'], { complete: true, pullRequests: 1, inline: 1, conversation: 1, reviews: 1 });
  assert.equal(comments.find((c) => c.kind === 'inline').line, 4, 'an outdated comment keeps its original line');
  assert.equal(comments.find((c) => c.kind === 'conversation').bot, true);
});

test('reads past the first page, also when the last page is full', async () => {
  for (const total of [101, 200]) {
    const list = Array.from({ length: total }, (_, id) => ({ id }));
    assert.equal((await readAll(github({ list }), 'list')).length, total);
  }
});

test('a finding on page two of the pull requests is not lost', async () => {
  const pulls = Array.from({ length: 101 }, (_, i) => ({ number: i + 1000, updated_at: at }));
  const last = { id: 9, user: user('ann'), submitted_at: at, state: 'COMMENTED', html_url: link(1100), body: 'on the last one' };
  const { comments } = await collect(github(repo({ 'repos/o/r/pulls': pulls, 'repos/o/r/pulls/1100/reviews': [last] })), ['o/r']);
  assert.ok(comments.some((c) => c.pr === 1100 && c.body === 'on the last one'));
});

test('a repository with an unreadable page is reported and leaves nothing half read', async () => {
  const get = github({ ...repo({ 'repos/o/r/pulls/7/reviews': new Error('HTTP 502') }), 'repos/o/ok/pulls': [] });
  const { comments, ledger } = await collect(get, ['o/r', 'o/ok']);
  assert.deepEqual(comments, []);
  assert.deepEqual(ledger.repos['o/r'], { complete: false, error: 'HTTP 502' });
  assert.equal(ledger.repos['o/ok'].complete, true);
});

test('since leaves out older pull requests and older reviews', async () => {
  const asked = [];
  const old = '2025-01-01T00:00:00Z';
  const lists = repo({ 'repos/o/r/pulls': [{ number: 7, updated_at: at }, { number: 6, updated_at: old }] });
  lists['repos/o/r/pulls/7/reviews'].push({ id: 6, user: user('ann'), submitted_at: old, state: 'COMMENTED', html_url: link(7), body: 'old' });
  const { comments } = await collect(github(lists, asked), ['o/r'], '2026-01-01T00:00:00.000Z');
  assert.ok(!comments.some((c) => c.body === 'old'));
  assert.ok(!asked.some((path) => path.includes('/pulls/6/')));
  assert.ok(asked.filter((path) => path.includes('/comments?')).every((path) => path.includes('since=2026-01-01')));
});

test('one reviewer: their newest comments with words, whatever the case of the login', () => {
  const c = (author, at, body = 'x') => ({ author, at, body });
  const all = [c('Ann', '2026-01-03'), c('bob', '2026-01-02'), c('ann', '2026-01-01'), c('ann', '2026-01-04', ''), c('ann', '2026-01-02')];
  assert.deepEqual(pick(all, { author: 'ANN', last: 2 }).map((x) => x.at), ['2026-01-02', '2026-01-03']);
  assert.equal(pick(all).length, 5);
});

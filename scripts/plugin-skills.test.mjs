import assert from 'node:assert/strict';
import { existsSync, lstatSync, readdirSync, readlinkSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const list = (path) => readdirSync(`${root}${path}`).sort((a, b) => a.localeCompare(b));
const br = list('plugins/br/skills');
const cli = list('plugins/flisk-cli/skills');

test('every skill is in exactly one plugin', () => {
  assert.deepEqual([...br, ...cli].sort((a, b) => a.localeCompare(b)), list('skills'));
});

test('a plugin only links to the canonical copy', () => {
  for (const [plugin, names] of [['br', br], ['flisk-cli', cli]]) {
    for (const name of names) {
      const link = `${root}plugins/${plugin}/skills/${name}`;
      assert.ok(lstatSync(link).isSymbolicLink(), link);
      assert.equal(readlinkSync(link), `../../../skills/${name}`);
      assert.ok(existsSync(`${link}/SKILL.md`), link);
    }
  }
});

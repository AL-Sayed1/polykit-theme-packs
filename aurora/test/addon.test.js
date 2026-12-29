'use strict';
const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { loadAddon } = require(process.env.PKADDON_HARNESS);

test('registers Aurora (dark) and Aurora Dawn (light) with clean variables', async () => {
  const h = await loadAddon(path.join(__dirname, '..'));
  try {
    const base = Object.fromEntries(h.app.themes.map((t) => [t.id.split(':').pop(), t.base]));
    assert.deepStrictEqual(base, { night: 'dark', dawn: 'light' });
    for (const t of h.app.themes) for (const [k, v] of Object.entries(t.vars)) {
      assert.match(k, /^--[a-z0-9-]+$/);
      assert.doesNotMatch(String(v), /url\(|[;{}<>]/, `${t.id} ${k}`);
    }
  } finally {
    await h.close();
  }
});

test('the drift setting can be turned off', async () => {
  const h = await loadAddon(path.join(__dirname, '..'));
  try {
    const box = h.app.settingsRows[0].row.querySelector('#aurora-drift-toggle');
    assert.strictEqual(box.checked, true);
    const { row } = h.app.settingsRows[0];
    assert.ok(row.classList.contains('hidden'), 'another theme is on');
    row.ownerDocument.documentElement.setAttribute('data-pk-theme', 'aurora:night');
    h.app.type(box, false);
    await h.settle();
    assert.strictEqual(box.checked, false);
    assert.ok(!row.classList.contains('hidden'));
    assert.deepStrictEqual(h.problems.filter((p) => p.level === 'error'), []);
  } finally {
    await h.close();
  }
});

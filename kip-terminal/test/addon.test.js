'use strict';
const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { loadAddon } = require(process.env.PKADDON_HARNESS);

test('registers the dark Phosphor and light Paper themes', async () => {
  const h = await loadAddon(path.join(__dirname, '..'));
  try {
    const byId = Object.fromEntries(h.app.themes.map((t) => [t.id.split(':').pop(), t]));
    assert.strictEqual(byId.phosphor.base, 'dark');
    assert.strictEqual(byId.paper.base, 'light');
    for (const t of h.app.themes) {
      for (const [k, v] of Object.entries(t.vars)) {
        assert.match(k, /^--[a-z0-9-]+$/);
        assert.doesNotMatch(String(v), /url\(|[;{}<>]/, `${t.id} ${k}`);
      }
    }
  } finally {
    await h.close();
  }
});

test('the settings row turns the CRT effect off and on', async () => {
  const h = await loadAddon(path.join(__dirname, '..'));
  try {
    const row = h.app.settingsRows[0];
    const box = row.row.querySelector('#kip-terminal-crt-toggle');
    assert.ok(box, 'the toggle is in the row');
    assert.strictEqual(box.checked, true);
    assert.ok(row.row.classList.contains('hidden'), 'another theme is on');
    row.row.ownerDocument.documentElement.setAttribute('data-pk-theme', 'kip-terminal:phosphor');
    h.app.type(box, false);
    await h.settle();
    assert.strictEqual(box.checked, false);
    assert.ok(!row.row.classList.contains('hidden'));
    assert.deepStrictEqual(h.problems.filter((p) => p.level === 'error'), []);
  } finally {
    await h.close();
  }
});

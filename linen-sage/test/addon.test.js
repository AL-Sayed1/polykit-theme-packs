'use strict';
const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { loadAddon } = require(process.env.PKADDON_HARNESS);

test('registers Linen (light) and Moss (dark) with clean variables', async () => {
  const h = await loadAddon(path.join(__dirname, '..'));
  try {
    const base = Object.fromEntries(h.app.themes.map((t) => [t.id.split(':').pop(), t.base]));
    assert.deepStrictEqual(base, { linen: 'light', moss: 'dark' });
    for (const t of h.app.themes) for (const [k, v] of Object.entries(t.vars)) {
      assert.match(k, /^--[a-z0-9-]+$/);
      assert.doesNotMatch(String(v), /url\(|[;{}<>]/, `${t.id} ${k}`);
    }
  } finally {
    await h.close();
  }
});

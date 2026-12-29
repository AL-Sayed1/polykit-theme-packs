'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { loadAddon } = require(process.env.PKADDON_HARNESS);

const ROOT = path.join(__dirname, '..');

/** WCAG contrast of two #RRGGBB colours. */
function contrast(a, b) {
  const light = (hex) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test('registers Duo-ish Light and Duo-ish Dark with variables PolyKit keeps', async () => {
  const h = await loadAddon(ROOT);
  try {
    const base = Object.fromEntries(h.app.themes.map((t) => [t.id.split(':').pop(), t.base]));
    assert.deepStrictEqual(base, { light: 'light', dark: 'dark' });
    for (const t of h.app.themes) for (const [k, v] of Object.entries(t.vars)) {
      assert.match(k, /^--[a-z0-9-]+$/);
      assert.doesNotMatch(String(v), /url\(|[;{}<>]/, `${t.id} ${k}`);
      assert.ok(String(v).length <= 200, `${t.id} ${k} is longer than PolyKit accepts`);
    }
    const [a, b] = h.app.themes.map((t) => Object.keys(t.vars).sort());
    assert.deepStrictEqual(a, b, 'both themes set the same variables');
  } finally {
    await h.close();
  }
});

test('text is readable on every surface it sits on (4.5:1)', async () => {
  const h = await loadAddon(ROOT);
  try {
    for (const t of h.app.themes) {
      const color = (name) => /#[0-9A-F]{6}/i.exec(t.vars[name])[0];
      const pairs = [['--accent-on', '--accent'], ['--ai-on', '--ai'], ['--green-on', '--green'], ['--badge-danger-fg', '--badge-danger-bg'], ['--blue', '--bg-active-row'],
        ['--hero-primary-fg', '--hero-primary-bg'], ['--kip-out-pill-fg', '--bg-canvas']];
      for (const fg of ['--text-primary', '--text-secondary', '--text-tertiary', '--accent', '--ai', '--blue', '--green', '--amber', '--red-fg']) {
        for (const bg of ['--bg-canvas', '--bg-card', '--bg-card-subtle', '--bg-elevated', '--bg-input']) pairs.push([fg, bg]);
      }
      for (const fg of ['--hero-text', '--hero-muted', '--hero-accent', '--hero-ai-fg', '--hero-urgent-fg']) pairs.push([fg, '--bg-hero']);
      for (const fg of ['--kip-card-fg', '--kip-card-muted', '--kip-card-subtle']) for (const bg of ['--kip-card-bg', '--kip-card-tile-bg', '--kip-card-bubble-bg']) pairs.push([fg, bg]);
      for (const c of ['gutter', 'kw', 'type', 'lit', 'str', 'com', 'num', 'fn', 'op']) pairs.push([`--code-${c}`, '--code-bg']);
      for (const [fg, bg] of pairs) {
        const ratio = contrast(color(fg), color(bg));
        assert.ok(ratio >= 4.5, `${t.id}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1`);
      }
    }
  } finally {
    await h.close();
  }
});

test('text is readable on the tinted event blocks (4.5:1)', async () => {
  const h = await loadAddon(ROOT);
  const css = fs.readFileSync(path.join(ROOT, 'styles', 'duo-ish.css'), 'utf8');
  /** A --duo-ish-* value for one theme; dark leaves out what it shares with light. */
  const own = (id, name) => {
    const all = [...css.matchAll(/html\[data-pk-theme(\^?)="duo-ish:(\w*)"\] \{([^}]*)\}/g)].filter(([, any, theme]) => any || theme === id);
    return all.map(([, , , body]) => new RegExp(`--duo-ish-${name}: ([^;]+);`).exec(body)?.[1]).filter(Boolean).pop();
  };
  try {
    for (const t of h.app.themes) {
      const id = t.id.split(':').pop();
      const tint = Number(own(id, 'tint'));
      for (const name of ['go', 'purple', 'focus', 'red', 'gold']) {
        const fill = own(id, name);
        assert.match(String(fill), /^#[0-9A-F]{6}$/i, `${id} has --duo-ish-${name}`);
        const mix = `#${[1, 3, 5].map((i) => Math.round(parseInt(fill.slice(i, i + 2), 16) * tint + parseInt(t.vars['--bg-card'].slice(i, i + 2), 16) * (1 - tint)).toString(16).padStart(2, '0')).join('')}`;
        for (const fg of ['--text-primary', '--text-secondary']) {
          const ratio = contrast(t.vars[fg], mix);
          assert.ok(ratio >= 4.5, `${id}: ${fg} on a ${name} event is ${ratio.toFixed(2)}:1`);
        }
      }
    }
  } finally {
    await h.close();
  }
});

// The selectors that nothing but an @rule is wrapped round: what is nested in another is inside the theme already.
function outerSelectors(css) {
  const open = [], found = [];
  for (const [, text, mark] of css.matchAll(/([^{};]*)([{};])/g)) {
    if (mark === '}') open.pop();
    if (mark !== '{') continue;
    if (!text.trim().startsWith('@') && open.every((o) => o.startsWith('@') && !o.startsWith('@keyframes'))) found.push(text.trim());
    open.push(text.trim());
  }
  return found;
}

test('the styles stay inside the Duo-ish themes, and the packed fonts are there', () => {
  const css = fs.readFileSync(path.join(ROOT, 'styles', 'duo-ish.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const selector of outerSelectors(css)) assert.match(selector, /^(:where\()?html\[data-pk-theme\^?="duo-ish:/);
  const fonts = [...fs.readFileSync(path.join(ROOT, 'styles', 'font.css'), 'utf8').matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]);
  assert.strictEqual(fonts.length, 2);
  for (const f of fonts) assert.strictEqual(fs.readFileSync(path.join(ROOT, 'styles', f)).subarray(0, 4).toString(), 'wOF2');
});

test('what PolyKit covers with the soft accent stays visible', () => {
  const css = fs.readFileSync(path.join(__dirname, '..', 'styles', 'duo-ish.css'), 'utf8');
  const [, covers] = /([^{}]*)\{ --accent-soft: color-mix\(in srgb, var\(--accent\) 15%, transparent\); \}/.exec(css);
  for (const part of ['.pk-bento-edit', '.pk-rd-area', '.selectedCell::after']) assert.ok(covers.includes(part), part);
});

'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { loadAddon } = require(process.env.PKADDON_HARNESS);

const ROOT = path.join(__dirname, '..');
const CSS = fs.readFileSync(path.join(ROOT, 'styles', 'scissors-glue.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

/** What the sidebar's words stand on: the sky, or a slip of paper in front of the darkest hill (tools/scissors-glue/pictures.py). */
const SKY = { morning: ['#BFE3EE', '#D8E7E6'], moonlight: ['#20265C', '#1C2254'] };

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (over, under, amount) => `#${rgb(over).map((c, i) => Math.round(c * amount + rgb(under)[i] * (1 - amount)).toString(16).padStart(2, '0')).join('')}`;

/** WCAG contrast of two #RRGGBB colours. */
function contrast(a, b) {
  const light = (hex) => {
    const [r, g, bl] = rgb(hex).map((c) => c / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
/** The declarations of the first rule with exactly this selector. */
const rule = (selector) => CSS.slice(CSS.indexOf(`${selector} {`)).split('{')[1].split('}')[0];
const value = (block, name) => new RegExp(`(?:^|[\\s;])${name}: ([^;]+);`).exec(block)[1];

test('registers Morning (light) and Moonlight (dark) with variables PolyKit keeps', async () => {
  const h = await loadAddon(ROOT);
  try {
    const base = Object.fromEntries(h.app.themes.map((t) => [t.id.split(':').pop(), t.base]));
    assert.deepStrictEqual(base, { 'morning': 'light', moonlight: 'dark' });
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
      const id = t.id.split(':').pop();
      // A see-through colour counts as it looks over a card.
      const color = (name) => {
        const v = name.startsWith('#') ? name : t.vars[name];
        const [, r, g, b, a] = /^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/.exec(v) || [];
        if (!a) return /#[0-9A-F]{6}/i.exec(v)[0];
        return mix(`#${[r, g, b].map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`, t.vars['--bg-card'], Number(a));
      };
      const pairs = [['--accent-on', '--accent'], ['--ai-on', '--ai'], ['--green-on', '--green'], ['--badge-danger-fg', '--badge-danger-bg'], ['--hero-primary-fg', '--hero-primary-bg'], ['--accent', '--accent-soft'], ['--kip-out-pill-fg', '--bg-canvas']];
      for (const fg of ['--text-primary', '--text-secondary', '--text-tertiary', '--accent', '--ai', '--blue', '--green', '--amber', '--red-fg']) {
        for (const bg of ['--bg-canvas', '--bg-card', '--bg-card-subtle', '--bg-elevated', '--bg-input']) pairs.push([fg, bg]);
      }
      for (const fg of ['--text-primary', '--text-secondary', '--red-fg']) pairs.push([fg, '--bg-active-row']);
      for (const fg of ['--hero-text', '--hero-muted', '--hero-accent', '--hero-ai-fg', '--hero-urgent-fg']) pairs.push([fg, '--bg-hero']);
      for (const fg of ['--kip-card-fg', '--kip-card-muted', '--kip-card-subtle']) for (const bg of ['--kip-card-bg', '--kip-card-tile-bg', '--kip-card-bubble-bg']) pairs.push([fg, bg]);
      for (let i = 0; i < 6; i++) for (const fg of [`--course-c${i}`, '--text-primary', '--text-secondary']) pairs.push([fg, `--course-c${i}-bg`]);
      for (const c of ['gutter', 'kw', 'type', 'lit', 'str', 'com', 'num', 'fn', 'op']) pairs.push([`--code-${c}`, '--code-bg']);
      // The sidebar has its own inks, over every colour of its sky; events are a wash of their colour over the card.
      const own = rule(`html[data-pk-theme="scissors-glue:${id}"]`);
      const side = rule(`html[data-pk-theme="scissors-glue:${id}"] .sidebar`);
      for (const fg of ['--text-primary', '--text-secondary', '--text-tertiary']) for (const sky of ['--bg-sidebar', ...SKY[id]]) pairs.push([value(side, fg), sky]);
      pairs.push([value(own, '--sg-pick-ink'), value(own, '--sg-pick')], ['--red-fg', '--bg-canvas']);
      for (const dye of [value(own, '--sg-class'), value(own, '--sg-task'), t.vars['--red'], t.vars['--ai']]) {
        for (const fg of ['--text-primary', '--text-secondary']) pairs.push([fg, mix(dye, t.vars['--bg-card'], Number(value(own, '--sg-tint')))]);
      }
      const poor = pairs.map(([fg, bg]) => [fg, bg, contrast(color(fg), color(bg))]).filter(([, , ratio]) => ratio < 4.5);
      assert.deepStrictEqual(poor.map(([fg, bg, ratio]) => `${id}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1`), []);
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

test('the styles stay inside Morning and Moonlight, and every packed font and picture is there', () => {
  for (const selector of outerSelectors(CSS)) assert.match(selector, /^(:where\()?html\[data-pk-theme\^?="scissors-glue:/);
  const fonts = fs.readFileSync(path.join(ROOT, 'styles', 'font.css'), 'utf8');
  const files = [...`${CSS}${fonts}`.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]);
  assert.ok(files.length > 8);
  for (const f of files) {
    const head = fs.readFileSync(path.join(ROOT, 'styles', f)).subarray(0, 12).toString('latin1');
    const kind = { woff2: /^wOF2/, webp: /^RIFF.{4}WEBP/s, svg: /^<svg/ }[f.split('.').pop()];
    assert.match(head, kind, f);
  }
});

test('what PolyKit covers with the soft accent stays visible', () => {
  const css = fs.readFileSync(path.join(__dirname, '..', 'styles', 'scissors-glue.css'), 'utf8');
  const [, covers] = /([^{}]*)\{ --accent-soft: color-mix\(in srgb, var\(--accent\) 15%, transparent\); \}/.exec(css);
  for (const part of ['.pk-bento-edit', '.pk-rd-area', '.selectedCell::after']) assert.ok(covers.includes(part), part);
});

test('the switch in Settings turns the sidebar art off, and shows only with these themes', async () => {
  const h = await loadAddon(ROOT);
  try {
    const { row } = h.app.settingsRows[0];
    const html = row.ownerDocument.documentElement;
    const box = row.querySelector('#scissors-glue-art');
    assert.strictEqual(box.checked, true, 'the art is there until it is turned off');
    assert.ok(row.classList.contains('hidden'), 'another theme is on');
    html.setAttribute('data-pk-theme', 'scissors-glue:morning');
    h.app.type(box, false);
    await h.settle();
    assert.ok(!row.classList.contains('hidden'));
    assert.ok(html.classList.contains('scissors-glue-plain'));
    html.setAttribute('data-pk-theme', 'aurora:night');
    h.app.type(box, false);
    await h.settle();
    assert.ok(!html.classList.contains('scissors-glue-plain'), 'other themes are left alone');
    assert.ok(CSS.includes('.scissors-glue-plain'));
  } finally {
    await h.close();
  }
});

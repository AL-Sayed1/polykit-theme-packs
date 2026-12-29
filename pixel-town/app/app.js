// Pixel Town: a light and a dark theme that look out of Kip's window. Classic script in the PolyKit window.
// Main Street is the corner outside his flat in the morning; Rooftop is the top of the same building at night.
// The pictures are drawn in tools/pixel-town/town.px.js; how they are used is in styles/.
PolyKitAddons.register('pixel-town', async (api) => {
  const SHAPE = {
    '--font-sans': "'Town Text', 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif",
    '--font-display': "'Town Blocks', 'Town Text', 'Segoe UI', system-ui, sans-serif",
    '--radius-sm': '0px',
    '--radius-md': '0px',
    '--radius-lg': '0px',
  };
  // One theme from its palette. Every variable PolyKit lets a theme set is set here, so nothing falls back to PolyKit's own colours.
  const tint = (hex, amount) => `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')}, ${amount})`;
  const theme = (p) => ({
    ...SHAPE,
    '--bg-app': p.page, '--bg-window': p.page, '--bg-canvas': p.page,
    '--bg-sidebar': p.side,
    '--bg-toolbar': p.toolbar,
    '--bg-surface': p.card, '--bg-card': p.card, '--bg-card-subtle': p.cardLow, '--bg-elevated': p.raised, '--bg-input': p.input,
    '--bg-hover': tint(p.ink, 0.06),
    '--bg-active-row': p.picked,
    '--bg-segment': tint(p.ink, 0.08), '--bg-segment-active': p.segment,
    '--bg-hero': `linear-gradient(${p.hero}, ${p.hero})`,
    '--hero-border': p.heroLine, '--hero-text': p.heroInk, '--hero-muted': p.heroInk2,
    '--hero-chip-bg': tint(p.heroInk, 0.12), '--hero-chip-bg-hover': tint(p.heroInk, 0.2),
    '--hero-accent': p.heroAccent,
    '--hero-ai-fg': p.heroAi, '--hero-ai-on': p.hero, '--hero-ai-bg': tint(p.heroAi, 0.14), '--hero-ai-border': tint(p.heroAi, 0.45),
    '--hero-urgent-fg': p.heroUrgent, '--hero-urgent-bg': tint(p.heroUrgent, 0.16),
    '--hero-primary-bg': p.heroGo, '--hero-primary-hover': p.heroGoHover, '--hero-primary-fg': p.heroGoInk,
    '--border-hairline': tint(p.line, p.lineAt[0]), '--border-medium': tint(p.line, p.lineAt[1]), '--border-strong': tint(p.line, p.lineAt[2]),
    '--text-primary': p.ink, '--text-secondary': p.ink2, '--text-tertiary': p.ink3,
    '--accent': p.accent, '--accent-hover': p.accentHover, '--accent-soft': tint(p.accent, p.wash), '--accent-on': p.accentInk,
    '--ai': p.ai, '--ai-hover': p.aiHover, '--ai-soft': tint(p.ai, p.wash), '--ai-on': p.onColor,
    '--btn-ai-fg': p.ai, '--btn-ai-border': tint(p.ai, 0.45), '--btn-ai-bg': tint(p.ai, 0.1), '--btn-ai-bg-hover': tint(p.ai, 0.2),
    '--blue': p.blue, '--blue-soft': tint(p.blue, p.wash),
    '--green': p.green, '--green-soft': tint(p.green, p.wash), '--green-on': p.onColor,
    '--amber': p.amber, '--amber-soft': tint(p.amber, p.wash),
    '--red': p.red, '--red-fg': p.redInk, '--red-soft': tint(p.red, p.wash),
    '--badge-danger-bg': p.danger, '--badge-danger-fg': '#FFFFFF',
    '--break-action-fg': p.green, '--break-action-bg': tint(p.green, 0.13), '--break-action-border': tint(p.green, 0.5),
    '--break-action-bg-hover': tint(p.green, 0.22), '--break-action-border-hover': p.green,
    '--pomo-focus-fg': p.redInk, '--pomo-break-fg': p.green,
    ...Object.fromEntries(p.courses.flatMap((c, i) => [[`--course-c${i}`, c], [`--course-c${i}-bg`, p.courseBg[i]]])),
    '--code-bg': p.code, '--code-gutter': p.codeDim, '--code-com': p.codeDim, '--code-caret': p.ink, '--code-op': p.ink2,
    '--code-selection': tint(p.accent, 0.25), '--code-bracket-bg': tint(p.accent, 0.22),
    '--code-kw': p.courses[2], '--code-type': p.courses[1], '--code-lit': p.courses[4], '--code-str': p.courses[0], '--code-num': p.amber, '--code-fn': p.codeFn,
    '--shadow-sm': p.shadow[0], '--shadow-card': p.shadow[1], '--shadow-lg': p.shadow[2], '--shadow-sheet': p.shadow[3],
    '--kip-card-bg': `linear-gradient(${p.kip}, ${p.kip})`, '--kip-card-bg-lamp-off': `linear-gradient(${p.kipOff}, ${p.kipOff})`,
    '--kip-card-border': tint(p.line, p.lineAt[1]), '--kip-card-border-lamp-off': tint(p.line, p.lineAt[1]),
    '--kip-card-shadow': p.shadow[1],
    '--kip-card-glow': `radial-gradient(circle at 46% 42%, ${tint(p.glow, p.glowAt)}, transparent 70%)`,
    '--kip-card-fg': p.ink, '--kip-card-muted': p.ink2, '--kip-card-subtle': p.ink3,
    '--kip-card-pill-bg': p.raised, '--kip-card-pill-border': tint(p.line, p.lineAt[1]), '--kip-card-pill-fg': p.ink,
    '--kip-card-accent-pill-bg': p.picked, '--kip-card-accent-pill-border': tint(p.accent, 0.5), '--kip-card-accent-pill-fg': p.ink,
    '--kip-card-bubble-bg': p.raised, '--kip-card-bubble-bg-hover': p.cardLow, '--kip-card-bubble-border': tint(p.line, p.lineAt[1]), '--kip-card-bubble-shadow': p.shadow[0],
    '--kip-card-panel-bg': tint(p.ink, 0.04), '--kip-card-panel-border': tint(p.line, p.lineAt[0]),
    '--kip-card-tile-bg': p.card, '--kip-card-tile-border': tint(p.line, p.lineAt[1]),
    '--kip-card-study-bg': `linear-gradient(${p.picked}, ${p.picked})`, '--kip-card-study-border': tint(p.accent, 0.5),
    '--kip-card-track-bg': tint(p.ink, 0.16), '--kip-card-track-border': 'transparent', '--kip-card-fill': p.meter,
    '--kip-card-btn-bg': p.raised, '--kip-card-btn-border': tint(p.line, p.lineAt[2]), '--kip-card-btn-fg': p.ink,
    '--kip-card-btn-hover-bg': p.picked, '--kip-card-btn-hover-border': p.accent, '--kip-card-btn-hover-fg': p.ink,
    '--kip-out-pill-bg': tint(p.raised, 0.95), '--kip-out-pill-fg': p.ink, '--kip-out-menu-bg': tint(p.raised, 0.97),
  });

  api.themes.register({
    id: 'main-street',
    label: 'Main Street',
    base: 'light',
    swatch: { background: '#FFF4E2', text: '#C04F2E' },
    vars: theme({
      page: '#FFF4E2', side: '#F7B489', toolbar: 'rgba(255, 250, 240, 0.97)',
      card: '#FFFBF3', cardLow: '#FBF0DD', raised: '#FFFFFF', input: '#FFFFFF',
      picked: '#FFE3AE', segment: '#FFFFFF',
      ink: '#38231A', ink2: '#5C4335', ink3: '#6F5545',
      line: '#4A2E22', lineAt: [0.2, 0.42, 0.7],
      accent: '#1D6E77', accentHover: '#175860', accentInk: '#FFFFFF', wash: 0.13, onColor: '#FFFFFF',
      ai: '#8E3A78', aiHover: '#702C5E', blue: '#2A5E9E', green: '#2F6F45', amber: '#85530A', red: '#C04F2E', redInk: '#A83C1E', danger: '#B5421F',
      hero: '#FDDCB2', heroLine: '#4A2E22', heroInk: '#38231A', heroInk2: '#5C4335', heroAccent: '#8A3214', heroAi: '#702C5E', heroUrgent: '#96290E',
      heroGo: '#C04F2E', heroGoHover: '#A6411F', heroGoInk: '#FFFFFF',
      courses: ['#2F6F45', '#2A5E9E', '#AB3F1C', '#85530A', '#8E3A78', '#1D6E77'],
      courseBg: ['#DDEFD0', '#D8E6F6', '#FFDDCB', '#FFE9B5', '#F4DDEE', '#CFEDEA'],
      code: '#FBF0DD', codeDim: '#75604F', codeFn: '#2A5E9E',
      shadow: ['none', '0 3px 0 rgba(74, 46, 34, 0.2)', '0 8px 0 rgba(74, 46, 34, 0.22)', '0 12px 0 rgba(43, 23, 18, 0.28)'],
      kip: '#FFFBF3', kipOff: '#EBDCC4', glow: '#FFC45C', glowAt: 0.3, meter: 'linear-gradient(#E0693F, #E0693F)',
    }),
  });

  api.themes.register({
    id: 'rooftop',
    label: 'Rooftop',
    base: 'dark',
    swatch: { background: '#141628', text: '#FFC45C' },
    vars: theme({
      page: '#141628', side: '#0F1130', toolbar: 'rgba(18, 20, 37, 0.97)',
      card: '#1B1E34', cardLow: '#181A2E', raised: '#272B47', input: '#10121F',
      picked: '#2E3254', segment: '#3A3F66',
      ink: '#E8E3D6', ink2: '#BEC0D0', ink3: '#9EA1B8',
      line: '#8A8FB4', lineAt: [0.18, 0.3, 0.5],
      accent: '#FFC45C', accentHover: '#FFD384', accentInk: '#2B1712', wash: 0.13, onColor: '#141628',
      ai: '#F0A9D6', aiHover: '#F7C2E3', blue: '#94BEFF', green: '#97D47C', amber: '#FFC45C', red: '#FF8470', redInk: '#FF9C8B', danger: '#B5421F',
      hero: '#1F2242', heroLine: '#454A78', heroInk: '#F2ECDD', heroInk2: '#C9CADC', heroAccent: '#FFD384', heroAi: '#F7C2E3', heroUrgent: '#FFB3A5',
      heroGo: '#FFC45C', heroGoHover: '#FFD384', heroGoInk: '#2B1712',
      courses: ['#97D47C', '#94BEFF', '#FF9C8B', '#FFC45C', '#DDB0F2', '#7FD6D6'],
      courseBg: ['#26383A', '#252F4C', '#3A2B40', '#38313F', '#342C4C', '#20394A'],
      code: '#10121F', codeDim: '#9598B0', codeFn: '#94BEFF',
      shadow: ['none', '0 3px 0 rgba(6, 7, 24, 0.6)', '0 8px 0 rgba(6, 7, 24, 0.6)', '0 12px 0 rgba(6, 7, 24, 0.7)'],
      kip: '#1B1E34', kipOff: '#14162A', glow: '#FFC45C', glowAt: 0.18, meter: 'linear-gradient(#FFC45C, #FFC45C)',
    }),
  });

  // Every pixel of the pictures is the same size, --pt-px, and that size is a whole number of the screen's own pixels at
  // any zoom, the way Kip's room is drawn. Titles and small icons use a smaller one,
  // --pt-dot, and the sidebar's letters --pt-type. The focus timer's ring is turned into pixels of that size by a filter.
  const NS = 'http://www.w3.org/2000/svg';
  const html = document.documentElement;
  const make = (tag, attrs, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    parent?.appendChild(el);
    return el;
  };
  const svg = make('svg', { width: 0, height: 0, 'aria-hidden': 'true', style: 'position: absolute; pointer-events: none' });
  const filter = make('filter', { id: 'pixel-town-ring', x: 0, y: 0, width: '100%', height: '100%', 'color-interpolation-filters': 'sRGB' }, svg);
  document.body.appendChild(svg);
  const fit = () => {
    const ratio = window.devicePixelRatio || 1;
    const px = Math.max(1, Math.ceil(3 * ratio - 0.5)) / ratio;
    html.style.setProperty('--pt-px', `${px}px`);
    html.style.setProperty('--pt-dot', `${Math.max(1, Math.round(2 * ratio)) / ratio}px`);
    html.style.setProperty('--pt-type', `${Math.max(1, Math.floor(2 * ratio)) / ratio}px`);
    // Take the colour in the middle of every cell, and grow it until it fills the cell.
    filter.replaceChildren();
    make('feFlood', { x: px / 2 - 0.5 / ratio, y: px / 2 - 0.5 / ratio, width: 1 / ratio, height: 1 / ratio, 'flood-color': '#000' }, filter);
    make('feComposite', { width: px, height: px }, filter);
    make('feTile', { result: 'grid' }, filter);
    make('feComposite', { in: 'SourceGraphic', in2: 'grid', operator: 'in' }, filter);
    make('feMorphology', { operator: 'dilate', radius: px / 2 }, filter);
    const solid = make('feComponentTransfer', {}, filter);
    make('feFuncA', { type: 'discrete', tableValues: '0 1 1' }, solid);
  };
  fit();
  window.addEventListener('resize', fit);

  // The sidebar's picture can be switched off. The switch is in Settings > Appearance while one of these themes is on.
  const row = api.settings.addRow({
    section: 'appearance',
    title: 'Sidebar art',
    description: 'The picture in the sidebar of this theme. Turn it off for a plain sidebar.',
    html: '<input type="checkbox" class="toggle-switch" id="pixel-town-art" aria-label="Sidebar art">',
  });
  const art = row.querySelector('#pixel-town-art');
  const sync = () => {
    const ours = (document.documentElement.getAttribute('data-pk-theme') || '').startsWith('pixel-town:');
    const on = api.storage.get('sidebarArt', true) !== false;
    document.documentElement.classList.toggle('pixel-town-plain', ours && !on);
    art.checked = on;
    // PolyKit gives an addon's rows a card of their own, which goes with the row.
    for (const el of [row, row.parentElement]) el?.classList.toggle('hidden', !ours);
  };
  art.addEventListener('change', () => {
    api.storage.set('sidebarArt', art.checked);
    sync();
  });
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-pk-theme'] });
  sync();
});

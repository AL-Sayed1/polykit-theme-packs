// Chalk & Paper: a light and a dark theme drawn by hand. Classic script in the PolyKit window.
// Exercise Book is squared paper, ballpoint and highlighters; Blackboard is the same classroom in chalk. The paper, the lines
// and the doodles are in images/ and styles/.
PolyKitAddons.register('chalk-paper', async (api) => {
  const SHAPE = {
    '--font-sans': "'Chalk Text', 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif",
    '--font-display': "'Chalk Hand', 'Chalk Text', 'Segoe UI', system-ui, sans-serif",
    '--radius-sm': '4px',
    '--radius-md': '6px',
    '--radius-lg': '8px',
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
    id: 'exercise-book',
    label: 'Exercise Book',
    base: 'light',
    swatch: { background: '#FFFDF6', text: '#2B4BB5' },
    vars: theme({
      page: '#FCFAF3', side: '#F4C95D', toolbar: 'rgba(255, 254, 249, 0.95)',
      card: '#FFFFFF', cardLow: '#F8F6EE', raised: '#FFFFFF', input: '#FFFFFF',
      picked: '#FFF1A6', segment: '#FFFFFF',
      ink: '#23283A', ink2: '#454B60', ink3: '#5B6176',
      line: '#343C54', lineAt: [0.16, 0.26, 0.45],
      accent: '#2B4BB5', accentHover: '#213B92', accentInk: '#FFFFFF', wash: 0.12, onColor: '#FFFFFF',
      ai: '#7B3FA6', aiHover: '#643089', blue: '#2B4BB5', green: '#24703A', amber: '#7D5200', red: '#B82622', redInk: '#B32521', danger: '#B82622',
      hero: '#FFD6D3', heroLine: '#343C54', heroInk: '#23283A', heroInk2: '#4F4452', heroAccent: '#B3202C', heroAi: '#6A3291', heroUrgent: '#A81D1A',
      heroGo: '#2B4BB5', heroGoHover: '#213B92', heroGoInk: '#FFFFFF',
      courses: ['#24703A', '#2B4BB5', '#B9322D', '#7D5200', '#7B3FA6', '#0B6B74'],
      courseBg: ['#D9F2D3', '#DBE7FF', '#FFDDDA', '#FFF0AE', '#EEDDFA', '#D0F0F0'],
      code: '#F8F6EE', codeDim: '#636980', codeFn: '#1D62A8',
      shadow: ['0 1px 1px rgba(52, 60, 84, 0.12)', '0 1px 2px rgba(52, 60, 84, 0.1), 0 6px 14px -8px rgba(52, 60, 84, 0.3)', '0 0 0 1.5px rgba(52, 60, 84, 0.75), 0 14px 30px -8px rgba(52, 60, 84, 0.34)', '0 0 0 1.5px rgba(52, 60, 84, 0.75), 0 24px 56px -10px rgba(52, 60, 84, 0.42)'],
      kip: '#FFFFFF', kipOff: '#EDEAE0', glow: '#F4C95D', glowAt: 0.32, meter: 'repeating-linear-gradient(115deg, #2B4BB5 0 3px, #7C93DE 3px 5px)',
    }),
  });

  api.themes.register({
    id: 'blackboard',
    label: 'Blackboard',
    base: 'dark',
    swatch: { background: '#252B2C', text: '#F7D774' },
    vars: theme({
      page: '#252B2C', side: '#1F2526', toolbar: 'rgba(32, 38, 39, 0.94)',
      card: '#2B3233', cardLow: '#272E2F', raised: '#384142', input: '#1E2425',
      picked: '#3E4648', segment: '#4A5456',
      ink: '#F3F1E8', ink2: '#CBCDC5', ink3: '#ABB0A9',
      line: '#F3F1E8', lineAt: [0.13, 0.22, 0.4],
      accent: '#F7D774', accentHover: '#FBE294', accentInk: '#23292A', wash: 0.15, onColor: '#23292A',
      ai: '#CDB4E8', aiHover: '#DCC9F0', blue: '#9CCBEA', green: '#A9D9A0', amber: '#F7D774', red: '#F58F86', redInk: '#F8A59D', danger: '#B8433B',
      hero: '#2B3233', heroLine: '#F3F1E8', heroInk: '#F3F1E8', heroInk2: '#CBCDC5', heroAccent: '#F7D774', heroAi: '#CDB4E8', heroUrgent: '#F8A59D',
      heroGo: '#F7D774', heroGoHover: '#FBE294', heroGoInk: '#23292A',
      courses: ['#A9D9A0', '#9CCBEA', '#F8A59D', '#F7D774', '#CDB4E8', '#F3B27A'],
      courseBg: ['#37463B', '#354549', '#483B3A', '#484435', '#40404A', '#483F36'],
      code: '#1E2425', codeDim: '#969C96', codeFn: '#A5DCD9',
      shadow: ['0 1px 1px rgba(8, 11, 11, 0.35)', '0 1px 2px rgba(8, 11, 11, 0.3)', '0 0 0 1.5px rgba(243, 241, 232, 0.5), 0 16px 34px -8px rgba(8, 11, 11, 0.75)', '0 0 0 1.5px rgba(243, 241, 232, 0.5), 0 26px 60px -10px rgba(8, 11, 11, 0.85)'],
      kip: '#2B3233', kipOff: '#202627', glow: '#F7D774', glowAt: 0.16, meter: 'repeating-linear-gradient(115deg, #F7D774 0 3px, #A8955A 3px 5px)',
    }),
  });

  // The focus timer's ring is drawn as a perfect circle. This filter gives it the wobble of a hand; the styles use it by its id.
  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    parent?.appendChild(el);
    return el;
  };
  const svg = make('svg', { width: 0, height: 0, 'aria-hidden': 'true', style: 'position: absolute; pointer-events: none' });
  const filter = make('filter', { id: 'chalk-paper-hand', x: '-5%', y: '-5%', width: '110%', height: '110%' }, svg);
  make('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.018', numOctaves: '2', seed: '7', result: 'wander' }, filter);
  make('feDisplacementMap', { in: 'SourceGraphic', in2: 'wander', scale: '3.2' }, filter);
  document.body.appendChild(svg);

  // The sidebar's picture can be switched off. The switch is in Settings > Appearance while one of these themes is on.
  const row = api.settings.addRow({
    section: 'appearance',
    title: 'Sidebar art',
    description: 'The picture in the sidebar of this theme. Turn it off for a plain sidebar.',
    html: '<input type="checkbox" class="toggle-switch" id="chalk-paper-art" aria-label="Sidebar art">',
  });
  const art = row.querySelector('#chalk-paper-art');
  const sync = () => {
    const ours = (document.documentElement.getAttribute('data-pk-theme') || '').startsWith('chalk-paper:');
    const on = api.storage.get('sidebarArt', true) !== false;
    document.documentElement.classList.toggle('chalk-paper-plain', ours && !on);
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

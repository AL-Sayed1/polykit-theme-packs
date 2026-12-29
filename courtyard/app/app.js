// Courtyard: a light and a dark theme made of plaster, glazed star tiles and brass. Classic script in the PolyKit window.
// Courtyard is midday; Lantern is the same walls at night, lit by a pierced lamp. The tilework is in images/ and styles/.
PolyKitAddons.register('courtyard', async (api) => {
  const SHAPE = {
    '--font-sans': "'Courtyard Text', 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif",
    '--font-display': "'Courtyard Title', 'Newsreader', Georgia, serif",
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
    id: 'noon',
    label: 'Courtyard',
    base: 'light',
    swatch: { background: '#F5F1E8', text: '#1B4C91' },
    vars: theme({
      page: '#F5F1E8', side: '#FBF8F1', toolbar: 'rgba(250, 247, 240, 0.94)',
      card: '#FFFEFB', cardLow: '#F6F2E9', raised: '#FFFFFF', input: '#FFFFFF',
      picked: '#D9ECEB', segment: '#FFFFFF',
      ink: '#1C2540', ink2: '#414A63', ink3: '#565E74',
      line: '#5A4A2C', lineAt: [0.16, 0.24, 0.36],
      accent: '#1B4C91', accentHover: '#153B73', accentInk: '#FFFFFF', wash: 0.12, onColor: '#FFFFFF',
      ai: '#0E6A70', aiHover: '#0A5358', blue: '#1B4C91', green: '#1E6B4C', amber: '#805000', red: '#A83A20', redInk: '#98321A', danger: '#A83A20',
      hero: '#13505A', heroLine: '#C79A4E', heroInk: '#FBF7EC', heroInk2: '#CFE0DE', heroAccent: '#F4C766', heroAi: '#A9D8F0', heroUrgent: '#FFC0A8',
      heroGo: '#F0B94E', heroGoHover: '#F6C96F', heroGoInk: '#1D2338',
      courses: ['#1E6B4C', '#1B4C91', '#A83A20', '#805000', '#6A3D8F', '#0E6A70'],
      courseBg: ['#DEEDE3', '#DEE7F4', '#F7E2DA', '#F6E8C6', '#EBE1F2', '#D9ECEB'],
      code: '#F6F2E9', codeDim: '#5F6679', codeFn: '#2D5AA8',
      shadow: ['0 1px 1px rgba(70, 52, 20, 0.12)', '0 0 0 1px rgba(90, 74, 44, 0.18), 0 1px 2px rgba(70, 52, 20, 0.1), 0 8px 18px -10px rgba(70, 52, 20, 0.34)', '0 0 0 1px rgba(90, 74, 44, 0.28), 0 16px 34px -8px rgba(60, 44, 16, 0.36)', '0 0 0 1px rgba(90, 74, 44, 0.28), 0 26px 60px -10px rgba(60, 44, 16, 0.44)'],
      kip: '#FFFEFB', kipOff: '#EAE5DA', glow: '#F0B94E', glowAt: 0.3, meter: 'repeating-linear-gradient(90deg, #1C6FA8 0 9px, #EDE6D6 9px 10px, #17858C 10px 19px, #EDE6D6 19px 20px)',
    }),
  });

  api.themes.register({
    id: 'lantern',
    label: 'Lantern',
    base: 'dark',
    swatch: { background: '#111A32', text: '#F0B95A' },
    vars: theme({
      page: '#111A32', side: '#0C1428', toolbar: 'rgba(14, 22, 43, 0.92)',
      card: '#1A2542', cardLow: '#152039', raised: '#25335A', input: '#0F182E',
      picked: '#2A3A62', segment: '#364878',
      ink: '#F4EEDF', ink2: '#C8CDDB', ink3: '#A5AEC4',
      line: '#E6D3A8', lineAt: [0.13, 0.2, 0.3],
      accent: '#F0B95A', accentHover: '#F6CA7C', accentInk: '#1A1608', wash: 0.15, onColor: '#101830',
      ai: '#7FD0D3', aiHover: '#9DDEE0', blue: '#8FBCF2', green: '#86CFA8', amber: '#F0B95A', red: '#F08A6C', redInk: '#F7A48A', danger: '#B4452B',
      hero: '#0C1530', heroLine: '#8A6430', heroInk: '#FBF3E0', heroInk2: '#C9CCDA', heroAccent: '#F6C061', heroAi: '#9DDEE0', heroUrgent: '#F7A48A',
      heroGo: '#F0B95A', heroGoHover: '#F6CA7C', heroGoInk: '#1A1608',
      courses: ['#86CFA8', '#8FBCF2', '#F7A48A', '#F0C069', '#CDB0EC', '#7FD0D3'],
      courseBg: ['#22403F', '#253A63', '#43313F', '#40384A', '#37325D', '#1F3F55'],
      code: '#0F182E', codeDim: '#949EB6', codeFn: '#A9C4FF',
      shadow: ['0 1px 1px rgba(3, 6, 16, 0.4)', '0 0 0 1px rgba(230, 211, 168, 0.13), 0 1px 2px rgba(3, 6, 16, 0.4), 0 10px 20px -10px rgba(3, 6, 16, 0.7)', '0 0 0 1px rgba(230, 211, 168, 0.24), 0 18px 38px -8px rgba(3, 6, 16, 0.8)', '0 0 0 1px rgba(230, 211, 168, 0.24), 0 28px 64px -10px rgba(3, 6, 16, 0.9)'],
      kip: '#1A2542', kipOff: '#121B33', glow: '#F0B95A', glowAt: 0.2, meter: 'repeating-linear-gradient(90deg, #F0B95A 0 9px, #1A2542 9px 10px, #D99A38 10px 19px, #1A2542 19px 20px)',
    }),
  });

  // The tiles climb the sidebar's wall from the floor to just under the last page. How much wall that is depends on the window
  // and on how many pages there are, so it is measured; with too little room there is only the row behind the account card.
  const html = document.documentElement;
  const sidebar = document.getElementById('sidebar');
  const ours = () => (html.getAttribute('data-pk-theme') || '').startsWith('courtyard:');
  const measure = () => {
    const footer = sidebar?.querySelector('.sidebar-footer');
    const last = [...(sidebar?.querySelectorAll('.sidebar-nav .nav-btn, .sidebar-nav a') || [])].filter((el) => el.offsetParent).pop();
    if (!ours() || !footer) return;
    const box = sidebar.getBoundingClientRect();
    const free = footer.getBoundingClientRect().top - (last ? last.getBoundingClientRect().bottom : box.top);
    const tiled = box.bottom - footer.getBoundingClientRect().top + (free > 90 ? free - 44 : 6);
    sidebar.style.setProperty('--cy-tiled', `${Math.round(Math.min(tiled, box.height * 0.62))}px`);
  };
  const sizes = new ResizeObserver(measure);
  for (const el of [sidebar, sidebar?.querySelector('.sidebar-footer'), document.getElementById('sidebar-pages')]) if (el) sizes.observe(el);
  new MutationObserver(measure).observe(html, { attributes: true, attributeFilter: ['data-pk-theme'] });
  measure();
});

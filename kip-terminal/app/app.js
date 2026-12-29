// Kip Terminal: two themes and the CRT screen effect that goes with them.
// Classic script in the PolyKit window. API: api.themes, api.storage, api.settings, api.shortcuts.
PolyKitAddons.register('kip-terminal', async (api) => {
  const MONO = "'JetBrains Mono', 'SF Mono', ui-monospace, Consolas, monospace";
  const SQUARE = { '--radius-sm': '3px', '--radius-md': '5px', '--radius-lg': '7px' };

  // Phosphor: amber light on a dark tube, like Kip's own face.
  const phosphor = api.themes.register({
    id: 'phosphor',
    label: 'Kip Terminal',
    base: 'dark',
    swatch: { background: '#0B0906', text: '#FFC56B' },
    vars: {
      ...SQUARE,
      '--font-sans': MONO,
      '--font-display': MONO,
      '--bg-app': '#0B0906',
      '--bg-window': '#0B0906',
      '--bg-canvas': '#0B0906',
      '--bg-sidebar': '#0E0B07',
      '--bg-toolbar': 'rgba(11, 9, 6, 0.92)',
      '--bg-surface': '#130F0A',
      '--bg-card': '#130F0A',
      '--bg-card-subtle': '#0F0C08',
      '--bg-elevated': '#1A140C',
      '--bg-input': '#090704',
      '--bg-hover': 'rgba(255, 181, 71, 0.07)',
      '--bg-active-row': 'rgba(255, 181, 71, 0.15)',
      '--bg-segment': 'rgba(255, 181, 71, 0.07)',
      '--bg-segment-active': '#2A1E0E',
      '--bg-hero': 'linear-gradient(135deg, #1C1409 0%, #0E0A06 58%, #1A1107 100%)',
      '--hero-border': 'rgba(255, 181, 71, 0.38)',
      '--hero-text': '#FFD08A',
      '--hero-muted': '#C89550',
      '--hero-accent': '#FFB547',
      '--hero-primary-bg': '#FFB547',
      '--hero-primary-hover': '#FFC870',
      '--hero-primary-fg': '#120C04',
      '--border-hairline': 'rgba(255, 181, 71, 0.13)',
      '--border-medium': 'rgba(255, 181, 71, 0.2)',
      '--border-strong': 'rgba(255, 181, 71, 0.3)',
      '--text-primary': '#FFC56B',
      '--text-secondary': '#D99C48',
      '--text-tertiary': '#B0823F',
      '--accent': '#FFB547',
      '--accent-hover': '#FFC870',
      '--accent-soft': 'rgba(255, 181, 71, 0.16)',
      '--accent-on': '#120C04',
      '--ai': '#7FE0B5',
      '--ai-hover': '#9BEAC6',
      '--ai-soft': 'rgba(127, 224, 181, 0.14)',
      '--ai-on': '#06140D',
      '--blue': '#7FD3DA',
      '--blue-soft': 'rgba(127, 211, 218, 0.14)',
      '--green': '#9BE07F',
      '--green-soft': 'rgba(155, 224, 127, 0.14)',
      '--amber': '#FFD36B',
      '--amber-soft': 'rgba(255, 211, 107, 0.16)',
      '--red': '#FF6A45',
      '--red-fg': '#FF8A66',
      '--red-soft': 'rgba(255, 106, 69, 0.17)',
      '--course-c0': '#FFB547', '--course-c1': '#7FD3DA', '--course-c2': '#FF8A66',
      '--course-c3': '#9BE07F', '--course-c4': '#F0A8D0', '--course-c5': '#E8C27A',
      '--code-bg': '#090704',
      '--code-caret': '#FFC56B',
      '--code-selection': 'rgba(255, 181, 71, 0.26)',
      '--shadow-card': '0 0 0 1px var(--border-hairline), 0 0 22px rgba(255, 170, 60, 0.035)',
      '--shadow-lg': '0 18px 44px rgba(0, 0, 0, 0.6), 0 0 0 1px var(--border-strong)',
      '--kip-card-bg': 'linear-gradient(135deg, #140E07 0%, #0D0A06 60%, #170F06 100%)',
      '--kip-card-border': 'rgba(255, 181, 71, 0.32)',
      '--kip-card-fg': '#FFD08A',
      '--kip-card-muted': '#D99C48',
      '--kip-card-fill': 'linear-gradient(90deg, #C87A1E 0%, #FFC56B 100%)',
    },
  });

  // Paper: the same terminal printing onto warm continuous paper.
  const paper = api.themes.register({
    id: 'paper',
    label: 'Kip Terminal Paper',
    base: 'light',
    swatch: { background: '#F1E8D4', text: '#7A3F05' },
    vars: {
      ...SQUARE,
      '--font-sans': MONO,
      '--font-display': MONO,
      '--bg-app': '#F1E8D4',
      '--bg-window': '#F1E8D4',
      '--bg-canvas': '#F1E8D4',
      '--bg-sidebar': '#E8DCC2',
      '--bg-toolbar': 'rgba(241, 232, 212, 0.94)',
      '--bg-surface': '#F7F0E0',
      '--bg-card': '#F7F0E0',
      '--bg-card-subtle': '#EDE2CB',
      '--bg-elevated': '#FCF7EC',
      '--bg-input': '#FCF7EC',
      '--bg-hover': 'rgba(122, 63, 5, 0.06)',
      '--bg-active-row': 'rgba(163, 86, 10, 0.13)',
      '--bg-segment': 'rgba(122, 63, 5, 0.07)',
      '--bg-segment-active': '#FCF7EC',
      '--bg-hero': 'linear-gradient(135deg, #2A1B0B 0%, #1A1108 60%, #2B1A08 100%)',
      '--hero-border': 'rgba(163, 86, 10, 0.4)',
      '--hero-text': '#FFD08A',
      '--hero-muted': '#D4A262',
      '--hero-accent': '#FFB547',
      '--hero-primary-bg': '#FFB547',
      '--hero-primary-hover': '#FFC870',
      '--hero-primary-fg': '#120C04',
      '--border-hairline': 'rgba(90, 52, 12, 0.13)',
      '--border-medium': 'rgba(90, 52, 12, 0.2)',
      '--border-strong': 'rgba(90, 52, 12, 0.3)',
      '--text-primary': '#2B1905',
      '--text-secondary': '#5E3E14',
      '--text-tertiary': '#6E4D22',
      '--accent': '#7F3F03',
      '--accent-hover': '#653102',
      '--accent-soft': 'rgba(154, 79, 6, 0.13)',
      '--accent-on': '#FFF6E6',
      '--ai': '#175743',
      '--ai-soft': 'rgba(29, 106, 82, 0.12)',
      '--blue': '#124E56',
      '--green': '#2B5621',
      '--red': '#B03A1A',
      '--red-fg': '#A3311B',
      '--code-bg': '#FCF7EC',
      '--shadow-card': '0 0 0 1px var(--border-hairline), 0 2px 0 rgba(90, 52, 12, 0.06)',
      '--kip-card-bg': 'linear-gradient(135deg, #FBF4E4 0%, #F1E5CC 100%)',
      '--kip-card-border': 'rgba(154, 79, 6, 0.28)',
    },
  });

  const OURS = new Set([phosphor, paper]);
  const html = document.documentElement;
  const enabled = () => api.storage.get('crt', true) !== false;
  const ours = () => OURS.has(html.getAttribute('data-pk-theme') || '');
  let layer = null;
  let box = null;

  // The effect is one layer over the window that takes no clicks; it exists only while one of these themes is on.
  const sync = () => {
    const show = ours() && enabled();
    html.classList.toggle('kip-terminal-crt-on', show);
    if (show && !layer) {
      layer = document.createElement('div');
      layer.className = 'kip-terminal-crt';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    } else if (!show && layer) {
      layer.remove();
      layer = null;
    }
    if (box) box.checked = enabled();
    // The switch is there while one of these themes is on. PolyKit gives an addon's rows a card of their own, which goes with it.
    for (const el of [row, row.parentElement]) el?.classList.toggle('hidden', !ours());
  };

  const setEnabled = (on) => {
    api.storage.set('crt', Boolean(on));
    sync();
  };

  const row = api.settings.addRow({
    section: 'appearance',
    title: 'Kip Terminal: CRT screen effect',
    description: 'Scanlines and curved-glass shading while a Kip Terminal theme is in use. They never take a click.',
    html: '<input type="checkbox" class="toggle-switch" id="kip-terminal-crt-toggle" aria-label="CRT screen effect">',
  });
  box = row.querySelector('#kip-terminal-crt-toggle');
  box.checked = enabled();
  box.addEventListener('change', () => setEnabled(box.checked));

  api.shortcuts.on('crt', () => {
    if (!ours()) {
      api.toast('Pick Kip Terminal in Settings > Appearance to use the CRT effect.');
      return;
    }
    setEnabled(!enabled());
    api.toast(enabled() ? 'CRT effect on' : 'CRT effect off');
  });

  new MutationObserver(sync).observe(html, { attributes: true, attributeFilter: ['data-pk-theme'] });
  sync();
});
